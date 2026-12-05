"""Tests for uploaded fonts (TTF, OTF, WOFF2 and TTC/OTC collections). Run from the repository root:  python3 -m unittest discover -s connect -v"""
import http.client
import importlib.util
import json
import os
import shutil
import struct
import tempfile
import unittest
from queue import Queue

HERE = os.path.dirname(os.path.abspath(__file__))


def load_agent(config_dir):
    os.environ["UC_CONFIG_DIR"] = config_dir
    spec = importlib.util.spec_from_file_location("agent", os.path.join(HERE, "agent.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def name_table(family, style="Regular"):
    recs, strings = [], b""
    for nid, txt in ((1, family), (2, style), (4, family + " " + style)):
        raw = txt.encode("utf-16-be")
        recs.append(struct.pack(">6H", 3, 1, 0x409, nid, len(raw), len(strings)))
        strings += raw
    return struct.pack(">3H", 0, len(recs), 6 + 12 * len(recs)) + b"".join(recs) + strings


def sfnt(tables, version=b"\x00\x01\x00\x00"):
    """A small but well-formed font file: the given tables, directory sorted."""
    items = sorted(tables.items())
    pos, body, ents = 12 + 16 * len(items), b"", b""
    for tag, tb in items:
        ents += tag + b"\0\0\0\0" + struct.pack(">II", pos + len(body), len(tb))
        body += tb + b"\0" * (-len(tb) % 4)
    return version + struct.pack(">4H", len(items), 0, 0, 0) + ents + body


def ttc(faces):
    """A collection: a header, then each face's directory, with the table data shared at the end (as real collections do)."""
    n = len(faces)
    hdr = b"ttcf" + struct.pack(">HHI", 1, 0, n)
    dirs_at = 12 + 4 * n
    blobs, off = [], dirs_at
    for tables, version in faces:
        d = sfnt({k: b"" for k in tables}, version)  # only used for its directory size
        blobs.append((tables, version, off))
        off += 12 + 16 * len(tables)
    data_at = off
    out_dirs, data, offs = b"", b"", []
    for tables, version, o in blobs:
        items = sorted(tables.items())
        ents = b""
        for tag, tb in items:
            ents += tag + b"\0\0\0\0" + struct.pack(">II", data_at + len(data), len(tb))
            data += tb + b"\0" * (-len(tb) % 4)
        out_dirs += version + struct.pack(">4H", len(items), 0, 0, 0) + ents
        offs.append(o)
    return hdr + b"".join(struct.pack(">I", o) for o in offs) + out_dirs + data


def head_table():
    return struct.pack(">IIII", 0x00010000, 0x00010000, 0, 0x5F0F3CF5) + b"\0" * 40


def face(family, extra=b"x" * 10, dsig=False):
    t = {b"head": head_table(), b"name": name_table(family), b"glyf": extra}
    if dsig:
        t[b"DSIG"] = b"signature"
    return t


def whole_sum(b):
    b = b + b"\0" * (-len(b) % 4)
    return sum(struct.unpack(">%dI" % (len(b) // 4), b)) & 0xFFFFFFFF


class SplitTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp(prefix="fonttest-")
        cls.a = load_agent(cls.dir)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.dir, ignore_errors=True)

    def test_ttf_otf_pass_through_with_their_name(self):
        f = sfnt(face("Fira Test"))
        self.assertEqual(self.a.split_font(f), [("ttf", f, "Fira Test Regular")])
        o = sfnt(face("Cff Test"), b"OTTO")
        self.assertEqual(self.a.split_font(o)[0][0], "otf")

    def test_woff2_needs_its_own_length(self):
        w = b"wOF2" + b"\0\0\0\0" + (40).to_bytes(4, "big") + b"\0" * 28
        self.assertEqual(self.a.split_font(w)[0][0], "woff2")
        with self.assertRaises(ValueError):
            self.a.split_font(w + b"extra")

    def test_other_files_are_refused(self):
        for junk in (b"<html><script>alert(1)</script></html>" * 3, b"<svg onload=alert(1)>" * 3, b"\x89PNG\r\n\x1a\n" + b"\0" * 30, b"short", b"\0" * 100):
            with self.assertRaises(ValueError):
                self.a.split_font(junk)

    def test_right_magic_but_not_a_font(self):
        with self.assertRaises(ValueError):
            self.a.split_font(b"\x00\x01\x00\x00" + b"\xff\xff" + b"\0" * 30)  # 65535 tables
        bad = bytearray(sfnt(face("X")))
        bad[12 + 8:12 + 12] = (10 ** 8).to_bytes(4, "big")  # a table far outside the file
        with self.assertRaises(ValueError):
            self.a.split_font(bytes(bad))

    def test_collection_is_split_into_working_fonts(self):
        shared = b"shared glyph data" * 5
        c = ttc([(face("Alpha", shared, dsig=True), b"\x00\x01\x00\x00"), (face("Beta", b"other" * 3), b"\x00\x01\x00\x00"), (face("Gamma Cff", b"cff!"), b"OTTO")])
        faces = self.a.split_font(c)
        self.assertEqual([(e, n) for e, _, n in faces], [("ttf", "Alpha Regular"), ("ttf", "Beta Regular"), ("otf", "Gamma Cff Regular")])
        for ext, blob, _ in faces:
            tabs = self.a.sfnt_tables(blob)  # a clean, self-contained directory
            self.assertEqual([t[0] for t in tabs], sorted(t[0] for t in tabs))
            self.assertEqual(whole_sum(blob), 0xB1B0AFBA)  # the checksum a font file must have
            for i in range(len(tabs) - 1):
                self.assertEqual(tabs[i][1] % 4, 0)
        a = faces[0][1]
        t = {tag: a[o:o + ln] for tag, o, ln in self.a.sfnt_tables(a)}
        self.assertEqual(t[b"glyf"], shared)  # the face's own data came across
        self.assertNotIn(b"DSIG", t)  # the signature would no longer match

    def test_broken_collections(self):
        c = ttc([(face("A"), b"\x00\x01\x00\x00")])
        with self.assertRaises(ValueError):
            self.a.split_font(c[:30])  # cut off
        bad = bytearray(c)
        bad[12:16] = (10 ** 6).to_bytes(4, "big")  # a face that starts outside the file
        with self.assertRaises(ValueError):
            self.a.split_font(bytes(bad))
        huge = b"ttcf" + struct.pack(">HHI", 1, 0, 100000) + b"\0" * 20
        with self.assertRaises(ValueError):
            self.a.split_font(huge)

    def test_big_collections_are_capped(self):
        c = ttc([(face("F%d" % i), b"\x00\x01\x00\x00") for i in range(20)])
        self.assertEqual(len(self.a.split_font(c)), self.a.FONT_MAX_FACES)

    @unittest.skipUnless(os.path.exists("/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"), "no real collection on this computer")
    def test_a_real_collection(self):
        with open("/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc", "rb") as f:
            faces = self.a.split_font(f.read())
        self.assertGreaterEqual(len(faces), 2)
        for ext, blob, name in faces:
            self.assertEqual(whole_sum(blob), 0xB1B0AFBA)
            self.assertTrue(name)


class FontWebTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="fonttest-")
        self.a = load_agent(self.dir)
        self.p = self.a.Player("http://srv.test")
        self.web = self.a.Web({"player": self.p, "cmds": Queue(), "dev": {"name": "Den", "server": "http://srv.test"}}, "127.0.0.1", 0)
        self.web.start()
        self.ttf = sfnt(face("Web Font"))

    def tearDown(self):
        self.web.stop()
        shutil.rmtree(self.dir, ignore_errors=True)

    def raw(self, method, path, body=None, key="access", ctype="application/json", uc=True, header=None):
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

    def js(self, method, path, body=None, **kw):
        r, data = self.raw(method, path, json.dumps(body) if body is not None else None, **kw)
        try:
            return r.status, json.loads(data)
        except ValueError:
            return r.status, None

    def up(self, data, name="x.ttf", **kw):
        r, out = self.raw("POST", "/api/font?name=" + name, data, ctype="application/octet-stream", **kw)
        return r.status, (json.loads(out) if out[:1] == b"{" else None)

    def test_upload_serve_and_list(self):
        code, j = self.up(self.ttf)
        self.assertEqual(code, 200)
        fid = j["ids"][0]
        self.assertEqual(j["fonts"][0]["name"], "Web Font Regular")
        self.assertEqual(self.js("GET", "/api/state")[1]["fonts"][0]["id"], fid)
        r, data = self.raw("GET", "/api/font/" + fid, key="display")
        self.assertEqual((r.status, r.getheader("Content-Type"), data), (200, "font/ttf", self.ttf))
        self.assertIn("immutable", r.getheader("Cache-Control"))
        self.assertEqual(self.raw("GET", "/api/font/" + fid, key=None)[0].status, 401)
        self.assertEqual(self.raw("GET", "/api/font/../../x")[0].status, 404)
        self.assertEqual(oct(os.stat(os.path.join(self.dir, "fonts", fid + ".ttf")).st_mode & 0o777), "0o600")

    def test_collection_upload_adds_every_face(self):
        c = ttc([(face("One"), b"\x00\x01\x00\x00"), (face("Two"), b"\x00\x01\x00\x00")])
        code, j = self.up(c, "Family.ttc")
        self.assertEqual((code, len(j["ids"])), (200, 2))
        self.assertEqual([f["name"] for f in j["fonts"]], ["One Regular", "Two Regular"])

    def test_upload_is_the_owners_only_and_checked(self):
        self.assertEqual(self.up(self.ttf, key="display")[0], 401)
        self.assertEqual(self.up(self.ttf, key=None)[0], 401)
        self.assertEqual(self.raw("POST", "/api/font", self.ttf, ctype="application/octet-stream", uc=False)[0].status, 403)
        self.assertEqual(self.up(b"<html>not a font at all</html>", "evil.ttf")[0], 400)  # the name does not matter, the bytes do
        self.assertEqual(self.up(b"")[0], 413)
        r, _ = self.raw("POST", "/api/font", None, ctype="application/octet-stream", header={"Content-Length": str(self.a.FONT_MAX_BYTES + 1)})
        self.assertEqual(r.status, 413)

    def test_label_comes_from_the_file_name_when_the_font_has_none(self):
        w = b"wOF2" + b"\0\0\0\0" + (40).to_bytes(4, "big") + b"\0" * 28
        code, j = self.up(w, "My%20Cool%3Cfont%3E.woff2")
        self.assertEqual((code, j["fonts"][0]["name"]), (200, "My Coolfont"))

    def test_count_limit(self):
        self.a.FONT_MAX_COUNT = 2
        self.assertEqual(self.up(self.ttf)[0], 200)
        self.assertEqual(self.up(self.ttf)[0], 200)
        code, j = self.up(self.ttf)
        self.assertEqual(code, 400)
        self.assertIn("Delete some", j["error"])
        c = ttc([(face("A"), b"\x00\x01\x00\x00"), (face("B"), b"\x00\x01\x00\x00")])
        self.a.FONT_MAX_COUNT = 3
        self.assertEqual(self.up(c)[0], 400)  # a collection must fit as a whole

    def test_delete_clears_what_pointed_at_it(self):
        fid = self.up(self.ttf)[1]["ids"][0]
        board = self.js("GET", "/api/board")[1]["board"]
        board["scenes"][0]["font"] = fid
        self.js("POST", "/api/board", {"board": board})
        self.js("POST", "/api/settings", {"tv": {"font": fid, "font_clock": fid}})
        st = self.js("GET", "/api/state")[1]["tv"]
        self.assertEqual((st["font"], st["font_clock"]), (fid, fid))
        code, j = self.js("POST", "/api/font/delete", {"id": fid})
        self.assertEqual((code, j["fonts"], j["tv"]["font"], j["tv"]["font_clock"], j["board"]["scenes"][0]["font"]), (200, [], "", "", ""))
        self.assertEqual(os.listdir(os.path.join(self.dir, "fonts")), [])  # the name file went too
        self.assertEqual(self.js("POST", "/api/font/delete", {"id": "../x"})[0], 404)

    def test_settings_are_validated(self):
        tv = self.a.clean_tv({"font": "../../x", "font_clock": "ZZZZZZZZZZZZ"}, self.a.TV_DEFAULTS)
        self.assertEqual((tv["font"], tv["font_clock"]), ("", ""))
        tv = self.a.clean_tv({"font": "0123456789ab"}, self.a.TV_DEFAULTS)
        self.assertEqual(tv["font"], "0123456789ab")
        b = self.a.clean_board({"scenes": [{"widgets": [], "font": "0123456789ab"}, {"widgets": [], "font": "bad"}, {"widgets": []}]}, self.a.BOARD_DEFAULTS)
        self.assertEqual([s["font"] for s in b["scenes"]], ["0123456789ab", "", ""])

    def test_scene_font_reaches_the_tv_page(self):
        board = self.js("GET", "/api/board")[1]["board"]
        board["scenes"][0]["font"] = "0123456789ab"
        self.js("POST", "/api/board", {"board": board})
        self.js("POST", "/api/settings", {"tv": {"idle": "board"}})
        self.assertEqual(self.js("GET", "/api/display", key="display")[1]["board"]["scenes"][0]["font"], "0123456789ab")


if __name__ == "__main__":
    unittest.main()
