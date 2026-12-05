"""Tests for the idle board (widgets, weather) in the receiver. Run from the repository root:  python3 -m unittest discover -s connect -v
No network: web requests are replaced by canned answers."""
import http.client
import importlib.util
import json
import os
import shutil
import tempfile
import time
import unittest
import urllib.error
from queue import Queue

HERE = os.path.dirname(os.path.abspath(__file__))


def load_agent(config_dir):
    os.environ["UC_CONFIG_DIR"] = config_dir
    spec = importlib.util.spec_from_file_location("agent", os.path.join(HERE, "agent.py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


DAYS = ["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08"]
OM = {"current": {"temperature_2m": 3.4, "apparent_temperature": 0.8, "relative_humidity_2m": 81, "weather_code": 61, "wind_speed_10m": 14.2, "is_day": 1},
      "daily": {"time": DAYS, "weather_code": [61, 3, 0, 71, 95], "temperature_2m_max": [4, 5, 7, 1, 6], "temperature_2m_min": [0, 1, 2, -3, 3],
                "sunrise": [d + "T07:45" for d in DAYS], "sunset": [d + "T15:55" for d in DAYS]}}


class CleanTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp(prefix="boardtest-")
        cls.a = load_agent(cls.dir)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.dir, ignore_errors=True)

    def clean(self, d):
        return self.a.clean_board(d, self.a.BOARD_DEFAULTS)

    def test_defaults_when_garbage(self):
        for junk in (None, 5, "x", [], {"widgets": "no"}, {"widgets": [1, None, {"type": "evil"}]}):
            b = self.clean(junk)
            self.assertTrue(all(w["type"] in self.a.WIDGET_TYPES for w in b["scenes"][0]["widgets"]))
        self.assertEqual(self.clean({"widgets": [1, {"type": "evil"}]})["scenes"][0]["widgets"], [])

    def test_widgets_are_clamped_to_the_grid(self):
        b = self.clean({"widgets": [{"id": "a", "type": "clock", "x": 99, "y": -5, "w": 99, "h": 0, "opt": {"seconds": True}}, {"type": "text", "x": 2, "y": 2, "w": 3.7, "h": True, "opt": {"text": "<b>hi\x00</b>", "size": 9}}]})
        c, t = b["scenes"][0]["widgets"]
        self.assertEqual((c["x"], c["y"]), (11, 0))
        self.assertTrue(c["x"] + c["w"] <= 12 and c["y"] + c["h"] <= 8 and c["w"] >= 1 and c["h"] >= 1)
        self.assertTrue(c["opt"]["seconds"] and not c["opt"]["h24"] and c["opt"]["date"])
        self.assertEqual(t["opt"], {"text": "bhi/b", "size": 3})
        self.assertEqual(t["w"], 3)

    def test_ids_are_unique_and_plain(self):
        b = self.clean({"widgets": [{"id": "<x>", "type": "weather"}, {"id": "a", "type": "weather"}, {"id": "a", "type": "weather"}]})
        ids = [w["id"] for w in b["scenes"][0]["widgets"]]
        self.assertEqual(len(set(ids)), 3)
        self.assertTrue(all(i.isalnum() for i in ids))

    def test_at_most_twelve(self):
        self.assertEqual(len(self.clean({"widgets": [{"type": "clock"}] * 40})["scenes"][0]["widgets"]), 12)

    def test_weather_settings(self):
        b = self.clean({"weather": {"source": "homeassistant", "unit": "f", "lat": 52.5, "lon": 13.4, "place": "Berlin<>", "ha_url": "http://ha.local:8123/", "ha_entity": "weather.home"}})["weather"]
        self.assertEqual((b["source"], b["unit"], b["lat"], b["lon"], b["place"]), ("homeassistant", "f", 52.5, 13.4, "Berlin"))
        self.assertEqual((b["ha_url"], b["ha_entity"]), ("http://ha.local:8123", "weather.home"))

    def test_weather_rejects_bad_values(self):
        b = self.clean({"weather": {"source": "evil", "unit": "k", "lat": 999, "lon": "x", "ha_url": "file:///etc/passwd", "ha_entity": "../../x"}})["weather"]
        d = self.a.BOARD_DEFAULTS["weather"]
        self.assertEqual(b, d)
        self.assertEqual(self.clean({"weather": {"ha_url": "javascript:alert(1)"}})["weather"]["ha_url"], "")

    def test_idle_board_is_a_valid_tv_choice(self):
        self.assertEqual(self.a.clean_tv({"idle": "board"}, self.a.TV_DEFAULTS)["idle"], "board")
        self.assertEqual(self.a.clean_tv({"idle": "nope"}, self.a.TV_DEFAULTS)["idle"], "clock")

    def test_http_json_refuses_other_schemes(self):
        for u in ("file:///etc/passwd", "ftp://x/y", "gopher://x"):
            with self.assertRaises(ValueError):
                self.a.http_json(u)


class WeatherTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="boardtest-")
        self.a = load_agent(self.dir)
        self.calls = []
        self.answers = {}
        self.a.http_json = self.fake
        self.cfg = dict(self.a.BOARD_DEFAULTS["weather"], lat=52.52, lon=13.41, place="Berlin, Germany")

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def fake(self, url, headers=None, timeout=8, limit=0):
        self.calls.append((url, headers))
        for k, v in self.answers.items():
            if k in url:
                if isinstance(v, Exception):
                    raise v
                return v
        raise ValueError("unexpected " + url)

    def wait(self, w, cfg, token="", ok=True):
        for _ in range(100):
            r = w.get(cfg, token)
            if (r["data"] if ok else r["error"]):
                return r
            time.sleep(0.02)
        self.fail("no answer")

    def test_open_meteo(self):
        self.answers["/v1/forecast"] = OM
        r = self.wait(self.a.Weather(), self.cfg)["data"]
        self.assertEqual((r["temp"], r["feels"], r["humidity"], r["wind"], r["icon"], r["label"], r["unit"]), (3, 1, 81, 14, "rain", "Light rain", "C"))
        self.assertEqual([d["hi"] for d in r["days"]], [4, 5, 7, 1, 6])
        self.assertEqual((r["sunrise"], r["sunset"]), ("07:45", "15:55"))
        self.assertIn("latitude=52.52", self.calls[0][0])

    def test_fahrenheit_is_asked_of_the_service(self):
        self.answers["/v1/forecast"] = OM
        self.wait(self.a.Weather(), dict(self.cfg, unit="f"))
        self.assertIn("temperature_unit=fahrenheit", self.calls[0][0])
        self.assertIn("wind_speed_unit=mph", self.calls[0][0])

    def test_cached_for_ten_minutes_then_refetched(self):
        self.answers["/v1/forecast"] = OM
        w = self.a.Weather()
        self.wait(w, self.cfg)
        for _ in range(5):
            w.get(self.cfg, "")
        time.sleep(0.1)
        self.assertEqual(len(self.calls), 1)
        w.at -= 601
        w.get(self.cfg, "")
        time.sleep(0.2)
        self.assertEqual(len(self.calls), 2)

    def test_changed_settings_refetch_at_once(self):
        self.answers["/v1/forecast"] = OM
        w = self.a.Weather()
        self.wait(w, self.cfg)
        r = w.get(dict(self.cfg, lat=1.0), "")
        self.assertIsNone(r["data"])  # the old place is not shown for the new one
        self.wait(w, dict(self.cfg, lat=1.0))
        self.assertEqual(len(self.calls), 2)

    def test_no_place_is_an_error_message(self):
        r = self.wait(self.a.Weather(), dict(self.cfg, lat=None, lon=None), ok=False)
        self.assertIn("No place", r["error"])
        self.assertEqual(self.calls, [])

    def test_failure_keeps_the_old_data_and_reports(self):
        self.answers["/v1/forecast"] = OM
        w = self.a.Weather()
        self.wait(w, self.cfg)
        self.answers["/v1/forecast"] = urllib.error.URLError("down")
        w.at -= 601
        for _ in range(100):
            r = w.get(self.cfg, "")
            if r["error"]:
                break
            time.sleep(0.02)
        self.assertTrue(r["error"].startswith("Could not get the weather"))
        self.assertEqual(r["data"]["temp"], 3)

    def test_home_assistant_weather_entity(self):
        self.answers["/api/states/weather.home"] = {"state": "partlycloudy", "attributes": {"temperature": 68, "temperature_unit": "°F", "humidity": 40, "wind_speed": 5.4, "friendly_name": "Home"}}
        cfg = dict(self.cfg, source="homeassistant", ha_url="http://ha.local:8123", ha_entity="weather.home")
        r = self.wait(self.a.Weather(), cfg, "secret")["data"]
        self.assertEqual((r["temp"], r["unit"], r["icon"], r["humidity"], r["wind"]), (20, "C", "partly", 40, 5))
        self.assertEqual(self.calls[0][1], {"Authorization": "Bearer secret"})
        self.assertEqual(self.calls[0][0], "http://ha.local:8123/api/states/weather.home")

    def test_home_assistant_sensor_and_missing_token(self):
        self.answers["/api/states/sensor.out"] = {"state": "7.4", "attributes": {"unit_of_measurement": "°C", "friendly_name": "Outside"}}
        cfg = dict(self.cfg, source="homeassistant", ha_url="http://ha.local:8123", ha_entity="sensor.out", place="")
        r = self.wait(self.a.Weather(), cfg, "t")["data"]
        self.assertEqual((r["temp"], r["icon"], r["place"]), (7, "none", "Outside"))
        r = self.wait(self.a.Weather(), cfg, "", ok=False)
        self.assertIn("not set up", r["error"])

    def test_home_assistant_unavailable_sensor(self):
        self.answers["/api/states/sensor.out"] = {"state": "unavailable", "attributes": {}}
        cfg = dict(self.cfg, source="homeassistant", ha_url="http://ha.local:8123", ha_entity="sensor.out")
        self.assertIn("no temperature", self.wait(self.a.Weather(), cfg, "t", ok=False)["error"])

    def test_geocode(self):
        self.answers["geocoding-api"] = {"results": [{"name": "Berlin", "admin1": "Berlin", "country": "Germany", "latitude": 52.52, "longitude": 13.405}, {"junk": 1}]}
        r = self.a.geocode("Berlin")
        self.assertEqual(r, [{"name": "Berlin", "region": "Berlin", "country": "Germany", "lat": 52.52, "lon": 13.405}])
        self.assertIn("name=Berlin", self.calls[0][0])
        self.answers["geocoding-api"] = {}
        self.assertEqual(self.a.geocode("Nowhere"), [])
        with self.assertRaises(ValueError):
            self.a.geocode("a")

    def test_ha_entities_filter(self):
        self.answers["/api/states"] = [{"entity_id": "light.a", "state": "on", "attributes": {}},
                                       {"entity_id": "sensor.t", "state": "7", "attributes": {"device_class": "temperature", "unit_of_measurement": "°C", "friendly_name": "T"}},
                                       {"entity_id": "sensor.power", "state": "3", "attributes": {"device_class": "power"}},
                                       {"entity_id": "weather.home", "state": "sunny", "attributes": {"friendly_name": "Home"}}]
        self.assertEqual([e["id"] for e in self.a.ha_entities("http://ha", "t")], ["weather.home", "sensor.t"])


class WebBoardTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="boardtest-")
        self.a = load_agent(self.dir)
        self.a.http_json = self.fake
        self.answers = {"/v1/forecast": OM}
        self.p = self.a.Player("http://srv.test")
        self.web = self.a.Web({"player": self.p, "cmds": Queue(), "dev": {"name": "Den", "server": "http://srv.test"}}, "127.0.0.1", 0)
        self.web.start()

    def tearDown(self):
        self.web.stop()
        shutil.rmtree(self.dir, ignore_errors=True)

    def fake(self, url, headers=None, timeout=8, limit=0):
        for k, v in self.answers.items():
            if k in url:
                if isinstance(v, Exception):
                    raise v
                return v
        raise ValueError("unexpected " + url)

    def req(self, method, path, body=None, key="access", header=None):
        h = dict(header or {})
        if key == "access":
            h["Cookie"] = "uc_key=" + self.web.settings["access"]
        elif key == "display":
            h["X-UC-Display"] = self.web.settings["display"]
        if method == "POST":
            h["Content-Type"] = "application/json"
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

    def test_save_and_reload(self):
        st, d = self.req("POST", "/api/board", {"board": {"widgets": [{"type": "clock", "x": 1, "y": 1, "w": 4, "h": 3}], "weather": {"unit": "f"}}})
        self.assertEqual(st, 200)
        self.assertEqual(d["board"]["weather"]["unit"], "f")
        self.assertEqual(self.a.load_web()["board"]["scenes"][0]["widgets"][0]["w"], 4)  # remembered on disk
        self.assertEqual(self.req("GET", "/api/board")[1]["board"], d["board"])

    def test_board_is_locked_to_the_owner(self):
        self.assertEqual(self.req("GET", "/api/board", key=None)[0], 401)
        self.assertEqual(self.req("POST", "/api/board", {"board": {}}, key=None)[0], 401)
        self.assertEqual(self.req("GET", "/api/board", key="display")[0], 401)  # the TV key cannot read or change it
        self.assertEqual(self.req("POST", "/api/geocode", {"q": "Berlin"}, key="display")[0], 401)
        self.assertEqual(self.req("POST", "/api/ha/entities", {}, key="display")[0], 401)
        st, _ = self.req("POST", "/api/board", {"board": {}}, header={"Origin": "http://evil.example"})
        self.assertEqual(st, 403)

    def test_the_token_never_comes_back(self):
        st, d = self.req("POST", "/api/board", {"board": {}, "ha_token": "TOPSECRETTOKEN"})
        self.assertTrue(d["ha_token_set"])
        for path in ("/api/board", "/api/state"):
            self.assertNotIn("TOPSECRETTOKEN", json.dumps(self.req("GET", path)[1]))
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        self.assertNotIn("TOPSECRETTOKEN", json.dumps(self.req("GET", "/api/display", key="display")[1]))
        self.assertEqual(self.a.load_web()["ha_token"], "TOPSECRETTOKEN")
        self.assertFalse(self.req("POST", "/api/board", {"board": {}, "ha_token": ""})[1]["ha_token_set"])
        self.assertTrue(self.req("POST", "/api/board", {"board": {}})[1]["ha_token_set"] is False)

    def test_display_has_the_board_only_when_idle_board(self):
        self.req("POST", "/api/board", {"board": {"widgets": [{"type": "weather", "w": 4, "h": 4}], "weather": {"lat": 52.5, "lon": 13.4, "place": "Berlin"}}})
        self.assertNotIn("board", self.req("GET", "/api/display", key="display")[1])  # idle is "clock"
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertEqual(d["board"]["scenes"][0]["widgets"][0]["type"], "weather")
        for _ in range(100):
            d = self.req("GET", "/api/display", key="display")[1]
            if d["weather"]["data"]:
                break
            time.sleep(0.02)
        self.assertEqual(d["weather"]["data"]["temp"], 3)

    def test_nothing_is_fetched_without_a_weather_widget_or_while_playing(self):
        self.answers["/v1/forecast"] = AssertionError("must not fetch")
        self.req("POST", "/api/board", {"board": {"widgets": [{"type": "clock"}], "weather": {"lat": 1, "lon": 1}}})
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertNotIn("weather", d)
        self.req("POST", "/api/board", {"board": {"widgets": [{"type": "weather"}]}})
        self.p.track = {"id": "1", "url": "http://srv.test/a", "dur": 10.0, "title": "T", "song": "T", "artist": "", "album": "", "cover": ""}
        self.p.playing, self.p.base, self.p.t0 = True, 0.0, time.monotonic()
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertNotIn("board", d)
        self.assertNotIn("weather", d)

    def test_geocode_and_errors(self):
        self.answers["geocoding-api"] = {"results": [{"name": "Berlin", "country": "Germany", "latitude": 52.5, "longitude": 13.4}]}
        st, d = self.req("POST", "/api/geocode", {"q": "Berlin"})
        self.assertEqual((st, d["results"][0]["name"]), (200, "Berlin"))
        self.assertEqual(self.req("POST", "/api/geocode", {"q": "a"})[0], 400)
        self.answers["geocoding-api"] = urllib.error.URLError("offline")
        self.assertEqual(self.req("POST", "/api/geocode", {"q": "Berlin"})[0], 400)

    def test_ha_entities_endpoint(self):
        self.assertEqual(self.req("POST", "/api/ha/entities", {})[0], 400)  # nothing to connect to yet
        self.answers["/api/states"] = [{"entity_id": "weather.home", "state": "sunny", "attributes": {"friendly_name": "Home"}}]
        st, d = self.req("POST", "/api/ha/entities", {"url": "http://ha.local:8123", "token": "abc"})
        self.assertEqual((st, d["entities"][0]["id"]), (200, "weather.home"))
        self.assertEqual(self.req("POST", "/api/ha/entities", {"url": "file:///etc", "token": "abc"})[0], 400)
        self.answers["/api/states"] = urllib.error.HTTPError("u", 401, "no", {}, None)
        st, d = self.req("POST", "/api/ha/entities", {"url": "http://ha.local:8123", "token": "bad"})
        self.assertEqual(st, 400)
        self.assertIn("token", d["error"])

    def test_new_ui_files_are_served(self):
        for name in ("board.js", "board.css", "boardedit.js"):
            self.assertIn(name, self.a.UI_FILES)


RSS = b"""<?xml version="1.0"?><rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd"><channel><title>Show &amp; Tell</title>
<itunes:image href="https://img.example/a.jpg"/>
<item><title>Old one</title><pubDate>Mon, 01 Dec 2025 10:00:00 GMT</pubDate></item>
<item><title>Big news &lt;b&gt;now&lt;/b&gt; - The Paper</title><source url="http://x">The Paper</source><pubDate>Fri, 04 Dec 2026 10:00:00 GMT</pubDate></item>
<item><title></title></item></channel></rss>"""
ATOM = b"""<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Atom Blog</title><logo>http://insecure.example/l.png</logo>
<entry><title>Hello</title><updated>2026-12-04T09:00:00Z</updated></entry><entry><title>Newer</title><published>2026-12-05T09:00:00+00:00</published></entry></feed>"""


class FeedTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="boardtest-")
        self.a = load_agent(self.dir)
        self.pages = {}
        self.calls = []
        self.a.fetch_bytes = self.fake

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def fake(self, url, headers=None, timeout=8, limit=0):
        self.calls.append(url)
        v = self.pages.get(url)
        if isinstance(v, Exception):
            raise v
        if v is None:
            raise ValueError("unexpected " + url)
        return v

    def test_rss(self):
        f = self.a.parse_feed(RSS)
        self.assertEqual((f["title"], f["image"]), ("Show & Tell", "https://img.example/a.jpg"))
        self.assertEqual([i["title"] for i in f["items"]], ["Big news now", "Old one"])  # newest first, tags and the paper's name removed, empty titles dropped
        self.assertEqual(f["items"][0]["source"], "The Paper")
        self.assertEqual(f["items"][1]["source"], "Show & Tell")
        self.assertTrue(f["items"][0]["ts"] > f["items"][1]["ts"] > 0)

    def test_atom_and_http_images_are_dropped(self):
        f = self.a.parse_feed(ATOM)
        self.assertEqual([i["title"] for i in f["items"]], ["Newer", "Hello"])
        self.assertEqual(f["image"], "")  # http image: the TV page only shows https

    def test_bad_feeds(self):
        for junk in (b"<html><body>hi</body></html>", b"not xml", b"", b"<rss><nothing/></rss>"):
            with self.assertRaises(ValueError):
                self.a.parse_feed(junk)
        bomb = b'<?xml version="1.0"?><!DOCTYPE r [<!ENTITY a "aaaa"><!ENTITY b "&a;&a;">]><rss><channel><title>&b;</title></channel></rss>'
        with self.assertRaises(ValueError):
            self.a.parse_feed(bomb)

    def test_count_is_limited(self):
        many = b"<rss><channel><title>t</title>" + b"".join(b"<item><title>n%d</title></item>" % i for i in range(100)) + b"</channel></rss>"
        self.assertEqual(len(self.a.parse_feed(many)["items"]), 12)

    def test_fetch_bytes_refuses_other_schemes(self):
        self.a.fetch_bytes = None
        spec = importlib.util.spec_from_file_location("agent2", os.path.join(HERE, "agent.py"))
        m = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(m)
        for u in ("file:///etc/passwd", "ftp://x/y"):
            with self.assertRaises(ValueError):
                m.fetch_bytes(u)

    def test_feeds_cache_and_failure(self):
        self.pages["http://f/1"] = RSS
        fe = self.a.Feeds()
        for _ in range(100):
            r = fe.get(["http://f/1"])
            if r["http://f/1"]["data"]:
                break
            time.sleep(0.02)
        self.assertEqual(r["http://f/1"]["data"]["title"], "Show & Tell")
        for _ in range(5):
            fe.get(["http://f/1"])
        time.sleep(0.1)
        self.assertEqual(len(self.calls), 1)
        self.pages["http://f/1"] = urllib.error.URLError("down")
        fe.cache["http://f/1"]["at"] -= 901
        for _ in range(100):
            r = fe.get(["http://f/1"])
            if r["http://f/1"]["error"]:
                break
            time.sleep(0.02)
        self.assertTrue(r["http://f/1"]["error"])
        self.assertTrue(r["http://f/1"]["data"])  # the old items stay on screen
        fe.get([])
        self.assertEqual(fe.cache, {})  # feeds no longer on the board are forgotten

    def test_clean_feeds(self):
        c = lambda o, t="news": self.a.clean_board({"widgets": [{"type": t, "opt": o}]}, self.a.BOARD_DEFAULTS)["scenes"][0]["widgets"][0]["opt"]
        o = c({"feeds": ["http://a/1", "https://a/2", "https://a/2", "file:///etc/passwd", "javascript:x", 5, "https://a/3 x", "https://a/4", "https://a/5"], "count": 99})
        self.assertEqual(o["feeds"], ["http://a/1", "https://a/2", "https://a/4", "https://a/5"])
        self.assertEqual(o["count"], 8)
        self.assertEqual(c({}, "podcasts"), {"feeds": [], "count": 2})
        ws = [{"type": "news", "opt": {"feeds": ["http://a/%d" % i for i in range(4)]}} for _ in range(4)]
        b = self.a.clean_board({"widgets": ws}, self.a.BOARD_DEFAULTS)
        self.assertEqual(sum(len(w["opt"]["feeds"]) for w in b["scenes"][0]["widgets"]), 8)


class WebFeedTests(WebBoardTests):
    def setUp(self):
        super().setUp()
        self.pages = {"http://f/news": RSS, "http://f/pod": ATOM}
        self.a.fetch_bytes = lambda url, headers=None, timeout=8, limit=0: self.pages[url] if url in self.pages else (_ for _ in ()).throw(urllib.error.URLError("nope"))

    def test_display_carries_the_feeds_of_the_board_only(self):
        self.req("POST", "/api/board", {"board": {"widgets": [{"type": "news", "w": 5, "h": 4, "opt": {"feeds": ["http://f/news"], "count": 3}}]}})
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        for _ in range(100):
            d = self.req("GET", "/api/display", key="display")[1]
            if d["feeds"]["http://f/news"]["data"]:
                break
            time.sleep(0.02)
        self.assertEqual(d["feeds"]["http://f/news"]["data"]["items"][0]["title"], "Big news now")
        self.assertNotIn("weather", d)  # no weather widget: no weather fetch

    def test_feed_test_endpoint(self):
        st, d = self.req("POST", "/api/feed/test", {"url": "http://f/pod"})
        self.assertEqual((st, d["title"], d["items"]), (200, "Atom Blog", ["Newer", "Hello"]))
        self.assertEqual(self.req("POST", "/api/feed/test", {"url": "file:///etc/passwd"})[0], 400)
        self.assertEqual(self.req("POST", "/api/feed/test", {"url": "http://f/missing"})[0], 400)
        self.assertEqual(self.req("POST", "/api/feed/test", {"url": "http://f/pod"}, key="display")[0], 401)

    def test_podcast_search(self):
        self.answers["itunes.apple.com"] = {"results": [{"collectionName": "Show", "artistName": "Me", "feedUrl": "https://feeds.example/show.xml"}, {"collectionName": "No feed"}, {"collectionName": "Bad", "feedUrl": "file:///x"}]}
        st, d = self.req("POST", "/api/podcast/search", {"q": "show"})
        self.assertEqual((st, d["results"]), (200, [{"name": "Show", "author": "Me", "url": "https://feeds.example/show.xml"}]))
        self.assertEqual(self.req("POST", "/api/podcast/search", {"q": "s"})[0], 400)
        self.assertEqual(self.req("POST", "/api/podcast/search", {"q": "show"}, key="display")[0], 401)


class PhotoTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="boardtest-")
        self.root = os.path.join(self.dir, "stick")
        self.out = os.path.join(self.dir, "elsewhere")
        for d in (self.root + "/trip/day1", self.root + "/.hidden", self.root + "/a/b/c/d", self.out):
            os.makedirs(d)
        w = lambda path, data=b"x": open(path, "wb").write(data)
        w(self.root + "/one.jpg"); w(self.root + "/Two.PNG"); w(self.root + "/notes.txt"); w(self.root + "/trip/day1/p.webp"); w(self.root + "/.hidden/h.jpg")
        w(self.root + "/a/b/c/d/deep.jpg"); w(self.root + "/empty.jpg", b"")
        w(self.out + "/secret.jpg", b"TOPSECRET")
        os.symlink(self.out + "/secret.jpg", self.root + "/link.jpg")
        os.symlink(self.out, self.root + "/linkdir")
        os.environ["UC_PHOTO_ROOTS"] = self.root
        self.a = load_agent(self.dir)

    def tearDown(self):
        os.environ.pop("UC_PHOTO_ROOTS", None)
        shutil.rmtree(self.dir, ignore_errors=True)

    def test_only_inside_the_allowed_places(self):
        self.assertEqual(self.a.photo_dir(self.root), os.path.realpath(self.root))
        self.assertTrue(self.a.photo_dir(self.root + "/trip"))
        for bad in (self.out, "/etc", "/", self.root + "/../elsewhere", self.root + "/linkdir", "relative/path", "", None, 5, self.root + "\x00", self.root + "/nope"):
            self.assertIsNone(self.a.photo_dir(bad), bad)

    def test_scan(self):
        names = self.a.scan_photos(self.root)
        self.assertEqual(sorted(names), ["Two.PNG", "one.jpg", "trip/day1/p.webp"])  # no text, hidden, empty, linked or too deep files
        big = self.root + "/big.jpg"
        with open(big, "wb") as f:
            f.truncate(self.a.PHOTO_MAX_BYTES + 1)
        self.assertNotIn("big.jpg", self.a.scan_photos(self.root))

    def test_serving_only_listed_names(self):
        ph = self.a.Photos()
        self.assertEqual(ph.file(self.root, "one.jpg"), (b"x", "image/jpeg"))
        self.assertEqual(ph.file(self.root, "trip/day1/p.webp")[1], "image/webp")
        for bad in ("link.jpg", "../elsewhere/secret.jpg", "/etc/passwd", "notes.txt", "linkdir/secret.jpg", "nope.jpg", "", "one.jpg/../../x"):
            self.assertIsNone(ph.file(self.root, bad), bad)
        self.assertIsNone(ph.file(self.out, "secret.jpg"))  # a folder outside the allowed places
        v = ph.get(self.root)
        self.assertEqual(len(v["rev"]), 8)
        self.assertEqual(v["error"], "")

    def test_missing_folder_messages(self):
        ph = self.a.Photos()
        self.assertIn("No folder", ph.get("")["error"])
        self.assertIn("not there", ph.get(self.root + "/gone")["error"])
        os.makedirs(self.root + "/emptydir")
        self.assertIn("No pictures", ph.get(self.root + "/emptydir")["error"])

    def test_new_pictures_show_up_after_a_minute(self):
        ph = self.a.Photos()
        before = ph.get(self.root)["rev"]
        open(self.root + "/new.gif", "wb").write(b"g")
        self.assertEqual(ph.get(self.root)["rev"], before)  # cached
        for c in ph.cache.values():
            c["at"] -= 61
        self.assertNotEqual(ph.get(self.root)["rev"], before)

    def test_browse(self):
        b = self.a.browse_folder(self.root)
        self.assertEqual(b["dirs"], ["a", "trip"])  # no hidden folders, and a link to a folder is not a folder to open
        self.assertEqual(b["images"], 4)  # the count is of picture names here; the slideshow only uses the ones scan_photos accepts
        self.assertIsNone(b["parent"])  # the allowed place itself has no way up
        self.assertEqual(self.a.browse_folder(self.root + "/trip")["parent"], os.path.realpath(self.root))
        with self.assertRaises(ValueError):
            self.a.browse_folder("/etc")

    def test_places(self):
        mounts = os.path.join(self.dir, "mounts")
        os.makedirs(self.dir + "/mnt/MY STICK")
        open(mounts, "w").write("/dev/sda1 / ext4 rw 0 0\n/dev/sdb1 %s vfat rw 0 0\n/dev/sdc1 /media/pi/CARD vfat rw 0 0\ntmpfs /run tmpfs rw 0 0\n" % (self.dir + "/mnt/MY\\040STICK").replace(" ", "\\040"))
        names = [p["name"] for p in self.a.photo_places(mounts)]
        self.assertIn("Home folder", names)
        self.assertNotIn("CARD", names)  # not mounted here in this test machine
        self.assertEqual([p for p in self.a.photo_places(os.path.join(self.dir, "none")) if p["kind"] == "usb"], [])

    def test_clean_photos(self):
        c = lambda o: self.a.clean_board({"widgets": [{"type": "photos", "opt": o}]}, self.a.BOARD_DEFAULTS)["scenes"][0]["widgets"][0]["opt"]
        self.assertEqual(c({}), {"folder": "", "interval": 15, "fit": "cover", "shuffle": True})
        self.assertEqual(c({"folder": "/media/pi/x", "interval": 1, "fit": "contain", "shuffle": False}), {"folder": "/media/pi/x", "interval": 3, "fit": "contain", "shuffle": False})
        self.assertEqual(c({"folder": "relative", "interval": 9999, "fit": "evil"}), {"folder": "", "interval": 300, "fit": "cover", "shuffle": True})


class WebPhotoTests(WebBoardTests):
    def setUp(self):
        self.root = tempfile.mkdtemp(prefix="photoroot-")
        open(self.root + "/a.jpg", "wb").write(b"JPEGDATA")
        open(self.root + "/b.png", "wb").write(b"PNGDATA")
        os.environ["UC_PHOTO_ROOTS"] = self.root
        super().setUp()
        self.req("POST", "/api/board", {"board": {"widgets": [{"id": "ph1", "type": "photos", "w": 12, "h": 8, "opt": {"folder": self.root}}]}})

    def tearDown(self):
        os.environ.pop("UC_PHOTO_ROOTS", None)
        shutil.rmtree(self.root, ignore_errors=True)
        super().tearDown()

    def raw(self, path, key="display"):
        h = {"X-UC-Display": self.web.settings["display"]} if key == "display" else {"Cookie": "uc_key=" + self.web.settings["access"]} if key == "access" else {}
        c = http.client.HTTPConnection("127.0.0.1", self.web.port, timeout=5)
        c.request("GET", path, headers=h)
        r = c.getresponse()
        data = r.read()
        c.close()
        return r.status, r.getheader("Content-Type"), r.getheader("Cache-Control"), data

    def test_list_and_files(self):
        st, ct, _, data = self.raw("/api/photolist?w=ph1")
        self.assertEqual((st, sorted(json.loads(data)["names"])), (200, ["a.jpg", "b.png"]))
        st, ct, cc, data = self.raw("/api/photo?w=ph1&f=a.jpg")
        self.assertEqual((st, ct, data), (200, "image/jpeg", b"JPEGDATA"))
        self.assertIn("max-age", cc)
        self.assertEqual(self.raw("/api/photo?w=ph1&f=b.png", key="access")[:2], (200, "image/png"))

    def test_locked_and_unknown(self):
        self.assertEqual(self.raw("/api/photolist?w=ph1", key=None)[0], 401)
        self.assertEqual(self.raw("/api/photo?w=ph1&f=a.jpg", key=None)[0], 401)
        self.assertEqual(self.raw("/api/photo?w=nope&f=a.jpg")[0], 404)
        for f in ("../x", "/etc/passwd", "zzz.jpg", ""):
            self.assertEqual(self.raw("/api/photo?w=ph1&f=" + f)[0], 404)
        self.assertEqual(self.raw("/api/photo?f=a.jpg")[0], 404)

    def test_display_reports_the_photos(self):
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertEqual(d["photos"]["ph1"]["count"], 2)
        self.assertEqual(d["photos"]["ph1"]["error"], "")
        self.assertNotIn(self.root, json.dumps(d))  # the page never learns where the folder is

    def test_folder_browser_is_owner_only_and_confined(self):
        st, d = self.req("POST", "/api/folders", {"path": self.root})
        self.assertEqual((st, d["images"]), (200, 2))
        self.assertTrue(d["places"])
        self.assertEqual(self.req("POST", "/api/folders", {"path": "/etc"})[0], 400)
        self.assertEqual(self.req("POST", "/api/folders", {}, key="display")[0], 401)
        self.assertEqual(self.req("POST", "/api/folders", {})[0], 200)


class SceneTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dir = tempfile.mkdtemp(prefix="boardtest-")
        cls.a = load_agent(cls.dir)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.dir, ignore_errors=True)

    def clean(self, d):
        return self.a.clean_board(d, self.a.BOARD_DEFAULTS)

    def test_default_is_one_scene(self):
        b = self.clean(None)
        self.assertEqual(len(b["scenes"]), 1)
        self.assertEqual([w["type"] for w in b["scenes"][0]["widgets"]], ["clock", "weather"])

    def test_a_board_from_before_scenes_becomes_one_scene(self):
        b = self.clean({"widgets": [{"type": "text", "opt": {"text": "hi"}}]})
        self.assertEqual(len(b["scenes"]), 1)
        self.assertEqual(b["scenes"][0]["widgets"][0]["opt"]["text"], "hi")
        with open(self.a.WEB_FILE, "w") as f:  # and the same when it is read from disk at start
            json.dump({"access": "a" * 30, "display": "d" * 30, "board": {"widgets": [{"type": "clock"}]}}, f)
        self.assertEqual(self.a.load_web()["board"]["scenes"][0]["widgets"][0]["type"], "clock")

    def test_scenes_are_cleaned(self):
        b = self.clean({"scenes": [{"id": "A<", "name": "Fotos<b>", "seconds": 1, "widgets": [{"type": "clock"}]}, {"name": "x" * 99, "seconds": 99999, "widgets": "no"}, 5, None]})
        self.assertEqual(len(b["scenes"]), 2)
        self.assertEqual((b["scenes"][0]["name"], b["scenes"][0]["seconds"]), ("Fotosb", 5))
        self.assertEqual((len(b["scenes"][1]["name"]), b["scenes"][1]["seconds"], b["scenes"][1]["widgets"]), (30, 600, []))
        self.assertEqual(len({sc["id"] for sc in b["scenes"]}), 2)

    def test_at_most_six_scenes_and_never_none(self):
        self.assertEqual(len(self.clean({"scenes": [{}] * 20})["scenes"]), 6)
        b = self.clean({"scenes": []})
        self.assertEqual(len(b["scenes"]), 1)
        self.assertEqual(b["scenes"][0]["widgets"], [])

    def test_widget_ids_are_unique_across_scenes_and_feeds_limited_for_the_board(self):
        sc = [{"widgets": [{"id": "same", "type": "news", "opt": {"feeds": ["http://a/%d" % i for i in range(4)]}}]} for _ in range(4)]
        b = self.clean({"scenes": sc})
        ids = [w["id"] for s in b["scenes"] for w in s["widgets"]]
        self.assertEqual(len(set(ids)), 4)
        self.assertEqual(sum(len(w["opt"]["feeds"]) for s in b["scenes"] for w in s["widgets"]), 8)

    def test_new_widget_options(self):
        c = lambda t, o: self.clean({"widgets": [{"type": t, "opt": o}]})["scenes"][0]["widgets"][0]["opt"]
        self.assertEqual(c("countdown", {"label": "Trip<>", "date": "2027-02-30"}), {"label": "Trip", "date": ""})  # not a real date
        self.assertEqual(c("countdown", {"label": "Trip", "date": "2027-02-28"}), {"label": "Trip", "date": "2027-02-28"})
        self.assertEqual(c("ha", {"entities": ["light.kitchen", "light.kitchen", "../x", 5, "sensor.t"] + ["sensor.s%d" % i for i in range(9)]})["entities"][:3], ["light.kitchen", "sensor.t", "sensor.s0"])
        self.assertEqual(len(c("ha", {"entities": ["sensor.s%d" % i for i in range(9)]})["entities"]), 6)
        self.assertEqual(c("recent", {"count": 99}), {"count": 8})
        self.assertEqual(c("sun", {"x": 1}), {})


class ExtrasTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp(prefix="boardtest-")
        self.a = load_agent(self.dir)
        self.old_tz = os.environ.get("TZ")
        os.environ["TZ"] = "Europe/Berlin"
        time.tzset()

    def tearDown(self):
        if self.old_tz is None:
            os.environ.pop("TZ", None)
        else:
            os.environ["TZ"] = self.old_tz
        time.tzset()
        shutil.rmtree(self.dir, ignore_errors=True)

    def at(self, y, m, d, h=12):
        return time.mktime((y, m, d, h, 0, 0, 0, 0, -1))

    def minutes(self, hhmm):
        return int(hhmm[:2]) * 60 + int(hhmm[3:])

    def test_sun_in_berlin(self):
        # published values: 5 December 2026 sunrise about 07:55 and sunset about 15:51 (CET), the longest night near 21 December
        r = self.a.sun_info(52.52, 13.405, self.at(2026, 12, 5))
        self.assertLess(abs(self.minutes(r["sunrise"]) - (7 * 60 + 55)), 6)
        self.assertLess(abs(self.minutes(r["sunset"]) - (15 * 60 + 51)), 6)
        self.assertLess(abs(r["daylight"] - 476), 8)
        s = self.a.sun_info(52.52, 13.405, self.at(2026, 6, 21))
        self.assertLess(abs(self.minutes(s["sunrise"]) - (4 * 60 + 43)), 8)  # CEST
        self.assertLess(abs(self.minutes(s["sunset"]) - (21 * 60 + 33)), 8)

    def test_sun_far_south_and_polar(self):
        r = self.a.sun_info(-33.87, 151.21, self.at(2026, 12, 5))  # Sydney: long summer day
        self.assertGreater(r["daylight"], 14 * 60)
        self.assertEqual(self.a.sun_info(78.2, 15.6, self.at(2026, 12, 21))["polar"], "night")  # Svalbard
        self.assertEqual(self.a.sun_info(78.2, 15.6, self.at(2026, 6, 21))["polar"], "day")
        self.assertIsNone(self.a.sun_info(78.2, 15.6, self.at(2026, 12, 21))["sunrise"])

    def test_moon(self):
        full = self.a.sun_info(0, 0, 948429600)["moon"]  # 21 Jan 2000 04:40 UTC, a full moon
        self.assertEqual(full["name"], "Full moon")
        self.assertGreater(full["lit"], 95)
        new = self.a.sun_info(0, 0, 947182440 + 3600)["moon"]  # 6 Jan 2000 18:14 UTC, a new moon
        self.assertEqual(new["name"], "New moon")
        self.assertLess(new["lit"], 3)
        quarter = self.a.sun_info(0, 0, 947182440 + 7.4 * 86400)["moon"]
        self.assertEqual(quarter["name"], "First quarter")
        self.assertTrue(0 <= quarter["phase"] < 0.5)

    def test_status_is_made_only_of_what_exists(self):
        s = self.a.status_info()
        for k, v in s.items():
            self.assertIn(k, ("temp", "load", "cpus", "mem", "uptime", "disk", "ip"))
            self.assertTrue(isinstance(v, (int, float, str)))
        if "mem" in s:
            self.assertTrue(0 <= s["mem"] <= 100)
        if "ip" in s:
            self.assertRegex(s["ip"], r"^\d+\.\d+\.\d+\.\d+$")

    def test_ha_states(self):
        calls = []

        def fake(url, token, path):
            calls.append((url, token, path))
            if path.endswith("sensor.bad"):
                raise urllib.error.URLError("down")
            return {"state": "21.5", "attributes": {"friendly_name": "Hall <b>", "unit_of_measurement": "\u00b0C"}}

        self.a.ha_get = fake
        h = self.a.HaStates()
        self.assertIn("Set the Home Assistant", h.get("", "", ["sensor.t"])["error"])
        self.assertEqual(h.get("", "", []), {"tiles": {}, "error": ""})
        for _ in range(100):
            r = h.get("http://ha:8123", "tok", ["sensor.t", "sensor.bad"])
            if len(r["tiles"]) == 2:
                break
            time.sleep(0.02)
        self.assertEqual(r["tiles"]["sensor.t"], {"name": "Hall", "state": "21.5", "unit": "\u00b0C"})
        self.assertEqual(r["tiles"]["sensor.bad"]["state"], "unavailable")
        n = len(calls)
        h.get("http://ha:8123", "tok", ["sensor.t"])
        time.sleep(0.1)
        self.assertEqual(len(calls), n)  # cached for 30 seconds
        self.assertEqual(set(h.get("http://ha:8123", "tok", ["sensor.t"])["tiles"]), {"sensor.t"})  # one no longer in use is forgotten

    def test_recent(self):
        p = self.a.Player("http://srv.test")
        r = self.a.Recent(p)
        r.look()
        self.assertEqual(r.list(5), [])
        for title in ("One", "One", "Two"):
            p.track = {"id": "1", "url": "http://srv.test/a", "dur": 10.0, "title": title, "song": title, "artist": "A", "album": "", "cover": ""}
            p.playing, p.base, p.t0 = True, 0.0, time.monotonic()
            r.look()
        self.assertEqual([i["title"] for i in r.list(5)], ["Two", "One"])  # newest first, no repeat of the same song
        p.track = None
        r.look()
        p.track = {"id": "1", "url": "http://srv.test/a", "dur": 10.0, "title": "Two", "song": "Two", "artist": "A", "album": "", "cover": ""}
        r.look()
        self.assertEqual([i["title"] for i in r.list(5)], ["Two", "Two", "One"])  # played again after a stop: counts again
        self.assertEqual(len(r.list(1)), 1)


class WebExtrasTests(WebBoardTests):
    def test_display_data_only_for_widgets_in_use_in_any_scene(self):
        self.req("POST", "/api/board", {"board": {"scenes": [{"widgets": [{"type": "clock"}]}, {"widgets": [{"type": "sun", "w": 4, "h": 4}, {"type": "status"}, {"type": "recent", "opt": {"count": 4}}]}], "weather": {"lat": 52.5, "lon": 13.4}}})
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertEqual(len(d["board"]["scenes"]), 2)
        self.assertIn("sunrise", d["sun"])
        self.assertIn("name", d["status"])
        self.assertEqual(d["recent"], [])
        self.assertNotIn("weather", d)
        self.assertNotIn("ha", d)

    def test_sun_without_a_place_says_so(self):
        self.req("POST", "/api/board", {"board": {"scenes": [{"widgets": [{"type": "sun"}]}]}})
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        self.assertIn("place", self.req("GET", "/api/display", key="display")[1]["sun"]["error"])

    def test_ha_tiles_use_the_saved_token_and_never_leak_it(self):
        self.a.ha_get = lambda url, token, path: {"state": "on", "attributes": {"friendly_name": "Door"}}
        self.req("POST", "/api/board", {"board": {"scenes": [{"widgets": [{"type": "ha", "opt": {"entities": ["binary_sensor.door"]}}]}], "weather": {"ha_url": "http://ha:8123"}}, "ha_token": "SECRETTOKEN"})
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        for _ in range(100):
            d = self.req("GET", "/api/display", key="display")[1]
            if d["ha"]["tiles"]:
                break
            time.sleep(0.02)
        self.assertEqual(d["ha"]["tiles"]["binary_sensor.door"]["state"], "on")
        self.assertNotIn("SECRETTOKEN", json.dumps(d))

    def test_ha_entities_all(self):
        self.answers["/api/states"] = [{"entity_id": "light.a", "state": "on", "attributes": {}}, {"entity_id": "weather.h", "state": "sunny", "attributes": {}}]
        self.assertEqual(len(self.req("POST", "/api/ha/entities", {"url": "http://ha:8123", "token": "t", "all": True})[1]["entities"]), 2)
        self.assertEqual(len(self.req("POST", "/api/ha/entities", {"url": "http://ha:8123", "token": "t"})[1]["entities"]), 1)

    def test_photos_in_a_later_scene_are_served(self):
        root = tempfile.mkdtemp(prefix="photoroot-")
        open(root + "/a.jpg", "wb").write(b"J")
        os.environ["UC_PHOTO_ROOTS"] = root
        try:
            self.req("POST", "/api/board", {"board": {"scenes": [{"widgets": [{"type": "clock"}]}, {"widgets": [{"id": "ph9", "type": "photos", "opt": {"folder": root}}]}]}})
            c = http.client.HTTPConnection("127.0.0.1", self.web.port, timeout=5)
            c.request("GET", "/api/photo?w=ph9&f=a.jpg", headers={"X-UC-Display": self.web.settings["display"]})
            r = c.getresponse()
            self.assertEqual((r.status, r.read()), (200, b"J"))
            c.close()
        finally:
            os.environ.pop("UC_PHOTO_ROOTS", None)
            shutil.rmtree(root, ignore_errors=True)


class BoardAlwaysTests(WebBoardTests):
    def play(self):
        self.p.track = {"id": "1", "url": "http://srv.test/a", "dur": 10.0, "title": "T", "song": "T", "artist": "", "album": "", "cover": ""}
        self.p.playing, self.p.base, self.p.t0 = True, 0.0, time.monotonic()

    def test_setting_is_a_plain_boolean(self):
        self.assertFalse(self.a.TV_DEFAULTS["board_always"])
        self.assertTrue(self.a.clean_tv({"board_always": True}, self.a.TV_DEFAULTS)["board_always"])
        self.assertFalse(self.a.clean_tv({"board_always": "yes"}, self.a.TV_DEFAULTS)["board_always"])
        self.assertTrue(self.req("POST", "/api/settings", {"tv": {"board_always": True}})[1]["tv"]["board_always"])
        self.assertTrue(self.req("POST", "/api/settings", {"tv": {"name": "x"}})[1]["tv"]["board_always"])  # a partial save keeps it

    def test_board_is_sent_while_playing_only_when_asked(self):
        self.req("POST", "/api/settings", {"tv": {"idle": "board"}})
        self.play()
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertNotIn("board", d)  # idle board: only when nothing plays
        self.req("POST", "/api/settings", {"tv": {"board_always": True}})
        d = self.req("GET", "/api/display", key="display")[1]
        self.assertIn("board", d)
        self.assertTrue(d["now"]["has_track"])  # what is playing is still sent, for a widget or the tab title

    def test_always_does_not_need_the_idle_choice(self):
        self.req("POST", "/api/settings", {"tv": {"idle": "clock", "board_always": True}})
        self.assertIn("board", self.req("GET", "/api/display", key="display")[1])


if __name__ == "__main__":
    unittest.main()
