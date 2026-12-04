"""Tests for the DLNA / UPnP part of the receiver (agent.py). Run from the repository root:  python3 -m unittest discover -s connect -v
Everything runs on this computer's loopback: a real Dlna server, a "player" that is a few shell commands, no multicast and no sound."""
import http.client
import importlib.util
import json
import os
import shutil
import socket
import tempfile
import threading
import time
import unittest
import xml.etree.ElementTree as ET
from http.server import BaseHTTPRequestHandler, HTTPServer
from queue import Queue, Empty

HERE = os.path.dirname(os.path.abspath(__file__))
AVT = "urn:schemas-upnp-org:service:AVTransport:1"
RCS = "urn:schemas-upnp-org:service:RenderingControl:1"
CM = "urn:schemas-upnp-org:service:ConnectionManager:1"
SQ = "http://192.168.1.5:8000/song%201.flac"
DIDL = ('<DIDL-Lite xmlns="urn:schemas-upnp-org:metadata-1-0/DIDL-Lite/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:upnp="urn:schemas-upnp-org:metadata-1-0/upnp/">'
        '<item id="1" parentID="0" restricted="1"><dc:title>Midnight City</dc:title><upnp:artist>M83</upnp:artist><upnp:album>Hurry Up</upnp:album>'
        '<upnp:albumArtURI>https://example.com/c.jpg</upnp:albumArtURI><res duration="0:03:35">http://192.168.1.5:8000/a.flac</res></item></DIDL-Lite>')


def load_agent(config_dir):
    os.environ["UC_CONFIG_DIR"] = config_dir
    spec = importlib.util.spec_from_file_location("agent", os.path.join(HERE, "agent.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class PureTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp(prefix="dlnatest-")
        cls.a = load_agent(cls.dir)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.dir, ignore_errors=True)

    def test_times(self):
        a = self.a
        self.assertEqual(a.fmt_time(0), "0:00:00")
        self.assertEqual(a.fmt_time(3725.9), "1:02:05")
        self.assertEqual(a.parse_time("0:03:35"), 215)
        self.assertEqual(a.parse_time("00:01:30.500"), 90.5)
        for bad in ("", "NOT_IMPLEMENTED", "1:70:00", "-0:00:05", "12", "0:0:5", "0:03:35 and more"):
            self.assertIsNone(a.parse_time(bad), bad)

    def test_only_your_own_network_is_listened_to(self):
        a = self.a
        for ok in ("127.0.0.1", "192.168.1.20", "10.0.0.7", "172.16.5.5", "169.254.3.3", "::1", "::ffff:192.168.1.5"):
            self.assertTrue(a.private_ip(ok), ok)
        for no in ("8.8.8.8", "1.1.1.1", "93.184.216.34", "2001:4860:4860::8888", "", "nonsense", "::ffff:8.8.8.8"):
            self.assertFalse(a.private_ip(no), no)

    def test_a_controller_can_only_hand_over_an_http_address(self):
        a = self.a
        for ok in ("http://192.168.1.5:8000/a.flac", "https://example.com/a.mp3?x=1&y=2", SQ):
            self.assertTrue(a.media_url_ok(ok), ok)
        for no in ("", "file:///etc/passwd", "ftp://x/y", "rtsp://x/y", "/etc/passwd", "javascript:alert(1)", "http://", "http:///a", "http://a/b c", "http://a/\"x",
                   "http://a/'x", "http://a/<x>", "http://a/\\x", "http://a/\nb", "http://a/" + "x" * 2100, "$(reboot)", "-i http://a"):
            self.assertFalse(a.media_url_ok(no), no[:40])

    def test_didl(self):
        i = self.a.parse_didl(DIDL)
        self.assertEqual((i["title"], i["artist"], i["album"], i["cover"], i["dur"]), ("Midnight City", "M83", "Hurry Up", "https://example.com/c.jpg", 215))
        self.assertEqual(self.a.parse_didl("not xml"), {})
        self.assertEqual(self.a.parse_didl(""), {})
        self.assertEqual(self.a.parse_didl("<a>" * 100), {})
        self.assertEqual(self.a.parse_didl("x" * 50000), {})
        http_cover = DIDL.replace("https://example.com/c.jpg", "http://192.168.1.5/c.jpg")
        self.assertNotIn("cover", self.a.parse_didl(http_cover))  # the TV page shows https pictures only

    def test_soap(self):
        body = f'<?xml version="1.0"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/"><s:Body><u:Play xmlns:u="{AVT}"><InstanceID>0</InstanceID><Speed>1</Speed></u:Play></s:Body></s:Envelope>'
        self.assertEqual(self.a.parse_soap(body), ("Play", {"InstanceID": "0", "Speed": "1"}))
        for bad in ("", "nope", "<a/>", "<Envelope><Body/></Envelope>", "<Envelope><Body><a/><b/></Body></Envelope>"):
            with self.assertRaises(ValueError):
                self.a.parse_soap(bad)
        fault = self.a.soap_fault(718, "Invalid <InstanceID>")
        ET.fromstring(fault)
        self.assertIn("<errorCode>718</errorCode>", fault)
        self.assertIn("&lt;InstanceID&gt;", fault)

    def test_the_service_descriptions_are_consistent(self):
        a = self.a
        for name, (actions, variables) in a.SPEC.items():
            root = ET.fromstring(a.scpd_xml(name))
            ns = {"u": "urn:schemas-upnp-org:service-1-0"}
            declared = {e.text for e in root.findall(".//u:stateVariable/u:name", ns)}
            self.assertEqual(len(declared), len(variables), name)
            for aname, (ins, outs) in actions.items():
                for arg, var in ins + outs:
                    self.assertIn(var, declared, f"{name}.{aname}.{arg} -> {var}")
            self.assertEqual({e.text for e in root.findall("./u:actionList/u:action/u:name", ns)}, set(actions))
            # every action has a handler
            for aname in actions:
                self.assertTrue(hasattr(a.Dlna, f"act_{name}_{aname}"), f"{name}.{aname}")
        self.assertEqual(set(a.SPEC), set(a.SERVICES))

    def test_discovery_packets(self):
        a = self.a
        udn = "11111111-2222-3333-4444-555555555555"
        loc = "http://192.168.1.9:49152/dlna/desc.xml"
        all_ = a.ssdp_answer("ssdp:all", loc, udn)
        self.assertEqual(len(all_), 6)
        self.assertEqual(len(a.ssdp_answer(a.DEVICE_TYPE, loc, udn)), 1)
        self.assertEqual(len(a.ssdp_answer("upnp:rootdevice", loc, udn)), 1)
        self.assertEqual(a.ssdp_answer("urn:schemas-upnp-org:device:MediaServer:1", loc, udn), [])
        self.assertIn(b"LOCATION: " + loc.encode(), all_[0])
        self.assertTrue(all_[0].startswith(b"HTTP/1.1 200 OK\r\n"))
        alive = a.ssdp_notify("alive", loc, udn)
        bye = a.ssdp_notify("byebye", loc, udn)
        self.assertEqual((len(alive), len(bye)), (6, 6))
        self.assertIn(b"NTS: ssdp:alive", alive[0])
        self.assertIn(b"LOCATION", alive[0])
        self.assertIn(b"NTS: ssdp:byebye", bye[0])
        self.assertNotIn(b"LOCATION", bye[0])

    def test_the_server_can_only_ask_for_the_usual_things(self):
        a = self.a
        for act in ("play", "pause", "resume", "seek", "volume", "stop", "skip"):
            self.assertTrue(a.server_command_ok({"action": act}))
        for act in ("play_url", "dlna_stop", "", None, "PLAY", "rm"):
            self.assertFalse(a.server_command_ok({"action": act}), act)
        for junk in (None, "play", ["play"], 5):
            self.assertFalse(a.server_command_ok(junk))



class Rig(unittest.TestCase):
    """A real Dlna server on loopback with a player whose command records the address it was given."""
    play = 'sh -c \'echo "$UC_URL" >> "%OUT%"; exec sleep 600\''

    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="dlnatest-")
        self.a = load_agent(self.dir)
        self.out = os.path.join(self.dir, "out.txt")
        with open(os.path.join(self.dir, "commands.ini"), "w") as f:
            f.write("[commands]\nplay = " + self.play.replace("%OUT%", self.out) + "\nvolume =\nbefore =\nafter =\n")
        self.p = self.a.Player("http://srv.test")
        self.q = Queue()
        self.dev = {"name": "Living room", "token": "tok"}
        self.d = self.a.Dlna({"player": self.p, "cmds": self.q, "dev": self.dev}, port=0, host="127.0.0.1", discover=False)
        self.d.start()
        self.port = self.d.port
        self.stop = threading.Event()
        self.seen = []
        threading.Thread(target=self.pump, daemon=True).start()

    def pump(self):
        while not self.stop.is_set():
            try:
                c = self.q.get(timeout=0.05)
                self.seen.append(c.get("action"))
                self.p.command(c)
            except Empty:
                pass
            self.p.check()

    def tearDown(self):
        self.stop.set()
        self.d.stop()
        self.p.kill()
        shutil.rmtree(self.dir, ignore_errors=True)

    def soap(self, svc, action, args=None, headers=None, body=None, raw=False):
        stype = {"AVTransport": AVT, "RenderingControl": RCS, "ConnectionManager": CM}[svc]
        inner = "".join(f"<{k}>{self.a.xesc(str(v))}</{k}>" for k, v in (args or {"InstanceID": 0}).items())
        data = body if body is not None else (f'<?xml version="1.0"?><s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" s:encodingStyle="http://schemas.xmlsoap.org/soap/encoding/">'
                                              f'<s:Body><u:{action} xmlns:u="{stype}">{inner}</u:{action}></s:Body></s:Envelope>')
        h = {"Content-Type": 'text/xml; charset="utf-8"', "SOAPACTION": f'"{stype}#{action}"'}
        h.update(headers or {})
        h = {k: v for k, v in h.items() if v is not None}
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        c.request("POST", f"/dlna/{svc}/control", data if isinstance(data, bytes) else data.encode(), h)
        r = c.getresponse()
        text = r.read().decode()
        c.close()
        if raw:
            return r.status, text
        root = ET.fromstring(text) if text.strip().startswith("<") else None
        out = {}
        if root is not None:
            for e in root.iter():
                if len(e) == 0 and e.tag.rsplit("}", 1)[-1] not in ("faultcode", "faultstring"):
                    out[e.tag.rsplit("}", 1)[-1]] = e.text or ""
        return r.status, out

    def get(self, path, headers=None):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        c.request("GET", path, headers=headers or {})
        r = c.getresponse()
        body = r.read().decode()
        c.close()
        return r.status, body

    def state(self):
        return self.soap("AVTransport", "GetTransportInfo")[1]["CurrentTransportState"]

    def until(self, fn, seconds=4.0, msg="condition"):
        end = time.time() + seconds
        while time.time() < end:
            v = fn()
            if v:
                return v
            time.sleep(0.05)
        self.fail(f"timed out waiting for {msg}")

    def played(self):
        if not os.path.exists(self.out):
            return []
        with open(self.out) as f:
            return f.read().split()

    def load(self, uri=SQ, meta=DIDL):
        st, out = self.soap("AVTransport", "SetAVTransportURI", {"InstanceID": 0, "CurrentURI": uri, "CurrentURIMetaData": meta})
        self.assertEqual(st, 200, out)


class ControlTests(Rig):
    def test_description_and_service_pages(self):
        st, body = self.get("/dlna/desc.xml")
        self.assertEqual(st, 200)
        root = ET.fromstring(body)
        ns = {"d": "urn:schemas-upnp-org:device-1-0"}
        self.assertEqual(root.find("./d:device/d:friendlyName", ns).text, "Living room")
        self.assertEqual(root.find("./d:device/d:deviceType", ns).text, self.a.DEVICE_TYPE)
        self.assertTrue(root.find("./d:device/d:UDN", ns).text.startswith("uuid:"))
        self.assertEqual(len(root.findall(".//d:service", ns)), 3)
        for s in ("AVTransport", "RenderingControl", "ConnectionManager"):
            st, x = self.get(f"/dlna/{s}/scpd.xml")
            self.assertEqual(st, 200)
            ET.fromstring(x)
        self.assertEqual(self.get("/nope")[0], 404)
        self.assertEqual(self.get("/dlna/Nope/scpd.xml")[0], 404)

    def test_the_same_device_keeps_its_identity(self):
        other = self.a.Dlna({"player": self.p, "cmds": self.q, "dev": dict(self.dev)}, port=0, host="127.0.0.1", discover=False)
        try:
            self.assertEqual(other.uuid, self.d.uuid)
        finally:
            other.httpd.server_close()
        third = self.a.Dlna({"player": self.p, "cmds": self.q, "dev": {"name": "Living room", "token": "other"}}, port=0, host="127.0.0.1", discover=False)
        try:
            self.assertNotEqual(third.uuid, self.d.uuid)
        finally:
            third.httpd.server_close()

    def test_set_play_pause_resume_seek_stop(self):
        self.assertEqual(self.state(), "NO_MEDIA_PRESENT")
        self.load()
        self.assertEqual(self.state(), "STOPPED")
        self.assertEqual(self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})[0], 200)
        self.assertEqual(self.state(), "PLAYING")  # at once, before the player has even started
        self.until(lambda: self.played(), msg="the player to be started")
        self.assertEqual(self.played(), [SQ])  # the address reached the player (as UC_URL), unchanged
        self.assertEqual(self.p.about()["title"], "Midnight City")
        self.assertEqual(self.p.about()["artist"], "M83")
        st, pos = self.soap("AVTransport", "GetPositionInfo")
        self.assertEqual((pos["TrackDuration"], pos["TrackURI"]), ("0:03:35", SQ))
        self.assertEqual(self.soap("AVTransport", "Pause")[0], 200)
        self.assertEqual(self.state(), "PAUSED_PLAYBACK")
        self.assertFalse(self.p.playing)
        self.assertEqual(self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})[0], 200)
        self.until(lambda: self.p.playing, msg="resume")
        self.assertEqual(self.soap("AVTransport", "Seek", {"InstanceID": 0, "Unit": "REL_TIME", "Target": "0:01:30"})[0], 200)
        self.until(lambda: self.p.pos() >= 90, msg="the seek")
        self.assertTrue(self.soap("AVTransport", "GetPositionInfo")[1]["RelTime"].startswith("0:01:3"))
        self.assertEqual(self.soap("AVTransport", "Stop")[0], 200)
        self.assertEqual(self.state(), "STOPPED")
        self.until(lambda: not self.p.playing, msg="stop")
        self.assertIn("stop", self.seen)
        self.assertEqual(self.soap("AVTransport", "Pause")[0], 500)  # nothing to pause: 701

    def test_volume_and_mute(self):
        self.assertEqual(self.soap("RenderingControl", "SetVolume", {"InstanceID": 0, "Channel": "Master", "DesiredVolume": 35})[0], 200)
        self.assertEqual(self.soap("RenderingControl", "GetVolume", {"InstanceID": 0, "Channel": "Master"})[1]["CurrentVolume"], "35")
        self.until(lambda: self.p.volume == 35, msg="volume")
        self.assertEqual(self.soap("RenderingControl", "SetMute", {"InstanceID": 0, "Channel": "Master", "DesiredMute": 1})[0], 200)
        self.assertEqual(self.soap("RenderingControl", "GetMute", {"InstanceID": 0, "Channel": "Master"})[1]["CurrentMute"], "1")
        self.until(lambda: self.p.volume == 0, msg="mute")
        self.assertEqual(self.soap("RenderingControl", "SetMute", {"InstanceID": 0, "Channel": "Master", "DesiredMute": 0})[0], 200)
        self.until(lambda: self.p.volume == 35, msg="unmute restores the volume")
        st, e = self.soap("RenderingControl", "SetVolume", {"InstanceID": 0, "Channel": "Master", "DesiredVolume": 101})
        self.assertEqual((st, e["errorCode"]), (500, "601"))
        st, e = self.soap("RenderingControl", "SetVolume", {"InstanceID": 0, "Channel": "Master", "DesiredVolume": "loud"})
        self.assertEqual((st, e["errorCode"]), (500, "402"))
        st, e = self.soap("RenderingControl", "GetVolume", {"InstanceID": 0, "Channel": "LF"})
        self.assertEqual((st, e["errorCode"]), (500, "402"))

    def test_connection_manager(self):
        st, o = self.soap("ConnectionManager", "GetProtocolInfo", {})
        self.assertIn("http-get:*:audio/flac:*", o["Sink"])
        self.assertEqual(self.soap("ConnectionManager", "GetCurrentConnectionIDs", {})[1]["ConnectionIDs"], "0")
        self.assertEqual(self.soap("ConnectionManager", "GetCurrentConnectionInfo", {"ConnectionID": 0})[0], 200)
        self.assertEqual(self.soap("ConnectionManager", "GetCurrentConnectionInfo", {"ConnectionID": 5})[1]["errorCode"], "706")

    def test_wrong_requests_are_refused(self):
        st, e = self.soap("AVTransport", "Play", {"InstanceID": 7, "Speed": 1})
        self.assertEqual((st, e["errorCode"]), (500, "718"))
        st, e = self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.assertEqual((st, e["errorCode"]), (500, "701"))  # no address yet
        for bad in ("file:///etc/passwd", "ftp://x/y", "javascript:1", "http://a/b c", "$(reboot)"):
            st, e = self.soap("AVTransport", "SetAVTransportURI", {"InstanceID": 0, "CurrentURI": bad, "CurrentURIMetaData": ""})
            self.assertEqual((st, e["errorCode"]), (500, "716"), bad)
        self.assertEqual(self.state(), "NO_MEDIA_PRESENT")
        self.load()
        st, e = self.soap("AVTransport", "Seek", {"InstanceID": 0, "Unit": "REL_TIME", "Target": "soon"})
        self.assertEqual((st, e["errorCode"]), (500, "711"))
        st, e = self.soap("AVTransport", "Seek", {"InstanceID": 0, "Unit": "FRAME", "Target": "1"})
        self.assertEqual((st, e["errorCode"]), (500, "710"))
        st, e = self.soap("AVTransport", "SetPlayMode", {"InstanceID": 0, "NewPlayMode": "RANDOM"})
        self.assertEqual((st, e["errorCode"]), (500, "712"))
        self.assertEqual(self.soap("AVTransport", "Previous")[1]["errorCode"], "701")
        self.assertEqual(self.soap("AVTransport", "Next")[1]["errorCode"], "701")
        # an action the service does not have, and one that does not match the header
        self.assertEqual(self.soap("AVTransport", "Reboot")[0], 500)
        st, _ = self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1}, headers={"SOAPACTION": f'"{AVT}#Stop"'})
        self.assertEqual(st, 400)
        self.assertEqual(self.played(), [])  # nothing above ever reached the player

    def test_a_web_page_cannot_drive_it(self):
        # a browser cannot send the SOAPACTION header without asking first (and nothing here answers that), so a request without it is refused; so is anything with an Origin
        st, _ = self.soap("AVTransport", "GetTransportInfo", headers={"SOAPACTION": None}, raw=True)
        self.assertEqual(st, 400)
        st, _ = self.soap("AVTransport", "GetTransportInfo", headers={"Origin": "http://evil.example"}, raw=True)
        self.assertEqual(st, 403)
        self.assertEqual(self.get("/dlna/desc.xml", {"Origin": "http://evil.example"})[0], 403)
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        c.request("OPTIONS", "/dlna/AVTransport/control", headers={"Origin": "http://evil.example", "Access-Control-Request-Method": "POST"})
        r = c.getresponse()
        r.read()
        self.assertNotIn(r.status, (200, 204))
        self.assertIsNone(r.getheader("Access-Control-Allow-Origin"))

    def test_bad_bodies(self):
        self.assertEqual(self.soap("AVTransport", "Play", body="not xml at all", raw=True)[0], 400)
        self.assertEqual(self.soap("AVTransport", "Play", body="x" * 70000, raw=True)[0], 400)
        bomb = '<?xml version="1.0"?><!DOCTYPE l [<!ENTITY a "' + "A" * 1000 + '">' + "".join(f'<!ENTITY b{i} "&a;&a;&a;&a;&a;&a;&a;&a;">' for i in range(1)) + ']><s:Envelope xmlns:s="x"><s:Body><u:Play xmlns:u="y">&b0;</u:Play></s:Body></s:Envelope>'
        st, _ = self.soap("AVTransport", "Play", body=bomb, raw=True)
        self.assertIn(st, (400, 500))
        self.assertEqual(self.state(), "NO_MEDIA_PRESENT")  # still alive, still answering

    def test_the_player_will_not_take_other_addresses_even_from_the_queue(self):
        self.p.command({"action": "play_url", "url": "file:///etc/passwd", "info": {}})
        self.assertIsNone(self.p.track)
        self.p.command({"action": "play_url", "url": "http://a/b c", "info": {}})
        self.assertIsNone(self.p.track)
        self.p.command({"action": "play", "url": "http://192.168.1.5/a.flac"})  # the server's own command still insists on the paired server
        self.assertIsNone(self.p.track)
        self.assertEqual(self.played(), [])


class FlowTests(Rig):
    play = 'sh -c \'echo "$UC_URL" >> "%OUT%"; sleep 0.4\''

    def test_a_song_that_ends_is_not_the_servers_song_ending(self):
        self.load()
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.until(lambda: self.p.finished == 1, msg="the song to end")
        self.assertEqual(self.p.ended, 0)  # the Undertow server would move on to its own next song if this counted
        self.until(lambda: self.state() == "STOPPED", msg="the state to become STOPPED")
        self.assertEqual(self.soap("AVTransport", "GetTransportInfo")[1]["CurrentTransportStatus"], "OK")

    def test_the_next_song_follows_on_its_own(self):
        b = "http://192.168.1.5:8000/second.flac"
        self.load()
        self.assertEqual(self.soap("AVTransport", "SetNextAVTransportURI", {"InstanceID": 0, "NextURI": b, "NextURIMetaData": ""})[0], 200)
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.until(lambda: self.played() == [SQ, b], seconds=6, msg="the second song")
        self.assertEqual(self.soap("AVTransport", "GetMediaInfo")[1]["CurrentURI"], b)
        self.until(lambda: self.state() == "STOPPED", seconds=6, msg="the end")
        self.assertEqual(self.p.ended, 0)

    def test_play_again_after_the_end(self):
        self.load()
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.until(lambda: self.state() == "STOPPED", seconds=6, msg="the end")
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.until(lambda: len(self.played()) == 2, seconds=6, msg="a second play")

    def test_the_servers_own_song_takes_over(self):
        self.load()
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.until(lambda: self.played(), msg="start")
        time.sleep(3.2)  # past the moment where "just asked" counts as playing
        self.p.command({"action": "stop"})
        self.until(lambda: self.state() == "STOPPED", msg="the controller to see it stopped")


class SkipTests(Rig):
    def test_skip_on_a_dlna_song_does_not_advance_the_servers_queue(self):
        self.load()
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        self.until(lambda: self.p.playing, msg="start")
        self.q.put({"action": "skip"})
        self.until(lambda: self.p.finished == 1, msg="skip")
        self.assertEqual(self.p.ended, 0)


class EventTests(Rig):
    def setUp(self):
        super().setUp()
        self.notes = Queue()
        notes = self.notes

        class H(BaseHTTPRequestHandler):
            def do_NOTIFY(self):
                n = int(self.headers.get("Content-Length") or 0)
                notes.put((dict(self.headers), self.rfile.read(n).decode()))
                self.send_response(200)
                self.send_header("Content-Length", "0")
                self.end_headers()

            def log_message(self, *a):
                pass
        self.cb = HTTPServer(("127.0.0.1", 0), H)
        threading.Thread(target=self.cb.serve_forever, daemon=True).start()

    def tearDown(self):
        self.cb.shutdown()
        self.cb.server_close()
        super().tearDown()

    def sub(self, svc, callback=None, headers=None):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        h = {"CALLBACK": f"<{callback or f'http://127.0.0.1:{self.cb.server_address[1]}/ev'}>", "NT": "upnp:event", "TIMEOUT": "Second-300"}
        h.update(headers or {})
        h = {k: v for k, v in h.items() if v is not None}
        c.request("SUBSCRIBE", f"/dlna/{svc}/event", headers=h)
        r = c.getresponse()
        r.read()
        c.close()
        return r

    def test_subscribe_gets_the_state_and_the_changes(self):
        r = self.sub("AVTransport")
        self.assertEqual(r.status, 200)
        sid = r.getheader("SID")
        self.assertTrue(sid.startswith("uuid:"))
        self.assertTrue(r.getheader("TIMEOUT").startswith("Second-"))
        headers, body = self.notes.get(timeout=3)
        self.assertEqual((headers["NT"], headers["NTS"], headers["SID"], headers["SEQ"]), ("upnp:event", "upnp:propchange", sid, "0"))
        self.assertIn("NO_MEDIA_PRESENT", ET.fromstring(body).findtext(".//LastChange"))
        self.load()
        self.soap("AVTransport", "Play", {"InstanceID": 0, "Speed": 1})
        seen = ""
        end = time.time() + 4
        while "PLAYING" not in seen and time.time() < end:
            try:
                h2, b2 = self.notes.get(timeout=1)
                seen += ET.fromstring(b2).findtext(".//LastChange") or ""
                self.assertEqual(h2["SID"], sid)
            except Empty:
                pass
        self.assertIn('TransportState val="PLAYING"', seen)
        self.assertIn(SQ, seen)
        # renew, then unsubscribe
        r = self.sub("AVTransport", headers={"SID": sid, "CALLBACK": None, "NT": None})
        self.assertEqual(r.status, 200)
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        c.request("UNSUBSCRIBE", "/dlna/AVTransport/event", headers={"SID": sid})
        self.assertEqual(c.getresponse().status, 200)
        c.close()
        self.assertEqual(self.sub("AVTransport", headers={"SID": sid, "CALLBACK": None, "NT": None}).status, 412)

    def test_events_only_go_back_to_the_computer_that_asked(self):
        for cb in ("http://192.168.9.9:80/ev", "http://8.8.8.8/ev", "https://127.0.0.1/ev", "http://localhost:1/ev", "ftp://127.0.0.1/x", "garbage"):
            self.assertEqual(self.sub("AVTransport", callback=cb).status, 412, cb)
        self.assertEqual(self.sub("AVTransport", headers={"NT": "upnp:other"}).status, 412)
        self.assertEqual(self.sub("AVTransport", headers={"CALLBACK": ""}).status, 412)
        self.assertEqual(self.sub("AVTransport", headers={"SID": "uuid:unknown", "CALLBACK": None, "NT": None}).status, 412)
        self.assertEqual(len(self.d.subs), 0)

    def test_not_too_many_subscribers(self):
        codes = [self.sub("RenderingControl").status for _ in range(20)]
        self.assertEqual(codes.count(200), 16)
        self.assertEqual(codes[-1], 503)

    def test_volume_events(self):
        sid = self.sub("RenderingControl").getheader("SID")
        self.notes.get(timeout=3)
        self.soap("RenderingControl", "SetVolume", {"InstanceID": 0, "Channel": "Master", "DesiredVolume": 22})
        end, seen = time.time() + 4, ""
        while 'val="22"' not in seen and time.time() < end:
            try:
                seen += ET.fromstring(self.notes.get(timeout=1)[1]).findtext(".//LastChange") or ""
            except Empty:
                pass
        self.assertIn('Volume channel="Master" val="22"', seen)
        self.assertTrue(sid)


class DiscoveryTests(Rig):
    def test_it_answers_a_search_and_ignores_the_rest(self):
        s = self.a.Ssdp(self.d, port=0, join=False, max_delay=0)
        s.start()
        try:
            c = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
            c.settimeout(1.0)

            def ask(st, man='"ssdp:discover"', mx=1):
                c.sendto((f'M-SEARCH * HTTP/1.1\r\nHOST: 239.255.255.250:1900\r\nMAN: {man}\r\nMX: {mx}\r\nST: {st}\r\n\r\n').encode(), ("127.0.0.1", s.port))
                out = []
                try:
                    while True:
                        out.append(c.recvfrom(2048)[0].decode())
                except socket.timeout:
                    return out
            got = ask(self.a.DEVICE_TYPE)
            self.assertEqual(len(got), 1)
            self.assertIn(f"LOCATION: http://127.0.0.1:{self.d.port}/dlna/desc.xml", got[0])
            self.assertIn(f"USN: uuid:{self.d.uuid}::{self.a.DEVICE_TYPE}", got[0])
            self.assertEqual(len(ask("ssdp:all")), 6)
            self.assertEqual(ask("urn:schemas-upnp-org:device:MediaServer:1"), [])
            self.assertEqual(ask(self.a.DEVICE_TYPE, man='"something:else"'), [])
            c.sendto(b"GET / HTTP/1.1\r\n\r\n", ("127.0.0.1", s.port))
            c.sendto(b"\xff\xfe\x00garbage", ("127.0.0.1", s.port))
            self.assertEqual(len(ask("upnp:rootdevice")), 1)  # still answering
            # at most 20 answers per sender per 10 seconds
            c.settimeout(0.1)  # quick, so the 30 searches fit inside the 10 seconds
            total = 0
            for _ in range(30):
                total += len(ask("upnp:rootdevice"))
            self.assertLessEqual(total, 20)
            self.assertGreater(total, 0)
        finally:
            s.stop()


class ControlSwitchTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="dlnatest-")
        self.a = load_agent(self.dir)
        self.p = self.a.Player("http://srv.test")
        self.q = Queue()

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def test_on_and_off(self):
        ctl = self.a.DlnaControl(self.p, self.q, {"name": "Den", "token": "t"}, port=0, discover=False)
        self.assertFalse(ctl.status()["on"])
        ctl.set(True)
        st = ctl.status()
        self.assertTrue(st["on"])
        self.assertTrue(st["address"].endswith("/dlna/desc.xml"))
        c = http.client.HTTPConnection("127.0.0.1", ctl.d.port, timeout=3)
        c.request("GET", "/dlna/desc.xml")
        self.assertEqual(c.getresponse().status, 200)
        c.close()
        ctl.set(True)  # again: nothing happens
        ctl.set(False)
        self.assertFalse(ctl.status()["on"])
        self.assertEqual(self.q.get_nowait(), {"action": "dlna_stop"})  # whatever a controller was playing stops
        ctl.set(False)

    def test_a_taken_port_is_reported(self):
        s = socket.socket()
        s.bind(("0.0.0.0", 0))
        s.listen(1)
        try:
            ctl = self.a.DlnaControl(self.p, self.q, {"name": "Den", "token": "t"}, port=s.getsockname()[1], discover=False)
            with self.assertRaises(OSError):
                ctl.set(True)
            self.assertFalse(ctl.status()["on"])
        finally:
            s.close()


class WebSwitchTests(unittest.TestCase):
    """The control page's switch: /api/dlna turns it on and off, remembers the choice, and is as locked as the rest of the page."""

    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="dlnatest-")
        self.a = load_agent(self.dir)
        self.p = self.a.Player("http://srv.test")
        self.q = Queue()
        self.ctl = self.a.DlnaControl(self.p, self.q, {"name": "Den", "token": "t"}, port=0, discover=False)
        self.web = self.a.Web({"player": self.p, "cmds": self.q, "dev": {"name": "Den", "server": "http://srv.test"}, "dlna": self.ctl}, "127.0.0.1", 0)
        self.web.start()

    def tearDown(self):
        self.ctl.stop()
        self.web.stop()
        shutil.rmtree(self.dir, ignore_errors=True)

    def req(self, method, path, body=None, key=True, csrf=True):
        h = {}
        if key:
            h["Cookie"] = "uc_key=" + self.web.settings["access"]
        if method == "POST":
            h["Content-Type"] = "application/json"
            if csrf:
                h["X-UC"] = "1"
        c = http.client.HTTPConnection("127.0.0.1", self.web.port, timeout=5)
        c.request(method, path, json.dumps(body) if body is not None else None, h)
        r = c.getresponse()
        data = r.read()
        c.close()
        try:
            return r.status, json.loads(data)
        except ValueError:
            return r.status, None

    def test_switch(self):
        st, d = self.req("GET", "/api/state")
        self.assertEqual(st, 200)
        self.assertFalse(d["dlna"]["on"])
        st, d = self.req("POST", "/api/dlna", {"on": True})
        self.assertEqual(st, 200)
        self.assertTrue(d["on"])
        self.assertTrue(self.ctl.status()["on"])
        self.assertTrue(self.a.load_web()["dlna"])  # remembered for the next start
        self.assertTrue(self.req("GET", "/api/dlna")[1]["on"])
        self.assertTrue(self.req("GET", "/api/state")[1]["dlna"]["on"])
        st, d = self.req("POST", "/api/dlna", {"on": False})
        self.assertEqual((st, d["on"]), (200, False))
        self.assertFalse(self.a.load_web()["dlna"])

    def test_locked_like_the_rest(self):
        self.assertNotEqual(self.req("POST", "/api/dlna", {"on": True}, key=False)[0], 200)
        self.assertNotEqual(self.req("POST", "/api/dlna", {"on": True}, csrf=False)[0], 200)
        self.assertFalse(self.ctl.status()["on"])

    def test_a_taken_port_is_an_error_not_a_crash(self):
        s = socket.socket()
        s.bind(("0.0.0.0", 0))
        s.listen(1)
        try:
            self.ctl.port = s.getsockname()[1]
            st, d = self.req("POST", "/api/dlna", {"on": True})
            self.assertEqual(st, 400)
            self.assertIn("Could not start DLNA", d["error"])
            self.assertFalse(self.a.load_web().get("dlna"))
        finally:
            s.close()



if __name__ == "__main__":
    unittest.main()
