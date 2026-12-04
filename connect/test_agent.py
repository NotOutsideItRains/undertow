"""Tests for the Undertow Connect receiver (agent.py): the player's bookkeeping, and that what the server says never runs as a command.
Run from the repository root:  python3 -m unittest discover -s connect -v
No network, no sound: the "player" is a few shell commands."""
import http.client
import importlib.util
import json
import os
import shutil
import stat
import tempfile
import time
import unittest
from queue import Queue

HERE = os.path.dirname(os.path.abspath(__file__))
SERVER = "http://srv.test"
URL = SERVER + "/__off/connect/audio/123?d=abc&q=HI_RES&e=1&s=x"


def load_agent(config_dir):
    os.environ["UC_CONFIG_DIR"] = config_dir  # read when the module loads
    spec = importlib.util.spec_from_file_location("agent", os.path.join(HERE, "agent.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class PlayerTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="mctest-")
        self.agent = load_agent(self.dir)
        self.out = os.path.join(self.dir, "out.txt")
        self.p = self.agent.Player(SERVER)

    def tearDown(self):
        self.p.kill()
        shutil.rmtree(self.dir, ignore_errors=True)

    def commands(self, play, volume=""):
        with open(os.path.join(self.dir, "commands.ini"), "w") as f:
            f.write(f"[commands]\nplay = {play}\nvolume = {volume}\n")

    def wait_for(self, path, seconds=3.0):
        end = time.time() + seconds
        while time.time() < end:
            if os.path.exists(path) and os.path.getsize(path):
                return open(path).read()
            time.sleep(0.05)
        self.fail(f"{path} was not written")

    def test_clean_num(self):
        c = self.agent.clean_num
        self.assertEqual(c("12.5", 100), 12.5)
        self.assertEqual(c("-4", 100), 0.0)
        self.assertEqual(c("9999", 100), 100.0)
        self.assertEqual(c("abc", 100, 7.0), 7.0)
        self.assertEqual(c(float("nan"), 100, 3.0), 3.0)
        self.assertEqual(c(None, 100), 0.0)

    def test_refuses_a_song_address_that_is_not_on_the_paired_server(self):
        self.commands(f"printf x > '{self.out}'; sleep 5")
        for url in ("http://evil.test/audio/1", "file:///etc/passwd", SERVER + ".evil.test/__off/connect/audio/1", "", SERVER + "/other"):
            self.p.command({"action": "play", "id": "1", "url": url, "pos": 0, "dur": 10})
            self.assertIsNone(self.p.track, url)
            self.assertFalse(self.p.playing)
        time.sleep(0.3)
        self.assertFalse(os.path.exists(self.out))

    def test_values_reach_the_command_only_as_environment_variables(self):
        marker = os.path.join(self.dir, "PWNED")
        self.commands(f"printf '%s|%s|%s|%s' \"$MC_URL\" \"$MC_POS\" \"$MC_VOL\" \"$MC_TITLE\" > '{self.out}'; sleep 5")
        title = f"$(touch {marker}) `touch {marker}`; \"; touch {marker}; \""
        self.p.command({"action": "play", "id": "123", "url": URL, "pos": 12.5, "dur": 200, "title": title, "vol": 40})
        got = self.wait_for(self.out).split("|")
        self.assertEqual(got, [URL, "12.50", "40", title])  # the title arrived as plain text...
        self.assertFalse(os.path.exists(marker))  # ...and nothing ran

    def test_pause_resume_and_seek_keep_the_place(self):
        self.commands(f"printf '%s' \"$MC_POS\" > '{self.out}'; sleep 30")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 10, "dur": 100})
        self.wait_for(self.out)
        time.sleep(0.6)
        self.p.command({"action": "pause"})
        at = self.p.pos()
        self.assertGreaterEqual(at, 10.5)
        self.assertLess(at, 11.5)
        self.assertFalse(self.p.playing)
        self.assertIsNone(self.p.proc)
        time.sleep(0.4)
        self.assertAlmostEqual(self.p.pos(), at, places=2)  # a paused song stays where it was
        os.remove(self.out)
        self.p.command({"action": "resume"})
        self.assertEqual(float(self.wait_for(self.out)), round(at, 2))  # it starts again at that second
        os.remove(self.out)  # before the command: the restarted player writes it again straight away
        self.p.command({"action": "seek", "pos": 55})
        self.assertEqual(float(self.wait_for(self.out)), 55.0)
        self.p.command({"action": "pause"})
        self.p.command({"action": "seek", "pos": 70})  # paused: only the place moves
        self.assertFalse(self.p.playing)
        self.assertEqual(round(self.p.pos()), 70)

    def test_a_song_that_ends_is_counted_once(self):
        self.commands("sleep 0.3")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 1})
        self.assertFalse(self.p.check())
        time.sleep(0.6)
        self.assertTrue(self.p.check())
        self.assertEqual(self.p.ended, 1)
        self.assertFalse(self.p.playing)
        self.assertEqual(self.p.pos(), 1)
        self.assertFalse(self.p.check())  # not counted again

    def test_a_player_that_fails_says_why(self):
        self.commands("echo boom >&2; exit 3")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 10})
        time.sleep(0.6)
        self.assertTrue(self.p.check())
        self.assertFalse(self.p.playing)
        self.assertEqual(self.p.ended, 0)
        self.assertIn("3", self.p.error)
        self.assertIn("boom", self.p.error)

    def test_stop_ends_the_player_and_clears_the_song(self):
        self.commands("sleep 30")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 100})
        proc = self.p.proc
        self.assertIsNone(proc.poll())
        self.p.command({"action": "stop"})
        proc.wait(timeout=3)  # the whole player is stopped, not left running
        self.assertIsNone(self.p.track)
        self.assertFalse(self.p.playing)

    def test_volume_runs_your_volume_command_without_restarting_the_song(self):
        vol = os.path.join(self.dir, "vol.txt")
        self.commands("sleep 30", volume=f"printf '%s' \"$MC_VOL\" > '{vol}'")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 100, "vol": 60})
        proc = self.p.proc
        self.p.command({"action": "volume", "vol": 25})
        self.assertEqual(open(vol).read(), "25")
        self.assertIs(self.p.proc, proc)  # the same player process: nothing restarted
        self.p.command({"action": "volume", "vol": "loud"})  # junk keeps the old value
        self.assertEqual(self.p.volume, 25)

    def test_the_commands_file_is_read_again_for_each_song(self):
        self.commands(f"printf one > '{self.out}'; sleep 30")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 100})
        self.assertEqual(self.wait_for(self.out), "one")
        self.commands(f"printf two > '{self.out}'; sleep 30")
        os.remove(self.out)
        self.p.command({"action": "play", "id": "2", "url": URL, "pos": 0, "dur": 100})
        self.assertEqual(self.wait_for(self.out), "two")

    def test_both_name_styles_reach_the_command(self):
        self.commands(f"printf '%s|%s|%s|%s' \"$UC_POS\" \"$MC_POS\" \"$UC_ARTIST\" \"$MC_ALBUM\" > '{self.out}'; sleep 5")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 3, "dur": 100, "artist": "A", "album": "B"})
        self.assertEqual(self.wait_for(self.out), "3.00|3.00|A|B")

    def test_skip_counts_as_the_song_ending(self):
        self.commands("sleep 30")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 100})
        proc = self.p.proc
        self.p.command({"action": "skip"})
        proc.wait(timeout=3)
        self.assertEqual(self.p.ended, 1)
        self.assertFalse(self.p.playing)
        self.assertEqual(self.p.state()["ended"], 1)

    def test_song_details_are_kept_and_covers_must_be_https(self):
        self.commands("sleep 30")
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": 0, "dur": 100, "song": "S", "artist": "A", "album": "B", "cover": "https://img.test/c.jpg"})
        a = self.p.about()
        self.assertEqual((a["title"], a["artist"], a["album"], a["cover"]), ("S", "A", "B", "https://img.test/c.jpg"))
        for bad in ("http://img.test/c.jpg", "javascript:alert(1)", "https://x.test/a\"onerror=1", "https://x.test/a b", "data:image/png;base64,AA"):
            self.p.command({"action": "play", "id": "2", "url": URL, "pos": 0, "dur": 100, "cover": bad})
            self.assertEqual(self.p.about()["cover"], "", bad)


class ClockTests(unittest.TestCase):
    def setUp(self):
        self.agent = load_agent(tempfile.mkdtemp(prefix="uctest-"))

    def test_offset_and_round_trip_from_one_exchange(self):
        c = self.agent.Clock()
        # the server is 1000 ms ahead; 50 ms each way; the server held it for 1 ms
        c.record(0, 1050, 1051, 101)
        self.assertEqual(c.info(), {"rtt": 100.0, "offset": 1000.0})

    def test_the_shortest_round_trip_wins_and_old_ones_expire(self):
        c = self.agent.Clock()
        c.record(0, 1100, 1100, 200)  # slow, and lopsided: reads 900 off
        c.record(1000, 2010, 2010, 1020)  # fast: 20 ms, offset 1000
        c.record(2000, 3300, 3300, 2600)  # slow again
        self.assertEqual(c.info()["offset"], 1000.0)
        c.record(200000, 201060, 201060, 200120)  # three minutes later: the old ones no longer count
        self.assertEqual(c.info(), {"rtt": 120.0, "offset": 1000.0})

    def test_conversions(self):
        c = self.agent.Clock()
        c.record(0, 5000, 5000, 0)  # server 5000 ms ahead, no delay
        self.assertEqual(c.to_local(7000), 2000)
        self.assertAlmostEqual(c.server_now() - self.agent.mono_ms(), 5000, delta=5)


class SharedStartTests(unittest.TestCase):
    """A group start: each receiver waits for the server's clock to reach `at`, starts further in if it is late, and stops on the second it is given."""

    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="ucsync-")
        self.agent = load_agent(self.dir)
        self.agent.prefetch = lambda url: None  # no network in these tests
        self.clock = self.agent.Clock()
        self.offset = 7000.0  # the "server" is 7 s ahead of this computer
        self.clock.record(0, self.offset, self.offset, 0)
        self.p = self.agent.Player(SERVER, clock=self.clock)
        self.out = os.path.join(self.dir, "out.txt")
        with open(os.path.join(self.dir, "commands.ini"), "w") as f:
            f.write(f"[commands]\nplay = python3 -c \"import time,os;open(os.environ['OUT'],'w').write('%.1f|%s' % (time.monotonic()*1000, os.environ['UC_POS']))\"; sleep 20\n")
        os.environ["OUT"] = self.out

    def tearDown(self):
        self.p.kill()
        shutil.rmtree(self.dir, ignore_errors=True)

    def server_now(self):
        return self.agent.mono_ms() + self.offset

    def started(self, seconds=5):
        end = time.time() + seconds
        while time.time() < end:
            if os.path.exists(self.out) and os.path.getsize(self.out):
                t, pos = open(self.out).read().split("|")
                return float(t), float(pos)
            time.sleep(0.02)
        self.fail("it never started")

    def play(self, at, pos=10, **kw):
        self.p.command({"action": "play", "id": "1", "url": URL, "pos": pos, "dur": 100, "at": at, **kw})

    def test_starts_when_the_servers_clock_reaches_the_time(self):
        at = self.server_now() + 700
        want = at - self.offset  # the same moment on this computer's clock
        self.play(at)
        self.assertTrue(self.p.state()["playing"])  # waiting counts as playing: the page shows the song
        self.assertIsNone(self.p.proc)  # but it has not started
        t, pos = self.started()
        self.assertAlmostEqual(t, want, delta=80)
        self.assertEqual(pos, 10.0)

    def test_a_late_start_begins_further_in(self):
        self.play(self.server_now() - 1500)  # 1.5 s ago
        t, pos = self.started()
        self.assertAlmostEqual(pos, 11.5, delta=0.3)

    def test_the_output_delay_starts_it_earlier(self):
        self.p.delay_ms = 300
        at = self.server_now() + 900
        self.play(at)
        t, pos = self.started()
        self.assertAlmostEqual(t, at - self.offset - 300, delta=80)

    def test_a_time_that_makes_no_sense_is_ignored(self):
        for bad in (self.server_now() + 60000, self.server_now() - 60000, "soon", float("nan"), True, None):
            self.p.kill()
            if os.path.exists(self.out):
                os.remove(self.out)
            self.play(bad)
            self.started()  # starts at once, not at that time

    def test_pause_cancels_a_start_that_has_not_happened_and_keeps_the_second(self):
        self.play(self.server_now() + 1200)
        self.p.command({"action": "pause", "pos": 42.5})
        time.sleep(1.6)
        self.assertFalse(os.path.exists(self.out))  # never started
        self.assertFalse(self.p.state()["playing"])
        self.assertEqual(self.p.pos(), 42.5)

    def test_a_newer_play_replaces_a_waiting_one(self):
        self.play(self.server_now() + 1000, pos=1)
        self.play(self.server_now() + 300, pos=2)
        t, pos = self.started()
        self.assertEqual(pos, 2.0)
        time.sleep(1.3)
        self.assertEqual(open(self.out).read().split("|")[1], "2.00")  # the first one never ran

    def test_resume_and_seek_can_also_wait_for_a_shared_time(self):
        self.play(self.server_now() + 100)
        self.started()
        self.p.command({"action": "pause", "pos": 20})
        os.remove(self.out)
        at = self.server_now() + 600
        self.p.command({"action": "resume", "pos": 20, "at": at})
        t, pos = self.started()
        self.assertAlmostEqual(t, at - self.offset, delta=80)
        self.assertEqual(pos, 20.0)
        os.remove(self.out)
        at = self.server_now() + 600
        self.p.command({"action": "seek", "pos": 77, "at": at})
        t, pos = self.started()
        self.assertEqual(pos, 77.0)
        self.assertAlmostEqual(t, at - self.offset, delta=80)

    def test_without_a_clock_it_just_plays(self):
        p = self.agent.Player(SERVER)  # no clock
        try:
            p.command({"action": "play", "id": "1", "url": URL, "pos": 3, "dur": 100, "at": 1e12})
            self.started()
        finally:
            p.kill()


class PrefetchTests(unittest.TestCase):
    def test_the_song_is_downloaded_first_and_played_from_the_file(self):
        import threading
        from http.server import BaseHTTPRequestHandler, HTTPServer

        class H(BaseHTTPRequestHandler):
            def do_GET(self):
                self.send_response(200)
                self.send_header("Content-Length", "11")
                self.end_headers()
                self.wfile.write(b"flac-bytes!")

            def log_message(self, *a):
                pass

        httpd = HTTPServer(("127.0.0.1", 0), H)
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        d = tempfile.mkdtemp(prefix="ucpre-")
        agent = load_agent(d)
        try:
            base = f"http://127.0.0.1:{httpd.server_port}"
            path = agent.prefetch(base + "/__off/connect/audio/1?d=a&q=HI_RES&e=1&s=x")
            self.assertEqual(open(path, "rb").read(), b"flac-bytes!")
            self.assertEqual(agent.prefetch(base + "/__off/connect/audio/1?d=a&q=HI_RES&e=2&s=y"), path)  # same song and quality: the same file
            self.assertNotEqual(agent.prefetch(base + "/__off/connect/audio/1?d=a&q=CD&e=1&s=x"), path)
            self.assertIsNone(agent.prefetch("http://127.0.0.1:1/x"))  # a failure is not a crash
            clock = agent.Clock()
            clock.record(0, 0, 0, 0)
            p = agent.Player(base, clock=clock)
            with open(os.path.join(d, "commands.ini"), "w") as f:
                f.write(f"[commands]\nplay = printf '%s' \"$UC_URL\" > '{d}/url.txt'; sleep 10\n")
            p.command({"action": "play", "id": "1", "url": base + "/__off/connect/audio/1?d=a&q=HI_RES&e=1&s=x", "pos": 0, "dur": 9, "at": clock.server_now() + 500})
            end = time.time() + 5
            while time.time() < end and not os.path.exists(f"{d}/url.txt"):
                time.sleep(0.05)
            self.assertTrue(open(f"{d}/url.txt").read().startswith(os.path.join(d, "cache")))  # the player was given the local file
            p.kill()
        finally:
            httpd.shutdown()
            shutil.rmtree(d, ignore_errors=True)


class SshTests(unittest.TestCase):
    def setUp(self):
        self.agent = load_agent(tempfile.mkdtemp(prefix="uctest-"))

    def test_detects_ssh_and_whether_it_will_survive(self):
        f = self.agent.ssh_info
        self.assertEqual(f({}), {"ssh": False, "persistent": False, "warn": False})
        self.assertTrue(f({"SSH_CONNECTION": "1 2 3 4"})["warn"])
        self.assertTrue(f({"SSH_TTY": "/dev/pts/0"})["warn"])
        self.assertFalse(f({"SSH_CONNECTION": "x", "TMUX": "/tmp/tmux-0/default,1,0"})["warn"])
        self.assertFalse(f({"SSH_CLIENT": "x", "STY": "123.pts"})["warn"])
        self.assertFalse(f({"SSH_CLIENT": "x", "INVOCATION_ID": "abc"})["warn"])  # started by systemd


class WebTests(unittest.TestCase):
    """The web page: keys, the headers that keep other websites out, what the buttons can and cannot do. Bluetooth and sound are fake programs."""

    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp(prefix="ucweb-")
        cls.bin = os.path.join(cls.dir, "bin")
        os.makedirs(cls.bin)
        cls.log = os.path.join(cls.dir, "fake.log")
        for name, body in {
            "bluetoothctl": """#!/bin/sh
case "$1" in
  devices) echo "Device AA:BB:CC:DD:EE:01 JBL Flip"; echo "Device AA:BB:CC:DD:EE:02 Kitchen";;
  info) case "$2" in AA:BB:CC:DD:EE:01) printf 'Name: JBL Flip\n\tIcon: audio-card\n\tPaired: yes\n\tTrusted: yes\n\tConnected: yes\n';; *) printf 'Name: Kitchen\n\tPaired: no\n\tConnected: no\n';; esac;;
  show) printf 'Powered: yes\n';;
  *) echo "$@" >> "$UC_FAKE_LOG";;
esac
""",
            "pactl": """#!/bin/sh
case "$*" in
  "-f json list sinks") echo '[{"name":"hdmi","description":"HDMI","state":"SUSPENDED"},{"name":"alsa_output.usb-Dac-00.analog-stereo","description":"USB DAC","state":"IDLE"},{"name":"alsa_output.usb-Amp-01.analog-stereo","description":"USB Amp","state":"IDLE"},{"name":"bluez_sink.1","description":"JBL","state":"RUNNING"}]';;
  "get-default-sink") [ -f "$UC_FAKE_LOG.mod" ] && echo undertow_combined || echo hdmi;;
  "list short sink-inputs") printf '7\\t1\\t2\\tmpv\\n';;
  "list short modules") [ -f "$UC_FAKE_LOG.mod" ] && cat "$UC_FAKE_LOG.mod";;
  load-module*) echo "pactl $*" >> "$UC_FAKE_LOG"; printf '42\\tmodule-combine-sink\\t%s\\n' "$*" > "$UC_FAKE_LOG.mod"; echo 42;;
  unload-module*) echo "pactl $*" >> "$UC_FAKE_LOG"; rm -f "$UC_FAKE_LOG.mod";;
  *) echo "pactl $*" >> "$UC_FAKE_LOG";;
esac
""",
        }.items():
            p = os.path.join(cls.bin, name)
            with open(p, "w") as f:
                f.write(body)
            os.chmod(p, 0o755)
        os.environ["PATH"] = cls.bin + os.pathsep + os.environ["PATH"]
        os.environ["UC_FAKE_LOG"] = cls.log
        cls.agent = load_agent(os.path.join(cls.dir, "cfg"))
        cls.player = cls.agent.Player(SERVER)
        cls.cmds = Queue()
        cls.web = cls.agent.Web({"player": cls.player, "cmds": cls.cmds, "dev": {"name": "Living room", "server": SERVER}}, "127.0.0.1", 0)
        cls.web.start()
        cls.port = cls.web.port
        cls.access = cls.web.settings["access"]
        cls.display = cls.web.settings["display"]

    @classmethod
    def tearDownClass(cls):
        cls.web.stop()
        cls.player.kill()
        shutil.rmtree(cls.dir, ignore_errors=True)

    def req(self, method, path, body=None, headers=None, cookie=True, host=None):
        h = dict(headers or {})
        if cookie:
            h.setdefault("Cookie", "uc_key=" + self.access)
        if host:
            h["Host"] = host
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        data = json.dumps(body) if body is not None else None
        if data:
            h.setdefault("Content-Type", "application/json")
        c.request(method, path, data, h)
        r = c.getresponse()
        raw = r.read()
        c.close()
        try:
            return r.status, json.loads(raw), r
        except ValueError:
            return r.status, raw, r

    def post(self, path, body, **kw):
        return self.req("POST", path, body, headers={"X-UC": "1", **kw.pop("headers", {})}, **kw)

    def test_keys_files_are_private_and_long(self):
        mode = stat.S_IMODE(os.stat(self.agent.WEB_FILE).st_mode)
        self.assertEqual(mode, 0o600)
        self.assertGreaterEqual(len(self.access), 30)
        self.assertNotEqual(self.access, self.display)

    def test_pages_need_the_key(self):
        self.assertEqual(self.req("GET", "/api/state", cookie=False)[0], 401)
        self.assertEqual(self.req("GET", "/api/state", headers={"Cookie": "uc_key=wrong"}, cookie=False)[0], 401)
        self.assertEqual(self.req("GET", "/", cookie=False)[0], 401)
        self.assertEqual(self.req("GET", "/tv", cookie=False)[0], 401)
        s, _, r = self.req("GET", "/api/state")
        self.assertEqual(s, 200)

    def test_the_address_with_the_key_sets_a_cookie_and_drops_the_key(self):
        s, _, r = self.req("GET", "/?key=" + self.access, cookie=False)
        self.assertEqual(s, 302)
        self.assertEqual(r.getheader("Location"), "/")
        c = r.getheader("Set-Cookie")
        self.assertIn("HttpOnly", c)
        self.assertIn("SameSite=Strict", c)

    def test_the_tv_key_only_shows_what_is_playing(self):
        h = {"X-UC-Display": self.display}
        s, j, _ = self.req("GET", "/api/display", headers=h, cookie=False)
        self.assertEqual(s, 200)
        self.assertEqual(j["device"], "Living room")
        self.assertNotIn("server", json.dumps(j))
        for p in ("/api/state", "/api/bluetooth", "/api/audio", "/api/links"):
            self.assertEqual(self.req("GET", p, headers=h, cookie=False)[0], 401, p)
        self.assertEqual(self.req("POST", "/api/control", {"action": "stop"}, headers={**h, "X-UC": "1"}, cookie=False)[0], 401)
        self.assertEqual(self.req("GET", "/api/display", headers={"X-UC-Display": self.access[:-1] + "x"}, cookie=False)[0], 401)

    def test_a_website_elsewhere_cannot_drive_it(self):
        self.assertEqual(self.post("/api/control", {"action": "stop"}, headers={"Origin": "http://evil.test"})[0], 403)
        s, _, _ = self.req("POST", "/api/control", {"action": "stop"})  # no custom header
        self.assertEqual(s, 403)
        self.assertEqual(self.req("GET", "/api/state", host="evil.example.com")[0], 421)  # DNS rebinding
        self.assertEqual(self.req("GET", "/api/state", host="localhost:1")[0], 200)

    def test_security_headers(self):
        _, _, r = self.req("GET", "/api/state")
        self.assertIn("script-src 'self'", r.getheader("Content-Security-Policy"))
        self.assertIn("frame-ancestors 'none'", r.getheader("Content-Security-Policy"))
        self.assertEqual(r.getheader("X-Content-Type-Options"), "nosniff")

    def test_controls_go_to_the_player_and_junk_is_refused(self):
        while not self.cmds.empty():
            self.cmds.get()
        self.assertEqual(self.post("/api/control", {"action": "seek", "pos": "40"})[0], 200)
        self.assertEqual(self.post("/api/control", {"action": "volume", "vol": 500})[0], 200)
        self.assertEqual(self.post("/api/control", {"action": "skip"})[0], 200)
        got = [self.cmds.get_nowait() for _ in range(3)]
        self.assertEqual(got, [{"action": "seek", "pos": 40.0}, {"action": "volume", "vol": 100.0}, {"action": "skip"}])
        for bad in ({"action": "play", "url": "http://evil"}, {"action": "rm -rf"}, {}):
            self.assertEqual(self.post("/api/control", bad)[0], 400)
        self.assertTrue(self.cmds.empty())  # a page cannot make it play an address

    def test_wrong_keys_are_slowed_down(self):
        codes = [self.req("GET", "/api/state", headers={"Cookie": "uc_key=bad"}, cookie=False, host="127.0.0.1")[0] for _ in range(14)]
        self.assertIn(429, codes)
        self.web.fails.clear()

    def test_bluetooth_list_and_actions_use_only_a_valid_address(self):
        s, j, _ = self.req("GET", "/api/bluetooth")
        self.assertEqual(s, 200)
        self.assertTrue(j["powered"])
        names = {d["mac"]: d for d in j["devices"]}
        self.assertTrue(names["AA:BB:CC:DD:EE:01"]["connected"])
        self.assertFalse(names["AA:BB:CC:DD:EE:02"]["paired"])
        for mac in ("x; touch /tmp/pwned", "AA:BB:CC:DD:EE", "$(id)", "-h", ""):
            self.assertEqual(self.post("/api/bluetooth/pair", {"mac": mac})[0], 400, mac)
        self.assertEqual(self.post("/api/bluetooth/format", {"mac": "AA:BB:CC:DD:EE:01"})[0], 400)
        self.assertFalse(os.path.exists("/tmp/pwned"))
        open(self.log, "w").close()
        s, j, _ = self.post("/api/bluetooth/pair", {"mac": "aa:bb:cc:dd:ee:02"})
        self.assertTrue(j["started"])
        end = time.time() + 5
        while time.time() < end and self.web.bt.snapshot()["busy"]:
            time.sleep(0.05)
        self.assertEqual(self.web.bt.snapshot()["ok"], True)
        self.assertEqual(open(self.log).read().split("\n")[:3], ["pair AA:BB:CC:DD:EE:02", "trust AA:BB:CC:DD:EE:02", "connect AA:BB:CC:DD:EE:02"])

    def test_sound_output_must_be_one_that_exists(self):
        s, j, _ = self.req("GET", "/api/audio")
        self.assertEqual([x["name"] for x in j["sinks"]], ["hdmi", "alsa_output.usb-Dac-00.analog-stereo", "alsa_output.usb-Amp-01.analog-stereo", "bluez_sink.1"])
        self.assertEqual([x["kind"] for x in j["sinks"]], ["hdmi", "usb", "usb", "bluetooth"])
        self.assertEqual((j["default"], j["active"]), ("hdmi", ["hdmi"]))
        self.assertEqual(self.post("/api/audio/select", {"name": "nope"})[0], 400)
        self.assertEqual(self.post("/api/audio/select", {"name": "x; id"})[0], 400)
        open(self.log, "w").close()
        self.assertEqual(self.post("/api/audio/select", {"name": "bluez_sink.1"})[0], 200)
        lines = open(self.log).read().split("\n")
        self.assertIn("pactl set-default-sink bluez_sink.1", lines)
        self.assertIn("pactl move-sink-input 7 bluez_sink.1", lines)  # what is playing moves too

    def test_several_speakers_at_once(self):
        usb1, usb2 = "alsa_output.usb-Dac-00.analog-stereo", "alsa_output.usb-Amp-01.analog-stereo"
        for bad in (None, [], [usb1], [usb1, usb1], [usb1, "nope"], [usb1, "a,b"], [usb1, "x slaves=y"], "abc", [usb1, 5], [usb1] * 9):
            self.assertEqual(self.post("/api/audio/combine", {"names": bad})[0], 400, bad)
        open(self.log, "w").close()
        s, j, _ = self.post("/api/audio/combine", {"names": [usb1, usb2, "bluez_sink.1"]})
        self.assertEqual(s, 200, j)
        lines = open(self.log).read().split("\n")
        load = [l for l in lines if l.startswith("pactl load-module")][0]
        self.assertIn(f"slaves={usb1},{usb2},bluez_sink.1", load)
        self.assertIn("sink_name=undertow_combined", load)
        self.assertIn("pactl set-default-sink undertow_combined", lines)
        self.assertIn("pactl move-sink-input 7 undertow_combined", lines)
        s, j, _ = self.req("GET", "/api/audio")
        self.assertEqual(j["active"], [usb1, usb2, "bluez_sink.1"])  # the group is shown as its speakers
        self.assertNotIn("undertow_combined", [x["name"] for x in j["sinks"]])
        self.assertEqual(self.agent.load_web()["audio"], [usb1, usb2, "bluez_sink.1"])  # remembered for the next start
        open(self.log, "w").close()
        self.assertEqual(self.post("/api/audio/select", {"name": usb1})[0], 200)  # back to one speaker: the group goes away
        lines = open(self.log).read().split("\n")
        self.assertIn("pactl unload-module 42", lines)
        self.assertFalse(os.path.exists(self.log + ".mod"))

    def test_sound_comes_back_after_a_restart(self):
        usb1 = "alsa_output.usb-Dac-00.analog-stereo"
        open(self.log, "w").close()
        self.agent.restore_audio([usb1, "alsa_output.usb-Amp-01.analog-stereo"])
        self.assertIn("pactl set-default-sink undertow_combined", open(self.log).read())
        self.post("/api/audio/select", {"name": usb1})

    def test_the_output_delay_is_checked_applied_and_remembered(self):
        s, j, _ = self.post("/api/settings", {"delay_ms": "180"})
        self.assertEqual((s, j["delay_ms"]), (200, 180))
        self.assertEqual(self.player.delay_ms, 180)
        self.assertEqual(self.req("GET", "/api/state")[1]["sync"]["delay_ms"], 180)
        self.assertEqual(self.post("/api/settings", {"delay_ms": 99999})[1]["delay_ms"], 2000)  # kept within bounds
        self.assertEqual(self.post("/api/settings", {"delay_ms": -99999})[1]["delay_ms"], -1000)
        self.assertEqual(self.post("/api/settings", {"delay_ms": "abc"})[0], 400)
        self.assertEqual(self.agent.load_web()["delay_ms"], -1000)  # survives a restart
        self.post("/api/settings", {"delay_ms": 0})

    def test_tv_settings_are_checked_and_saved(self):
        s, j, _ = self.post("/api/settings", {"tv": {"name": "Den <b>", "layout": "split", "accent": "#112233", "theme": "evil", "blur": False, "clock": "yes", "idle": "blank"}})
        self.assertEqual(s, 200)
        t = j["tv"]
        self.assertEqual((t["layout"], t["accent"], t["blur"], t["idle"]), ("split", "#112233", False, "blank"))
        self.assertEqual(t["theme"], "dark")  # unknown value ignored
        self.assertNotIn("<", t["name"])
        self.assertIs(t["clock"], True)  # not a boolean: kept
        self.assertEqual(self.post("/api/settings", {"tv": {"accent": "url(javascript:1)"}})[1]["tv"]["accent"], "#112233")
        again = self.agent.load_web()
        self.assertEqual(again["tv"]["layout"], "split")  # survives a restart
        self.assertEqual(again["access"], self.access)

    def test_pages_are_served_from_the_ui_folder_and_nothing_else(self):
        d = os.path.join(self.dir, "ui")
        os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, "index.html"), "w") as f:
            f.write("<h1>hi</h1>")
        os.environ["UC_UI_DIR"] = d
        try:
            s, body, r = self.req("GET", "/ui/index.html", cookie=False)
            self.assertEqual((s, body), (200, b"<h1>hi</h1>"))
            self.assertTrue(r.getheader("Content-Type").startswith("text/html"))
            for p in ("/ui/../device.json", "/ui/%2e%2e/device.json", "/ui/web.json", "/ui//etc/passwd"):
                self.assertIn(self.req("GET", p, cookie=False)[0], (404, 421), p)
        finally:
            del os.environ["UC_UI_DIR"]


if __name__ == "__main__":
    unittest.main()
