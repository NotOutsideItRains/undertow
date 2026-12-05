#!/usr/bin/env python3
"""Undertow Connect receiver: turns this computer (a Raspberry Pi with a Bluetooth speaker, say) into a device Monochrome can play on.

    First run (pairs it with your account):
        python3 undertow-connect.py --server https://your-monochrome-address --name "Living room"
    It prints a short code. In Monochrome, click the speaker button, choose "Add a device" and type the code.

    After that, just run it (or run it as a service, see --print-systemd):
        python3 undertow-connect.py

Needs Python 3.8+ (standard library only) and a player: mpv (best) or ffplay. Nothing else is installed.

What it may be told by your Undertow: play (an address and a start second), pause, resume, seek, volume, stop. (With --dlna it also takes songs from DLNA/UPnP players on your own network, see below.) The server never sends it anything to run. The commands it
runs are YOUR shell commands in commands.ini (see the file it creates next to the pairing). The values it is told (the song's address, the start second,
the volume, the title) are handed to those commands in environment variables (UC_URL, UC_POS, UC_DUR, UC_VOL, UC_TITLE) and are never pasted into a
command line, so a song with a clever name cannot run anything. Use them in double quotes, as the examples do.
"""
import argparse
import configparser
import collections
import datetime
import email.utils
import hashlib
import http.client
import ipaddress
import json
import os
import random
import re
import secrets
import shutil
import signal
import socket
import struct
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
import urllib.parse
import uuid
import xml.etree.ElementTree as ET
from xml.sax.saxutils import escape as xesc
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from queue import Queue, Empty

VERSION = "2.1"
PAIR_WAIT = 600  # seconds the code stays valid
IDLE_SECONDS = 300  # a quiet spell after which "after" runs and the next song runs "before" again
CONFIG_DIR = os.environ.get("UC_CONFIG_DIR") or os.environ.get("MC_CONFIG_DIR") or os.path.join(os.path.expanduser("~"), ".config", "undertow-connect")
OLD_CONFIG_DIR = os.path.join(os.path.expanduser("~"), ".config", "monochrome-connect")  # the name before it was called Undertow Connect
DEVICE_FILE = os.path.join(CONFIG_DIR, "device.json")
COMMANDS_FILE = os.path.join(CONFIG_DIR, "commands.ini")
WEB_FILE = os.path.join(CONFIG_DIR, "web.json")
CACHE_DIR = os.path.join(CONFIG_DIR, "cache")  # songs downloaded ahead of a shared start
UI_CACHE = os.path.join(CONFIG_DIR, "ui")
WALL_DIR = os.path.join(CONFIG_DIR, "wallpapers")  # pictures uploaded for the TV page
FONT_DIR = os.path.join(CONFIG_DIR, "fonts")  # fonts uploaded for the TV page
WEB_PORT = 8765
UI_FILES = ("index.html", "app.js", "app.css", "tv.html", "tv.css", "tv.js", "board.js", "board.css", "boardedit.js", "material.js", "toast.js", "toast.css", "icons.js", "palette.js", "wallpapers.js", "fonts.js")  # the web pages, served by your Undertow and cached here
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


def is_termux():
    """True inside Termux on Android (a phone used as a speaker)."""
    return bool(os.environ.get("TERMUX_VERSION")) or "com.termux" in os.environ.get("PREFIX", "")


def default_play():
    if shutil.which("mpv"):
        if is_termux() and not (shutil.which("pactl") and sh(["pactl", "info"], 3)[0]):  # no PulseAudio server running: play straight through Android's audio
            return 'mpv --ao=opensles --no-video --no-terminal --really-quiet --ytdl=no --start="$UC_POS" --volume="$UC_VOL" "$UC_URL"'
        return 'mpv --no-video --no-terminal --really-quiet --ytdl=no --start="$UC_POS" --volume="$UC_VOL" "$UC_URL"'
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
        self.finished = 0  # songs a DLNA controller started that have ended: kept apart from `ended`, which makes the Undertow server move on to its next song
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
        dlna = bool(self.track and self.track.get("dlna"))
        if code == 0:
            if dlna:
                self.finished += 1
            else:
                self.ended += 1
            self.base = self.track["dur"] if self.track and self.track["dur"] else self.pos()
        else:
            if dlna:
                self.finished += 1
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
            if self.track.get("dlna"):
                self.finished += 1
            else:
                self.ended += 1
            self.base = self.track["dur"] or self.base
        elif a == "stop" or a == "dlna_stop":
            self.gen += 1
            self.kill()
            self.playing, self.pending = False, False
            self.track, self.base = None, 0.0
        elif a == "play_url":
            # Only the DLNA part of this program puts this on the queue (the poller drops it if the server ever sends it): an http(s) address from a controller on your network.
            url = str(c.get("url", ""))
            if not media_url_ok(url):
                log("refused an address from a DLNA controller that is not http(s)")
                return
            i = c.get("info") if isinstance(c.get("info"), dict) else {}
            title = str(i.get("title", ""))[:120]
            self.track = {"id": "dlna:" + hashlib.sha1(url.encode()).hexdigest()[:12], "url": url, "dur": clean_num(i.get("dur"), 86400), "title": title, "song": title,
                          "artist": str(i.get("artist", ""))[:120], "album": str(i.get("album", ""))[:120], "cover": clean_cover(i.get("cover")), "dlna": True}
            self.gen += 1
            self.start(clean_num(c.get("pos"), 86400))
            log("playing from a DLNA controller:", title or "a stream")

    @locked
    def dlna_view(self):
        t = self.track or {}
        return {"dlna": bool(t.get("dlna")), "url": t.get("url", ""), "playing": self.playing or self.pending, "pos": self.pos(), "dur": t.get("dur", 0),
                "finished": self.finished, "error": self.error, "volume": self.volume}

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
# ---------------------------------------------------------------------------------------------------------------- DLNA / UPnP
# Makes this receiver show up on your network as a "MediaRenderer", so players that speak DLNA/UPnP (foobar2000 with its UPnP output component,
# BubbleUPnP, VLC, "cast to device" in some Android apps) can play to it. It is OFF until you turn it on (--dlna, or the switch on the control page).
#
# DLNA has no passwords. So: only computers on your own network (private addresses) are listened to, a controller can only hand the receiver an
# http(s) address to play (never a file or anything else), nothing a controller sends is ever put in a command line (the address reaches your play
# command in UC_URL, like every other song), and a web page cannot drive it (a browser cannot make these requests without a header this refuses).
# Anyone on your network CAN make it play something while it is on: leave it off if you do not trust that network.
DLNA_PORT = 49152
SSDP_GROUP, SSDP_PORT = "239.255.255.250", 1900
UPNP_SERVER = "Linux/5.0 UPnP/1.0 UndertowConnect/" + VERSION
DEVICE_TYPE = "urn:schemas-upnp-org:device:MediaRenderer:1"
SERVICES = {  # name -> (service type, service id)
    "AVTransport": ("urn:schemas-upnp-org:service:AVTransport:1", "urn:upnp-org:serviceId:AVTransport"),
    "RenderingControl": ("urn:schemas-upnp-org:service:RenderingControl:1", "urn:upnp-org:serviceId:RenderingControl"),
    "ConnectionManager": ("urn:schemas-upnp-org:service:ConnectionManager:1", "urn:upnp-org:serviceId:ConnectionManager"),
}
SINK_TYPES = ["audio/mpeg", "audio/mp3", "audio/x-mpeg", "audio/flac", "audio/x-flac", "audio/ogg", "audio/x-ogg", "application/ogg", "audio/opus", "audio/wav", "audio/x-wav",
              "audio/wave", "audio/aac", "audio/aacp", "audio/mp4", "audio/x-m4a", "audio/x-ms-wma", "audio/L16;rate=44100;channels=2", "audio/L16;rate=48000;channels=2"]
SINK_INFO = ",".join(f"http-get:*:{t}:*" for t in SINK_TYPES)

AVT_ACTIONS = {  # name -> (in arguments, out arguments), each (argument, related state variable)
    "SetAVTransportURI": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("CurrentURI", "AVTransportURI"), ("CurrentURIMetaData", "AVTransportURIMetaData")], []),
    "SetNextAVTransportURI": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("NextURI", "NextAVTransportURI"), ("NextURIMetaData", "NextAVTransportURIMetaData")], []),
    "GetMediaInfo": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("NrTracks", "NumberOfTracks"), ("MediaDuration", "CurrentMediaDuration"), ("CurrentURI", "AVTransportURI"),
                     ("CurrentURIMetaData", "AVTransportURIMetaData"), ("NextURI", "NextAVTransportURI"), ("NextURIMetaData", "NextAVTransportURIMetaData"),
                     ("PlayMedium", "PlaybackStorageMedium"), ("RecordMedium", "RecordStorageMedium"), ("WriteStatus", "RecordMediumWriteStatus")]),
    "GetTransportInfo": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("CurrentTransportState", "TransportState"), ("CurrentTransportStatus", "TransportStatus"), ("CurrentSpeed", "TransportPlaySpeed")]),
    "GetPositionInfo": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("Track", "CurrentTrack"), ("TrackDuration", "CurrentTrackDuration"), ("TrackMetaData", "CurrentTrackMetaData"),
                      ("TrackURI", "CurrentTrackURI"), ("RelTime", "RelativeTimePosition"), ("AbsTime", "AbsoluteTimePosition"), ("RelCount", "RelativeCounterPosition"),
                      ("AbsCount", "AbsoluteCounterPosition")]),
    "GetDeviceCapabilities": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("PlayMedia", "PossiblePlaybackStorageMedia"), ("RecMedia", "PossibleRecordStorageMedia"),
                              ("RecQualityModes", "PossibleRecordQualityModes")]),
    "GetTransportSettings": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("PlayMode", "CurrentPlayMode"), ("RecQualityMode", "CurrentRecordQualityMode")]),
    "Stop": ([("InstanceID", "A_ARG_TYPE_InstanceID")], []),
    "Play": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("Speed", "TransportPlaySpeed")], []),
    "Pause": ([("InstanceID", "A_ARG_TYPE_InstanceID")], []),
    "Seek": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("Unit", "A_ARG_TYPE_SeekMode"), ("Target", "A_ARG_TYPE_SeekTarget")], []),
    "Next": ([("InstanceID", "A_ARG_TYPE_InstanceID")], []),
    "Previous": ([("InstanceID", "A_ARG_TYPE_InstanceID")], []),
    "SetPlayMode": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("NewPlayMode", "CurrentPlayMode")], []),
    "GetCurrentTransportActions": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("Actions", "CurrentTransportActions")]),
}
AVT_VARS = [  # (name, type, sends events, allowed values)
    ("TransportState", "string", False, ["STOPPED", "PAUSED_PLAYBACK", "PLAYING", "TRANSITIONING", "NO_MEDIA_PRESENT"]), ("TransportStatus", "string", False, ["OK", "ERROR_OCCURRED"]),
    ("PlaybackStorageMedium", "string", False, None), ("RecordStorageMedium", "string", False, None), ("PossiblePlaybackStorageMedia", "string", False, None),
    ("PossibleRecordStorageMedia", "string", False, None), ("CurrentPlayMode", "string", False, ["NORMAL"]), ("TransportPlaySpeed", "string", False, ["1"]),
    ("RecordMediumWriteStatus", "string", False, None), ("CurrentRecordQualityMode", "string", False, None), ("PossibleRecordQualityModes", "string", False, None),
    ("NumberOfTracks", "ui4", False, None), ("CurrentTrack", "ui4", False, None), ("CurrentTrackDuration", "string", False, None), ("CurrentMediaDuration", "string", False, None),
    ("CurrentTrackMetaData", "string", False, None), ("CurrentTrackURI", "string", False, None), ("AVTransportURI", "string", False, None), ("AVTransportURIMetaData", "string", False, None),
    ("NextAVTransportURI", "string", False, None), ("NextAVTransportURIMetaData", "string", False, None), ("RelativeTimePosition", "string", False, None),
    ("AbsoluteTimePosition", "string", False, None), ("RelativeCounterPosition", "i4", False, None), ("AbsoluteCounterPosition", "ui4", False, None),
    ("CurrentTransportActions", "string", False, None), ("LastChange", "string", True, None), ("A_ARG_TYPE_SeekMode", "string", False, ["REL_TIME", "ABS_TIME", "TRACK_NR"]),
    ("A_ARG_TYPE_SeekTarget", "string", False, None), ("A_ARG_TYPE_InstanceID", "ui4", False, None),
]
RCS_ACTIONS = {
    "ListPresets": ([("InstanceID", "A_ARG_TYPE_InstanceID")], [("CurrentPresetNameList", "PresetNameList")]),
    "SelectPreset": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("PresetName", "A_ARG_TYPE_PresetName")], []),
    "GetMute": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("Channel", "A_ARG_TYPE_Channel")], [("CurrentMute", "Mute")]),
    "SetMute": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("Channel", "A_ARG_TYPE_Channel"), ("DesiredMute", "Mute")], []),
    "GetVolume": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("Channel", "A_ARG_TYPE_Channel")], [("CurrentVolume", "Volume")]),
    "SetVolume": ([("InstanceID", "A_ARG_TYPE_InstanceID"), ("Channel", "A_ARG_TYPE_Channel"), ("DesiredVolume", "Volume")], []),
}
RCS_VARS = [("LastChange", "string", True, None), ("PresetNameList", "string", False, None), ("Mute", "boolean", False, None), ("Volume", "ui2", False, None),
            ("A_ARG_TYPE_Channel", "string", False, ["Master"]), ("A_ARG_TYPE_InstanceID", "ui4", False, None), ("A_ARG_TYPE_PresetName", "string", False, ["FactoryDefaults"])]
CM_ACTIONS = {
    "GetProtocolInfo": ([], [("Source", "SourceProtocolInfo"), ("Sink", "SinkProtocolInfo")]),
    "GetCurrentConnectionIDs": ([], [("ConnectionIDs", "CurrentConnectionIDs")]),
    "GetCurrentConnectionInfo": ([("ConnectionID", "A_ARG_TYPE_ConnectionID")], [("RcsID", "A_ARG_TYPE_RcsID"), ("AVTransportID", "A_ARG_TYPE_AVTransportID"),
                                 ("ProtocolInfo", "A_ARG_TYPE_ProtocolInfo"), ("PeerConnectionManager", "A_ARG_TYPE_ConnectionManager"),
                                 ("PeerConnectionID", "A_ARG_TYPE_ConnectionID"), ("Direction", "A_ARG_TYPE_Direction"), ("Status", "A_ARG_TYPE_ConnectionStatus")]),
}
CM_VARS = [("SourceProtocolInfo", "string", True, None), ("SinkProtocolInfo", "string", True, None), ("CurrentConnectionIDs", "string", True, None),
           ("A_ARG_TYPE_ConnectionStatus", "string", False, ["OK", "ContentFormatMismatch", "InsufficientBandwidth", "UnreliableChannel", "Unknown"]),
           ("A_ARG_TYPE_ConnectionManager", "string", False, None), ("A_ARG_TYPE_Direction", "string", False, ["Input", "Output"]), ("A_ARG_TYPE_ProtocolInfo", "string", False, None),
           ("A_ARG_TYPE_ConnectionID", "i4", False, None), ("A_ARG_TYPE_AVTransportID", "i4", False, None), ("A_ARG_TYPE_RcsID", "i4", False, None)]
SPEC = {"AVTransport": (AVT_ACTIONS, AVT_VARS), "RenderingControl": (RCS_ACTIONS, RCS_VARS), "ConnectionManager": (CM_ACTIONS, CM_VARS)}


def scpd_xml(service):
    actions, variables = SPEC[service]
    out = ['<?xml version="1.0" encoding="utf-8"?><scpd xmlns="urn:schemas-upnp-org:service-1-0"><specVersion><major>1</major><minor>0</minor></specVersion><actionList>']
    for name, (ins, outs) in actions.items():
        out.append(f"<action><name>{name}</name><argumentList>")
        for direction, args in (("in", ins), ("out", outs)):
            for arg, var in args:
                out.append(f"<argument><name>{arg}</name><direction>{direction}</direction><relatedStateVariable>{var}</relatedStateVariable></argument>")
        out.append("</argumentList></action>")
    out.append("</actionList><serviceStateTable>")
    for name, typ, events, allowed in variables:
        out.append(f'<stateVariable sendEvents="{"yes" if events else "no"}"><name>{name}</name><dataType>{typ}</dataType>')
        if allowed:
            out.append("<allowedValueList>" + "".join(f"<allowedValue>{v}</allowedValue>" for v in allowed) + "</allowedValueList>")
        if name == "Volume":
            out.append("<allowedValueRange><minimum>0</minimum><maximum>100</maximum><step>1</step></allowedValueRange>")
        out.append("</stateVariable>")
    out.append("</serviceStateTable></scpd>")
    return "".join(out)


def fmt_time(sec):
    sec = max(0, int(sec or 0))
    return f"{sec // 3600}:{sec // 60 % 60:02d}:{sec % 60:02d}"


TIME_RE = re.compile(r"^([+-]?)(\d{1,5}):(\d{2}):(\d{2})(\.\d+)?$")


def parse_time(s):
    """'H:MM:SS' (or with a fraction) to seconds; None if it is not a time (or negative)."""
    m = TIME_RE.match(str(s or "").strip())
    if not m or m.group(1) == "-" or int(m.group(3)) > 59 or int(m.group(4)) > 59:
        return None
    return int(m.group(2)) * 3600 + int(m.group(3)) * 60 + int(m.group(4)) + (float(m.group(5)) if m.group(5) else 0.0)


def private_ip(addr):
    """Is this a computer on your own network (or this one)? Only those are listened to."""
    try:
        ip = ipaddress.ip_address(str(addr).split("%")[0])
    except ValueError:
        return False
    if getattr(ip, "ipv4_mapped", None):
        ip = ip.ipv4_mapped
    return ip.is_private or ip.is_loopback or ip.is_link_local


def media_url_ok(u):
    """What a controller may ask us to play: an http(s) address, nothing else (no file:, no devices, no odd characters)."""
    u = str(u or "")
    if not (0 < len(u) <= 2000) or any(ord(c) < 33 or ord(c) == 127 or c in "\"'<>\\" for c in u):
        return False
    try:
        p = urllib.parse.urlsplit(u)
        return p.scheme in ("http", "https") and bool(p.hostname)
    except ValueError:
        return False


def parse_didl(meta):
    """Title, artist, album, cover and length out of the DIDL-Lite text a controller sends with a song. Anything odd gives {}."""
    info = {}
    meta = str(meta or "")
    if not meta.strip() or len(meta) > 40000:
        return info
    try:
        root = ET.fromstring(meta)
    except ET.ParseError:
        return info
    DC, UP = "{http://purl.org/dc/elements/1.1/}", "{urn:schemas-upnp-org:metadata-1-0/upnp/}"
    item = next((e for e in root.iter() if e.tag.endswith("}item") or e.tag == "item"), root)

    def text(*tags):
        for t in tags:
            e = item.find(t)
            if e is not None and (e.text or "").strip():
                return re.sub(r"[\x00-\x1f]", "", e.text.strip())[:120]
        return ""
    info["title"] = text(DC + "title")
    info["artist"] = text(UP + "artist", DC + "creator")
    info["album"] = text(UP + "album")
    art = text(UP + "albumArtURI")
    info["cover"] = clean_cover(art)
    for r in item.iter():
        if (r.tag.endswith("}res") or r.tag == "res") and r.get("duration"):
            d = parse_time(r.get("duration"))
            if d:
                info["dur"] = d
                break
    return {k: v for k, v in info.items() if v}


def local_ips():
    ips = {lan_ip()}
    try:
        for r in socket.getaddrinfo(socket.gethostname(), None, socket.AF_INET):
            ips.add(r[4][0])
    except OSError:
        pass
    found = sorted(i for i in ips if not i.startswith("127."))
    return found or ["127.0.0.1"]


def local_ip_for(peer):
    """The address of this computer that the peer can reach (what goes in LOCATION)."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect((peer, 9))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except OSError:
        return lan_ip()


class Upnp(Exception):
    def __init__(self, code, text):
        super().__init__(text)
        self.code, self.text = code, text


def soap_reply(action, service_type, outs):
    body = "".join(f"<{k}>{xesc(str(v))}</{k}>" for k, v in outs.items())
    return ('<?xml version="1.0" encoding="utf-8"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">'
            f'<s:Body><u:{action}Response xmlns:u="{service_type}">{body}</u:{action}Response></s:Body></s:Envelope>')


def soap_fault(code, text):
    return ('<?xml version="1.0" encoding="utf-8"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/"><s:Body><s:Fault>'
            f'<faultcode>s:Client</faultcode><faultstring>UPnPError</faultstring><detail><UPnPError xmlns="urn:schemas-upnp-org:control-1-0"><errorCode>{code}</errorCode>'
            f'<errorDescription>{xesc(text)}</errorDescription></UPnPError></detail></s:Fault></s:Body></s:Envelope>')


def parse_soap(body):
    """(action name, {argument: text}) out of a SOAP request; raises ValueError for anything that is not one."""
    try:
        root = ET.fromstring(body)
    except ET.ParseError as e:
        raise ValueError("not XML") from e
    b = next((e for e in root.iter() if e.tag.rsplit("}", 1)[-1] == "Body"), None)
    if b is None or len(b) != 1:
        raise ValueError("no action")
    act = b[0]
    return act.tag.rsplit("}", 1)[-1], {c.tag.rsplit("}", 1)[-1]: (c.text or "") for c in act}


def ssdp_targets(udn):
    """Every (NT/ST, USN) pair this device answers to."""
    t = [("upnp:rootdevice", f"uuid:{udn}::upnp:rootdevice"), (f"uuid:{udn}", f"uuid:{udn}"), (DEVICE_TYPE, f"uuid:{udn}::{DEVICE_TYPE}")]
    t += [(st, f"uuid:{udn}::{st}") for st, _ in SERVICES.values()]
    return t


def ssdp_answer(st, location, udn):
    """The unicast answers to an M-SEARCH for `st` (a list of ready-to-send packets)."""
    date = time.strftime("%a, %d %b %Y %H:%M:%S GMT", time.gmtime())
    return [(f"HTTP/1.1 200 OK\r\nCACHE-CONTROL: max-age=1800\r\nDATE: {date}\r\nEXT:\r\nLOCATION: {location}\r\nSERVER: {UPNP_SERVER}\r\nST: {nt}\r\nUSN: {usn}\r\n\r\n").encode()
            for nt, usn in ssdp_targets(udn) if st in ("ssdp:all", nt)]


def ssdp_notify(kind, location, udn):
    """The multicast NOTIFY packets: kind is 'alive' or 'byebye'."""
    out = []
    for nt, usn in ssdp_targets(udn):
        head = f"NOTIFY * HTTP/1.1\r\nHOST: {SSDP_GROUP}:{SSDP_PORT}\r\nNT: {nt}\r\nNTS: ssdp:{kind}\r\nUSN: {usn}\r\n"
        if kind == "alive":
            head += f"CACHE-CONTROL: max-age=1800\r\nLOCATION: {location}\r\nSERVER: {UPNP_SERVER}\r\n"
        out.append((head + "\r\n").encode())
    return out


class Ssdp:
    """Answers "who is a MediaRenderer?" searches and announces itself, so controllers find the receiver by themselves."""

    def __init__(self, dlna, port=SSDP_PORT, join=True, max_delay=3.0):
        self.d, self.port, self.join, self.max_delay = dlna, port, join, max_delay
        self.sock = None
        self.stopped = threading.Event()
        self.hits = {}

    def start(self):
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        if hasattr(socket, "SO_REUSEPORT"):
            try:
                s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEPORT, 1)
            except OSError:
                pass
        s.bind(("", self.port))
        self.port = s.getsockname()[1]
        if self.join:
            joined = 0
            for ip in local_ips():
                try:
                    s.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, socket.inet_aton(SSDP_GROUP) + socket.inet_aton(ip))
                    joined += 1
                except OSError:
                    pass
            if not joined:
                try:
                    s.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, socket.inet_aton(SSDP_GROUP) + socket.inet_aton("0.0.0.0"))
                except OSError as e:
                    log("DLNA: could not join the discovery group (", e, "): controllers may not find this receiver by themselves")
        s.settimeout(1.0)
        self.sock = s
        threading.Thread(target=self.listen, daemon=True).start()
        if self.join:
            threading.Thread(target=self.announce_loop, daemon=True).start()

    def stop(self):
        self.stopped.set()
        if self.join:
            self.announce("byebye")
        if self.sock:
            try:
                self.sock.close()
            except OSError:
                pass

    def allowed(self, ip):
        """Private senders only, and at most 20 answers per sender per 10 seconds (so it cannot be used to bounce traffic at someone)."""
        if not private_ip(ip):
            return False
        now = time.monotonic()
        xs = [t for t in self.hits.get(ip, []) if now - t < 10]
        if len(xs) >= 20:
            self.hits[ip] = xs
            return False
        xs.append(now)
        self.hits[ip] = xs
        if len(self.hits) > 500:
            self.hits = {k: v for k, v in self.hits.items() if v and now - v[-1] < 10}
        return True

    def listen(self):
        while not self.stopped.is_set():
            try:
                data, addr = self.sock.recvfrom(2048)
            except socket.timeout:
                continue
            except OSError:
                return
            try:
                self.handle(data, addr)
            except Exception as e:
                log("DLNA: discovery request failed:", e)

    def handle(self, data, addr):
        lines = data.decode("latin-1", "replace").split("\r\n")
        if not lines or not lines[0].upper().startswith("M-SEARCH"):
            return
        h = {}
        for ln in lines[1:]:
            k, _, v = ln.partition(":")
            if _:
                h[k.strip().upper()] = v.strip()
        if "ssdp:discover" not in h.get("MAN", "").lower() or not self.allowed(addr[0]):
            return
        location = f"http://{local_ip_for(addr[0])}:{self.d.port}/dlna/desc.xml"
        packets = ssdp_answer(h.get("ST", ""), location, self.d.uuid)
        try:
            mx = max(1, min(int(h.get("MX", "1")), 5))
        except ValueError:
            mx = 1
        delay = random.uniform(0, min(mx, self.max_delay) * 0.8) if self.max_delay else 0

        def send():
            for p in packets:
                try:
                    self.sock.sendto(p, addr)
                except OSError:
                    pass
        if delay:
            threading.Timer(delay, send).start()
        else:
            send()

    def announce(self, kind):
        for ip in local_ips():
            try:
                s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
                s.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_IF, socket.inet_aton(ip))
                s.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 2)
                for p in ssdp_notify(kind, f"http://{ip}:{self.d.port}/dlna/desc.xml", self.d.uuid):
                    s.sendto(p, (SSDP_GROUP, SSDP_PORT))
                s.close()
            except OSError:
                pass

    def announce_loop(self):
        self.announce("alive")
        self.stopped.wait(1.0)
        self.announce("alive")
        while not self.stopped.wait(900):
            self.announce("alive")


class Dlna:
    """The UPnP side: the device description, the three services (SOAP) and their events, on one little web server."""

    def __init__(self, ctx, port=DLNA_PORT, host="0.0.0.0", discover=True):
        self.ctx = ctx
        self.player, self.cmds = ctx["player"], ctx["cmds"]
        dev = ctx["dev"]
        self.name = str(dev.get("name") or "Undertow")[:60]
        self.uuid = str(uuid.uuid5(uuid.NAMESPACE_URL, "undertow-connect:" + hashlib.sha256(str(dev.get("token") or dev.get("name") or "").encode()).hexdigest()[:24]))
        self.discover = discover
        self.lock = threading.RLock()
        self.uri, self.meta, self.info = "", "", {}
        self.next_uri, self.next_meta, self.next_info = "", "", {}
        self.cur = ""  # the address last handed to the player
        self.want, self.want_at, self.seek_to = "STOPPED", 0.0, 0.0
        self.muted, self.premute = False, 50
        self.vol_set, self.vol_at = None, 0.0
        self.seen = self.player.finished
        self.subs = {}  # sid -> {"svc", "url", "seq", "expires", "fails"}
        self.last = {}
        self.stopped = threading.Event()
        self.ssdp = Ssdp(self) if discover else None
        dlna = self

        class H(BaseHTTPRequestHandler):
            server_version = "UndertowConnect"
            sys_version = ""
            protocol_version = "HTTP/1.1"

            def log_message(self, *a):
                pass

            def do_GET(self):
                dlna.http(self, "GET")

            def do_POST(self):
                dlna.http(self, "POST")

            def do_SUBSCRIBE(self):
                dlna.http(self, "SUBSCRIBE")

            def do_UNSUBSCRIBE(self):
                dlna.http(self, "UNSUBSCRIBE")

        self.httpd = ThreadingHTTPServer((host, port), H)
        self.httpd.daemon_threads = True
        self.port = self.httpd.server_address[1]

    def start(self):
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()
        threading.Thread(target=self.monitor, daemon=True).start()
        if self.ssdp:
            try:
                self.ssdp.start()
            except OSError as e:
                self.ssdp = None
                log(f"DLNA: discovery is off (could not use UDP port {SSDP_PORT}: {e}). Controllers can still use http://{lan_ip()}:{self.port}/dlna/desc.xml if they take an address.")

    def stop(self):
        self.stopped.set()
        if self.ssdp:
            self.ssdp.stop()
        self.httpd.shutdown()
        self.httpd.server_close()

    # ---- what a controller sees
    def snap(self):
        v = self.player.dlna_view()
        now = time.monotonic()
        with self.lock:
            mine = bool(self.cur) and v["dlna"] and v["url"] == self.cur
            if not self.uri:
                state = "NO_MEDIA_PRESENT"
            elif mine and v["playing"]:
                state = "PLAYING"
            elif mine and self.want == "PAUSED_PLAYBACK":
                state = "PAUSED_PLAYBACK"
            elif self.want == "PLAYING" and now - self.want_at < 3.0:
                state = "PLAYING"  # asked a moment ago and the player is still starting
            else:
                state = "STOPPED"
            pos = v["pos"] if mine else (self.seek_to if self.uri else 0.0)
            dur = (v["dur"] if mine and v["dur"] else self.info.get("dur", 0))
            if now - self.vol_at < 1.5 and self.vol_set is not None:
                vol = self.vol_set
            else:
                vol = int(v["volume"])
            return {"state": state, "status": "ERROR_OCCURRED" if (mine and v["error"] and state == "STOPPED") else "OK", "pos": pos, "dur": dur,
                    "uri": self.uri, "meta": self.meta, "next": self.next_uri, "vol": 0 if self.muted else vol, "muted": self.muted, "mine": mine}

    def track_meta(self, s):
        """DIDL-Lite for CurrentTrackMetaData: what the controller sent, or a small one made from what we know."""
        if self.meta:
            return self.meta
        if not self.uri:
            return ""
        i = self.info
        return ('<DIDL-Lite xmlns="urn:schemas-upnp-org:metadata-1-0/DIDL-Lite/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:upnp="urn:schemas-upnp-org:metadata-1-0/upnp/">'
                f'<item id="0" parentID="-1" restricted="1"><dc:title>{xesc(i.get("title", ""))}</dc:title><upnp:class>object.item.audioItem.musicTrack</upnp:class></item></DIDL-Lite>')

    def actions_for(self, s):
        return {"PLAYING": "Pause,Stop,Seek", "PAUSED_PLAYBACK": "Play,Stop,Seek", "STOPPED": "Play,Seek", "NO_MEDIA_PRESENT": ""}.get(s["state"], "")

    def inst(self, args):
        i = str(args.get("InstanceID", "0")).strip()
        if i != "0":
            raise Upnp(718, "Invalid InstanceID")

    # ---- starting things
    def begin(self, uri, info, pos):
        """Hand an address to the player. (The player re-checks it: http(s) only.)"""
        self.uri, self.info = uri, info
        self.cur = uri
        self.want, self.want_at, self.seek_to = "PLAYING", time.monotonic(), 0.0
        self.cmds.put({"action": "play_url", "url": uri, "info": info, "pos": pos})

    # ---- AVTransport
    def act_AVTransport_SetAVTransportURI(self, a):
        self.inst(a)
        uri, meta = str(a.get("CurrentURI", "")).strip(), str(a.get("CurrentURIMetaData", ""))
        if uri and not media_url_ok(uri):
            raise Upnp(716, "Resource not found")
        with self.lock:
            if self.want != "STOPPED" or self.cur:
                self.cmds.put({"action": "dlna_stop"})
            self.uri, self.meta, self.info = uri, (meta if len(meta) < 40000 else ""), (parse_didl(meta) if uri else {})
            self.cur, self.want, self.seek_to = "", "STOPPED", 0.0
        return {}

    def act_AVTransport_SetNextAVTransportURI(self, a):
        self.inst(a)
        uri, meta = str(a.get("NextURI", "")).strip(), str(a.get("NextURIMetaData", ""))
        if uri and not media_url_ok(uri):
            raise Upnp(716, "Resource not found")
        with self.lock:
            self.next_uri, self.next_meta, self.next_info = uri, (meta if len(meta) < 40000 else ""), (parse_didl(meta) if uri else {})
        return {}

    def act_AVTransport_Play(self, a):
        self.inst(a)
        with self.lock:
            if not self.uri:
                raise Upnp(701, "Transition not available")
            v = self.player.dlna_view()
            if self.want == "PAUSED_PLAYBACK" and self.cur == self.uri and v["dlna"] and v["url"] == self.uri:
                self.cmds.put({"action": "resume"})
                self.want, self.want_at = "PLAYING", time.monotonic()
            elif self.want == "PLAYING":
                pass  # already playing (or starting)
            else:
                self.begin(self.uri, self.info, self.seek_to)
        return {}

    def act_AVTransport_Pause(self, a):
        self.inst(a)
        with self.lock:
            if self.want != "PLAYING":
                raise Upnp(701, "Transition not available")
            self.cmds.put({"action": "pause"})
            self.want = "PAUSED_PLAYBACK"
        return {}

    def act_AVTransport_Stop(self, a):
        self.inst(a)
        with self.lock:
            self.cmds.put({"action": "stop"})
            self.want, self.seek_to, self.cur = "STOPPED", 0.0, ""
        return {}

    def act_AVTransport_Seek(self, a):
        self.inst(a)
        unit, target = str(a.get("Unit", "")), str(a.get("Target", ""))
        if unit in ("REL_TIME", "ABS_TIME"):
            pos = parse_time(target)
            if pos is None:
                raise Upnp(711, "Illegal seek target")
        elif unit == "TRACK_NR":
            if target.strip() not in ("0", "1"):
                raise Upnp(711, "Illegal seek target")
            pos = 0.0
        else:
            raise Upnp(710, "Seek mode not supported")
        with self.lock:
            if not self.uri:
                raise Upnp(701, "Transition not available")
            v = self.player.dlna_view()
            if self.want in ("PLAYING", "PAUSED_PLAYBACK") and v["dlna"] and v["url"] == self.cur:
                self.cmds.put({"action": "seek", "pos": pos})
                self.want_at = time.monotonic()
            else:
                self.seek_to = pos
        return {}

    def act_AVTransport_Next(self, a):
        self.inst(a)
        with self.lock:
            if not self.next_uri:
                raise Upnp(701, "Transition not available")
            self.advance()
        return {}

    def act_AVTransport_Previous(self, a):
        self.inst(a)
        raise Upnp(701, "Transition not available")

    def act_AVTransport_SetPlayMode(self, a):
        self.inst(a)
        if str(a.get("NewPlayMode", "")) != "NORMAL":
            raise Upnp(712, "Play mode not supported")
        return {}

    def advance(self):
        self.meta, self.info = self.next_meta, self.next_info
        uri = self.next_uri
        self.next_uri, self.next_meta, self.next_info = "", "", {}
        self.begin(uri, self.info, 0.0)

    def act_AVTransport_GetTransportInfo(self, a):
        self.inst(a)
        s = self.snap()
        return {"CurrentTransportState": s["state"], "CurrentTransportStatus": s["status"], "CurrentSpeed": "1"}

    def act_AVTransport_GetPositionInfo(self, a):
        self.inst(a)
        s = self.snap()
        has = bool(s["uri"])
        d = fmt_time(s["dur"])
        t = fmt_time(s["pos"])
        return {"Track": 1 if has else 0, "TrackDuration": d, "TrackMetaData": self.track_meta(s), "TrackURI": s["uri"], "RelTime": t, "AbsTime": t, "RelCount": 2147483647, "AbsCount": 2147483647}

    def act_AVTransport_GetMediaInfo(self, a):
        self.inst(a)
        s = self.snap()
        return {"NrTracks": 1 if s["uri"] else 0, "MediaDuration": fmt_time(s["dur"]), "CurrentURI": s["uri"], "CurrentURIMetaData": self.meta, "NextURI": self.next_uri,
                "NextURIMetaData": self.next_meta, "PlayMedium": "NETWORK", "RecordMedium": "NOT_IMPLEMENTED", "WriteStatus": "NOT_IMPLEMENTED"}

    def act_AVTransport_GetDeviceCapabilities(self, a):
        self.inst(a)
        return {"PlayMedia": "NETWORK", "RecMedia": "NOT_IMPLEMENTED", "RecQualityModes": "NOT_IMPLEMENTED"}

    def act_AVTransport_GetTransportSettings(self, a):
        self.inst(a)
        return {"PlayMode": "NORMAL", "RecQualityMode": "NOT_IMPLEMENTED"}

    def act_AVTransport_GetCurrentTransportActions(self, a):
        self.inst(a)
        return {"Actions": self.actions_for(self.snap())}

    # ---- RenderingControl
    def chan(self, a):
        self.inst(a)
        if str(a.get("Channel", "Master")) != "Master":
            raise Upnp(402, "Invalid args")

    def act_RenderingControl_ListPresets(self, a):
        self.inst(a)
        return {"CurrentPresetNameList": "FactoryDefaults"}

    def act_RenderingControl_SelectPreset(self, a):
        self.inst(a)
        if str(a.get("PresetName", "")) != "FactoryDefaults":
            raise Upnp(701, "Invalid name")
        return {}

    def act_RenderingControl_GetVolume(self, a):
        self.chan(a)
        return {"CurrentVolume": self.snap()["vol"]}

    def act_RenderingControl_SetVolume(self, a):
        self.chan(a)
        try:
            v = int(str(a.get("DesiredVolume", "")).strip())
        except ValueError:
            raise Upnp(402, "Invalid args")
        if not 0 <= v <= 100:
            raise Upnp(601, "Argument value out of range")
        with self.lock:
            self.vol_set, self.vol_at = v, time.monotonic()
            self.muted = False
            self.cmds.put({"action": "volume", "vol": v})
        return {}

    def act_RenderingControl_GetMute(self, a):
        self.chan(a)
        return {"CurrentMute": 1 if self.muted else 0}

    def act_RenderingControl_SetMute(self, a):
        self.chan(a)
        want = str(a.get("DesiredMute", "")).strip().lower() in ("1", "true", "yes")
        with self.lock:
            if want and not self.muted:
                self.premute = int(self.player.volume) or 50
                self.muted = True
                self.cmds.put({"action": "volume", "vol": 0})
            elif not want and self.muted:
                self.muted = False
                self.cmds.put({"action": "volume", "vol": self.premute})
                self.vol_set, self.vol_at = self.premute, time.monotonic()
        return {}

    # ---- ConnectionManager
    def act_ConnectionManager_GetProtocolInfo(self, a):
        return {"Source": "", "Sink": SINK_INFO}

    def act_ConnectionManager_GetCurrentConnectionIDs(self, a):
        return {"ConnectionIDs": "0"}

    def act_ConnectionManager_GetCurrentConnectionInfo(self, a):
        if str(a.get("ConnectionID", "0")).strip() != "0":
            raise Upnp(706, "Invalid connection reference")
        return {"RcsID": 0, "AVTransportID": 0, "ProtocolInfo": "", "PeerConnectionManager": "", "PeerConnectionID": -1, "Direction": "Input", "Status": "OK"}

    # ---- HTTP
    def reply(self, h, code, body=b"", ctype='text/xml; charset="utf-8"', extra=None):
        if isinstance(body, str):
            body = body.encode()
        h.send_response(code)
        h.send_header("Content-Type", ctype)
        h.send_header("Content-Length", str(len(body)))
        h.send_header("Server", UPNP_SERVER)
        h.send_header("EXT", "")
        h.send_header("Connection", "close")
        h.close_connection = True
        for k, v in (extra or {}).items():
            h.send_header(k, v)
        h.end_headers()
        if h.command != "HEAD":
            h.wfile.write(body)

    def description(self, host):
        svcs = "".join(f"<service><serviceType>{t}</serviceType><serviceId>{i}</serviceId><SCPDURL>/dlna/{n}/scpd.xml</SCPDURL><controlURL>/dlna/{n}/control</controlURL>"
                       f"<eventSubURL>/dlna/{n}/event</eventSubURL></service>" for n, (t, i) in SERVICES.items())
        return ('<?xml version="1.0" encoding="utf-8"?><root xmlns="urn:schemas-upnp-org:device-1-0" xmlns:dlna="urn:schemas-dlna-org:device-1-0"><specVersion><major>1</major><minor>0</minor></specVersion>'
                f'<device><dlna:X_DLNADOC>DMR-1.50</dlna:X_DLNADOC><deviceType>{DEVICE_TYPE}</deviceType><friendlyName>{xesc(self.name)}</friendlyName><manufacturer>Undertow</manufacturer>'
                f'<manufacturerURL>https://github.com/NotOutsideItRains/undertow</manufacturerURL><modelDescription>Undertow Connect receiver</modelDescription><modelName>Undertow Connect</modelName>'
                f'<modelNumber>{xesc(VERSION)}</modelNumber><UDN>uuid:{self.uuid}</UDN><serviceList>{svcs}</serviceList></device></root>')

    def http(self, h, method):
        try:
            self._http(h, method)
        except (BrokenPipeError, ConnectionResetError, socket.timeout):
            pass
        except Exception as e:
            log("DLNA: a request failed:", e)
            try:
                self.reply(h, 500, soap_fault(501, "Action failed"))
            except Exception:
                pass

    def read_body(self, h):
        if "chunked" in (h.headers.get("Transfer-Encoding") or "").lower():
            out = b""
            while True:
                size = int((h.rfile.readline(64).split(b";")[0].strip() or b"0"), 16)
                if size == 0:
                    h.rfile.readline(64)
                    return out
                out += h.rfile.read(size)
                h.rfile.readline(4)
                if len(out) > 65536:
                    raise ValueError("too big")
        n = int(h.headers.get("Content-Length") or 0)
        if n > 65536:
            raise ValueError("too big")
        return h.rfile.read(n)

    def _http(self, h, method):
        # Only your own network, and never a browser (a web page cannot send these without a header that makes the browser ask first, and we do not answer).
        if not private_ip(h.client_address[0]) or h.headers.get("Origin"):
            return self.reply(h, 403, "", "text/plain")
        path = urllib.parse.urlsplit(h.path).path
        parts = path.strip("/").split("/")
        if method == "GET" and path == "/dlna/desc.xml":
            return self.reply(h, 200, self.description(h.headers.get("Host", "")))
        if len(parts) == 3 and parts[0] == "dlna" and parts[1] in SERVICES:
            svc, what = parts[1], parts[2]
            if method == "GET" and what == "scpd.xml":
                return self.reply(h, 200, scpd_xml(svc))
            if method == "POST" and what == "control":
                return self.control(h, svc)
            if method == "SUBSCRIBE" and what == "event":
                return self.subscribe(h, svc)
            if method == "UNSUBSCRIBE" and what == "event":
                sid = h.headers.get("SID", "")
                with self.lock:
                    ok = self.subs.pop(sid, None) is not None
                return self.reply(h, 200 if ok else 412, "", "text/plain")
        self.reply(h, 404, "", "text/plain")

    def control(self, h, svc):
        stype = SERVICES[svc][0]
        hdr = (h.headers.get("SOAPACTION") or "").strip().strip('"')
        if not hdr:
            return self.reply(h, 400, "", "text/plain")  # a browser cannot add this header without asking first
        try:
            body = self.read_body(h)
            action, args = parse_soap(body)
        except ValueError:
            return self.reply(h, 400, soap_fault(402, "Invalid args"))
        if hdr != f"{stype}#{action}":
            return self.reply(h, 400, soap_fault(401, "Invalid action"))
        fn = getattr(self, f"act_{svc}_{action}", None)
        if not fn or action not in SPEC[svc][0]:
            return self.reply(h, 500, soap_fault(401, "Invalid action"))
        try:
            outs = fn(args)
        except Upnp as e:
            return self.reply(h, 500, soap_fault(e.code, e.text))
        self.reply(h, 200, soap_reply(action, stype, outs))
        if action in ("Play", "Pause", "Stop", "SetAVTransportURI", "Seek", "SetVolume", "SetMute", "Next"):
            threading.Timer(0.3, self.events).start()

    # ---- events
    def last_change(self, svc, s):
        if svc == "AVTransport":
            vals = [("TransportState", s["state"]), ("TransportStatus", s["status"]), ("CurrentTrackURI", s["uri"]), ("AVTransportURI", s["uri"]), ("NumberOfTracks", 1 if s["uri"] else 0),
                    ("CurrentTrack", 1 if s["uri"] else 0), ("CurrentTrackDuration", fmt_time(s["dur"])), ("CurrentTransportActions", self.actions_for(s)), ("TransportPlaySpeed", "1")]
            inner = "".join(f'<{k} val="{xesc(str(v), {chr(34): "&quot;"})}"/>' for k, v in vals)
            ns = "urn:schemas-upnp-org:metadata-1-0/AVT/"
        else:
            inner = f'<Volume channel="Master" val="{s["vol"]}"/><Mute channel="Master" val="{1 if s["muted"] else 0}"/>'
            ns = "urn:schemas-upnp-org:metadata-1-0/RCS/"
        return f'<Event xmlns="{ns}"><InstanceID val="0">{inner}</InstanceID></Event>'

    def propset(self, svc, s):
        if svc == "ConnectionManager":
            return ('<?xml version="1.0"?><e:propertyset xmlns:e="urn:schemas-upnp-org:event-1-0"><e:property><SourceProtocolInfo></SourceProtocolInfo></e:property>'
                    f'<e:property><SinkProtocolInfo>{xesc(SINK_INFO)}</SinkProtocolInfo></e:property><e:property><CurrentConnectionIDs>0</CurrentConnectionIDs></e:property></e:propertyset>')
        return ('<?xml version="1.0"?><e:propertyset xmlns:e="urn:schemas-upnp-org:event-1-0"><e:property>'
                f'<LastChange>{xesc(self.last_change(svc, s))}</LastChange></e:property></e:propertyset>')

    def subscribe(self, h, svc):
        sid = (h.headers.get("SID") or "").strip()
        timeout = 1800
        if sid:  # a renewal
            with self.lock:
                sub = self.subs.get(sid)
                if not sub or sub["svc"] != svc:
                    return self.reply(h, 412, "", "text/plain")
                sub["expires"] = time.monotonic() + timeout
            return self.reply(h, 200, "", "text/plain", {"SID": sid, "TIMEOUT": f"Second-{timeout}"})
        cb = re.findall(r"<([^<>]+)>", h.headers.get("CALLBACK") or "")
        if (h.headers.get("NT") or "").strip().lower() != "upnp:event" or not cb:
            return self.reply(h, 412, "", "text/plain")
        p = urllib.parse.urlsplit(cb[0])
        # events go back to the computer that asked, and only to it (no sending things to other addresses on its behalf)
        if p.scheme != "http" or p.hostname != h.client_address[0] or not private_ip(p.hostname):
            return self.reply(h, 412, "", "text/plain")
        self.prune()
        with self.lock:
            if len(self.subs) >= 16:
                return self.reply(h, 503, "", "text/plain")
            sid = "uuid:" + str(uuid.uuid4())
            self.subs[sid] = {"svc": svc, "url": cb[0], "host": p.hostname, "port": p.port or 80, "path": (p.path or "/") + ("?" + p.query if p.query else ""), "seq": 0, "expires": time.monotonic() + timeout, "fails": 0}
        self.reply(h, 200, "", "text/plain", {"SID": sid, "TIMEOUT": f"Second-{timeout}"})
        threading.Timer(0.2, self.send_event, args=(sid, self.snap())).start()  # the first event: everything as it is now

    def prune(self):
        now = time.monotonic()
        with self.lock:
            for k in [k for k, s in self.subs.items() if s["expires"] < now or s["fails"] >= 3]:
                del self.subs[k]

    def send_event(self, sid, s):
        with self.lock:
            sub = self.subs.get(sid)
            if not sub:
                return
            seq, sub["seq"] = sub["seq"], sub["seq"] + 1
            body = self.propset(sub["svc"], s).encode()
            host, port, path = sub["host"], sub["port"], sub["path"]
        try:
            c = http.client.HTTPConnection(host, port, timeout=3)
            c.request("NOTIFY", path, body, {"HOST": f"{host}:{port}", "CONTENT-TYPE": 'text/xml; charset="utf-8"', "NT": "upnp:event", "NTS": "upnp:propchange", "SID": sid, "SEQ": str(seq)})
            c.getresponse().read()
            c.close()
            with self.lock:
                if sid in self.subs:
                    self.subs[sid]["fails"] = 0
        except (OSError, http.client.HTTPException):
            with self.lock:
                if sid in self.subs:
                    self.subs[sid]["fails"] += 1

    def events(self):
        """Tell the subscribers what changed (state, address, volume)."""
        s = self.snap()
        keys = {"AVTransport": (s["state"], s["status"], s["uri"], s["dur"] > 0), "RenderingControl": (s["vol"], s["muted"])}
        for svc, key in keys.items():
            if self.last.get(svc) == key:
                continue
            self.last[svc] = key
            with self.lock:
                sids = [k for k, v in self.subs.items() if v["svc"] == svc]
            for sid in sids:
                threading.Thread(target=self.send_event, args=(sid, s), daemon=True).start()

    def monitor(self):
        while not self.stopped.wait(0.5):
            try:
                v = self.player.dlna_view()
                with self.lock:
                    if v["finished"] != self.seen:
                        self.seen = v["finished"]
                        if self.cur and v["dlna"] and v["url"] == self.cur and self.want == "PLAYING":
                            if self.next_uri and not v["error"]:
                                self.advance()  # the next song, straight away
                            else:
                                self.want, self.seek_to = "STOPPED", 0.0
                    elif self.cur and not (v["dlna"] and v["url"] == self.cur) and self.want != "STOPPED" and time.monotonic() - self.want_at > 3.0:
                        self.want = "STOPPED"  # something else (the Undertow server, the control page) took the player
                self.events()
                self.prune()
            except Exception as e:
                log("DLNA: monitor error:", e)


class DlnaControl:
    """Turns the DLNA receiver on and off while the program runs (the switch on the control page, or --dlna)."""

    def __init__(self, player, cmds, dev, port=DLNA_PORT, discover=True):
        self.ctx = {"player": player, "cmds": cmds, "dev": dev}
        self.port, self.d, self.error, self.discover = port, None, "", discover
        self.lock = threading.Lock()

    def set(self, on):
        with self.lock:
            if on and not self.d:
                d = Dlna(self.ctx, self.port, discover=self.discover)  # raises OSError if the port is taken
                try:
                    d.start()
                except Exception:
                    d.httpd.server_close()
                    raise
                self.d, self.error = d, ""
                log(f"DLNA is on: this receiver shows up as \"{d.name}\" in UPnP/DLNA players (port {d.port})")
            elif not on and self.d:
                d, self.d = self.d, None
                self.ctx["cmds"].put({"action": "dlna_stop"})
                d.stop()
                log("DLNA is off")

    def status(self):
        d = self.d
        return {"on": bool(d), "port": d.port if d else self.port, "name": d.name if d else self.ctx["dev"].get("name", ""), "discovery": bool(d and d.ssdp), "error": self.error,
                "address": f"http://{lan_ip()}:{d.port}/dlna/desc.xml" if d else ""}

    def stop(self):
        try:
            self.set(False)
        except Exception:
            pass



TV_DEFAULTS = {"name": "", "layout": "big", "theme": "dark", "accent": "#7aa2ff", "blur": True, "clock": True, "idle": "clock", "board_always": False, "lyrics": False,
               "bg": "", "dynamic": False, "wall_idle": "", "wall_cover": "", "wall_dim": 35, "font": "", "font_clock": ""}
WALL_ID = re.compile(r"^[0-9a-f]{12}$")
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
    for k in ("blur", "clock", "board_always"):
        if isinstance(d.get(k), bool):
            out[k] = d[k]
    if d.get("idle") in ("clock", "blank", "logo", "board"):
        out["idle"] = d["idle"]
    if isinstance(d.get("bg"), str) and (d["bg"] == "" or HEX.match(d["bg"])):
        out["bg"] = d["bg"]
    if isinstance(d.get("dynamic"), bool):
        out["dynamic"] = d["dynamic"]
    for k in ("wall_idle", "wall_cover", "font", "font_clock"):
        if isinstance(d.get(k), str) and (d[k] == "" or WALL_ID.match(d[k])):
            out[k] = d[k]
    if "wall_dim" in d:
        out["wall_dim"] = clean_int(d["wall_dim"], 0, 80, 35)
    return out


def clean_bg(v):
    """A scene's own background: a colour, a wallpaper, both, or neither (then the board's setting applies)."""
    v = v if isinstance(v, dict) else {}
    return {"color": v["color"] if isinstance(v.get("color"), str) and HEX.match(v["color"]) else "",
            "wall": v["wall"] if isinstance(v.get("wall"), str) and WALL_ID.match(v["wall"]) else ""}


# ---------------------------------------------------------------------------------------------------------------- the idle board (widgets on the TV page)
# The Pi fetches everything the widgets show; the TV page only ever talks to this receiver. Addresses come from the owner (control page, key needed).
BOARD_COLS, BOARD_ROWS = 12, 8
WIDGET_TYPES = ("clock", "text", "weather", "forecast", "news", "podcasts", "photos", "sun", "status", "countdown", "ha", "recent")
MAX_SCENES = 6
BOARD_DEFAULTS = {
    "scenes": [{"id": "s1", "name": "", "seconds": 30, "widgets": [
        {"id": "w1", "type": "clock", "x": 0, "y": 0, "w": 7, "h": 8, "opt": {"seconds": False, "h24": False, "date": True}},
        {"id": "w2", "type": "weather", "x": 7, "y": 0, "w": 5, "h": 8, "opt": {}},
    ]}],
    "weather": {"source": "open-meteo", "place": "", "lat": None, "lon": None, "unit": "c", "ha_url": "", "ha_entity": ""},
}
HTTP_LIMIT = 1_000_000


def http_json(url, headers=None, timeout=8, limit=HTTP_LIMIT):
    """GET a web address and parse the JSON. http(s) only, small answers only, never waits long."""
    if urllib.parse.urlsplit(url).scheme not in ("http", "https"):
        raise ValueError("Only http and https addresses work.")
    req = urllib.request.Request(url, headers={"User-Agent": f"undertow-connect/{VERSION}", "Accept": "application/json", **(headers or {})})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(limit + 1)
    if len(data) > limit:
        raise ValueError("The answer was too big.")
    return json.loads(data)


def clean_int(v, lo, hi, default=None):
    if isinstance(v, bool) or not isinstance(v, (int, float)):
        return lo if default is None else default
    return max(lo, min(hi, int(v)))


def board_widgets(b):
    return [w for sc in b["scenes"] for w in sc["widgets"]]


def clean_widgets(lst, seen, used):
    """The widgets of one scene. `seen` (widget ids) and `used` (feeds, a one-item list) are shared by all scenes, so ids are unique and the feed limit is for the whole board."""
    ws = []
    for w in lst[:12]:
        if not isinstance(w, dict) or w.get("type") not in WIDGET_TYPES:
            continue
        wid = re.sub(r"[^a-z0-9]", "", str(w.get("id", "")).lower())[:12] or "w" + secrets.token_hex(3)
        if wid in seen:
            wid += secrets.token_hex(2)
        seen.add(wid)
        x, y = clean_int(w.get("x"), 0, BOARD_COLS - 1), clean_int(w.get("y"), 0, BOARD_ROWS - 1)
        o = w.get("opt") if isinstance(w.get("opt"), dict) else {}
        opt = {}
        if w["type"] == "clock":
            opt = {"seconds": o.get("seconds") is True, "h24": o.get("h24") is True, "date": o.get("date") is not False}
        elif w["type"] == "text":
            opt = {"text": re.sub(r"[\x00-\x1f<>]", "", str(o.get("text", "")))[:200], "size": clean_int(o.get("size"), 1, 3, 2)}
        elif w["type"] == "forecast":
            opt = {"days": clean_int(o.get("days"), 2, 5, 5)}
        elif w["type"] == "photos":
            f = o.get("folder")
            opt = {"folder": f if isinstance(f, str) and f.startswith("/") and "\x00" not in f and len(f) <= 300 else "", "interval": clean_int(o.get("interval"), 3, 300, 15),
                   "fit": "contain" if o.get("fit") == "contain" else "cover", "shuffle": o.get("shuffle") is not False}
        elif w["type"] in ("news", "podcasts"):
            fs = []
            for u in (o.get("feeds") if isinstance(o.get("feeds"), list) else [])[:20]:
                sp = urllib.parse.urlsplit(u.strip()) if isinstance(u, str) else None
                if sp and sp.scheme in ("http", "https") and sp.netloc and len(u.strip()) <= 400 and u.strip() not in fs and not re.search(r"[\x00-\x20<>\"]", u.strip()):
                    fs.append(u.strip())
            fs = fs[:4]
            opt = {"feeds": fs, "count": clean_int(o.get("count"), 1, 8, 5 if w["type"] == "news" else 2)}
        elif w["type"] == "countdown":
            dt = o.get("date")
            try:
                ok = isinstance(dt, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", dt) and datetime.date.fromisoformat(dt)
            except ValueError:
                ok = False
            opt = {"label": re.sub(r"[\x00-\x1f<>]", "", str(o.get("label", "")))[:40], "date": dt if ok else ""}
        elif w["type"] == "ha":
            ids = []
            for e in (o.get("entities") if isinstance(o.get("entities"), list) else [])[:20]:
                if isinstance(e, str) and re.fullmatch(r"[a-z_]+\.[a-z0-9_]{1,80}", e) and e not in ids:
                    ids.append(e)
            opt = {"entities": ids[:6]}
        elif w["type"] == "recent":
            opt = {"count": clean_int(o.get("count"), 3, 8, 5)}
        ws.append({"id": wid, "type": w["type"], "x": x, "y": y, "w": clean_int(w.get("w"), 1, BOARD_COLS - x, 3), "h": clean_int(w.get("h"), 1, BOARD_ROWS - y, 3), "opt": opt})
    # no more than MAX_FEEDS feeds on the whole board
    for w in ws:
        if "feeds" in w["opt"]:
            w["opt"]["feeds"] = w["opt"]["feeds"][: max(0, MAX_FEEDS - used[0])]
            used[0] += len(w["opt"]["feeds"])
    return ws


def clean_board(d, base):
    out = json.loads(json.dumps(base))
    if not isinstance(d, dict):
        return out
    sc = d["scenes"] if isinstance(d.get("scenes"), list) else [{"widgets": d["widgets"]}] if isinstance(d.get("widgets"), list) else None  # a board from before scenes is one scene
    if sc is not None:
        scenes, seen, used, sids = [], set(), [0], set()
        for s in sc[:MAX_SCENES]:
            if not isinstance(s, dict):
                continue
            sid = re.sub(r"[^a-z0-9]", "", str(s.get("id", "")).lower())[:12] or "s" + secrets.token_hex(3)
            if sid in sids:
                sid += secrets.token_hex(2)
            sids.add(sid)
            scenes.append({"id": sid, "name": re.sub(r"[\x00-\x1f<>]", "", str(s.get("name", "")))[:30], "seconds": clean_int(s.get("seconds"), 5, 600, 30), "bg": clean_bg(s.get("bg")),
                           "font": s["font"] if isinstance(s.get("font"), str) and WALL_ID.match(s["font"]) else "",
                           "widgets": clean_widgets(s["widgets"] if isinstance(s.get("widgets"), list) else [], seen, used)})
        out["scenes"] = scenes or [{"id": "s1", "name": "", "seconds": 30, "widgets": []}]
    wc = d.get("weather")
    if isinstance(wc, dict):
        o = out["weather"]
        if wc.get("source") in ("open-meteo", "homeassistant"):
            o["source"] = wc["source"]
        if wc.get("unit") in ("c", "f"):
            o["unit"] = wc["unit"]
        if isinstance(wc.get("place"), str):
            o["place"] = re.sub(r"[\x00-\x1f<>]", "", wc["place"])[:80]
        for k, lim in (("lat", 90), ("lon", 180)):
            v = wc.get(k)
            if isinstance(v, (int, float)) and not isinstance(v, bool) and abs(v) <= lim:
                o[k] = round(float(v), 4)
        if isinstance(wc.get("ha_url"), str):
            u = wc["ha_url"].strip().rstrip("/")[:200]
            sp = urllib.parse.urlsplit(u)
            if u == "" or (sp.scheme in ("http", "https") and sp.netloc):
                o["ha_url"] = u
        if isinstance(wc.get("ha_entity"), str) and (wc["ha_entity"] == "" or re.fullmatch(r"[a-z_]+\.[a-z0-9_]{1,80}", wc["ha_entity"])):
            o["ha_entity"] = wc["ha_entity"]
    return out


WMO = {0: ("clear", "Clear"), 1: ("clear", "Mostly clear"), 2: ("partly", "Partly cloudy"), 3: ("cloudy", "Overcast"), 45: ("fog", "Fog"), 48: ("fog", "Fog"),
       51: ("drizzle", "Light drizzle"), 53: ("drizzle", "Drizzle"), 55: ("drizzle", "Heavy drizzle"), 56: ("drizzle", "Freezing drizzle"), 57: ("drizzle", "Freezing drizzle"),
       61: ("rain", "Light rain"), 63: ("rain", "Rain"), 65: ("rain", "Heavy rain"), 66: ("rain", "Freezing rain"), 67: ("rain", "Freezing rain"),
       71: ("snow", "Light snow"), 73: ("snow", "Snow"), 75: ("snow", "Heavy snow"), 77: ("snow", "Snow grains"),
       80: ("rain", "Showers"), 81: ("rain", "Showers"), 82: ("rain", "Heavy showers"), 85: ("snow", "Snow showers"), 86: ("snow", "Snow showers"),
       95: ("thunder", "Thunderstorm"), 96: ("thunder", "Thunderstorm with hail"), 99: ("thunder", "Thunderstorm with hail")}
HA_COND = {"sunny": ("clear", "Sunny"), "clear-night": ("clear", "Clear"), "partlycloudy": ("partly", "Partly cloudy"), "cloudy": ("cloudy", "Cloudy"), "fog": ("fog", "Fog"),
           "rainy": ("rain", "Rain"), "pouring": ("rain", "Pouring rain"), "snowy": ("snow", "Snow"), "snowy-rainy": ("snow", "Sleet"), "lightning": ("thunder", "Lightning"),
           "lightning-rainy": ("thunder", "Thunderstorm"), "windy": ("cloudy", "Windy"), "windy-variant": ("cloudy", "Windy"), "hail": ("snow", "Hail"), "exceptional": ("cloudy", "Exceptional")}


def geocode(q):
    q = re.sub(r"[\x00-\x1f]", "", str(q)).strip()[:80]
    if len(q) < 2:
        raise ValueError("Type at least two letters of the city.")
    j = http_json("https://geocoding-api.open-meteo.com/v1/search?" + urllib.parse.urlencode({"name": q, "count": 6, "language": "en", "format": "json"}))
    out = []
    for r in j.get("results") or []:
        try:
            out.append({"name": str(r["name"])[:60], "region": str(r.get("admin1") or "")[:60], "country": str(r.get("country") or "")[:60],
                        "lat": round(float(r["latitude"]), 4), "lon": round(float(r["longitude"]), 4)})
        except (KeyError, TypeError, ValueError):
            continue
    return out


def ha_get(url, token, path):
    return http_json(url.rstrip("/") + path, {"Authorization": "Bearer " + token}, timeout=6)


def ha_entities(url, token, everything=False):
    """The weather and temperature entities of a Home Assistant, for the picker."""
    out = []
    for s in ha_get(url, token, "/api/states"):
        eid, a = str(s.get("entity_id", "")), s.get("attributes") or {}
        if everything or eid.startswith("weather.") or (eid.startswith("sensor.") and a.get("device_class") == "temperature"):
            out.append({"id": eid, "name": str(a.get("friendly_name") or eid)[:80], "state": str(s.get("state"))[:30], "unit": str(a.get("unit_of_measurement") or "")[:8]})
        if len(out) >= (400 if everything else 100):
            break
    return sorted(out, key=lambda e: (not e["id"].startswith("weather."), e["name"].lower()))


def to_unit(v, src, dst):
    """A temperature between Celsius ("C") and Fahrenheit ("F")."""
    if src == dst:
        return v
    return v * 9 / 5 + 32 if dst == "F" else (v - 32) * 5 / 9


class Weather:
    """Keeps the latest weather for the board: refreshed in the background (every 10 minutes, a minute after a failure, at once when the settings change)."""
    TTL = 600

    def __init__(self):
        self.lock = threading.Lock()
        self.data, self.sig, self.at, self.busy, self.error = None, None, 0, False, ""

    def get(self, cfg, token):
        sig = json.dumps(cfg, sort_keys=True) + ("t" if token else "")
        with self.lock:
            if sig != self.sig:
                self.data, self.error, self.at = None, "", 0
            stale = sig != self.sig or time.time() - self.at > (60 if self.error else self.TTL)
            if stale and not self.busy:
                self.busy, self.sig = True, sig
                threading.Thread(target=self._fetch, args=(dict(cfg), token, sig), daemon=True).start()
            return {"data": self.data, "error": self.error}

    def _fetch(self, cfg, token, sig):
        data, err = None, ""
        try:
            data = self._ha(cfg, token) if cfg["source"] == "homeassistant" else self._om(cfg)
        except Exception as e:
            err = "Could not get the weather: " + (str(e) or e.__class__.__name__)[:120]
        with self.lock:
            self.busy = False
            if sig == self.sig:
                self.at = time.time()
                if data:
                    self.data, self.error = data, ""
                else:
                    self.error = err or "No weather yet."

    def _om(self, cfg):
        if cfg["lat"] is None or cfg["lon"] is None:
            raise ValueError("No place chosen yet.")
        f = cfg["unit"] == "f"
        j = http_json("https://api.open-meteo.com/v1/forecast?" + urllib.parse.urlencode({
            "latitude": cfg["lat"], "longitude": cfg["lon"], "timezone": "auto", "forecast_days": 5,
            "current": "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
            "daily": "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset",
            "temperature_unit": "fahrenheit" if f else "celsius", "wind_speed_unit": "mph" if f else "kmh"}))
        c, dly = j["current"], j["daily"]
        icon, label = WMO.get(int(c.get("weather_code", 3)), ("cloudy", "Cloudy"))
        days = []
        for i, day in enumerate(dly["time"][:5]):
            ic, lb = WMO.get(int(dly["weather_code"][i]), ("cloudy", "Cloudy"))
            days.append({"date": day, "icon": ic, "label": lb, "hi": round(dly["temperature_2m_max"][i]), "lo": round(dly["temperature_2m_min"][i])})
        return {"place": cfg["place"], "unit": "F" if f else "C", "wind_unit": "mph" if f else "km/h", "temp": round(c["temperature_2m"]), "feels": round(c["apparent_temperature"]),
                "humidity": round(c["relative_humidity_2m"]), "wind": round(c["wind_speed_10m"]), "icon": icon, "label": label, "night": not c.get("is_day", 1),
                "sunrise": str(dly["sunrise"][0])[-5:], "sunset": str(dly["sunset"][0])[-5:], "days": days, "source": "Open-Meteo", "at": int(time.time())}

    def _ha(self, cfg, token):
        if not (cfg["ha_url"] and cfg["ha_entity"] and token):
            raise ValueError("Home Assistant is not set up yet.")
        s = ha_get(cfg["ha_url"], token, "/api/states/" + urllib.parse.quote(cfg["ha_entity"]))
        a, want = s.get("attributes") or {}, "F" if cfg["unit"] == "f" else "C"
        have = "F" if "F" in str(a.get("temperature_unit") or a.get("unit_of_measurement") or "C") else "C"
        out = {"place": cfg["place"] or str(a.get("friendly_name") or "")[:60], "unit": want, "wind_unit": str(a.get("wind_speed_unit") or "km/h")[:8], "feels": None, "wind": None, "humidity": None,
               "days": [], "source": "Home Assistant", "at": int(time.time()), "night": s.get("state") == "clear-night"}
        if cfg["ha_entity"].startswith("weather."):
            t = a.get("temperature")
            out["icon"], out["label"] = HA_COND.get(str(s.get("state")), ("cloudy", str(s.get("state")).replace("-", " ").capitalize()[:30]))
            if isinstance(a.get("humidity"), (int, float)):
                out["humidity"] = round(a["humidity"])
            if isinstance(a.get("wind_speed"), (int, float)):
                out["wind"] = round(a["wind_speed"])
        else:
            t, out["icon"], out["label"] = s.get("state"), "none", ""
        try:
            t = float(t)
        except (TypeError, ValueError):
            raise ValueError("That Home Assistant entity has no temperature right now.")
        out["temp"] = round(to_unit(t, have, want))
        return out


# ---- news and podcast feeds (RSS / Atom)
FEED_LIMIT = 1_500_000
MAX_FEEDS = 8  # across the whole board


def fetch_bytes(url, headers=None, timeout=8, limit=FEED_LIMIT):
    if urllib.parse.urlsplit(url).scheme not in ("http", "https"):
        raise ValueError("Only http and https addresses work.")
    req = urllib.request.Request(url, headers={"User-Agent": f"undertow-connect/{VERSION}", "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*", **(headers or {})})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(limit + 1)
    if len(data) > limit:
        raise ValueError("The feed was too big.")
    return data


def feed_text(s, n=200):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]*>|[\x00-\x1f]", " ", s or "")).strip()[:n]


def feed_ts(s):
    if not s:
        return 0
    try:
        return int(email.utils.parsedate_to_datetime(s.strip()).timestamp())
    except (TypeError, ValueError, IndexError):
        pass
    try:
        return int(datetime.datetime.fromisoformat(s.strip().replace("Z", "+00:00")).timestamp())
    except ValueError:
        return 0


def parse_feed(data, count=12):
    """RSS or Atom bytes -> {"title", "image", "items": [{"title", "source", "ts"}]}. Pages are not trusted: entities are refused, everything is cut to size."""
    if b"<!ENTITY" in data:
        raise ValueError("That feed uses a feature that is not allowed.")
    try:
        root = ET.fromstring(data)
    except ET.ParseError:
        raise ValueError("That address is not a news or podcast feed.")
    ln = lambda e: e.tag.rsplit("}", 1)[-1] if isinstance(e.tag, str) else ""
    kid = lambda e, name: next((c for c in e if ln(c) == name), None)
    txt = lambda e, name: ((kid(e, name).text or "") if kid(e, name) is not None else "")
    chan = kid(root, "channel") if ln(root) == "rss" or kid(root, "channel") is not None else root
    if chan is None or ln(root) not in ("rss", "feed", "RDF"):
        raise ValueError("That address is not a news or podcast feed.")
    title, image = feed_text(txt(chan, "title"), 80), ""
    for c in chan:
        if ln(c) in ("image", "logo", "icon"):
            u = c.get("href") or txt(c, "url") or (c.text or "")
            if u.strip().startswith("https://") and len(u.strip()) <= 400:
                image = u.strip()
                break
    entries = [e for e in (chan if ln(root) != "RDF" else root) if ln(e) in ("item", "entry")]
    items = []
    for e in entries[:60]:
        t = feed_text(txt(e, "title"))
        if not t:
            continue
        src = feed_text(txt(e, "source"), 60)
        if src and t.endswith(" - " + src):  # Google News adds the paper's name to the headline
            t = t[: -len(src) - 3].rstrip()
        items.append({"title": t, "source": src or title, "ts": feed_ts(txt(e, "pubDate") or txt(e, "published") or txt(e, "updated") or txt(e, "date"))})
    items.sort(key=lambda i: -i["ts"])  # newest first (stable: the feed's own order when there are no dates)
    return {"title": title, "image": image, "items": items[:count]}


class Feeds:
    """The latest items of each feed in use, refreshed in the background (15 minutes, 2 minutes after a failure)."""
    TTL, RETRY = 900, 120

    def __init__(self):
        self.lock = threading.Lock()
        self.cache = {}

    def get(self, urls):
        out = {}
        with self.lock:
            for u in list(self.cache):
                if u not in urls:
                    del self.cache[u]
            for u in urls:
                c = self.cache.setdefault(u, {"data": None, "error": "", "at": 0, "busy": False})
                if not c["busy"] and time.time() - c["at"] > (self.RETRY if c["error"] else self.TTL):
                    c["busy"] = True
                    threading.Thread(target=self._fetch, args=(u,), daemon=True).start()
                out[u] = {"data": c["data"], "error": c["error"]}
        return out

    def _fetch(self, url):
        data, err = None, ""
        try:
            data = parse_feed(fetch_bytes(url))
        except Exception as e:
            err = (str(e) or e.__class__.__name__)[:120]
        with self.lock:
            c = self.cache.get(url)
            if c is not None:
                c["busy"], c["at"] = False, time.time()
                if data:
                    c["data"], c["error"] = data, ""
                else:
                    c["error"] = err or "Nothing in that feed."


def podcast_search(q):
    q = re.sub(r"[\x00-\x1f]", "", str(q)).strip()[:80]
    if len(q) < 2:
        raise ValueError("Type at least two letters of the podcast's name.")
    j = http_json("https://itunes.apple.com/search?" + urllib.parse.urlencode({"media": "podcast", "limit": 8, "term": q}))
    out = []
    for r in j.get("results") or []:
        u = r.get("feedUrl")
        if isinstance(u, str) and urllib.parse.urlsplit(u).scheme in ("http", "https") and len(u) <= 400:
            out.append({"name": feed_text(r.get("collectionName"), 80), "author": feed_text(r.get("artistName"), 60), "url": u})
    return out


# ---- photos (a folder on this computer: a USB stick, a phone that shows up as a folder, or any folder)
IMG_TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif", ".webp": "image/webp"}
PHOTO_MAX_BYTES, PHOTO_MAX_FILES, PHOTO_DEPTH = 15_000_000, 2000, 3


def photo_roots():
    """The only places photo folders may be: the home folder and where USB sticks, phones and shares appear. UC_PHOTO_ROOTS (colon separated) replaces the list."""
    env = os.environ.get("UC_PHOTO_ROOTS")
    cand = env.split(":") if env else [os.path.expanduser("~"), "/media", "/run/media", "/mnt", "/srv", f"/run/user/{os.getuid()}/gvfs"]
    return [r for r in (os.path.realpath(c) for c in cand if c) if os.path.isdir(r) and r != os.sep]


def photo_dir(path):
    """The real path of a folder if it is inside an allowed place, else None."""
    if not isinstance(path, str) or not path.startswith("/") or "\x00" in path or len(path) > 300:
        return None
    try:
        rp = os.path.realpath(path)
    except (OSError, ValueError):
        return None
    return rp if os.path.isdir(rp) and any(rp == r or rp.startswith(r + os.sep) for r in photo_roots()) else None


def photo_places(mounts="/proc/mounts"):
    """Where photos usually are: home folders with pictures, mounted USB sticks and cards, and phones the desktop has mounted."""
    out, home = [], os.path.expanduser("~")
    for sub in ("Pictures", "Photos"):
        if os.path.isdir(os.path.join(home, sub)):
            out.append({"name": sub, "path": os.path.join(home, sub), "kind": "folder"})
    out.append({"name": "Home folder", "path": home, "kind": "folder"})
    try:
        with open(mounts) as f:
            for line in f:
                p = line.split()
                if len(p) > 1:
                    mp = p[1].replace("\\040", " ")
                    if mp.startswith(("/media/", "/run/media/", "/mnt/")) and mp.count("/") >= 2 and os.path.isdir(mp):
                        out.append({"name": os.path.basename(mp), "path": mp, "kind": "usb"})
    except OSError:
        pass
    try:
        g = f"/run/user/{os.getuid()}/gvfs"
        for n in sorted(os.listdir(g)):
            out.append({"name": n.split(":")[0] + " " + n.split("=")[-1][:30], "path": os.path.join(g, n), "kind": "phone"})
    except OSError:
        pass
    seen, uniq = set(), []
    for p in out:
        if p["path"] not in seen:
            seen.add(p["path"])
            uniq.append(p)
    return uniq


def browse_folder(path):
    rp = photo_dir(path)
    if not rp:
        raise ValueError("That folder is not available here.")
    dirs, imgs = [], 0
    try:
        for e in sorted(os.scandir(rp), key=lambda e: e.name.lower()):
            if e.name.startswith("."):
                continue
            if e.is_dir(follow_symlinks=False) and len(dirs) < 200:
                dirs.append(e.name)
            elif os.path.splitext(e.name)[1].lower() in IMG_TYPES:
                imgs += 1
    except OSError as e:
        raise ValueError("Could not open that folder: " + (e.strerror or "error"))
    parent = os.path.dirname(rp)
    return {"path": rp, "parent": parent if photo_dir(parent) else None, "dirs": dirs, "images": imgs}


def scan_photos(root):
    """Picture files below a folder (not following links), as relative paths, at most PHOTO_MAX_FILES, three levels deep."""
    out = []

    def walk(d, depth):
        try:
            entries = sorted(os.scandir(d), key=lambda e: e.name.lower())
        except OSError:
            return
        for e in entries:
            if len(out) >= PHOTO_MAX_FILES:
                return
            if e.name.startswith("."):
                continue
            try:
                if e.is_dir(follow_symlinks=False):
                    if depth < PHOTO_DEPTH:
                        walk(e.path, depth + 1)
                elif e.is_file(follow_symlinks=False) and os.path.splitext(e.name)[1].lower() in IMG_TYPES and 0 < e.stat().st_size <= PHOTO_MAX_BYTES:
                    out.append(os.path.relpath(e.path, root).replace(os.sep, "/"))
            except OSError:
                continue

    walk(root, 1)
    return out


class Photos:
    """The picture list of each folder in use (looked at again every minute, so a stick plugged in later shows up)."""
    TTL = 60

    def __init__(self):
        self.lock = threading.Lock()
        self.cache = {}

    def get(self, folder):
        rp = photo_dir(folder)
        if not rp:
            return {"root": None, "names": [], "rev": "", "error": "The folder is not there (is the USB stick plugged in?)." if folder else "No folder chosen yet."}
        with self.lock:
            c = self.cache.get(rp)
            if c and time.time() - c["at"] < self.TTL:
                return c["v"]
        names = scan_photos(rp)
        v = {"root": rp, "names": names, "rev": hashlib.md5("\n".join(names).encode()).hexdigest()[:8], "error": "" if names else "No pictures in that folder."}
        with self.lock:
            self.cache = {k: x for k, x in self.cache.items() if time.time() - x["at"] < 600}
            self.cache[rp] = {"at": time.time(), "v": v}
        return v

    def file(self, folder, name):
        """The bytes and type of one listed picture, or None. The name must be in the list: a path is never built from what the page sends."""
        v = self.get(folder)
        if not v["root"] or name not in set(v["names"]):
            return None
        full = os.path.realpath(os.path.join(v["root"], *name.split("/")))
        if not full.startswith(v["root"] + os.sep):
            return None
        try:
            if os.path.getsize(full) > PHOTO_MAX_BYTES:
                return None
            with open(full, "rb") as f:
                return f.read(PHOTO_MAX_BYTES + 1), IMG_TYPES[os.path.splitext(full)[1].lower()]
        except (OSError, KeyError):
            return None


# ---- sun and moon (worked out here, no network), Pi status, Home Assistant tiles, recently played
def sun_info(lat, lon, now=None):
    """Sunrise, sunset and the moon for today, in this computer's local time. lat/lon in degrees. Sunrise equation; the moon from the mean cycle (good to about a day)."""
    import math
    now = now if now is not None else time.time()
    lt = time.localtime(now)
    noon = time.mktime((lt.tm_year, lt.tm_mon, lt.tm_mday, 12, 0, 0, 0, 0, -1))
    jd = noon / 86400 + 2440587.5
    n = math.ceil(jd - 2451545.0 + 0.0008)
    js = n - lon / 360
    m = (357.5291 + 0.98560028 * js) % 360
    mr = math.radians(m)
    c = 1.9148 * math.sin(mr) + 0.02 * math.sin(2 * mr) + 0.0003 * math.sin(3 * mr)
    lam = math.radians((m + c + 180 + 102.9372) % 360)
    jt = 2451545.0 + js + 0.0053 * math.sin(mr) - 0.0069 * math.sin(2 * lam)
    sd = math.sin(lam) * math.sin(math.radians(23.4397))
    cd = math.cos(math.asin(sd))
    x = (math.sin(math.radians(-0.833)) - math.sin(math.radians(lat)) * sd) / (math.cos(math.radians(lat)) * cd)
    out = {"sunrise": None, "sunset": None, "daylight": None}
    if abs(x) <= 1:
        w = math.degrees(math.acos(x)) / 360
        up, down = (jt - w - 2440587.5) * 86400, (jt + w - 2440587.5) * 86400
        out = {"sunrise": time.strftime("%H:%M", time.localtime(up)), "sunset": time.strftime("%H:%M", time.localtime(down)), "daylight": int((down - up) / 60)}
    else:
        out["polar"] = "day" if x < -1 else "night"
    phase = ((now / 86400 + 2440587.5 - 2451550.26) % 29.530588853) / 29.530588853
    names = ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"]
    out["moon"] = {"phase": round(phase, 3), "name": names[int(phase * 8 + 0.5) % 8], "lit": round((1 - math.cos(2 * math.pi * phase)) / 2 * 100)}
    return out


def status_info():
    """What a Raspberry Pi owner wants to glance at. Every part is optional: a computer without it just leaves it out."""
    out = {}
    try:
        with open("/sys/class/thermal/thermal_zone0/temp") as f:
            out["temp"] = round(int(f.read().strip()) / 1000, 1)
    except (OSError, ValueError):
        pass
    try:
        out["load"] = round(os.getloadavg()[0], 2)
        out["cpus"] = os.cpu_count() or 1
    except OSError:
        pass
    try:
        with open("/proc/meminfo") as f:
            mi = {l.split(":")[0]: int(l.split()[1]) for l in f if ":" in l and l.split()[1:2]}
        out["mem"] = round(100 * (1 - mi["MemAvailable"] / mi["MemTotal"]))
    except (OSError, ValueError, KeyError, ZeroDivisionError):
        pass
    try:
        with open("/proc/uptime") as f:
            out["uptime"] = int(float(f.read().split()[0]))
    except (OSError, ValueError, IndexError):
        pass
    try:
        du = shutil.disk_usage("/")
        out["disk"] = round(100 * du.used / du.total)
    except OSError:
        pass
    try:  # the address other computers use to reach this one (nothing is sent)
        so = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        so.connect(("10.255.255.255", 1))
        out["ip"] = so.getsockname()[0]
        so.close()
    except OSError:
        pass
    return out


class HaStates:
    """The state of a few Home Assistant entities, looked at again every 30 seconds while they are on screen."""
    TTL = 30

    def __init__(self):
        self.lock = threading.Lock()
        self.cache, self.sig, self.busy = {}, None, False

    def get(self, url, token, ids):
        if not (url and token and ids):
            return {"tiles": {}, "error": "Set the Home Assistant address and token on the Board tab, under Weather." if ids else ""}
        sig = (url, token)
        with self.lock:
            if sig != self.sig:
                self.cache, self.sig = {}, sig
            for k in list(self.cache):
                if k not in ids:
                    del self.cache[k]
            todo = [i for i in ids if time.time() - self.cache.get(i, {}).get("at", 0) > self.TTL]
            if todo and not self.busy:
                self.busy = True
                threading.Thread(target=self._fetch, args=(url, token, todo, sig), daemon=True).start()
            tiles = {i: {k: v for k, v in self.cache[i].items() if k != "at"} for i in ids if i in self.cache}
        return {"tiles": tiles, "error": ""}

    def _fetch(self, url, token, ids, sig):
        got = {}
        for i in ids:
            try:
                s = ha_get(url, token, "/api/states/" + urllib.parse.quote(i))
                a = s.get("attributes") or {}
                got[i] = {"name": feed_text(a.get("friendly_name") or i, 40), "state": feed_text(str(s.get("state")), 30), "unit": feed_text(a.get("unit_of_measurement"), 8), "at": time.time()}
            except Exception as e:
                got[i] = {"name": i, "state": "unavailable", "unit": "", "error": (str(e) or e.__class__.__name__)[:60], "at": time.time()}
        with self.lock:
            self.busy = False
            if sig == self.sig:
                self.cache.update(got)


class Recent:
    """The songs played lately (this receiver only remembers them in memory), newest first."""

    def __init__(self, player):
        self.player, self.items, self.last = player, collections.deque(maxlen=12), None

    def look(self):
        a = self.player.about()
        key = (a["title"], a["artist"]) if a["has_track"] else None
        if key and key != self.last:
            self.items.appendleft({"title": feed_text(a["title"], 120), "artist": feed_text(a["artist"], 80), "ts": int(time.time())})
        self.last = key  # None while nothing plays, so the same song played again later counts again

    def list(self, n):
        return list(self.items)[:n]


# ---------------------------------------------------------------------------------------------------------------- wallpapers (pictures for the TV page, kept on this receiver)
WALL_TYPES = {"jpg": "image/jpeg", "png": "image/png", "webp": "image/webp"}
WALL_MAX_BYTES, WALL_MAX_COUNT = 8_000_000, 24


def sniff_image(data):
    """The picture type from its first bytes (never from the name or the header the browser sent). SVG is left out on purpose: it can carry scripts."""
    if data[:3] == b"\xff\xd8\xff":
        return "jpg"
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    return None


class Wallpapers:
    def __init__(self, folder=None):
        self.dir = folder or WALL_DIR
        self.lock = threading.Lock()

    def list(self):
        out = []
        try:
            names = sorted(os.listdir(self.dir), key=lambda n: os.path.getmtime(os.path.join(self.dir, n)))
        except OSError:
            return out
        for n in names:
            i, _, ext = n.partition(".")
            if WALL_ID.match(i) and ext in WALL_TYPES:
                out.append({"id": i, "size": os.path.getsize(os.path.join(self.dir, n))})
        return out

    def add(self, data):
        ext = sniff_image(data[:16])
        if not ext:
            raise ValueError("Only JPEG, PNG and WebP pictures work.")
        if len(data) > WALL_MAX_BYTES:
            raise ValueError(f"That picture is too big (the limit is {WALL_MAX_BYTES // 1_000_000} MB). Shrink it to about 1920 pixels wide first.")
        with self.lock:
            if len(self.list()) >= WALL_MAX_COUNT:
                raise ValueError(f"You can keep {WALL_MAX_COUNT} wallpapers. Delete one first.")
            os.makedirs(self.dir, mode=0o700, exist_ok=True)
            wid = secrets.token_hex(6)
            path = os.path.join(self.dir, f"{wid}.{ext}")
            fd = os.open(path + ".tmp", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
            with os.fdopen(fd, "wb") as f:
                f.write(data)
            os.replace(path + ".tmp", path)
        return wid

    def file(self, wid):
        """(bytes, content type) of one wallpaper, or None."""
        if not WALL_ID.match(str(wid)):
            return None
        for ext, ctype in WALL_TYPES.items():
            try:
                with open(os.path.join(self.dir, f"{wid}.{ext}"), "rb") as f:
                    return f.read(), ctype
            except OSError:
                pass
        return None

    def delete(self, wid):
        if not WALL_ID.match(str(wid)):
            return False
        gone = False
        for ext in WALL_TYPES:
            try:
                os.remove(os.path.join(self.dir, f"{wid}.{ext}"))
                gone = True
            except OSError:
                pass
        return gone


# ---------------------------------------------------------------------------------------------------------------- fonts (uploaded for the TV page; .ttc/.otc collections are split into single fonts, browsers cannot load a collection)
FONT_TYPES = {"ttf": "font/ttf", "otf": "font/otf", "woff2": "font/woff2"}
FONT_MAX_BYTES, FONT_MAX_COUNT, FONT_MAX_FACES = 24_000_000, 24, 12
SFNT_MAGIC = {b"\x00\x01\x00\x00": "ttf", b"true": "ttf", b"OTTO": "otf"}


def sfnt_tables(data, off=0):
    """The table directory of the font that starts at `off`: [(tag, offset, length)]. Every table must lie inside the file."""
    if off < 0 or off + 12 > len(data):
        raise ValueError("That font file is damaged.")
    n = int.from_bytes(data[off + 4:off + 6], "big")
    if not 1 <= n <= 64 or off + 12 + 16 * n > len(data):
        raise ValueError("That font file is damaged.")
    out = []
    for i in range(n):
        e = off + 12 + 16 * i
        tag, o, ln = data[e:e + 4], int.from_bytes(data[e + 8:e + 12], "big"), int.from_bytes(data[e + 12:e + 16], "big")
        if o + ln > len(data):
            raise ValueError("That font file is damaged.")
        out.append((tag, o, ln))
    return out


def font_name(data, tables):
    """The font's own name (full name, else family and style) from its name table, or ''."""
    t = next(((o, ln) for tag, o, ln in tables if tag == b"name"), None)
    if not t or t[1] < 6:
        return ""
    o, ln = t
    count, base = int.from_bytes(data[o + 2:o + 4], "big"), int.from_bytes(data[o + 4:o + 6], "big")
    found = {}
    for i in range(min(count, 400)):
        r = o + 6 + 12 * i
        if r + 12 > o + ln:
            break
        plat, _enc, _lang, nid, size, so = (int.from_bytes(data[r + k:r + k + 2], "big") for k in range(0, 12, 2))
        if nid not in (1, 2, 4) or plat not in (1, 3) or base + so + size > ln:
            continue
        raw = data[o + base + so:o + base + so + size]
        txt = raw.decode("utf-16-be", "ignore") if plat == 3 else raw.decode("latin-1")
        found.setdefault((nid, plat), txt)
    pick = found.get((4, 3)) or found.get((4, 1)) or " ".join(x for x in (found.get((1, 3)) or found.get((1, 1)), found.get((2, 3)) or found.get((2, 1))) if x)
    return re.sub(r"[\x00-\x1f<>]", "", pick or "").strip()[:60]


def sfnt_sum(b):
    b = b + b"\0" * (-len(b) % 4)
    return sum(int.from_bytes(b[i:i + 4], "big") for i in range(0, len(b), 4)) & 0xFFFFFFFF if len(b) < 64 else sum(struct.unpack(">%dI" % (len(b) // 4), b)) & 0xFFFFFFFF


def sfnt_build(data, off, tables):
    """One standalone font out of a collection: its tables are copied next to each other, with fresh offsets and checksums. The signature table (DSIG) is left out, it would no longer match."""
    tabs = sorted((t for t in tables if t[0] != b"DSIG"), key=lambda t: t[0])
    n = len(tabs)
    sel = n.bit_length() - 1
    head = data[off:off + 4] + n.to_bytes(2, "big") + ((16 << sel)).to_bytes(2, "big") + sel.to_bytes(2, "big") + (16 * n - (16 << sel)).to_bytes(2, "big")
    pos, dirs, body, head_at = 12 + 16 * n, b"", b"", None
    for tag, o, ln in tabs:
        tb = bytearray(data[o:o + ln])
        if tag == b"head" and ln >= 12:
            tb[8:12] = b"\0\0\0\0"
            head_at = pos + len(body)
        dirs += tag + sfnt_sum(bytes(tb)).to_bytes(4, "big") + (pos + len(body)).to_bytes(4, "big") + ln.to_bytes(4, "big")
        body += bytes(tb) + b"\0" * (-ln % 4)
    out = bytearray(head + dirs + body)
    if head_at is not None:
        out[head_at + 8:head_at + 12] = ((0xB1B0AFBA - sfnt_sum(bytes(out))) & 0xFFFFFFFF).to_bytes(4, "big")
    return bytes(out)


def split_font(data):
    """What an uploaded font file holds: [(extension, bytes, name)]. A collection (.ttc/.otc) gives one entry per font in it. The type comes from the first bytes, never from the file's name."""
    if len(data) < 16:
        raise ValueError("That is not a font file.")
    magic = data[:4]
    if magic == b"ttcf":
        n = int.from_bytes(data[8:12], "big")
        if not 1 <= n <= 256 or 12 + 4 * n > len(data):
            raise ValueError("That font collection is damaged.")
        out = []
        for i in range(min(n, FONT_MAX_FACES)):
            off = int.from_bytes(data[12 + 4 * i:16 + 4 * i], "big")
            if data[off:off + 4] not in SFNT_MAGIC:
                raise ValueError("That font collection is damaged.")
            tabs = sfnt_tables(data, off)
            out.append((SFNT_MAGIC[data[off:off + 4]], sfnt_build(data, off, tabs), font_name(data, tabs)))
        return out
    if magic in SFNT_MAGIC:
        tabs = sfnt_tables(data)
        return [(SFNT_MAGIC[magic], data, font_name(data, tabs))]
    if magic == b"wOF2":
        if int.from_bytes(data[8:12], "big") != len(data):
            raise ValueError("That font file is damaged.")
        return [("woff2", data, "")]
    raise ValueError("Only TTF, OTF, WOFF2 and TTC/OTC fonts work.")


class Fonts:
    def __init__(self, folder=None):
        self.dir = folder or FONT_DIR
        self.lock = threading.Lock()

    def list(self):
        out = []
        try:
            names = sorted(os.listdir(self.dir), key=lambda n: os.path.getmtime(os.path.join(self.dir, n)))
        except OSError:
            return out
        for n in names:
            i, _, ext = n.partition(".")
            if WALL_ID.match(i) and ext in FONT_TYPES:
                try:
                    with open(os.path.join(self.dir, i + ".txt"), encoding="utf-8") as f:
                        label = f.read(80)
                except OSError:
                    label = ""
                out.append({"id": i, "name": label or "Font", "ext": ext, "size": os.path.getsize(os.path.join(self.dir, n))})
        return out

    def add(self, data, label=""):
        faces = split_font(data)
        label = re.sub(r"[\x00-\x1f<>]", "", label or "").strip()[:60]
        with self.lock:
            if len(self.list()) + len(faces) > FONT_MAX_COUNT:
                raise ValueError(f"You can keep {FONT_MAX_COUNT} fonts. Delete some first.")
            os.makedirs(self.dir, mode=0o700, exist_ok=True)
            ids = []
            for ext, blob, name in faces:
                fid = secrets.token_hex(6)
                path = os.path.join(self.dir, f"{fid}.{ext}")
                fd = os.open(path + ".tmp", os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
                with os.fdopen(fd, "wb") as f:
                    f.write(blob)
                os.replace(path + ".tmp", path)
                fd = os.open(os.path.join(self.dir, fid + ".txt"), os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
                with os.fdopen(fd, "w", encoding="utf-8") as f:
                    f.write(name or label or "Font")
                ids.append(fid)
        return ids

    def file(self, fid):
        if not WALL_ID.match(str(fid)):
            return None
        for ext, ctype in FONT_TYPES.items():
            try:
                with open(os.path.join(self.dir, f"{fid}.{ext}"), "rb") as f:
                    return f.read(), ctype
            except OSError:
                pass
        return None

    def delete(self, fid):
        if not WALL_ID.match(str(fid)):
            return False
        gone = False
        for ext in (*FONT_TYPES, "txt"):
            try:
                os.remove(os.path.join(self.dir, f"{fid}.{ext}"))
                gone = gone or ext != "txt"
            except OSError:
                pass
        return gone


def ui_build():
    """A short id of the page files this receiver serves. A page remembers the one it was loaded with and tells you to refresh when it changes."""
    h = hashlib.sha1(VERSION.encode())
    for name in UI_FILES:
        p = find_ui(name)
        if p:
            try:
                st = os.stat(p)
                key = (p, st.st_mtime_ns, st.st_size)
                if key not in UI_HASHES:
                    with open(p, "rb") as f:
                        UI_HASHES[key] = hashlib.sha1(f.read()).hexdigest()
                h.update(name.encode() + UI_HASHES[key].encode())
            except OSError:
                pass
    return h.hexdigest()[:10]


UI_HASHES = {}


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
    d["board"] = clean_board(d.get("board"), BOARD_DEFAULTS)
    if not isinstance(d.get("ha_token"), str):
        d["ha_token"] = ""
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
        self.weather = Weather()
        self.walls = Wallpapers()
        self.fonts = Fonts()
        self.cover_cache = ("", b"", "")
        self.feeds = Feeds()
        self.photos = Photos()
        self.hastates = HaStates()
        self.recent = Recent(ctx["player"])
        self.status_at, self.status = 0, {}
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
        threading.Thread(target=self._watch_recent, daemon=True).start()

    def _watch_recent(self):
        while True:
            try:
                self.recent.look()
            except Exception:
                pass
            time.sleep(2)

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
        if "Cache-Control" not in (extra or {}):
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
        if method == "GET" and path.startswith("/api/wallpaper/"):
            if not (is_owner or is_display):
                self.fail(ip)
                return self.reply(h, 401, {"error": "Key needed."})
            got = self.walls.file(path[len("/api/wallpaper/"):])
            if not got:
                return self.reply(h, 404, {"error": "Not found."})
            return self.reply(h, 200, got[0], got[1], extra={"Cache-Control": "private, max-age=31536000, immutable"})  # the name is random and never reused
        if method == "GET" and path.startswith("/api/font/"):
            if not (is_owner or is_display):
                self.fail(ip)
                return self.reply(h, 401, {"error": "Key needed."})
            got = self.fonts.file(path[len("/api/font/"):])
            if not got:
                return self.reply(h, 404, {"error": "Not found."})
            return self.reply(h, 200, got[0], got[1], extra={"Cache-Control": "private, max-age=31536000, immutable"})
        if method == "GET" and path == "/api/cover":
            if not (is_owner or is_display):
                self.fail(ip)
                return self.reply(h, 401, {"error": "Key needed."})
            got = self.cover_picture()
            if not got:
                return self.reply(h, 404, {"error": "No cover."})
            return self.reply(h, 200, got[0], got[1], extra={"Cache-Control": "private, max-age=600"})
        if method == "GET" and path in ("/api/photolist", "/api/photo"):
            if not (is_owner or is_display):
                self.fail(ip)
                return self.reply(h, 401, {"error": "Key needed."})
            wid = (qs.get("w") or [""])[0]
            folder = next((w["opt"]["folder"] for w in board_widgets(st["board"]) if w["id"] == wid and w["type"] == "photos"), None)
            if folder is None:
                return self.reply(h, 404, {"error": "Not found."})
            if path == "/api/photolist":
                v = self.photos.get(folder)
                return self.reply(h, 200, {"names": v["names"], "rev": v["rev"]})
            got = self.photos.file(folder, (qs.get("f") or [""])[0])
            if not got:
                return self.reply(h, 404, {"error": "Not found."})
            return self.reply(h, 200, got[0], got[1], extra={"Cache-Control": "private, max-age=3600"})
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
        if method == "POST" and path == "/api/font":  # the font file itself is the body (not JSON); ?name= is the file's name, used when the font has none of its own
            try:
                n = int(h.headers.get("Content-Length") or 0)
            except ValueError:
                n = -1
            if n <= 0 or n > FONT_MAX_BYTES:
                return self.reply(h, 413, {"error": f"Fonts can be up to {FONT_MAX_BYTES // 1_000_000} MB."})
            try:
                ids = self.fonts.add(h.rfile.read(n), os.path.splitext((qs.get("name") or [""])[0])[0])
            except ValueError as e:
                return self.reply(h, 400, {"error": str(e)})
            return self.reply(h, 200, {"ids": ids, "fonts": self.fonts.list()})
        if method == "POST" and path == "/api/wallpaper":  # the picture itself is the body (not JSON)
            try:
                n = int(h.headers.get("Content-Length") or 0)
            except ValueError:
                n = -1
            if n <= 0 or n > WALL_MAX_BYTES:
                return self.reply(h, 413, {"error": f"Pictures can be up to {WALL_MAX_BYTES // 1_000_000} MB. Shrink it to about 1920 pixels wide first."})
            try:
                wid = self.walls.add(h.rfile.read(n))
            except ValueError as e:
                return self.reply(h, 400, {"error": str(e)})
            return self.reply(h, 200, {"id": wid, "walls": self.walls.list()})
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

    def cover_picture(self):
        """The cover of the song now playing, fetched here and served from this address, so the TV page may read its pixels to pick colours. Only that one address is ever fetched."""
        url = self.ctx["player"].about().get("cover") or ""
        if not url:
            return None
        if self.cover_cache[0] == url:
            return self.cover_cache[1], self.cover_cache[2]
        try:
            req = urllib.request.Request(url, headers={"User-Agent": f"undertow-connect/{VERSION}"})
            with urllib.request.urlopen(req, timeout=8) as r:
                data = r.read(3_000_001)
        except (OSError, ValueError):
            return None
        ext = sniff_image(data[:16])
        if not ext or len(data) > 3_000_000:
            return None
        self.cover_cache = (url, data, WALL_TYPES[ext])
        return data, WALL_TYPES[ext]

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
        out = {"device": self.ctx["dev"]["name"], "build": ui_build(), "tv": t, "now": {k: a[k] for k in ("title", "artist", "album", "cover", "playing", "pos", "dur", "has_track")}}
        if t["board_always"] or (t["idle"] == "board" and not a["has_track"]):  # the board is only sent (and the weather only fetched) while it is on screen
            b = self.settings["board"]
            allw = board_widgets(b)
            out["board"] = {"scenes": [{**sc, "widgets": [{**w, "opt": {k: v for k, v in w["opt"].items() if k != "folder"}} for w in sc["widgets"]]} for sc in b["scenes"]]}  # the page never learns where a folder is
            has = lambda *types: any(w["type"] in types for w in allw)
            token, wc = self.settings.get("ha_token", ""), b["weather"]
            if has("weather", "forecast"):
                out["weather"] = self.weather.get(wc, token)
            urls = [u for w in allw for u in w["opt"].get("feeds", [])]
            if urls:
                out["feeds"] = self.feeds.get(list(dict.fromkeys(urls)))
            ph = {w["id"]: self.photos.get(w["opt"]["folder"]) for w in allw if w["type"] == "photos"}
            if ph:
                out["photos"] = {k: {"count": len(v["names"]), "rev": v["rev"], "error": v["error"]} for k, v in ph.items()}
            if has("sun"):
                out["sun"] = sun_info(wc["lat"], wc["lon"]) if wc["lat"] is not None and wc["lon"] is not None else {"error": "Choose a place under Weather on the Board tab."}
            if has("status"):
                if time.time() - self.status_at > 5:
                    self.status, self.status_at = status_info(), time.time()
                out["status"] = {**self.status, "name": self.ctx["dev"]["name"]}
            ids = list(dict.fromkeys(e for w in allw if w["type"] == "ha" for e in w["opt"]["entities"]))
            if ids:
                out["ha"] = self.hastates.get(wc["ha_url"], token, ids)
            n = max([w["opt"]["count"] for w in allw if w["type"] == "recent"] or [0])
            if n:
                out["recent"] = self.recent.list(n)
        return out

    def api(self, method, path, body):
        pl, cmds, dev = self.ctx["player"], self.ctx["cmds"], self.ctx["dev"]
        if method == "GET" and path == "/api/state":
            return 200, {"device": dev["name"], "server": dev["server"], "version": VERSION, "build": ui_build(), "termux": is_termux(), "walls": self.walls.list(), "fonts": self.fonts.list(), "now": pl.about(), "ssh": ssh_info(), "job": self.bt.snapshot(),
                         "dlna": self.ctx["dlna"].status() if self.ctx.get("dlna") else None, "tv": self.settings["tv"], "sync": {"delay_ms": pl.delay_ms, "clock": pl.clock.info() if pl.clock else None}, "player_ok": bool(read_commands().get("play") or default_play())}
        if method == "GET" and path == "/api/bluetooth":
            return 200, {**bt_list(), "job": self.bt.snapshot()}
        if method == "GET" and path == "/api/audio":
            return 200, audio_outputs()
        if method == "GET" and path == "/api/dlna":
            return 200, self.ctx["dlna"].status() if self.ctx.get("dlna") else {"on": False}
        if method == "GET" and path == "/api/board":
            return 200, {"board": self.settings["board"], "ha_token_set": bool(self.settings.get("ha_token"))}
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
        if path == "/api/board":
            self.settings["board"] = clean_board(body.get("board"), self.settings["board"])
            if isinstance(body.get("ha_token"), str):  # kept here only: never sent to a page again
                self.settings["ha_token"] = body["ha_token"].strip()[:600]
            save_web(self.settings)
            return 200, {"board": self.settings["board"], "ha_token_set": bool(self.settings.get("ha_token"))}
        if path == "/api/wallpaper/delete":
            wid = str(body.get("id", ""))
            if not self.walls.delete(wid):
                return 404, {"error": "Not found."}
            t = self.settings["tv"]  # nothing may keep pointing at it
            for k in ("wall_idle", "wall_cover"):
                if t[k] == wid:
                    t[k] = ""
            for sc in self.settings["board"]["scenes"]:
                if sc["bg"]["wall"] == wid:
                    sc["bg"]["wall"] = ""
            save_web(self.settings)
            return 200, {"walls": self.walls.list(), "tv": t, "board": self.settings["board"]}
        if path == "/api/font/delete":
            fid = str(body.get("id", ""))
            if not self.fonts.delete(fid):
                return 404, {"error": "Not found."}
            t = self.settings["tv"]
            for k in ("font", "font_clock"):
                if t[k] == fid:
                    t[k] = ""
            for sc in self.settings["board"]["scenes"]:
                if sc["font"] == fid:
                    sc["font"] = ""
            save_web(self.settings)
            return 200, {"fonts": self.fonts.list(), "tv": t, "board": self.settings["board"]}
        if path == "/api/geocode":
            try:
                return 200, {"results": geocode(body.get("q"))}
            except (ValueError, OSError) as e:
                return 400, {"error": str(e) or "Could not look that up."}
        if path == "/api/folders":
            try:
                return 200, {"places": photo_places(), **(browse_folder(body["path"]) if body.get("path") else {})}
            except ValueError as e:
                return 400, {"error": str(e)}
        if path == "/api/feed/test":
            u = body.get("url")
            if not isinstance(u, str) or urllib.parse.urlsplit(u.strip()).scheme not in ("http", "https") or len(u) > 400:
                return 400, {"error": "Enter a web address that starts with http:// or https://."}
            try:
                f = parse_feed(fetch_bytes(u.strip()), 3)
                return 200, {"url": u.strip(), "title": f["title"], "items": [i["title"] for i in f["items"]]}
            except urllib.error.HTTPError as e:
                return 400, {"error": "That address answered with an error (%d)." % e.code}
            except (OSError, ValueError) as e:
                return 400, {"error": (str(e) or "Could not read that address.")[:120]}
        if path == "/api/podcast/search":
            try:
                return 200, {"results": podcast_search(body.get("q"))}
            except (ValueError, OSError) as e:
                return 400, {"error": str(e) or "Could not look that up."}
        if path == "/api/ha/entities":
            url = clean_board({"weather": {"ha_url": body.get("url")}}, BOARD_DEFAULTS)["weather"]["ha_url"] or self.settings["board"]["weather"]["ha_url"]
            token = body["token"] if isinstance(body.get("token"), str) and body["token"].strip() else self.settings.get("ha_token", "")
            if not url or not token:
                return 400, {"error": "Enter the Home Assistant address and a token first."}
            try:
                return 200, {"entities": ha_entities(url, token.strip(), body.get("all") is True)}
            except urllib.error.HTTPError as e:
                return 400, {"error": "Home Assistant said no (%d). Check the token." % e.code if e.code in (401, 403) else "Home Assistant answered with an error (%d)." % e.code}
            except (OSError, ValueError) as e:
                return 400, {"error": "Could not reach Home Assistant: " + (str(e) or e.__class__.__name__)[:100]}
        if path == "/api/dlna":
            ctl = self.ctx.get("dlna")
            if not ctl:
                return 400, {"error": "DLNA is not available."}
            on = bool(body.get("on"))
            try:
                ctl.set(on)
            except OSError as e:
                return 400, {"error": f"Could not start DLNA: {e}"}
            self.settings["dlna"] = on
            save_web(self.settings)
            return 200, ctl.status()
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
SERVER_ACTIONS = ("play", "pause", "resume", "seek", "volume", "stop", "skip")  # all the Undertow server may ask for; the others (play_url, dlna_stop) are this program's own


def server_command_ok(c):
    return isinstance(c, dict) and c.get("action") in SERVER_ACTIONS


def run(dev, web_opts=None, dlna_opts=None):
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
                    if server_command_ok(c):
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
    dlna = DlnaControl(player, cmds, dev, (dlna_opts or {}).get("port") or DLNA_PORT)
    if web_opts is not None:
        try:
            web = Web({"player": player, "cmds": cmds, "dev": dev, "dlna": dlna}, web_opts["host"], web_opts["port"])
            web.start()
            player.delay_ms = int(web.settings.get("delay_ms", 0))
            threading.Thread(target=fetch_ui, args=(dev["server"], True), daemon=True).start()
            threading.Thread(target=restore_audio, args=(web.settings.get("audio"), stop), daemon=True).start()
            owner, tv = web_address(web.settings, web.port, web_opts.get("show"))
            print(f"\n  Control page:  {owner}\n  TV page:       {tv}\n  (The keys in the addresses keep strangers on your network out. Keep them private.)\n", flush=True)
        except OSError as e:
            log(f"could not start the web page on port {web_opts['port']}: {e}. The receiver works without it; pick another port with --web-port.")
    saved_on = bool((web.settings if web else load_web()).get("dlna"))
    flag = (dlna_opts or {}).get("on")
    if flag is True or (flag is None and saved_on):
        try:
            dlna.set(True)
        except OSError as e:
            log(f"could not start DLNA on port {dlna.port}: {e}. Pick another port with --dlna-port.")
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
                    if c.get("action") in ("play", "play_url") and not session:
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
        dlna.stop()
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
    ap.add_argument("--dlna", action="store_true", help="also be a DLNA/UPnP speaker, so foobar2000, BubbleUPnP, VLC and similar can play to it (or use the switch on the control page)")
    ap.add_argument("--no-dlna", action="store_true", help="keep DLNA off for this run even if the control page turned it on")
    ap.add_argument("--dlna-port", type=int, default=DLNA_PORT, help=f"port of the DLNA description and control address (default {DLNA_PORT})")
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
    run(dev, None if a.no_web else {"host": a.web_host, "port": a.web_port}, {"on": True if a.dlna else (False if a.no_dlna else None), "port": a.dlna_port})


if __name__ == "__main__":
    main()
