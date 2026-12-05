// The Board tab: presets, a grid you drag and resize widgets on, and the weather place. Text from the receiver always goes in with textContent.
import { api, toast, $ } from "/ui/app.js";
import { fillWallSelect } from "/ui/wallpapers.js";
import { fillFontSelect } from "/ui/fonts.js";

const COLS = 12, ROWS = 8;
const NAMES = { clock: "Clock", text: "Text", weather: "Weather", forecast: "Forecast", news: "News", podcasts: "Podcasts", photos: "Photos", sun: "Sun and moon", status: "Pi status", countdown: "Countdown", ha: "Home Assistant", recent: "Recently played" };
const MIN = { clock: [2, 1], text: [1, 1], weather: [2, 2], forecast: [2, 2], news: [3, 2], podcasts: [3, 2], photos: [2, 2], sun: [2, 2], status: [2, 2], countdown: [2, 1], ha: [2, 1], recent: [3, 2] };
const W = (type, x, y, w, h, opt = {}) => ({ id: "w" + Math.random().toString(36).slice(2, 8), type, x, y, w, h, opt });
const CLOCK = { seconds: false, h24: false, date: true };
const PRESETS = {
  "Clock and weather": () => [W("clock", 0, 0, 7, 8, CLOCK), W("weather", 7, 0, 5, 8)],
  "Big clock": () => [W("clock", 0, 0, 12, 8, CLOCK)],
  "Weather first": () => [W("weather", 0, 0, 5, 8), W("forecast", 5, 0, 7, 8, { days: 5 })],
  "Dashboard": () => [W("clock", 0, 0, 6, 4, CLOCK), W("weather", 6, 0, 6, 4), W("forecast", 0, 4, 8, 4, { days: 5 }), W("text", 8, 4, 4, 4, { text: "Welcome home", size: 2 })],
  "Photo frame": () => [W("photos", 0, 0, 12, 8, { folder: "", interval: 15, fit: "cover", shuffle: true }), W("clock", 9, 6, 3, 2, { seconds: false, h24: false, date: false })],
  "News and weather": () => [W("clock", 0, 0, 5, 3, CLOCK), W("weather", 0, 3, 5, 5), W("news", 5, 0, 7, 8, { feeds: [GNEWS.top()], count: 6 })],
};
const REGIONS = { "United States": ["en-US", "US", "US:en"], "United Kingdom": ["en-GB", "GB", "GB:en"], "Germany": ["de", "DE", "DE:de"], "France": ["fr", "FR", "FR:fr"], "Canada": ["en-CA", "CA", "CA:en"], "Australia": ["en-AU", "AU", "AU:en"], "India": ["en-IN", "IN", "IN:en"], "Spain": ["es", "ES", "ES:es"], "Italy": ["it", "IT", "IT:it"], "Netherlands": ["nl", "NL", "NL:nl"], "Brazil": ["pt-BR", "BR", "BR:pt-419"], "Japan": ["ja", "JP", "JP:ja"] };
const TOPICS = { WORLD: "World", NATION: "National", BUSINESS: "Business", TECHNOLOGY: "Technology", ENTERTAINMENT: "Entertainment", SPORTS: "Sports", SCIENCE: "Science", HEALTH: "Health" };
const qs = (r) => "hl=" + r[0] + "&gl=" + r[1] + "&ceid=" + encodeURIComponent(r[2]);
const GNEWS = {
  top: (region = "United States") => "https://news.google.com/rss?" + qs(REGIONS[region]),
  topic: (t, region) => "https://news.google.com/rss/headlines/section/topic/" + t + "?" + qs(REGIONS[region]),
  search: (q, region) => "https://news.google.com/rss/search?q=" + encodeURIComponent(q) + "&" + qs(REGIONS[region]),
};
const PRESET_FEEDS = { "BBC News, world": "https://feeds.bbci.co.uk/news/world/rss.xml", "The Guardian, world": "https://www.theguardian.com/world/rss", "NPR, top stories": "https://feeds.npr.org/1001/rss.xml", "Al Jazeera": "https://www.aljazeera.com/xml/rss/all.xml", "Hacker News, front page": "https://hnrss.org/frontpage", "Ars Technica": "https://feeds.arstechnica.com/arstechnica/index" };
const SIZE = { clock: [4, 3], forecast: [4, 4], news: [4, 4], podcasts: [4, 4], photos: [4, 4], sun: [3, 4], status: [3, 4], recent: [4, 4], countdown: [3, 2], ha: [4, 3] };
const DEFAULT_OPT = { clock: () => ({ ...CLOCK }), text: () => ({ text: "Hello", size: 2 }), forecast: () => ({ days: 5 }), news: () => ({ feeds: [GNEWS.top()], count: 5 }), podcasts: () => ({ feeds: [], count: 2 }),
  photos: () => ({ folder: "", interval: 15, fit: "cover", shuffle: true }), weather: () => ({}), sun: () => ({}), status: () => ({}), countdown: () => ({ label: "", date: "" }), ha: () => ({ entities: [] }), recent: () => ({ count: 5 }) };
const titles = {}; // feed address -> name, for the list (filled when a source is added or checked)
let board = null, haSet = false, sel = null, saveTimer = null, loaded = false;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

function save(extra = {}) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try { const r = await api("board", { board, ...extra }); haSet = r.ha_token_set; toast("Saved."); }
    catch (e) { toast(e.message); }
  }, 500);
}
function summary(w) {
  if (w.type === "clock") return (w.opt.h24 ? "13:45" : "1:45 PM") + (w.opt.date ? "\nMonday" : "");
  if (w.type === "text") return w.opt.text || "(empty)";
  if (w.type === "photos") return w.opt.folder ? w.opt.folder.split("/").pop() || w.opt.folder : "no folder yet";
  if (w.type === "countdown") return (w.opt.label || "(no label)") + (w.opt.date ? "\n" + w.opt.date : "");
  if (w.type === "ha") return (w.opt.entities || []).length + " entity(ies)";
  if (w.type === "news" || w.type === "podcasts") return (w.opt.feeds || []).length + (w.type === "news" ? " source(s)" : " podcast(s)");
  return NAMES[w.type];
}
function draw(skipOpts) {
  const g = $("bgrid"); g.replaceChildren();
  for (const w of scene().widgets) {
    const b = el("div", "bwx" + (w.id === sel ? " on" : ""));
    b.style.left = (w.x / COLS * 100) + "%"; b.style.top = (w.y / ROWS * 100) + "%"; b.style.width = (w.w / COLS * 100) + "%"; b.style.height = (w.h / ROWS * 100) + "%";
    b.append(el("strong", "", NAMES[w.type]), el("span", "", summary(w)));
    const h = el("i", "grip"); h.title = "Drag to resize"; b.append(h);
    b.addEventListener("pointerdown", (e) => begin(e, w, e.target === h ? "size" : "move"));
    g.append(b);
  }
  if (!skipOpts) options();
}
function begin(e, w, mode) {
  e.preventDefault(); sel = w.id;
  const g = $("bgrid"), r = g.getBoundingClientRect(), cw = r.width / COLS, ch = r.height / ROWS, sx = e.clientX, sy = e.clientY, o = { ...w };
  const move = (ev) => {
    const dx = Math.round((ev.clientX - sx) / cw), dy = Math.round((ev.clientY - sy) / ch);
    if (mode === "move") { w.x = Math.max(0, Math.min(COLS - o.w, o.x + dx)); w.y = Math.max(0, Math.min(ROWS - o.h, o.y + dy)); }
    else { const m = MIN[w.type]; w.w = Math.max(m[0], Math.min(COLS - o.x, o.w + dx)); w.h = Math.max(m[1], Math.min(ROWS - o.y, o.h + dy)); }
    draw();
  };
  const up = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); save(); };
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up); draw();
}
function free(w, h) {
  for (let y = 0; y + h <= ROWS; y++) for (let x = 0; x + w <= COLS; x++) if (!scene().widgets.some((o) => x < o.x + o.w && o.x < x + w && y < o.y + o.h && o.y < y + h)) return [x, y];
  return [0, 0];
}
function options() {
  const box = $("bopts"), w = scene().widgets.find((x) => x.id === sel);
  box.replaceChildren();
  if (!w) { box.append(el("p", "sub", "Click a widget to change it. Drag it to move it, and drag its corner to resize it.")); return; }
  box.append(el("h3", "", NAMES[w.type]));
  const sw = (label, key) => { const r = el("label", "row spread", label), s = document.createElement("md-switch"); s.selected = !!w.opt[key]; s.addEventListener("change", () => { w.opt[key] = s.selected; draw(); save(); }); r.append(s); box.append(r); };
  if (w.type === "clock") { sw("Show the date", "date"); sw("Show seconds", "seconds"); sw("24-hour clock", "h24"); }
  if (w.type === "text") {
    const t = document.createElement("md-text-field"); t.label = "Text"; t.value = w.opt.text || ""; t.maxLength = 200; t.addEventListener("input", () => { w.opt.text = t.value; clearTimeout(t._d); t._d = setTimeout(() => draw(true), 300); save(); });
    const z = document.createElement("md-select"); z.label = "Size"; z.innerHTML = '<md-select-option value="1"><div slot="headline">Small</div></md-select-option><md-select-option value="2"><div slot="headline">Medium</div></md-select-option><md-select-option value="3"><div slot="headline">Large</div></md-select-option>';
    z.value = String(w.opt.size || 2); z.addEventListener("change", () => { w.opt.size = +z.value; save(); });
    box.append(t, z);
  }
  if (w.type === "forecast") {
    const z = document.createElement("md-select"); z.label = "Days"; z.innerHTML = [2, 3, 4, 5].map((n) => `<md-select-option value="${n}"><div slot="headline">${n} days</div></md-select-option>`).join("");
    z.value = String(w.opt.days || 5); z.addEventListener("change", () => { w.opt.days = +z.value; save(); }); box.append(z);
  }
  if (w.type === "news" || w.type === "podcasts") feedsUi(box, w);
  if (w.type === "photos") photosUi(box, w);
  if (w.type === "countdown") {
    const l = mk("md-text-field", { label: "What are you counting to?", value: w.opt.label || "", maxLength: 40 }), d = mk("md-text-field", { label: "Date", type: "date", value: w.opt.date || "" });
    l.addEventListener("input", () => { w.opt.label = l.value; clearTimeout(l._d); l._d = setTimeout(() => draw(true), 300); save(); });
    d.addEventListener("input", () => { w.opt.date = d.value; clearTimeout(d._d); d._d = setTimeout(() => draw(true), 300); save(); });
    box.append(l, d);
  }
  if (w.type === "recent") { const z = opts("Songs to show", { 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8" }, String(w.opt.count || 5)); z.addEventListener("change", () => { w.opt.count = +z.value; save(); }); box.append(z, mk("p", { className: "sub small", textContent: "Only songs played since the receiver started are remembered, and only in memory." })); }
  if (w.type === "ha") haUi(box, w);
  if (w.type === "sun") box.append(mk("p", { className: "sub small", textContent: "Uses the place chosen under Weather. Times are in this computer's time zone; the moon is calculated here, so no network is needed." }));
  if (w.type === "status") box.append(mk("p", { className: "sub small", textContent: "Shows this computer's name, address, temperature, load, memory, disk and uptime. Parts it cannot read are left out." }));
  if (w.type === "weather" || w.type === "forecast") box.append(el("p", "sub small", "Choose the place below, in Weather."));
  const del = document.createElement("md-button"); del.color = "text"; del.textContent = "Remove this widget";
  del.addEventListener("click", () => { scene().widgets = scene().widgets.filter((x) => x !== w); sel = null; draw(); save(); });
  box.append(del);
}

// ---- news and podcast sources
const mk = (tag, props = {}) => Object.assign(document.createElement(tag), props);
function opts(label, map, value) { const s = mk("md-select", { label }); for (const [k, v] of Object.entries(map)) { const o = mk("md-select-option"); o.value = k; const h = mk("div", { textContent: v }); h.slot = "headline"; o.append(h); s.append(o); } s.value = value; return s; }
function addFeed(w, url, name) {
  if (w.opt.feeds.includes(url)) return toast("That source is already there.");
  if (w.opt.feeds.length >= 4) return toast("Four sources per widget is the most.");
  if (allWidgets().reduce((n, x) => n + ((x.opt.feeds || []).length), 0) >= 8) return toast("Eight sources on the whole board is the most.");
  w.opt.feeds.push(url); if (name) titles[url] = name; draw(); save();
}
async function checkAdd(w, url) {
  try { const r = await api("feed/test", { url }); titles[r.url] = r.title; addFeed(w, r.url, r.title); toast("Found: " + (r.title || r.url) + (r.items[0] ? ". Latest: " + r.items[0] : "")); }
  catch (e) { toast(e.message); }
}
function feedsUi(box, w) {
  w.opt.feeds = w.opt.feeds || [];
  const count = opts(w.type === "news" ? "Headlines to show" : "Episodes per podcast", Object.fromEntries((w.type === "news" ? [3, 4, 5, 6, 7, 8] : [1, 2, 3]).map((n) => [String(n), String(n)])), String(w.opt.count || (w.type === "news" ? 5 : 2)));
  count.addEventListener("change", () => { w.opt.count = +count.value; save(); }); box.append(count);
  box.append(mk("h3", { textContent: w.type === "news" ? "News sources" : "Podcasts" }));
  if (!w.opt.feeds.length) box.append(mk("p", { className: "sub", textContent: "None yet. Add one below." }));
  const list = mk("md-list");
  for (const u of w.opt.feeds) {
    const li = mk("md-list-item"), h = mk("div", { textContent: titles[u] || (() => { try { return new URL(u).hostname; } catch { return u; } })() }), sp = mk("div", { textContent: u }), rm = mk("md-button", { textContent: "Remove" });
    h.slot = "headline"; sp.slot = "supporting-text"; rm.slot = "end"; rm.color = "text";
    rm.addEventListener("click", () => { w.opt.feeds = w.opt.feeds.filter((x) => x !== u); draw(); save(); });
    li.append(h, sp, rm); list.append(li);
  }
  box.append(list, mk("h3", { textContent: "Add a source" }));
  const custom = () => { const f = mk("md-text-field", { label: "Or any feed address (RSS or Atom)", maxLength: 400 }), b = mk("md-button", { color: "tonal", textContent: "Check and add" }); b.addEventListener("click", () => f.value.trim() && checkAdd(w, f.value.trim())); box.append(f, b); };
  if (w.type === "news") {
    const kind = opts("Google News", { top: "Top stories", ...TOPICS, search: "Search for a word or phrase…" }, "top"), q = mk("md-text-field", { label: "Search for", maxLength: 80, hidden: true }), reg = opts("Country and language", Object.fromEntries(Object.keys(REGIONS).map((k) => [k, k])), "United States"), add = mk("md-button", { color: "tonal", textContent: "Add Google News" });
    kind.addEventListener("change", () => { q.hidden = kind.value !== "search"; });
    add.addEventListener("click", () => {
      const r = reg.value, k = kind.value;
      if (k === "search") { if (!q.value.trim()) return toast("Type what to search for."); addFeed(w, GNEWS.search(q.value.trim(), r), "Google News: " + q.value.trim()); }
      else addFeed(w, k === "top" ? GNEWS.top(r) : GNEWS.topic(k, r), "Google News: " + (k === "top" ? "top stories" : TOPICS[k]) + " (" + r + ")");
    });
    const pre = opts("Newspapers and sites", Object.fromEntries(Object.keys(PRESET_FEEDS).map((k) => [k, k])), "BBC News, world"), padd = mk("md-button", { color: "tonal", textContent: "Add" });
    padd.addEventListener("click", () => addFeed(w, PRESET_FEEDS[pre.value], pre.value));
    box.append(kind, q, reg, add, pre, padd); custom();
  } else {
    const q = mk("md-text-field", { label: "Search for a podcast", maxLength: 80 }), go = mk("md-button", { color: "tonal", textContent: "Search" }), hits = mk("div");
    const run = async () => {
      try {
        const r = await api("podcast/search", { q: q.value }); hits.replaceChildren(); if (!r.results.length) toast("No podcast with that name.");
        const l = mk("md-list");
        for (const p of r.results) { const li = mk("md-list-item", { type: "button" }), a = mk("div", { textContent: p.name }), b = mk("div", { textContent: p.author }); a.slot = "headline"; b.slot = "supporting-text"; li.append(a, b); li.addEventListener("click", () => { addFeed(w, p.url, p.name); hits.replaceChildren(); }); l.append(li); }
        hits.append(l);
      } catch (e) { toast(e.message); }
    };
    go.addEventListener("click", run); q.addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
    box.append(q, go, hits); custom();
  }
}

// ---- photos: choose a folder on the receiver (a USB stick, a phone that shows up as a folder, or any folder)
let cur = 0;
const scene = () => board.scenes[Math.min(cur, board.scenes.length - 1)];
const allWidgets = () => board.scenes.flatMap((x) => x.widgets);
let browsing = null; // { id, data } while the folder chooser is open
function photosUi(box, w) {
  const sel2 = (label, map, value, fn) => { const s = opts(label, map, value); s.addEventListener("change", () => fn(s.value)); return s; };
  box.append(mk("p", { className: "sub", textContent: w.opt.folder ? "Folder: " + w.opt.folder : "No folder chosen yet." }));
  const choose = mk("md-button", { color: "tonal", textContent: w.opt.folder ? "Change folder" : "Choose a folder" });
  choose.addEventListener("click", () => { browsing = { id: w.id, data: null }; folderLoad(w, w.opt.folder || ""); });
  box.append(choose);
  if (browsing && browsing.id === w.id && browsing.data) folderPanel(box, w);
  box.append(
    sel2("Change picture every", { 5: "5 seconds", 10: "10 seconds", 15: "15 seconds", 30: "30 seconds", 60: "1 minute", 120: "2 minutes" }, String(w.opt.interval || 15), (v) => { w.opt.interval = +v; save(); }),
    sel2("How pictures fit", { cover: "Fill the space (crops the edges)", contain: "Show the whole picture" }, w.opt.fit || "cover", (v) => { w.opt.fit = v; save(); }),
  );
  const r = mk("label", { className: "row spread", textContent: "Random order" }), sw = mk("md-switch"); sw.selected = w.opt.shuffle !== false; sw.addEventListener("change", () => { w.opt.shuffle = sw.selected; save(); }); r.append(sw); box.append(r);
  box.append(mk("p", { className: "sub small", textContent: "JPEG, PNG, GIF and WebP pictures, up to 15 MB each, in the folder and three levels of folders below it. The list is looked at again every minute, so a USB stick plugged in later shows up. An Android phone (set to file transfer) or an iPhone only appears here if the computer's desktop has mounted it as a folder; a USB stick is the easy way." }));
}
async function folderLoad(w, path) {
  try { browsing.data = await api("folders", path ? { path } : {}); } catch (e) { toast(e.message); try { browsing.data = await api("folders", {}); } catch { browsing = null; } }
  options();
}
function folderPanel(box, w) {
  const d = browsing.data, panel = mk("div", { className: "folderbox" });
  panel.append(mk("h3", { textContent: "Where is it?" }));
  const places = mk("md-list");
  for (const p of d.places) { const li = mk("md-list-item", { type: "button" }), a = mk("div", { textContent: p.name }), b = mk("div", { textContent: (p.kind === "usb" ? "USB stick or card" : p.kind === "phone" ? "Phone" : "Folder") + " · " + p.path }); a.slot = "headline"; b.slot = "supporting-text"; li.append(a, b); li.addEventListener("click", () => folderLoad(w, p.path)); places.append(li); }
  panel.append(places);
  if (d.path) {
    panel.append(mk("h3", { textContent: d.path }), mk("p", { className: "sub", textContent: d.images + " picture(s) directly in this folder" }));
    const row = mk("div", { className: "actions" }), use = mk("md-button", { color: "filled", textContent: "Use this folder" }), close = mk("md-button", { color: "text", textContent: "Close" });
    use.addEventListener("click", () => { w.opt.folder = d.path; browsing = null; draw(); save(); });
    close.addEventListener("click", () => { browsing = null; options(); });
    row.append(use, close);
    if (d.parent) { const up = mk("md-button", { color: "tonal", textContent: "Up" }); up.addEventListener("click", () => folderLoad(w, d.parent)); row.prepend(up); }
    panel.append(row);
    const l = mk("md-list");
    for (const n of d.dirs) { const li = mk("md-list-item", { type: "button" }), a = mk("div", { textContent: n }); a.slot = "headline"; li.append(a); li.addEventListener("click", () => folderLoad(w, d.path + "/" + n)); l.append(li); }
    panel.append(l);
  }
  box.append(panel);
}

// ---- Home Assistant tiles
let haAll = null;
function haUi(box, w) {
  w.opt.entities = w.opt.entities || [];
  box.append(mk("p", { className: "sub", textContent: w.opt.entities.length ? "Showing:" : "Nothing chosen yet (up to 6)." }));
  const list = mk("md-list");
  for (const e of w.opt.entities) { const li = mk("md-list-item"), h = mk("div", { textContent: e }), rm = mk("md-button", { textContent: "Remove" }); h.slot = "headline"; rm.slot = "end"; rm.color = "text"; rm.addEventListener("click", () => { w.opt.entities = w.opt.entities.filter((x) => x !== e); draw(); save(); }); li.append(h, rm); list.append(li); }
  box.append(list);
  const find = mk("md-button", { color: "tonal", textContent: haAll ? "Reload my entities" : "Load my entities" }), q = mk("md-text-field", { label: "Filter, like door or temperature", hidden: !haAll }), hits = mk("div");
  const show = () => {
    hits.replaceChildren(); if (!haAll) return; const f = q.value.trim().toLowerCase(), l = mk("md-list");
    for (const e of haAll.filter((x) => !f || (x.id + " " + x.name).toLowerCase().includes(f)).slice(0, 30)) { const li = mk("md-list-item", { type: "button" }), a = mk("div", { textContent: e.name }), b = mk("div", { textContent: e.id + " · " + e.state + (e.unit ? " " + e.unit : "") }); a.slot = "headline"; b.slot = "supporting-text"; li.append(a, b); li.addEventListener("click", () => { if (w.opt.entities.length >= 6) return toast("Six is the most."); if (!w.opt.entities.includes(e.id)) w.opt.entities.push(e.id); draw(); save(); }); l.append(li); }
    hits.append(l);
  };
  find.addEventListener("click", async () => { try { haAll = (await api("ha/entities", { all: true })).entities; options(); } catch (e) { toast(e.message + " Set the address and token under Weather first."); } });
  q.addEventListener("input", show); box.append(find, q, hits); show();
}

// ---- scenes: pages of the board that take turns
function scenesUi() {
  const row = $("bScenes"); row.replaceChildren();
  board.scenes.forEach((sc, i) => { const b = mk("md-button", { color: i === cur ? "filled" : "tonal", textContent: sc.name || "Scene " + (i + 1) }); b.addEventListener("click", () => { cur = i; sel = null; browsing = null; draw(); scenesUi(); }); row.append(b); });
  if (board.scenes.length < 6) { const add = mk("md-button", { color: "text", textContent: "+ New scene" }); add.addEventListener("click", () => { const id = "s" + Math.random().toString(36).slice(2, 8); board.scenes.push({ id, name: "", seconds: 30, widgets: [] }); cur = board.scenes.length - 1; sel = null; draw(); scenesUi(); save(); }); row.append(add); }
  const box = $("bScene"); box.replaceChildren(); const sc = scene();
  if (board.scenes.length > 1) {
    const n = mk("md-text-field", { label: "Name of this scene (optional)", value: sc.name, maxLength: 30 }); n.addEventListener("input", () => { sc.name = n.value; save(); });
    const sec = opts("Show this scene for", { 5: "5 seconds", 10: "10 seconds", 20: "20 seconds", 30: "30 seconds", 60: "1 minute", 120: "2 minutes", 300: "5 minutes" }, String([5, 10, 20, 30, 60, 120, 300].includes(sc.seconds) ? sc.seconds : 30)); sec.addEventListener("change", () => { sc.seconds = +sec.value; save(); });
    const rm = mk("md-button", { color: "text", textContent: "Remove this scene" }); rm.addEventListener("click", () => { board.scenes.splice(board.scenes.indexOf(sc), 1); cur = Math.max(0, cur - 1); sel = null; draw(); scenesUi(); save(); });
    box.append(mk("p", { className: "sub", textContent: "With more than one scene, the TV page shows them in turn, with a fade between." }), n, sec, rm);
  } else box.append(mk("p", { className: "sub small", textContent: "Add a second scene and the TV page will take turns, for example photos, then the news, then the weather." }));
  // this scene's own background (empty: the board's picture or color from the TV tab)
  sc.bg = sc.bg || { color: "", wall: "" };
  const wsel = mk("md-select", { label: "Picture behind this scene" }); fillWallSelect(wsel, sc.bg.wall, "None (use the TV tab's setting)");
  wsel.addEventListener("change", () => { sc.bg.wall = wsel.value; save(); });
  const col = mk("input", { type: "color", value: sc.bg.color || "#0b0d12" }); col.setAttribute("aria-label", "Background color of this scene");
  col.addEventListener("input", () => { sc.bg.color = col.value; save(); });
  const none = mk("md-button", { color: "text", textContent: "Default" }); none.addEventListener("click", () => { sc.bg.color = ""; col.value = "#0b0d12"; save(); });
  const crow = mk("label", { className: "row spread" }); crow.append("Background color of this scene", mk("span", { className: "row" }));
  crow.lastChild.append(col, none);
  const fsel = mk("md-select", { label: "Font of this scene" }); fillFontSelect(fsel, sc.font, "Default (the TV tab's font)");
  fsel.addEventListener("change", () => { sc.font = fsel.value; save(); });
  box.append(wsel, crow, fsel);
}

document.addEventListener("uc-walls", () => { if (board) scenesUi(); });
document.addEventListener("uc-fonts", () => { if (board) scenesUi(); });

// ---- weather
let hits = [], pick = null;
function weatherUi() {
  const wc = board.weather, om = wc.source === "open-meteo";
  $("wSource").value = wc.source; $("wUnit").value = wc.unit;
  $("wOm").hidden = !om; $("wHa").hidden = om;
  $("wNow").textContent = om ? (wc.place ? "Now: " + wc.place : "No place chosen yet.") : (wc.ha_entity ? "Now: " + wc.ha_entity : "No entity chosen yet.");
  $("haUrl").value = wc.ha_url; $("haTokenHint").textContent = haSet ? "A token is saved on the receiver. Leave this empty to keep it." : "No token saved yet.";
}
function results() {
  const box = $("wHits"); box.replaceChildren();
  if (pick) {
    box.append(el("p", "", "Is this the right place?"), el("p", "sub", pick.name + (pick.region ? ", " + pick.region : "") + ", " + pick.country + " (" + pick.lat + ", " + pick.lon + ")"));
    const row = el("div", "actions"), yes = document.createElement("md-button"), no = document.createElement("md-button"); yes.textContent = "Yes, use it"; no.color = "text"; no.textContent = "No, go back";
    yes.addEventListener("click", () => { board.weather.lat = pick.lat; board.weather.lon = pick.lon; board.weather.place = pick.name + (pick.country ? ", " + pick.country : ""); pick = null; hits = []; results(); weatherUi(); save(); });
    no.addEventListener("click", () => { pick = null; results(); });
    row.append(yes, no); box.append(row); return;
  }
  if (!hits.length) return;
  const list = document.createElement("md-list");
  for (const h of hits) {
    const li = document.createElement("md-list-item"); li.type = "button";
    const a = el("div", "", h.name), b = el("div", "", [h.region, h.country].filter(Boolean).join(", ")); a.slot = "headline"; b.slot = "supporting-text";
    li.append(a, b); li.addEventListener("click", () => { pick = h; results(); }); list.append(li);
  }
  box.append(list);
}
async function search() {
  try { const r = await api("geocode", { q: $("wCity").value }); hits = r.results; pick = null; results(); if (!hits.length) toast("No place with that name. Try another spelling."); }
  catch (e) { toast(e.message); }
}
async function findEntities() {
  try {
    const r = await api("ha/entities", { url: $("haUrl").value, token: $("haToken").value }), s = $("haEntity");
    s.innerHTML = ""; for (const e of r.entities) { const o = document.createElement("md-select-option"); o.value = e.id; const h = el("div", "", e.name + " (" + e.state + (e.unit ? " " + e.unit : "") + ")"); h.slot = "headline"; o.append(h); s.append(o); }
    s.hidden = !r.entities.length; if (!r.entities.length) toast("No weather or temperature entities found."); else s.value = board.weather.ha_entity;
  } catch (e) { toast(e.message); }
}

async function load() {
  try {
    const r = await api("board"), st = await api("state");
    board = r.board; haSet = r.ha_token_set; sel = sel && allWidgets().some((w) => w.id === sel) ? sel : null; cur = Math.min(cur, board.scenes.length - 1); loaded = true;
    $("bIdle").selected = st.tv.idle === "board"; $("bAlways").selected = !!st.tv.board_always;
    draw(); scenesUi(); weatherUi();
  } catch (e) { toast(e.message); }
}
$("bIdle").addEventListener("change", async (e) => { try { await api("settings", { tv: { idle: e.target.selected ? "board" : "clock" } }); toast(e.target.selected ? "The board shows when nothing is playing." : "The board is off."); } catch (er) { toast(er.message); } });
$("bAlways").addEventListener("change", async (e) => { try { await api("settings", { tv: { board_always: e.target.selected } }); toast(e.target.selected ? "The TV page shows the board, even while music plays." : "The cover shows while music plays."); } catch (er) { toast(er.message); } });
const ps = $("bPresets"); for (const name of Object.keys(PRESETS)) { const b = document.createElement("md-button"); b.color = "tonal"; b.textContent = name; b.addEventListener("click", () => { scene().widgets = PRESETS[name](); sel = null; draw(); save(); }); ps.append(b); }
$("bAdd").addEventListener("click", () => {
  const type = $("bType").value; if (scene().widgets.length >= 12) return toast("That is enough widgets for one screen.");
  const [w, h] = SIZE[type] || [3, 3], [x, y] = free(w, h), nw = W(type, x, y, w, h, DEFAULT_OPT[type]());
  scene().widgets.push(nw); sel = nw.id; draw(); save();
});
$("wSource").addEventListener("change", () => { board.weather.source = $("wSource").value; weatherUi(); save(); });
$("wUnit").addEventListener("change", () => { board.weather.unit = $("wUnit").value; save(); });
$("wSearch").addEventListener("click", search);
$("wCity").addEventListener("keydown", (e) => { if (e.key === "Enter") search(); });
$("haFind").addEventListener("click", findEntities);
$("haEntity").addEventListener("change", () => { board.weather.ha_entity = $("haEntity").value; weatherUi(); });
$("haSave").addEventListener("click", async () => {
  board.weather.ha_url = $("haUrl").value; const extra = $("haToken").value.trim() ? { ha_token: $("haToken").value } : {};
  try { const r = await api("board", { board, ...extra }); board = r.board; haSet = r.ha_token_set; $("haToken").value = ""; weatherUi(); toast("Saved."); } catch (e) { toast(e.message); }
});
$("haForget").addEventListener("click", async () => { try { const r = await api("board", { board, ha_token: "" }); haSet = r.ha_token_set; weatherUi(); toast("The token is removed."); } catch (e) { toast(e.message); } });
$("bOpen").addEventListener("click", async () => { try { const l = await api("links"); window.open(location.origin + l.tv_path, "_blank", "noopener"); } catch (e) { toast(e.message); } });
$("tabs").addEventListener("change", (e) => { if (e.target.activeTabIndex === 3) load(); });
if (document.querySelector("md-tabs") && !$("p3").hidden) load();
