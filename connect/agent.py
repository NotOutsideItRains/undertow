#!/usr/bin/env python3
"""Undertow Connect receiver: turns this computer (a Raspberry Pi with a Bluetooth speaker, say) into a device Monochrome can play on.

    First run (pairs it with your account):
        python3 undertow-connect.py --server https://your-monochrome-address --name "Living room"
    It prints a short code. In Monochrome, click the speaker button, choose "Add a device" and type the code.

    After that, just run it (or run it as a service, see --print-systemd):
        python3 undertow-connect.py

Needs Python 3.8+ (standard library only) and a player: mpv (best) or ffplay. Nothing else is installed.

What it may be told: play (an address and a start second), pause, resume, seek, volume, stop. The server never sends it anything to run. The commands it
runs are YOUR shell commands in commands.ini (see the file it creates next to the pairing). The values it is told (the song's address, the start second,
the volume, the title) are handed to those commands in environment variables (UC_URL, UC_POS, UC_DUR, UC_VOL, UC_TITLE) and are never pasted into a
command line, so a song with a clever name cannot run anything. Use them in double quotes, as the examples do.
"""
import argparse
import configparser
import collections
import hashlib
import json
import os
import re
import secrets
import shutil
import signal
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import urllib.parse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from queue import Queue, Empty

VERSION = "2.0"
PAIR_WAIT = 600  # seconds the code stays valid
IDLE_SECONDS = 300  # a quiet spell after which "after" runs and the next song runs "before" again
CONFIG_DIR = os.environ.get("UC_CONFIG_DIR") or os.environ.get("MC_CONFIG_DIR") or os.path.join(os.path.expanduser("~"), ".config", "undertow-connect")
OLD_CONFIG_DIR = os.path.join(os.path.expanduser("~"), ".config", "monochrome-connect")  # the name before it was called Undertow Connect
DEVICE_FILE = os.path.join(CONFIG_DIR, "device.json")
COMMANDS_FILE = os.path.join(CONFIG_DIR, "commands.ini")
WEB_FILE = os.path.join(CONFIG_DIR, "web.json")
CACHE_DIR = os.path.join(CONFIG_DIR, "cache")  # songs downloaded ahead of a shared start
UI_CACHE = os.path.join(CONFIG_DIR, "ui")
WEB_PORT = 8765
UI_FILES = ("index.html", "app.js", "app.css", "tv.html", "tv.css", "tv.js", "material.js")  # the web pages, served by your Undertow and cached here
MAC_RE = re.compile(r"^[0-9A-Fa-f]{2}(:[0-9A-Fa-f]{2}){5}$")
SINK_RE = re.compile(r"^[A-Za-z0-9_.:+\-]{1,200}$")

DEFAULT_COMMANDS = """\
# Undertow Connect: the commands this receiver runs. They are shell commands.
# (The old MC_URL, MC_POS ... names still work. UC_ is the same thing.)
#
# The server never sends a command. It only says "play this address from this second", and the receiver hands those values to your
# commands in environment variables:
#   UC_URL    the address of the song
#   UC_POS    the second to start from
#   UC_DUR    the song's length in seconds (0 if not known)
#   UC_VOL    the volume, 0 to 100
#   UC_TITLE  the song's name
# Always put them in double quotes, as in the examples. Never build a command out of them in any other way.
#
# This file is read again for every song, so you can edit it while the receiver runs.

[commands]
# Plays ONE song and exits when the song ends (the receiver restarts it for pause and seek).
# Empty means: use mpv if it is installed, otherwise ffplay.
#   play = mpv --no-video --no-terminal --really-quiet --start="$UC_POS" --volume="$UC_VOL" "$UC_URL"
#   play = ffplay -nodisp -autoexit -loglevel error -ss "$UC_POS" "$UC_URL"
play =

# Sets the volume (optional). Without it, mpv uses its own --volume and other players keep the system volume.
#   volume = wpctl set-volume @DEFAULT_AUDIO_SINK@ "$UC_VOL%"
#   volume = pactl set-sink-volume @DEFAULT_SINK@ "$UC_VOL%"
#   volume = amixer -q sset PCM "$UC_VOL%"
volume =

# Runs before the first song after a quiet spell (about 5 minutes): wake or connect a Bluetooth speaker, for example.
#   before = bluetoothctl connect AA:BB:CC:DD:EE:FF
before =

# Runs when playback is stopped, or after a quiet spell: disconnect the speaker, for example.
#   after = bluetoothctl disconnect AA:BB:CC:DD:EE:FF
after =
"""

SYSTEMD_USER_UNIT = """\
# Save as ~/.config/systemd/user/undertow-connect.service, then:
#   systemctl --user daemon-reload && systemctl --user enable --now undertow-connect
#   sudo loginctl enable-linger $USER      # so it starts at boot, without logging in
# A user service (not a system one) because the sound (PipeWire/PulseAudio) and the Bluetooth speaker belong to your login.
[Unit]
Description=Undertow Connect receiver
After=network-online.target sound.target
Wants=network-online.target

[Service]
ExecStart={python} {script}
Restart=always
RestartSec=5

[Install]
WantedBy=default.target
"""


def log(*a):
    print(time.strftime("%H:%M:%S"), *a, flush=True)


class Revoked(Exception):
    """The server says this device was removed."""


# ---------------------------------------------------------------------------------------------------------------- talking to the server
class Server:
    def __init__(self, base, token=None):
        self.base = base.rstrip("/")
        self.token = token

    def call(self, method, path, body=None, timeout=35):
        headers = {"User-Agent": f"undertow-connect/{VERSION}", "Accept": "application/json"}
        data = None
        if body is not None:
            data = json.dumps(body).encode()
            headers["Content-Type"] = "application/json"
        if self.token:
            headers["Authorization"] = f"Bearer {self.token}"
        req = urllib.request.Request(self.base + path, data=data, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                raw = r.read()
        except urllib.error.HTTPError as e:
            if e.code == 401:
                raise Revoked() from None
            detail = ""
            try:
                detail = json.loads(e.read() or b"{}").get("error", "")
            except Exception:
                pass
            raise RuntimeError(f"{e.code} {detail}".strip()) from None
        return json.loads(raw or b"{}")


# ---------------------------------------------------------------------------------------------------------------- pairing and settings
def save_device(d):
    os.makedirs(CONFIG_DIR, mode=0o700, exist_ok=True)
    tmp = DEVICE_FILE + ".tmp"
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)  # the token is a secret: only you can read the file
    with os.fdopen(fd, "w") as f:
        json.dump(d, f, indent=1)
    os.replace(tmp, DEVICE_FILE)


def load_device():
    try:
        with open(DEVICE_FILE) as f:
            return json.load(f)
    except (OSError, ValueError):
        return None


def ensure_commands_file():
    if not os.path.exists(COMMANDS_FILE):
        os.makedirs(CONFIG_DIR, mode=0o700, exist_ok=True)
        with open(COMMANDS_FILE, "w") as f:
            f.write(DEFAULT_COMMANDS)
        log("wrote", COMMANDS_FILE, "- the commands this receiver runs; edit it for your speaker")


def pair(server_url, name):
    srv = Server(server_url)
    try:
        r = srv.call("POST", "/__off/connect/pair/start", {})
    except Exception as e:
        sys.exit(f"Could not reach {server_url}: {e}")
    print(f"\n  Pairing code:  {r['code']}\n\n  In Monochrome: click the speaker button, choose \"Add a device\" and type the code.\n"
          f"  It is valid for {int(r['expiresIn'] // 60)} minutes.\n", flush=True)
    end = time.time() + min(PAIR_WAIT, r["expiresIn"])
    while time.time() < end:
        time.sleep(2)
        try:
            p = srv.call("GET", "/__off/connect/pair/poll?t=" + urllib.parse.quote(r["poll"]))
        except Exception as e:
            sys.exit(f"Pairing stopped: {e}")
        if p.get("status") == "paired":
            save_device({"server": server_url.rstrip("/"), "id": p["id"], "name": p["name"], "token": p["token"]})
            log(f"paired as \"{p['name']}\" on the account of {p.get('owner') or 'someone'}. If that is not you, remove the device in Monochrome and run --unpair here.")
            return load_device()
    sys.exit("The code expired before it was used. Run the receiver again for a new one.")


def read_commands():
    cp = configparser.ConfigParser(interpolation=None)  # no interpolation: the commands are full of % and $
    try:
        cp.read(COMMANDS_FILE)
    except configparser.Error as e:
        log("commands.ini has a mistake:", e)
    g = lambda k: (cp.get("commands", k, fallback="") or "").strip()
    return {k: g(k) for k in ("play", "volume", "before", "after")}


def default_play():
    if shutil.which("mpv"):
        return 'mpv --no-video --no-terminal --really-quiet --start="$UC_POS" --volume="$UC_VOL" "$UC_URL"'
    if shutil.which("ffplay"):
        return 'ffplay -nodisp -autoexit -loglevel error -ss "$UC_POS" "$UC_URL"'
    return ""


def clean_cover(v):
    """A cover picture address: https only (it is shown on your screens, so nothing else is let through)."""
    v = str(v or "")
    return v if v.startswith("https://") and len(v) < 500 and not any(c in v for c in " \"'<>\\\n\r") else ""


def clean_num(v, hi, default=0.0):
    try:
        v = float(v)
    except (TypeError, ValueError):
        return default
    return max(0.0, min(v, hi)) if v == v else default  # v == v: not NaN


# ---------------------------------------------------------------------------------------------------------------- the server's clock
def mono_ms():
    return time.monotonic() * 1000.0  # never jumps, whatever NTP or the date does


class Clock:
    """How far this computer's clock is from the server's, and how long a round trip takes. Several quick exchanges (NTP style, with the time the
    server received and sent each one) and the best of the recent ones wins: the exchange with the shortest round trip has the least room for error."""
    WINDOW, TTL_MS = 12, 120000

    def __init__(self):
        self.samples = collections.deque(maxlen=self.WINDOW)  # (when it ended, round trip, offset)
        self.lock = threading.Lock()

    def record(self, t0, rx, tx, t3):
        rtt = max(0.0, (t3 - t0) - (tx - rx))
        offset = ((rx - t0) + (tx - t3)) / 2.0  # server time minus local time
        with self.lock:
            self.samples.append((t3, rtt, offset))

    def best(self):
        with self.lock:
            if not self.samples:
                return None
            newest = max(s[0] for s in self.samples)
            fresh = [s for s in self.samples if newest - s[0] <= self.TTL_MS]
            return min(fresh, key=lambda s: s[1])

    def ready(self):
        return self.best() is not None

    def server_now(self):
        b = self.best()
        return mono_ms() + b[2] if b else None

    def to_local(self, server_ms):
        b = self.best()
        return server_ms - b[2] if b else None

    def info(self):
        b = self.best()
        return {"rtt": round(b[1], 1), "offset": round(b[2], 1)} if b else None


def clock_loop(srv, clock, stop):
    """Four quick exchanges at the start, then one every 15 seconds."""
    n = 0
    while not stop.is_set():
        t0 = mono_ms()
        try:
            r = srv.call("GET", "/__off/connect/time", timeout=5)
            t3 = mono_ms()
            clock.record(t0, float(r["rx"]), float(r["tx"]), t3)
        except Revoked:
            return
        except Exception:
            pass
        n += 1
        stop.wait(0.3 if n < 4 else 15)


def prefetch(url):
    """Downloads the song to a file first, so that starting it later takes no time. None if it could not (then it is played from the address)."""
    try:
        q = urllib.parse.urlsplit(url)
        key = hashlib.sha1((q.path + "|" + (urllib.parse.parse_qs(q.query).get("q") or [""])[0]).encode()).hexdigest()[:20]
        os.makedirs(CACHE_DIR, mode=0o700, exist_ok=True)
        dest = os.path.join(CACHE_DIR, key + ".audio")
        if os.path.exists(dest):
            os.utime(dest)
            return dest
        req = urllib.request.Request(url, headers={"User-Agent": f"undertow-connect/{VERSION}"})
        with urllib.request.urlopen(req, timeout=30) as r, open(dest + ".part", "wb") as f:
            total = 0
            while True:
                b = r.read(256 * 1024)
                if not b:
                    break
                total += len(b)
                if total > 600_000_000:
                    raise OSError("too big")
                f.write(b)
        os.replace(dest + ".part", dest)
        files = sorted((os.path.join(CACHE_DIR, f) for f in os.listdir(CACHE_DIR)), key=os.path.getmtime, reverse=True)
        for old in files[4:]:  # keep the newest few
            try:
                os.remove(old)
            except OSError:
                pass
        return dest
    except Exception as e:
        log("could not download the song ahead of time:", e)
        return None


def locked(fn):
    def wrapper(self, *a, **k):
        with self.lock:
            return fn(self, *a, **k)
    return wrapper


# ---------------------------------------------------------------------------------------------------------------- the player
class Player:
    """One song at a time, played by a command of yours. Pause and seek stop it and start it again at the right second; where it is
    is the start second plus the time since it started (a command that plays to a sound card reports nothing else)."""

    def __init__(self, server_base, volume=60, clock=None):
        self.server_base = server_base
        self.clock = clock
        self.lock = threading.RLock()  # the scheduled start runs in its own thread
        self.gen = 0  # bumped by anything that cancels a scheduled start
        self.pending = False  # waiting for the shared start time
        self.delay_ms = 0  # this output is late by this much (Bluetooth, say): start it that much earlier
        self.proc = None
        self.track = None  # {"id", "url", "dur", "title"}
        self.base = 0.0
        self.t0 = None
        self.playing = False
        self.ended = 0
        self.error = None
        self.volume = volume
        self.stderr_tail = b""
        self.killed = False

    def pos(self):
        p = self.base + (time.monotonic() - self.t0 if self.playing and self.t0 else 0.0)
        dur = self.track["dur"] if self.track else 0
        return min(p, dur) if dur else p

    def env(self, pos):
        t = self.track or {}
        e = dict(os.environ)
        vals = {"URL": t.get("local") or t.get("url", ""), "STREAM_URL": t.get("url", ""), "POS": f"{pos:.2f}", "DUR": f"{t.get('dur', 0):.0f}", "VOL": str(int(self.volume)), "TITLE": t.get("title", ""),
                "ID": t.get("id", ""), "SONG": t.get("song", ""), "ARTIST": t.get("artist", ""), "ALBUM": t.get("album", "")}
        for k, v in vals.items():
            e["UC_" + k] = v
            e["MC_" + k] = v  # the names older commands.ini files use
        return e

    def run_hook(self, name):
        cmd = read_commands().get(name)
        if not cmd:
            return
        try:
            r = subprocess.run(cmd, shell=True, executable="/bin/sh", env=self.env(self.pos()), timeout=30, capture_output=True)
            if r.returncode:
                log(f'"{name}" command failed ({r.returncode}):', (r.stderr or b"").decode(errors="replace").strip()[-200:])
        except subprocess.TimeoutExpired:
            log(f'"{name}" command took more than 30 seconds; carrying on')
        except OSError as e:
            log(f'"{name}" command could not run:', e)

    def kill(self):
        p, self.proc = self.proc, None
        if not p:
            return
        self.killed = True
        try:
            os.killpg(p.pid, signal.SIGTERM)
        except (ProcessLookupError, PermissionError):
            pass
        try:
            p.wait(timeout=2)
        except subprocess.TimeoutExpired:
            try:
                os.killpg(p.pid, signal.SIGKILL)
            except (ProcessLookupError, PermissionError):
                pass
            p.wait()

    def start(self, pos):
        self.kill()
        cmd = read_commands().get("play") or default_play()
        if not cmd:
            self.error = "No player found. Install mpv (sudo apt install mpv) or set play in commands.ini."
            self.playing = False
            return
        self.pending = False
        self.base, self.t0, self.playing, self.error, self.stderr_tail, self.killed = pos, time.monotonic(), True, None, b"", False
        try:
            self.proc = subprocess.Popen(cmd, shell=True, executable="/bin/sh", env=self.env(pos), stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL,
                                         stderr=subprocess.PIPE, start_new_session=True)
        except OSError as e:
            self.error, self.playing, self.proc = f"Could not start the player: {e}", False, None
            return
        threading.Thread(target=self._drain, args=(self.proc,), daemon=True).start()

    def _drain(self, p):
        try:
            for line in p.stderr:
                self.stderr_tail = (self.stderr_tail + line)[-300:]
        except Exception:
            pass

    @locked
    def check(self):
        """Has the song ended (or the player failed)? True when something changed that should be reported."""
        p = self.proc
        if not p or p.poll() is None:
            return False
        self.proc = None
        if not self.playing:
            return False
        code = p.returncode
        if code == 0:
            self.ended += 1
            self.base = self.track["dur"] if self.track and self.track["dur"] else self.pos()
        else:
            self.base = self.pos()
            self.error = f"The player stopped ({code}): " + self.stderr_tail.decode(errors="replace").strip().splitlines()[-1:][0] if self.stderr_tail.strip() else f"The player stopped ({code})"
        self.playing = False
        return True

    # ---- commands from Monochrome
    def valid_at(self, v):
        """A shared start time (the server's clock, ms), only if it is a sensible one and this computer knows the server's clock."""
        if not isinstance(v, (int, float)) or isinstance(v, bool) or v != v or not self.clock:
            return None
        now = self.clock.server_now()
        return float(v) if now is not None and -2000 <= v - now <= 15000 else None

    def schedule(self, pos, at, fetch):
        """Start at `pos` when the server's clock reaches `at`: the song is fetched first (if asked), and if the start is late the song starts further in."""
        self.gen += 1
        gen = self.gen
        self.kill()
        self.playing, self.pending, self.base, self.t0 = False, True, pos, None
        track = self.track

        def go():
            if fetch and track:
                local = prefetch(track["url"])
                with self.lock:
                    if gen != self.gen:
                        return
                    if local:
                        track["local"] = local
            while True:
                with self.lock:
                    if gen != self.gen:
                        return
                    target = self.clock.to_local(at)
                    wait = ((target - self.delay_ms) - mono_ms()) / 1000.0 if target is not None else 0.0
                if wait <= 0:
                    break
                time.sleep(wait if wait < 0.25 else 0.2)
            with self.lock:
                if gen != self.gen:
                    return
                self.start(pos + max(0.0, -wait))  # late by -wait seconds: begin that far further in
                log(f"started together, {max(0.0, -wait) * 1000:.0f} ms late" if wait < -0.005 else "started together, on time")

        threading.Thread(target=go, daemon=True).start()

    @locked
    def command(self, c):
        a = c.get("action")
        at = self.valid_at(c.get("at"))
        has_pos = "pos" in c
        if a == "play":
            url = str(c.get("url", ""))
            if not url.startswith(self.server_base + "/__off/connect/audio/"):
                log("refused a song address that is not on the paired server")
                return
            vol = c.get("vol")
            if vol is not None:
                self.volume = int(clean_num(vol, 100, self.volume))
            self.track = {"id": str(c.get("id", ""))[:80], "url": url, "dur": clean_num(c.get("dur"), 7200), "title": str(c.get("title", ""))[:120],
                          "song": str(c.get("song", ""))[:120], "artist": str(c.get("artist", ""))[:120], "album": str(c.get("album", ""))[:120],
                          "cover": clean_cover(c.get("cover"))}
            pos = clean_num(c.get("pos"), 7200)
            if at is not None:
                self.schedule(pos, at, True)
                log("will play", self.track["title"] or self.track["id"], f"in {(at - self.clock.server_now()) / 1000:.1f}s")
            else:
                self.gen += 1
                self.start(pos)
                log("playing", self.track["title"] or self.track["id"], f"from {self.base:.0f}s")
        elif a == "pause" and (self.playing or self.pending):
            self.gen += 1
            self.base = clean_num(c.get("pos"), 7200, self.pos()) if has_pos else self.pos()  # a group says the second, so all stop on it
            self.kill()
            self.playing, self.pending = False, False
        elif a == "resume" and not self.playing and self.track:
            pos = clean_num(c.get("pos"), 7200, self.base) if has_pos else self.base
            if at is not None:
                self.schedule(pos, at, False)
            else:
                self.gen += 1
                self.start(pos)
        elif a == "seek" and self.track:
            pos = clean_num(c.get("pos"), 7200)
            if self.playing or self.pending:
                if at is not None:
                    self.schedule(pos, at, False)
                else:
                    self.gen += 1
                    self.start(pos)
            else:
                self.base = pos
        elif a == "volume":
            self.volume = int(clean_num(c.get("vol"), 100, self.volume))
            if read_commands().get("volume"):
                self.run_hook("volume")  # the system's volume: nothing restarts
            elif self.playing:
                self.start(self.pos())  # the player's own volume is set when it starts
        elif a == "skip" and self.track:
            # Counted as "the song ended", so Monochrome plays what comes next (with repeat-one it plays the same song again).
            self.gen += 1
            self.kill()
            self.playing, self.pending = False, False
            self.ended += 1
            self.base = self.track["dur"] or self.base
        elif a == "stop":
            self.gen += 1
            self.kill()
            self.playing, self.pending = False, False
            self.track, self.base = None, 0.0

    @locked
    def about(self):
        t = self.track or {}
        return {"title": t.get("song") or t.get("title", ""), "artist": t.get("artist", ""), "album": t.get("album", ""), "cover": t.get("cover", ""),
                "playing": self.playing or self.pending, "pos": round(self.pos(), 1), "dur": t.get("dur", 0), "volume": self.volume, "error": self.error, "has_track": bool(t)}

    @locked
    def state(self):
        return {"id": self.track["id"] if self.track else None, "playing": self.playing or self.pending, "pos": round(self.pos(), 1), "dur": self.track["dur"] if self.track else 0,
                "ended": self.ended, "volume": self.volume, "error": self.error, "clock": self.clock.info() if self.clock else None}


# ---------------------------------------------------------------------------------------------------------------- ssh and tmux
def ssh_info(env=None):
    """Is this run over SSH, and is it in something that survives the SSH connection closing (tmux, screen, a systemd service)?"""
    env = os.environ if env is None else env
    ssh = any(env.get(k) for k in ("SSH_CONNECTION", "SSH_CLIENT", "SSH_TTY"))
    kept = any(env.get(k) for k in ("TMUX", "STY", "INVOCATION_ID", "JOURNAL_STREAM"))
    return {"ssh": ssh, "persistent": kept, "warn": ssh and not kept}


SSH_WARNING = """\

  +--------------------------------------------------------------------------------+
  |  You started this over SSH.                                                    |
  |  When you close the SSH window (or the connection drops), this receiver is     |
  |  killed with it, and the speaker goes quiet.                                   |
  |                                                                                |
  |  Keep it running with tmux:      tmux new -s music                             |
  |                                  python3 undertow-connect.py                   |
  |  (leave with Ctrl+b then d, come back with: tmux attach -t music)              |
  |                                                                                |
  |  Or start it with every boot:    python3 undertow-connect.py --print-systemd   |
  +--------------------------------------------------------------------------------+
"""


# ---------------------------------------------------------------------------------------------------------------- bluetooth and sound outputs
def sh(args, timeout=15):
    """Runs a program (never a shell) and returns (ok, text). A missing program is not an error to crash on."""
    try:
        r = subprocess.run(args, capture_output=True, timeout=timeout, stdin=subprocess.DEVNULL)
        return r.returncode == 0, (r.stdout + r.stderr).decode(errors="replace")
    except FileNotFoundError:
        return False, f"{args[0]} is not installed"
    except subprocess.TimeoutExpired:
        return False, f"{args[0]} took longer than {timeout} seconds"
    except OSError as e:
        return False, str(e)


ANSI = re.compile(r"\x1b\[[0-9;?]*[A-Za-z]|\r")


def bt_info(mac):
    ok, out = sh(["bluetoothctl", "info", mac], 8)
    d = {"mac": mac, "name": mac, "paired": False, "connected": False, "trusted": False, "icon": ""}
    for line in ANSI.sub("", out).splitlines():
        k, _, v = line.strip().partition(": ")
        if k in ("Name", "Alias") and v and (k == "Alias" or d["name"] == mac):
            d["name"] = v
        elif k in ("Paired", "Connected", "Trusted"):
            d[k.lower()] = v.strip() == "yes"
        elif k == "Icon":
            d["icon"] = v.strip()
    return d


def bt_list():
    if not shutil.which("bluetoothctl"):
        return {"available": False, "devices": [], "powered": False}
    ok, out = sh(["bluetoothctl", "devices"], 8)
    macs = []
    for line in ANSI.sub("", out).splitlines():
        parts = line.split()
        if len(parts) >= 2 and parts[0] == "Device" and MAC_RE.match(parts[1]) and parts[1].upper() not in macs:
            macs.append(parts[1].upper())
    devs = [bt_info(m) for m in macs[:40]]
    # Audio gear first, then ones already paired
    devs.sort(key=lambda d: (not d["connected"], not d["paired"], d["icon"] not in ("audio-card", "audio-headset", "audio-headphones"), d["name"].lower()))
    ok, out = sh(["bluetoothctl", "show"], 8)
    return {"available": True, "powered": "Powered: yes" in out, "devices": devs}


COMBINE = "undertow_combined"  # the name of the sink that plays on several speakers at once


def sink_kind(name):
    n = (name or "").lower()
    if n == COMBINE:
        return "combined"
    if n.startswith("bluez") or ".bluez" in n:
        return "bluetooth"
    if ".usb-" in n or n.startswith("alsa_output.usb"):
        return "usb"
    if "hdmi" in n:
        return "hdmi"
    return "analog" if n.startswith("alsa_output") else "other"


def combine_module():
    """(module id, the speakers in it) if our combined output is loaded."""
    ok, out = sh(["pactl", "list", "short", "modules"], 8)
    for line in out.splitlines():
        f = line.split("\t")
        if len(f) >= 3 and f[1] == "module-combine-sink" and f"sink_name={COMBINE}" in f[2]:
            m = re.search(r"slaves=([^\s]+)", f[2])
            return f[0], [x for x in (m.group(1).split(",") if m else []) if SINK_RE.match(x)]
    return None, []


def audio_outputs():
    if not shutil.which("pactl"):
        return {"available": False, "sinks": [], "default": "", "active": []}
    ok, out = sh(["pactl", "-f", "json", "list", "sinks"], 8)
    sinks = []
    if ok:
        try:
            for x in json.loads(out):
                sinks.append({"name": x.get("name", ""), "label": x.get("description") or x.get("name", ""), "state": x.get("state", "")})
        except ValueError:
            ok = False
    if not ok:
        ok, out = sh(["pactl", "list", "short", "sinks"], 8)
        for line in out.splitlines():
            f = line.split("\t")
            if len(f) >= 2:
                sinks.append({"name": f[1], "label": f[1], "state": f[-1] if len(f) > 4 else ""})
    _, default = sh(["pactl", "get-default-sink"], 5)
    default = default.strip()
    sinks = [dict(s, kind=sink_kind(s["name"])) for s in sinks if SINK_RE.match(s["name"])]
    members = combine_module()[1]
    active = members if default == COMBINE else ([default] if default else [])
    return {"available": True, "sinks": [s for s in sinks if s["kind"] != "combined"], "default": default, "active": active}


def move_inputs(name):
    """What is playing right now follows to the new output."""
    _, inputs = sh(["pactl", "list", "short", "sink-inputs"], 8)
    for line in inputs.splitlines():
        i = line.split("\t")[0]
        if i.isdigit():
            sh(["pactl", "move-sink-input", i, name], 8)


def unload_combine():
    mid = combine_module()[0]
    if mid and mid.isdigit():
        sh(["pactl", "unload-module", mid], 8)


def audio_select(name):
    """One speaker."""
    if not SINK_RE.match(name or ""):
        return False, "That is not a sound output name."
    if not any(s["name"] == name for s in audio_outputs()["sinks"]):
        return False, "No sound output has that name."
    ok, out = sh(["pactl", "set-default-sink", name], 8)
    if ok:
        move_inputs(name)
        unload_combine()  # the group, if there was one, is not needed any more
    return ok, out.strip()


def audio_combine(names):
    """Several speakers at once: a PulseAudio/PipeWire combined output. The speakers are not sample-locked: USB ones stay close, Bluetooth ones drift."""
    if not isinstance(names, list) or not (2 <= len(names) <= 6) or len(set(names)) != len(names):
        return False, "Choose between 2 and 6 different speakers."
    have = {s["name"] for s in audio_outputs()["sinks"]}
    for n in names:
        if not isinstance(n, str) or not SINK_RE.match(n) or n not in have:
            return False, "One of those sound outputs is not available."
    unload_combine()
    ok, out = sh(["pactl", "load-module", "module-combine-sink", f"sink_name={COMBINE}", "sink_properties=device.description=Undertow_speakers", "slaves=" + ",".join(names)], 15)
    if not ok:
        return False, "Could not combine them: " + (ANSI.sub("", out).strip().splitlines()[-1:] or [""])[0]
    ok, out = sh(["pactl", "set-default-sink", COMBINE], 8)
    if ok:
        move_inputs(COMBINE)
    return ok, out.strip()


def audio_apply(names):
    return audio_select(names[0]) if len(names) == 1 else audio_combine(names)


def restore_audio(saved, stop=None):
    """After a restart: put the sound back on the speakers you last chose (a Bluetooth speaker may take a minute to reconnect, so it keeps trying for a while)."""
    names = [n for n in (saved or []) if isinstance(n, str) and SINK_RE.match(n)]
    if not names or not shutil.which("pactl"):
        return
    for _ in range(24):
        a = audio_outputs()
        have = {s["name"] for s in a["sinks"]}
        if a["active"] == names:
            return
        if all(n in have for n in names):
            ok, msg = audio_apply(names)
            log("sound goes to", ", ".join(names) if ok else f"(could not restore the speakers: {msg})")
            return
        if stop and stop.wait(5):
            return
        elif not stop:
            time.sleep(5)


class BtJob:
    """Scanning and pairing take a while: they run in the background and the page asks how it is going."""

    def __init__(self):
        self.lock = threading.Lock()
        self.status = {"busy": False, "what": "", "message": "", "ok": None}

    def snapshot(self):
        with self.lock:
            return dict(self.status)

    def start(self, what, fn):
        with self.lock:
            if self.status["busy"]:
                return False
            self.status = {"busy": True, "what": what, "message": "", "ok": None}

        def go():
            try:
                ok, msg = fn()
            except Exception as e:  # never let a thread die quietly with the page waiting
                ok, msg = False, str(e)
            with self.lock:
                self.status = {"busy": False, "what": what, "message": msg, "ok": ok}

        threading.Thread(target=go, daemon=True).start()
        return True


def bt_scan_job():
    sh(["bluetoothctl", "power", "on"], 8)
    sh(["bluetoothctl", "--timeout", "10", "scan", "on"], 20)
    return True, "Scan finished."


def bt_pair_job(mac):
    steps = [("pair", 40), ("trust", 10), ("connect", 25)]
    for verb, t in steps:
        ok, out = sh(["bluetoothctl", verb, mac], t)
        if not ok and not (verb == "pair" and "AlreadyExists" in out):
            tail = ANSI.sub("", out).strip().splitlines()[-1:] or [""]
            return False, f"{verb} failed: {tail[0]}"
    return True, "Paired and connected."


def bt_simple_job(verb, mac):
    ok, out = sh(["bluetoothctl", verb, mac], 25)
    tail = ANSI.sub("", out).strip().splitlines()[-1:] or [""]
    return ok, tail[0] if not ok else {"connect": "Connected.", "disconnect": "Disconnected.", "remove": "Forgotten."}.get(verb, "Done.")


# ---------------------------------------------------------------------------------------------------------------- the web page
TV_DEFAULTS = {"name": "", "layout": "big", "theme": "dark", "accent": "#7aa2ff", "blur": True, "clock": True, "idle": "clock", "lyrics": False}
HEX = re.compile(r"^#[0-9a-fA-F]{6}$")


def clean_tv(d, base):
    out = dict(base)
    if not isinstance(d, dict):
        return out
    if isinstance(d.get("name"), str):
        out["name"] = re.sub(r"[\x00-\x1f<>]", "", d["name"])[:60]
    if d.get("layout") in ("big", "minimal", "split"):
        out["layout"] = d["layout"]
    if d.get("theme") in ("dark", "light", "cover"):
        out["theme"] = d["theme"]
    if isinstance(d.get("accent"), str) and HEX.match(d["accent"]):
        out["accent"] = d["accent"]
    for k in ("blur", "clock"):
        if isinstance(d.get(k), bool):
            out[k] = d[k]
    if d.get("idle") in ("clock", "blank", "logo"):
        out["idle"] = d["idle"]
    return out


def load_web():
    try:
        with open(WEB_FILE) as f:
            d = json.load(f)
    except (OSError, ValueError):
        d = {}
    changed = False
    for k in ("access", "display"):
        if not isinstance(d.get(k), str) or len(d[k]) < 20:
            d[k] = secrets.token_urlsafe(24)
            changed = True
    if not isinstance(d.get("hosts"), list):
        d["hosts"] = []
        changed = True
    d["tv"] = clean_tv(d.get("tv"), TV_DEFAULTS)
    if changed:
        save_web(d)
    return d


def save_web(d):
    os.makedirs(CONFIG_DIR, mode=0o700, exist_ok=True)
    tmp = WEB_FILE + ".tmp"
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)  # the keys are secrets: only you can read the file
    with os.fdopen(fd, "w") as f:
        json.dump(d, f, indent=1)
    os.replace(tmp, WEB_FILE)


def same_key(a, b):
    return bool(a) and bool(b) and secrets.compare_digest(str(a).encode(), str(b).encode())


def ui_dirs():
    """Where the page files come from: a ui folder next to this script (a copy of the repository), else the cache fetched from your Undertow."""
    return [d for d in (os.environ.get("UC_UI_DIR"), os.path.join(os.path.dirname(os.path.abspath(__file__)), "ui"), UI_CACHE) if d]


def find_ui(name):
    if name not in UI_FILES:
        return None
    for d in ui_dirs():
        p = os.path.join(d, name)
        if os.path.isfile(p):
            return p
    return None


def fetch_ui(server_base, force=False):
    """Downloads the page files from the paired Undertow (they are public files, no login). Fine to fail: the receiver itself does not need them."""
    os.makedirs(UI_CACHE, mode=0o700, exist_ok=True)
    got = 0
    for name in UI_FILES:
        dest = os.path.join(UI_CACHE, name)
        if os.path.exists(dest) and not force:
            continue
        try:
            req = urllib.request.Request(f"{server_base}/__off/connect/ui/{name}", headers={"User-Agent": f"undertow-connect/{VERSION}"})
            with urllib.request.urlopen(req, timeout=20) as r:
                data = r.read(3_000_000)
            with open(dest + ".tmp", "wb") as f:
                f.write(data)
            os.replace(dest + ".tmp", dest)
            got += 1
        except Exception as e:
            log(f"could not fetch the web page file {name}: {e}")
            return got
    return got


TYPES = {".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8"}
CSP = ("default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https: data:; connect-src 'self'; font-src 'self'; "
       "base-uri 'none'; form-action 'none'; frame-ancestors 'none'")


class Web:
    """The little web server: your control page, and the page for a TV. Everything it can do goes through the same player as Monochrome's commands."""

    def __init__(self, ctx, host="0.0.0.0", port=WEB_PORT):
        self.ctx = ctx  # {"player", "cmds", "dev", "settings"}
        self.settings = load_web()
        self.bt = BtJob()
        self.fails = {}
        self.lock = threading.Lock()
        web = self

        class H(BaseHTTPRequestHandler):
            server_version = "UndertowConnect"
            sys_version = ""
            protocol_version = "HTTP/1.1"

            def log_message(self, *a):
                pass

            def do_GET(self):
                web.handle(self, "GET")

            def do_POST(self):
                web.handle(self, "POST")

        self.httpd = ThreadingHTTPServer((host, port), H)
        self.httpd.daemon_threads = True
        self.port = self.httpd.server_address[1]

    def start(self):
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def stop(self):
        self.httpd.shutdown()
        self.httpd.server_close()

    # ---- checks
    def host_ok(self, h):
        host = (h.headers.get("Host") or "").strip().lower()
        name = host.rsplit(":", 1)[0] if not host.startswith("[") else host.split("]")[0] + "]"
        name = name.strip("[]")
        if not name:
            return False
        try:
            socket.inet_pton(socket.AF_INET, name)
            return True
        except OSError:
            pass
        try:
            socket.inet_pton(socket.AF_INET6, name)
            return True
        except OSError:
            pass
        mine = {"localhost", socket.gethostname().lower(), socket.gethostname().lower().split(".")[0] + ".local"}
        mine.update(str(x).lower() for x in self.settings.get("hosts", []))
        return name in mine  # a name that is not yours could be a page elsewhere pointed at this address (DNS rebinding)

    def blocked(self, ip):
        now = time.time()
        with self.lock:
            xs = [t for t in self.fails.get(ip, []) if now - t < 60]
            self.fails[ip] = xs
            return len(xs) >= 10

    def fail(self, ip):
        with self.lock:
            self.fails.setdefault(ip, []).append(time.time())

    def cookie_key(self, h, name):
        for part in (h.headers.get("Cookie") or "").split(";"):
            k, _, v = part.strip().partition("=")
            if k == name:
                return v
        return ""

    def reply(self, h, code, body=b"", ctype="application/json", extra=None):
        if isinstance(body, (dict, list)):
            body = json.dumps(body).encode()
        elif isinstance(body, str):
            body = body.encode()
        h.send_response(code)
        h.send_header("Content-Type", ctype)
        h.send_header("Content-Length", str(len(body)))
        h.send_header("Cache-Control", "no-store")
        h.send_header("Connection", "close")  # one request per connection: a refused request's unread body can never be mistaken for the next one
        h.close_connection = True
        h.send_header("X-Content-Type-Options", "nosniff")
        h.send_header("Referrer-Policy", "no-referrer")
        h.send_header("Content-Security-Policy", CSP)
        for k, v in (extra or {}).items():
            h.send_header(k, v)
        h.end_headers()
        if h.command != "HEAD":
            h.wfile.write(body)

    # ---- routing
    def handle(self, h, method):
        try:
            self._handle(h, method)
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as e:
            log("web page error:", e)
            try:
                self.reply(h, 500, {"error": "Something went wrong."})
            except Exception:
                pass

    def _handle(self, h, method):
        ip = h.client_address[0]
        if not self.host_ok(h):
            return self.reply(h, 421, {"error": "Open this page with the address of this computer (its IP address or hostname)."})
        if self.blocked(ip):
            return self.reply(h, 429, {"error": "Too many wrong keys. Wait a minute."})
        u = urllib.parse.urlsplit(h.path)
        path, qs = u.path, urllib.parse.parse_qs(u.query)
        key = (qs.get("key") or [""])[0]
        st = self.settings
        is_owner = same_key(key, st["access"]) or same_key(self.cookie_key(h, "uc_key"), st["access"])
        is_display = same_key(key, st["display"]) or same_key(h.headers.get("X-UC-Display"), st["display"])

        # first visit with the access key in the address: keep it in a cookie, then drop it from the address bar
        if method == "GET" and same_key(key, st["access"]) and path in ("/", "/tv"):
            return self.reply(h, 302, b"", extra={"Location": path, "Set-Cookie": f"uc_key={st['access']}; Path=/; HttpOnly; SameSite=Strict; Max-Age=31536000"})

        if method == "GET" and path.startswith("/ui/"):
            return self.static(h, path[4:])
        if method == "GET" and path == "/":
            if not is_owner:
                self.fail(ip) if key else None
                return self.reply(h, 401, self.locked_page(), "text/html; charset=utf-8")
            return self.static(h, "index.html")
        if method == "GET" and path == "/tv":
            if not (is_owner or is_display):
                self.fail(ip) if key else None
                return self.reply(h, 401, self.locked_page(), "text/html; charset=utf-8")
            return self.static(h, "tv.html")
        if method == "GET" and path == "/api/display":
            if not (is_owner or is_display):
                self.fail(ip)
                return self.reply(h, 401, {"error": "Key needed."})
            return self.reply(h, 200, self.display())
        if not path.startswith("/api/"):
            return self.reply(h, 404, {"error": "Not found."})

        # everything below is the owner's
        if not is_owner:
            self.fail(ip)
            return self.reply(h, 401, {"error": "Key needed."})
        if method == "POST":
            if h.headers.get("X-UC") != "1":
                return self.reply(h, 403, {"error": "Missing header."})
            origin = h.headers.get("Origin")
            if origin and urllib.parse.urlsplit(origin).netloc.lower() != (h.headers.get("Host") or "").lower():
                return self.reply(h, 403, {"error": "Wrong origin."})
        body = {}
        if method == "POST":
            try:
                n = int(h.headers.get("Content-Length") or 0)
                if n > 20000:
                    return self.reply(h, 413, {"error": "Too big."})
                body = json.loads(h.rfile.read(n) or b"{}")
            except ValueError:
                return self.reply(h, 400, {"error": "Bad request."})
            if not isinstance(body, dict):
                return self.reply(h, 400, {"error": "Bad request."})
        code, out = self.api(method, path, body)
        return self.reply(h, code, out)

    def locked_page(self):
        return ("<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><title>Undertow Connect</title>"
                "<body style='font:16px system-ui;background:#111;color:#eee;padding:2rem;max-width:34rem;margin:auto'><h1>Undertow Connect</h1>"
                "<p>This page needs its key. The receiver printed an address with the key in it when it started "
                "(or run <code>python3 undertow-connect.py --web-address</code> on the computer).</p>")

    def static(self, h, name):
        p = find_ui(name)
        if not p and name in UI_FILES:
            fetch_ui(self.ctx["dev"]["server"])
            p = find_ui(name)
        if not p:
            return self.reply(h, 404, {"error": "The page files are not here yet. Run the receiver again with a connection to your server."})
        with open(p, "rb") as f:
            data = f.read()
        return self.reply(h, 200, data, TYPES.get(os.path.splitext(name)[1], "application/octet-stream"))

    # ---- what the pages read
    def remember_audio(self, names):
        self.settings["audio"] = list(names)
        save_web(self.settings)

    def display(self):
        pl = self.ctx["player"]
        a = pl.about()
        t = self.settings["tv"]
        return {"device": self.ctx["dev"]["name"], "tv": t, "now": {k: a[k] for k in ("title", "artist", "album", "cover", "playing", "pos", "dur", "has_track")}}

    def api(self, method, path, body):
        pl, cmds, dev = self.ctx["player"], self.ctx["cmds"], self.ctx["dev"]
        if method == "GET" and path == "/api/state":
            return 200, {"device": dev["name"], "server": dev["server"], "version": VERSION, "now": pl.about(), "ssh": ssh_info(), "job": self.bt.snapshot(),
                         "tv": self.settings["tv"], "sync": {"delay_ms": pl.delay_ms, "clock": pl.clock.info() if pl.clock else None}, "player_ok": bool(read_commands().get("play") or default_play())}
        if method == "GET" and path == "/api/bluetooth":
            return 200, {**bt_list(), "job": self.bt.snapshot()}
        if method == "GET" and path == "/api/audio":
            return 200, audio_outputs()
        if method == "GET" and path == "/api/links":
            return 200, {"tv_path": "/tv?key=" + self.settings["display"]}
        if method != "POST":
            return 404, {"error": "Not found."}
        if path == "/api/control":
            a = body.get("action")
            if a not in ("pause", "resume", "seek", "volume", "stop", "skip"):
                return 400, {"error": "Unknown action."}
            c = {"action": a}
            if a == "seek":
                c["pos"] = clean_num(body.get("pos"), 7200)
            if a == "volume":
                c["vol"] = clean_num(body.get("vol"), 100, pl.volume)
            cmds.put(c)
            return 200, {"ok": True}
        if path == "/api/settings":
            if "tv" in body:
                self.settings["tv"] = clean_tv(body.get("tv"), self.settings["tv"])
            if "delay_ms" in body:
                try:
                    d = int(round(float(body["delay_ms"])))
                except (TypeError, ValueError):
                    return 400, {"error": "The delay must be a number of milliseconds."}
                pl.delay_ms = self.settings["delay_ms"] = max(-1000, min(2000, d))
            save_web(self.settings)
            return 200, {"tv": self.settings["tv"], "delay_ms": pl.delay_ms}
        if path == "/api/audio/select":
            ok, msg = audio_select(str(body.get("name", "")))
            if ok:
                self.remember_audio([str(body.get("name", ""))])
            return (200 if ok else 400), {"ok": ok, "message": msg}
        if path == "/api/audio/combine":
            ok, msg = audio_combine(body.get("names"))
            if ok:
                self.remember_audio(body["names"])
            return (200 if ok else 400), {"ok": ok, "message": msg}
        if path.startswith("/api/bluetooth/"):
            verb = path.rsplit("/", 1)[1]
            if not shutil.which("bluetoothctl"):
                return 400, {"error": "bluetoothctl is not installed (sudo apt install bluez)."}
            if verb == "scan":
                return 200, {"started": self.bt.start("scan", bt_scan_job)}
            if verb == "power":
                on = bool(body.get("on"))
                ok, out = sh(["bluetoothctl", "power", "on" if on else "off"], 10)
                return (200 if ok else 400), {"ok": ok, "message": out.strip()[-120:]}
            mac = str(body.get("mac", "")).upper()
            if verb in ("pair", "connect", "disconnect", "remove") and MAC_RE.match(mac):
                fn = (lambda: bt_pair_job(mac)) if verb == "pair" else (lambda: bt_simple_job(verb, mac))
                return 200, {"started": self.bt.start(f"{verb} {mac}", fn)}
            return 400, {"error": "Unknown request."}
        return 404, {"error": "Not found."}


def web_address(settings, port, host=None):
    host = host or lan_ip()
    return f"http://{host}:{port}/?key={settings['access']}", f"http://{host}:{port}/tv?key={settings['display']}"


def lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("10.255.255.255", 1))  # nothing is sent: it only picks the network card that would be used
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return "127.0.0.1"


# ---------------------------------------------------------------------------------------------------------------- the receiver
def run(dev, web_opts=None):
    srv = Server(dev["server"], dev["token"])
    clock = Clock()
    player = Player(dev["server"], clock=clock)
    cmds: "Queue[dict]" = Queue()
    stop = threading.Event()
    revoked = threading.Event()

    def poller():
        seq, backoff = None, 1
        while not stop.is_set():
            try:
                r = srv.call("GET", "/__off/connect/poll" + ("" if seq is None else f"?since={seq}"), timeout=45)
                backoff = 1
                seq = r["seq"]
                for c in r.get("commands", []):
                    cmds.put(c)
            except Revoked:
                revoked.set()
                return
            except Exception as e:
                log("cannot reach the server:", e, f"(trying again in {backoff}s)")
                stop.wait(backoff)
                backoff = min(backoff * 2, 30)

    threading.Thread(target=poller, daemon=True).start()
    threading.Thread(target=clock_loop, args=(srv, clock, stop), daemon=True).start()
    web = None
    if web_opts is not None:
        try:
            web = Web({"player": player, "cmds": cmds, "dev": dev}, web_opts["host"], web_opts["port"])
            web.start()
            player.delay_ms = int(web.settings.get("delay_ms", 0))
            threading.Thread(target=fetch_ui, args=(dev["server"], True), daemon=True).start()
            threading.Thread(target=restore_audio, args=(web.settings.get("audio"), stop), daemon=True).start()
            owner, tv = web_address(web.settings, web.port, web_opts.get("show"))
            print(f"\n  Control page:  {owner}\n  TV page:       {tv}\n  (The keys in the addresses keep strangers on your network out. Keep them private.)\n", flush=True)
        except OSError as e:
            log(f"could not start the web page on port {web_opts['port']}: {e}. The receiver works without it; pick another port with --web-port.")
    if ssh_info()["warn"]:
        print(SSH_WARNING, flush=True)
    log(f"ready as \"{dev['name']}\" on {dev['server']} - waiting for Monochrome")
    last_report, last_state, session, quiet_since = 0.0, None, False, time.monotonic()

    def report():
        nonlocal last_report, last_state
        s = player.state()
        try:
            srv.call("POST", "/__off/connect/report", s, timeout=10)
            last_report, last_state = time.monotonic(), s
        except Revoked:
            revoked.set()
        except Exception as e:
            log("report failed:", e)

    try:
        while not revoked.is_set():
            changed = False
            try:
                while True:
                    c = cmds.get(timeout=0.25)
                    if c.get("action") == "play" and not session:
                        player.run_hook("before")
                        session = True
                    player.command(c)
                    if c.get("action") == "stop" and session:
                        player.run_hook("after")
                        session = False
                    changed = True
            except Empty:
                pass
            if player.check():
                changed = True
            now = time.monotonic()
            if player.playing:
                quiet_since = now
            elif session and now - quiet_since > IDLE_SECONDS:
                player.run_hook("after")
                session = False
            interval = 1.0 if player.playing else 5.0
            if changed or now - last_report >= interval:
                report()
    except KeyboardInterrupt:
        pass
    finally:
        stop.set()
        player.kill()
        if web:
            web.stop()
    if revoked.is_set():
        sys.exit("This device was removed in Monochrome. Run the receiver with --server again to pair it anew (delete " + DEVICE_FILE + " first).")


def main():
    ap = argparse.ArgumentParser(description="Undertow Connect receiver")
    ap.add_argument("--server", help="your Monochrome address, for pairing (https://...)")
    ap.add_argument("--name", default=None, help="the name this device shows in Monochrome")
    ap.add_argument("--print-systemd", action="store_true", help="print a systemd user service for it and exit")
    ap.add_argument("--unpair", action="store_true", help="forget the pairing on this computer (also remove the device in Monochrome)")
    ap.add_argument("--web-port", type=int, default=WEB_PORT, help=f"port of the control page and TV page (default {WEB_PORT})")
    ap.add_argument("--web-host", default="0.0.0.0", help="address to listen on (default: all, so a phone or TV on your network can open it; 127.0.0.1 for this computer only)")
    ap.add_argument("--no-web", action="store_true", help="do not start the control page and TV page")
    ap.add_argument("--web-address", action="store_true", help="print the addresses of the control page and TV page and exit")
    ap.add_argument("--version", action="version", version=VERSION)
    a = ap.parse_args()
    if not os.path.isdir(CONFIG_DIR) and os.path.isdir(OLD_CONFIG_DIR) and not (os.environ.get("UC_CONFIG_DIR") or os.environ.get("MC_CONFIG_DIR")):
        try:
            shutil.copytree(OLD_CONFIG_DIR, CONFIG_DIR)  # the pairing and your commands carry over from when this was called Monochrome Connect
            os.chmod(CONFIG_DIR, 0o700)
            log("copied your settings from", OLD_CONFIG_DIR)
        except OSError as e:
            log("could not copy the old settings:", e)
    if a.web_address:
        print("\n".join(web_address(load_web(), a.web_port)))
        return
    if a.print_systemd:
        print(SYSTEMD_USER_UNIT.format(python=sys.executable, script=os.path.abspath(__file__)))
        return
    if a.unpair:
        try:
            os.remove(DEVICE_FILE)
            print("Forgotten.")
        except OSError:
            print("Nothing to forget.")
        return
    ensure_commands_file()
    dev = load_device()
    if a.server and (not dev or dev["server"] != a.server.rstrip("/")):
        dev = pair(a.server, a.name or os.uname().nodename)
    if not dev:
        ap.error("this receiver is not paired yet: run it with --server https://your-monochrome-address")
    if not (read_commands().get("play") or default_play()):
        log("no player found: install mpv (sudo apt install mpv), or set play in", COMMANDS_FILE)
    run(dev, None if a.no_web else {"host": a.web_host, "port": a.web_port})


if __name__ == "__main__":
    main()
