"""Tests for wallpapers, background colours, the cover picture and the update notice. Run from the repository root:  python3 -m unittest discover -s connect -v"""
import http.client
import importlib.util
import json
import os
import shutil
import tempfile
import unittest
from queue import Queue

HERE = os.path.dirname(os.path.abspath(__file__))
PNG = b"\x89PNG\r\n\x1a\n" + b"\0" * 64
JPG = b"\xff\xd8\xff\xe0" + b"\0" * 64


def put(path, text):
    with open(path, "w") as f:
        f.write(text)


def load_agent(config_dir):
    os.environ["UC_CONFIG_DIR"] = config_dir
    spec = importlib.util.spec_from_file_location("agent", os.path.join(HERE, "agent.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class WallTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="walltest-")
        self.ui = tempfile.mkdtemp(prefix="walltest-ui-")
        put(os.path.join(self.ui, "tv.js"), "one")
        os.environ["UC_UI_DIR"] = self.ui
        self.a = load_agent(self.dir)
        self.p = self.a.Player("http://srv.test")
        self.web = self.a.Web({"player": self.p, "cmds": Queue(), "dev": {"name": "Den", "server": "http://srv.test"}}, "127.0.0.1", 0)
        self.web.start()

    def tearDown(self):
        self.web.stop()
        os.environ.pop("UC_UI_DIR", None)
        shutil.rmtree(self.dir, ignore_errors=True)
        shutil.rmtree(self.ui, ignore_errors=True)

    def raw(self, method, path, body=None, key="access", header=None, ctype="application/json", uc=True):
        h = dict(header or {})
        if key == "access":
            h["Cookie"] = "uc_key=" + self.web.settings["access"]
        elif key == "display":
            h["X-UC-Display"] = self.web.settings["display"]
        if method == "POST":
            h["Content-Type"] = ctype
            if uc:
                h["X-UC"] = "1"
        c = http.client.HTTPConnection("127.0.0.1", self.web.port, timeout=5)
        c.request(method, path, body, h)
        r = c.getresponse()
        data = r.read()
        c.close()
        return r, data

    def code(self, *a, **k):
        return self.raw(*a, **k)[0].status

    def js(self, method, path, body=None, **kw):
        r, data = self.raw(method, path, json.dumps(body) if body is not None else None, **kw)
        try:
            return r.status, json.loads(data)
        except ValueError:
            return r.status, None

    def upload(self, data, **kw):
        r, out = self.raw("POST", "/api/wallpaper", data, ctype="image/png", **kw)
        return r.status, (json.loads(out) if out[:1] == b"{" else None)

    def test_sniff_only_known_pictures(self):
        self.assertEqual(self.a.sniff_image(PNG[:16]), "png")
        self.assertEqual(self.a.sniff_image(JPG[:16]), "jpg")
        self.assertEqual(self.a.sniff_image(b"RIFF\0\0\0\0WEBPVP8 "), "webp")
        self.assertIsNone(self.a.sniff_image(b"<svg onload=alert(1)>"))
        self.assertIsNone(self.a.sniff_image(b"<html>"))

    def test_upload_list_and_serve(self):
        code, j = self.upload(PNG)
        self.assertEqual(code, 200)
        wid = j["id"]
        self.assertRegex(wid, r"^[0-9a-f]{12}$")
        self.assertEqual([w["id"] for w in self.js("GET", "/api/state")[1]["walls"]], [wid])
        r, data = self.raw("GET", "/api/wallpaper/" + wid, key="display")  # the TV page may read it
        self.assertEqual((r.status, r.getheader("Content-Type"), data), (200, "image/png", PNG))
        self.assertIn("immutable", r.getheader("Cache-Control"))
        self.assertEqual(self.code("GET", "/api/wallpaper/" + wid, key=None), 401)
        self.assertEqual(self.code("GET", "/api/wallpaper/../../etc/passwd"), 404)
        self.assertEqual(self.code("GET", "/api/wallpaper/" + "0" * 12), 404)
        self.assertEqual(oct(os.stat(os.path.join(self.dir, "wallpapers", wid + ".png")).st_mode & 0o777), "0o600")

    def test_upload_is_the_owners_only_and_checked(self):
        self.assertEqual(self.upload(PNG, key="display")[0], 401)  # a TV key cannot add pictures
        self.assertEqual(self.upload(PNG, key=None)[0], 401)
        self.assertEqual(self.code("POST", "/api/wallpaper", PNG, ctype="image/png", uc=False), 403)
        self.assertEqual(self.upload(b"<svg onload=alert(1)></svg>")[0], 400)  # the picture type comes from its bytes, not its name
        self.assertEqual(self.upload(b"")[0], 413)
        self.assertEqual(self.a.WALL_MAX_COUNT, 24)
        self.a.WALL_MAX_COUNT = 2
        self.assertEqual(self.upload(PNG)[0], 200)
        self.assertEqual(self.upload(JPG)[0], 200)
        code, j = self.upload(PNG)
        self.assertEqual(code, 400)
        self.assertIn("Delete one", j["error"])

    def test_too_big(self):
        r, _ = self.raw("POST", "/api/wallpaper", None, ctype="image/png", header={"Content-Length": str(self.a.WALL_MAX_BYTES + 1)})
        self.assertEqual(r.status, 413)

    def test_delete_clears_what_pointed_at_it(self):
        wid = self.upload(PNG)[1]["id"]
        board = self.js("GET", "/api/board")[1]["board"]
        board["scenes"][0]["bg"] = {"wall": wid, "color": "#112233"}
        self.js("POST", "/api/board", {"board": board})
        self.js("POST", "/api/settings", {"tv": {"wall_idle": wid, "wall_cover": wid}})
        self.assertEqual(self.js("GET", "/api/state")[1]["tv"]["wall_idle"], wid)
        code, j = self.js("POST", "/api/wallpaper/delete", {"id": wid})
        self.assertEqual(code, 200)
        self.assertEqual(j["walls"], [])
        self.assertEqual((j["tv"]["wall_idle"], j["tv"]["wall_cover"]), ("", ""))
        self.assertEqual(j["board"]["scenes"][0]["bg"], {"wall": "", "color": "#112233"})
        self.assertEqual(self.js("POST", "/api/wallpaper/delete", {"id": "../x"})[0], 404)

    def test_settings_are_validated(self):
        tv = self.a.clean_tv({"bg": "red", "wall_idle": "../../x", "wall_cover": "abc", "wall_dim": 999, "dynamic": "yes"}, self.a.TV_DEFAULTS)
        self.assertEqual((tv["bg"], tv["wall_idle"], tv["wall_cover"], tv["wall_dim"], tv["dynamic"]), ("", "", "", 80, False))
        tv = self.a.clean_tv({"bg": "#aabbcc", "wall_idle": "0123456789ab", "wall_dim": 10, "dynamic": True}, self.a.TV_DEFAULTS)
        self.assertEqual((tv["bg"], tv["wall_idle"], tv["wall_dim"], tv["dynamic"]), ("#aabbcc", "0123456789ab", 10, True))
        self.assertEqual(self.a.clean_bg({"color": "<x>", "wall": "zz"}), {"color": "", "wall": ""})
        self.assertEqual(self.a.clean_bg(None), {"color": "", "wall": ""})
        b = self.a.clean_board({"scenes": [{"widgets": [], "bg": {"color": "#010203", "wall": "0123456789ab"}}]}, self.a.BOARD_DEFAULTS)
        self.assertEqual(b["scenes"][0]["bg"], {"color": "#010203", "wall": "0123456789ab"})
        self.assertEqual(self.a.clean_board({"scenes": [{"widgets": []}]}, self.a.BOARD_DEFAULTS)["scenes"][0]["bg"], {"color": "", "wall": ""})

    def test_scene_background_reaches_the_tv_page(self):
        board = self.js("GET", "/api/board")[1]["board"]
        board["scenes"][0]["bg"] = {"wall": "0123456789ab", "color": ""}
        self.js("POST", "/api/board", {"board": board})
        self.js("POST", "/api/settings", {"tv": {"idle": "board"}})
        self.assertEqual(self.js("GET", "/api/display", key="display")[1]["board"]["scenes"][0]["bg"]["wall"], "0123456789ab")

    def test_build_changes_when_the_page_files_do(self):
        s1 = self.js("GET", "/api/state")[1]["build"]
        d1 = self.js("GET", "/api/display", key="display")[1]["build"]
        self.assertEqual(s1, d1)
        self.assertEqual(self.js("GET", "/api/state")[1]["build"], s1)  # stable while nothing changes
        put(os.path.join(self.ui, "tv.js"), "two")
        s2 = self.js("GET", "/api/state")[1]["build"]
        self.assertNotEqual(s1, s2)
        put(os.path.join(self.ui, "tv.js"), "one")
        self.assertEqual(self.js("GET", "/api/state")[1]["build"], s1)  # the same files, the same id: no notice for a restart that changed nothing

    def test_cover_is_fetched_from_the_playing_song_only(self):
        seen = []

        class R:
            def __init__(self, data): self.data = data
            def read(self, n=-1): return self.data[:n]
            def __enter__(self): return self
            def __exit__(self, *e): pass

        self.a.urllib.request.urlopen = lambda req, timeout=0: (seen.append(req.full_url), R(PNG))[1]
        self.assertEqual(self.code("GET", "/api/cover", key="display"), 404)  # nothing playing
        self.assertEqual(seen, [])
        self.p.track = {"id": "1", "url": "http://srv.test/a", "dur": 10.0, "title": "T", "song": "T", "artist": "", "album": "", "cover": "https://img.test/c.png"}
        r, data = self.raw("GET", "/api/cover?u=http://evil.test/x", key="display")  # an address in the request is ignored
        self.assertEqual((r.status, data), (200, PNG))
        self.assertEqual(seen, ["https://img.test/c.png"])
        self.raw("GET", "/api/cover", key="display")
        self.assertEqual(len(seen), 1)  # cached
        self.assertEqual(self.code("GET", "/api/cover", key=None), 401)
        self.p.track["cover"] = "https://img.test/d.png"
        self.a.urllib.request.urlopen = lambda req, timeout=0: R(b"<html>not a picture</html>")
        self.assertEqual(self.code("GET", "/api/cover", key="display"), 404)

    def test_termux(self):
        old = dict(os.environ)
        try:
            os.environ.pop("TERMUX_VERSION", None)
            os.environ["PREFIX"] = "/usr"
            self.assertFalse(self.a.is_termux())
            os.environ["TERMUX_VERSION"] = "0.118"
            self.assertTrue(self.a.is_termux())
            self.assertTrue(self.js("GET", "/api/state")[1]["termux"])
            real = self.a.shutil.which
            self.a.shutil.which = lambda n: "/x/" + n if n == "mpv" else None  # mpv, but no PulseAudio
            self.assertIn("--ao=opensles", self.a.default_play())
            self.a.shutil.which = lambda n: "/x/" + n
            self.a.sh = lambda *x, **k: (True, "")  # a sound server answers
            self.assertNotIn("opensles", self.a.default_play())
            self.a.shutil.which = real
        finally:
            os.environ.clear()
            os.environ.update(old)


if __name__ == "__main__":
    unittest.main()
