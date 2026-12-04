// The Board tab: presets, a grid you drag and resize widgets on, and the weather place. Text from the receiver always goes in with textContent.
import { api, toast, $ } from "/ui/app.js";

const COLS = 12, ROWS = 8;
const NAMES = { clock: "Clock", text: "Text", weather: "Weather", forecast: "Forecast" };
const MIN = { clock: [2, 1], text: [1, 1], weather: [2, 2], forecast: [2, 2] };
const W = (type, x, y, w, h, opt = {}) => ({ id: "w" + Math.random().toString(36).slice(2, 8), type, x, y, w, h, opt });
const CLOCK = { seconds: false, h24: false, date: true };
const PRESETS = {
  "Clock and weather": () => [W("clock", 0, 0, 7, 8, CLOCK), W("weather", 7, 0, 5, 8)],
  "Big clock": () => [W("clock", 0, 0, 12, 8, CLOCK)],
  "Weather first": () => [W("weather", 0, 0, 5, 8), W("forecast", 5, 0, 7, 8, { days: 5 })],
  "Dashboard": () => [W("clock", 0, 0, 6, 4, CLOCK), W("weather", 6, 0, 6, 4), W("forecast", 0, 4, 8, 4, { days: 5 }), W("text", 8, 4, 4, 4, { text: "Welcome home", size: 2 })],
};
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
  return NAMES[w.type];
}
function draw() {
  const g = $("bgrid"); g.replaceChildren();
  for (const w of board.widgets) {
    const b = el("div", "bwx" + (w.id === sel ? " on" : ""));
    b.style.left = (w.x / COLS * 100) + "%"; b.style.top = (w.y / ROWS * 100) + "%"; b.style.width = (w.w / COLS * 100) + "%"; b.style.height = (w.h / ROWS * 100) + "%";
    b.append(el("strong", "", NAMES[w.type]), el("span", "", summary(w)));
    const h = el("i", "grip"); h.title = "Drag to resize"; b.append(h);
    b.addEventListener("pointerdown", (e) => begin(e, w, e.target === h ? "size" : "move"));
    g.append(b);
  }
  options();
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
  for (let y = 0; y + h <= ROWS; y++) for (let x = 0; x + w <= COLS; x++) if (!board.widgets.some((o) => x < o.x + o.w && o.x < x + w && y < o.y + o.h && o.y < y + h)) return [x, y];
  return [0, 0];
}
function options() {
  const box = $("bopts"), w = board.widgets.find((x) => x.id === sel);
  box.replaceChildren();
  if (!w) { box.append(el("p", "sub", "Click a widget to change it. Drag it to move it, and drag its corner to resize it.")); return; }
  box.append(el("h3", "", NAMES[w.type]));
  const sw = (label, key) => { const r = el("label", "row spread", label), s = document.createElement("md-switch"); s.selected = !!w.opt[key]; s.addEventListener("change", () => { w.opt[key] = s.selected; draw(); save(); }); r.append(s); box.append(r); };
  if (w.type === "clock") { sw("Show the date", "date"); sw("Show seconds", "seconds"); sw("24-hour clock", "h24"); }
  if (w.type === "text") {
    const t = document.createElement("md-text-field"); t.label = "Text"; t.value = w.opt.text || ""; t.maxLength = 200; t.addEventListener("input", () => { w.opt.text = t.value; clearTimeout(t._d); t._d = setTimeout(draw, 300); save(); });
    const z = document.createElement("md-select"); z.label = "Size"; z.innerHTML = '<md-select-option value="1"><div slot="headline">Small</div></md-select-option><md-select-option value="2"><div slot="headline">Medium</div></md-select-option><md-select-option value="3"><div slot="headline">Large</div></md-select-option>';
    z.value = String(w.opt.size || 2); z.addEventListener("change", () => { w.opt.size = +z.value; save(); });
    box.append(t, z);
  }
  if (w.type === "forecast") {
    const z = document.createElement("md-select"); z.label = "Days"; z.innerHTML = [2, 3, 4, 5].map((n) => `<md-select-option value="${n}"><div slot="headline">${n} days</div></md-select-option>`).join("");
    z.value = String(w.opt.days || 5); z.addEventListener("change", () => { w.opt.days = +z.value; save(); }); box.append(z);
  }
  if (w.type === "weather" || w.type === "forecast") box.append(el("p", "sub small", "Choose the place below, in Weather."));
  const del = document.createElement("md-button"); del.color = "text"; del.textContent = "Remove this widget";
  del.addEventListener("click", () => { board.widgets = board.widgets.filter((x) => x !== w); sel = null; draw(); save(); });
  box.append(del);
}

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
    board = r.board; haSet = r.ha_token_set; sel = sel && board.widgets.some((w) => w.id === sel) ? sel : null; loaded = true;
    $("bIdle").selected = st.tv.idle === "board";
    draw(); weatherUi();
  } catch (e) { toast(e.message); }
}
$("bIdle").addEventListener("change", async (e) => { try { await api("settings", { tv: { idle: e.target.selected ? "board" : "clock" } }); toast(e.target.selected ? "The board shows when nothing is playing." : "The board is off."); } catch (er) { toast(er.message); } });
const ps = $("bPresets"); for (const name of Object.keys(PRESETS)) { const b = document.createElement("md-button"); b.color = "tonal"; b.textContent = name; b.addEventListener("click", () => { board.widgets = PRESETS[name](); sel = null; draw(); save(); }); ps.append(b); }
$("bAdd").addEventListener("click", () => {
  const type = $("bType").value; if (board.widgets.length >= 12) return toast("That is enough widgets for one screen.");
  const [w, h] = type === "clock" ? [4, 3] : type === "forecast" ? [4, 4] : [3, 3], [x, y] = free(w, h), nw = W(type, x, y, w, h, type === "clock" ? { ...CLOCK } : type === "text" ? { text: "Hello", size: 2 } : type === "forecast" ? { days: 5 } : {});
  board.widgets.push(nw); sel = nw.id; draw(); save();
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
