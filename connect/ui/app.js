// Undertow Connect control page. Plain DOM + the bundled Material components (material.js). Nothing here is built from server text with innerHTML:
// names and titles always go in with textContent.
const $ = (id) => document.getElementById(id);
const ICON = {
  play: "M8 5v14l11-7z", pause: "M6 19h4V5H6v14zm8-14v14h4V5h-4z", skip: "M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z", stop: "M6 6h12v12H6z",
  vol: "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z", bt: "M17.71 7.71 12 2h-1v7.59L6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 11 14.41V22h1l5.71-5.71-4.3-4.29 4.3-4.29zM13 5.83l1.88 1.88L13 9.59V5.83zm1.88 10.46L13 18.17v-3.76l1.88 1.88z",
  check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z", speaker: "M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z",
};
const svg = (d) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("width", "24"); s.setAttribute("height", "24"); const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("fill", "currentColor"); p.setAttribute("d", d); s.append(p); return s; };
// Icons are Kubai Icons (layered, they move on hover) where icons.js loaded, else the plain shapes above. Only redrawn when the name changes, so an animation is not cut off every second.
const KUBAI = { play: "play", pause: "pause", skip: "skip", stop: "stop", vol: "vol" };
const setIcon = (el, name) => {
  if (el.dataset.icon === name) return;
  el.dataset.icon = name;
  el.replaceChildren(window.UCIcons && KUBAI[name] ? window.UCIcons.make(KUBAI[name], { size: 24 }) : svg(ICON[name]));
};
const time = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const toast = (t, o) => window.UCToast.show(t, o);

async function api(path, body) {
  const opt = body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json", "X-UC": "1" }, body: JSON.stringify(body) };
  const r = await fetch("/api/" + path, { ...opt, credentials: "same-origin" });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || j.message || "Request failed (" + r.status + ")");
  return j;
}

// ---- tabs
const panels = ["p0", "p1", "p2", "p3", "p4"];
let tab = 0;
function showTab(i) {
  tab = i;
  panels.forEach((p, n) => ($(p).hidden = n !== i));
  try { localStorage.setItem("uc-tab", String(i)); } catch {}
  if (i === 1) { loadBt(); loadSinks(); }
  if (i === 2) loadLinks();
}
$("tabs").addEventListener("change", (e) => showTab(e.target.activeTabIndex));

// ---- now playing
let st = null, dragging = false, volDragging = false;
setIcon($("skip"), "skip"); setIcon($("stop"), "stop"); setIcon($("toggle"), "pause"); setIcon($("volIcon"), "vol");
$("toggle").addEventListener("click", () => send({ action: st && st.now.playing ? "pause" : "resume" }));
$("skip").addEventListener("click", () => send({ action: "skip" }));
$("stop").addEventListener("click", () => send({ action: "stop" }));
$("seek").addEventListener("pointerdown", () => (dragging = true));
$("seek").addEventListener("change", (e) => { dragging = false; send({ action: "seek", pos: e.target.value }); });
$("vol").addEventListener("pointerdown", () => (volDragging = true));
$("vol").addEventListener("change", (e) => { volDragging = false; send({ action: "volume", vol: e.target.value }); });
async function send(c) { try { await api("control", c); setTimeout(poll, 250); } catch (e) { toast(e.message); } }

function render() {
  const n = st.now;
  $("device").textContent = st.device;
  const link = $("link"); link.label = "Receiver v" + st.version;
  $("ssh").hidden = !st.ssh.warn;
  $("title").textContent = n.has_track ? n.title || "Playing" : "Nothing playing";
  $("artist").textContent = n.has_track ? n.artist : "Pick this device in Monochrome (the speaker button) and press play.";
  $("album").textContent = n.has_track ? n.album : "";
  const cov = $("cover");
  if (n.cover) { if (!cov.firstChild || cov.firstChild.tagName !== "IMG" || cov.firstChild.src !== n.cover) { const i = new Image(); i.alt = ""; i.src = n.cover; cov.replaceChildren(i); } }
  else if (!cov.firstChild || cov.firstChild.tagName === "IMG") cov.replaceChildren(window.UCIcons ? window.UCIcons.make("speaker", { size: 64 }) : svg(ICON.speaker));
  setIcon($("toggle"), n.playing ? "pause" : "play"); $("toggle").setAttribute("aria-label", n.playing ? "Pause" : "Play");
  $("toggle").disabled = $("skip").disabled = $("stop").disabled = !n.has_track;
  $("seek").disabled = !n.has_track || !n.dur;
  if (!dragging) { $("seek").max = n.dur || 100; $("seek").value = Math.min(n.pos, n.dur || 100); }
  $("pos").textContent = time(n.pos); $("dur").textContent = time(n.dur);
  if (!volDragging) $("vol").value = n.volume;
  const err = $("err"); err.hidden = !n.error; err.textContent = n.error || "";
  if (!st.player_ok) { err.hidden = false; err.textContent = "No player found on this computer. Install mpv: sudo apt install mpv"; }
  info();
}
const getState = () => st;
let delayBusy = false;
$("delay").addEventListener("input", (e) => { delayBusy = true; $("delayText").textContent = Math.round(e.target.value) + " ms"; });
$("delay").addEventListener("change", async (e) => { try { await api("settings", { delay_ms: e.target.value }); toast("Delay saved."); } catch (er) { toast(er.message); } delayBusy = false; });
function info() {
  if (st.sync) {
    if (!delayBusy) { $("delay").value = st.sync.delay_ms; $("delayText").textContent = st.sync.delay_ms + " ms"; }
    const c = st.sync.clock; $("clockText").textContent = c ? `Distance to the server: round trip ${c.rtt} ms. The clocks are matched to within about half of that.` : "Measuring the distance to the server…";
  }
  const rows = [["Name", st.device], ["Server", st.server], ["Receiver version", st.version], ...(st.termux ? [["Running in Termux", "This phone is a speaker"]] : []), ["Clock match with the server", st.sync && st.sync.clock ? "round trip " + st.sync.clock.rtt + " ms" : "measuring"], ["Started over SSH", st.ssh.ssh ? (st.ssh.persistent ? "Yes, inside tmux/screen/a service: safe" : "Yes, and not in tmux: it will stop when SSH closes") : "No"]];
  $("info").replaceChildren(...rows.map(([k, v]) => { const li = document.createElement("md-list-item"); const h = document.createElement("div"); h.slot = "headline"; h.textContent = v; const s = document.createElement("div"); s.slot = "supporting-text"; s.textContent = k; li.append(h, s); return li; }));
  dlnaInfo();
  const t = st.tv; if (!tvBusy) { $("tvName").value = t.name; $("tvLayout").value = t.layout; $("tvTheme").value = t.theme; $("tvAccent").value = t.accent; tvBgSet = !!t.bg; $("tvBg").value = t.bg || "#0b0d12"; $("tvDynamic").selected = t.dynamic; $("tvBlur").selected = t.blur; $("tvClock").selected = t.clock; $("tvIdle").value = t.idle; }
}
// ---- DLNA
let dlnaBusy = false;
function dlnaInfo() {
  const d = st.dlna; if (!d || dlnaBusy) return;
  $("dlna").selected = d.on;
  $("dlnaText").textContent = d.on ? "On: it shows up as \u201c" + d.name + "\u201d in DLNA players" + (d.discovery ? "" : " (they cannot find it by themselves; address " + d.address + ")") : "Off";
  $("dlnaWarn").hidden = !d.error; $("dlnaWarn").textContent = d.error || "";
}
$("dlna").addEventListener("change", async (e) => {
  dlnaBusy = true;
  try { st.dlna = await api("dlna", { on: e.target.selected }); toast(st.dlna.on ? "DLNA is on." : "DLNA is off."); } catch (er) { toast(er.message); try { st.dlna = await api("dlna"); } catch {} }
  dlnaBusy = false; dlnaInfo();
});
let pollOk = true;
async function poll() {
  try { st = await api("state"); window.UCToast.build(st.build); render(); setLink(true); if (st.job.busy || lastJobBusy) jobUpdate(st.job); } catch (e) { setLink(false, e.message); }
}
function setLink(ok, msg) { const l = $("link"); if (!ok) { l.label = msg && /key/i.test(msg) ? "Locked" : "Offline"; } pollOk = ok; }

// ---- bluetooth
let lastJobBusy = false;
function jobUpdate(j) {
  $("scanning").hidden = !j.busy; $("scan").disabled = j.busy;
  $("jobText").textContent = j.busy ? "Working: " + j.what + "…" : "";
  if (lastJobBusy && !j.busy) { toast(j.message || (j.ok ? "Done." : "Did not work.")); if (tab === 1) { loadBt(); loadSinks(); } }
  lastJobBusy = j.busy;
}
function btRow(d) {
  const li = document.createElement("md-list-item");
  const h = document.createElement("div"); h.slot = "headline"; h.textContent = d.name;
  const s = document.createElement("div"); s.slot = "supporting-text"; s.textContent = d.connected ? "Connected" : d.paired ? "Paired" : "Not paired"; li.title = d.mac;
  const a = document.createElement("div"); a.slot = "end"; a.className = "dev";
  const btn = (label, color, fn) => { const b = document.createElement("md-button"); b.color = color; b.textContent = label; b.addEventListener("click", (e) => { e.stopPropagation(); fn(); }); return b; };
  const act = (verb) => async () => { try { await api("bluetooth/" + verb, { mac: d.mac }); poll(); } catch (e) { toast(e.message); } };
  if (d.connected) a.append(btn("Disconnect", "text", act("disconnect")));
  else if (d.paired) a.append(btn("Connect", "tonal", act("connect")));
  else a.append(btn("Pair", "tonal", act("pair")));
  if (d.paired) a.append(btn("Forget", "text", act("remove")));
  const ic = document.createElement("md-icon"); ic.slot = "start"; ic.append(window.UCIcons ? window.UCIcons.make("bt") : svg(ICON.bt));
  li.append(ic, h, s, a);
  return li;
}
async function loadBt() {
  try {
    const b = await api("bluetooth");
    $("btPower").selected = !!b.powered;
    $("btNone").hidden = b.available && b.devices.length > 0;
    $("btNone").textContent = b.available ? "No devices yet. Press Scan." : "Bluetooth is not available here (bluetoothctl is missing: sudo apt install bluez).";
    $("btList").replaceChildren(...b.devices.map(btRow));
    jobUpdate(b.job);
  } catch (e) { toast(e.message); }
}
$("btPower").addEventListener("change", async (e) => { try { await api("bluetooth/power", { on: e.target.selected }); } catch (er) { toast(er.message); loadBt(); } });
$("scan").addEventListener("click", async () => { try { await api("bluetooth/scan", {}); poll(); } catch (e) { toast(e.message); } });

const KIND = { usb: "USB", bluetooth: "Bluetooth", hdmi: "HDMI", analog: "Headphone jack / analog", other: "Other" };
let wanted = null, applyTimer, sinkList = [];
async function loadSinks() {
  try {
    const a = await api("audio");
    sinkList = a.sinks;
    if (applyTimer) return; // the person is still choosing: do not redraw under their finger
    $("sinkNone").hidden = a.available && a.sinks.length > 0;
    $("sinkNone").textContent = a.available ? "No sound outputs found. Plug in a USB speaker or connect a Bluetooth one." : "Sound outputs could not be listed (pactl is missing; it comes with PulseAudio or PipeWire).";
    const on = new Set(wanted || a.active);
    $("sinks").replaceChildren(...a.sinks.map((s) => {
      const li = document.createElement("md-list-item");
      const h = document.createElement("div"); h.slot = "headline"; h.textContent = s.label;
      const sp = document.createElement("div"); sp.slot = "supporting-text"; sp.textContent = (KIND[s.kind] || "Other") + (a.active.includes(s.name) ? " · In use" : s.state === "RUNNING" ? " · Playing" : "");
      const sw = document.createElement("md-switch"); sw.slot = "end"; sw.selected = on.has(s.name); sw.setAttribute("aria-label", "Play on " + s.label);
      sw.addEventListener("change", () => { const set = new Set(wanted || a.active); sw.selected ? set.add(s.name) : set.delete(s.name); wanted = [...set]; scheduleApply(); warn(); });
      li.append(h, sp, sw);
      return li;
    }));
    wanted = null; warn();
  } catch (e) { toast(e.message); }
}
function warn() {
  const chosen = wanted || [...document.querySelectorAll("#sinks md-switch")].map((s, i) => (s.selected ? sinkList[i] && sinkList[i].name : null)).filter(Boolean);
  $("syncWarn").hidden = !(chosen.length > 1 && chosen.some((n) => (sinkList.find((s) => s.name === n) || {}).kind === "bluetooth"));
}
function scheduleApply() {
  clearTimeout(applyTimer);
  applyTimer = setTimeout(async () => {
    applyTimer = null; const names = wanted || [];
    try {
      if (names.length === 0) toast("At least one speaker has to stay on.");
      else if (names.length === 1) { await api("audio/select", { name: names[0] }); toast("Sound goes to " + (sinkList.find((s) => s.name === names[0]) || {}).label); }
      else { await api("audio/combine", { names }); toast("Sound goes to " + names.length + " speakers"); }
    } catch (e) { toast(e.message); }
    wanted = null; loadSinks();
  }, 700);
}

// ---- tv
let tvBusy = false, tvUrl = "", tvBgSet = false;
async function loadLinks() { try { const l = await api("links"); tvUrl = location.origin + l.tv_path; $("tvLink").textContent = tvUrl; } catch (e) { toast(e.message); } }
$("tvCopy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(tvUrl); toast("Copied."); } catch { toast("Select the address and copy it by hand."); } });
$("tvOpen").addEventListener("click", () => { if (tvUrl) window.open(tvUrl, "_blank", "noopener"); });
let saveTimer;
function saveTv() {
  tvBusy = true; clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try { const r = await api("settings", { tv: { name: $("tvName").value, layout: $("tvLayout").value, theme: $("tvTheme").value, accent: $("tvAccent").value, bg: tvBgSet ? $("tvBg").value : "", dynamic: $("tvDynamic").selected, wall_dim: +$("wDim").value, wall_idle: $("wIdle").value, wall_cover: $("wCover").value, font: $("fText").value, font_clock: $("fClock").value, blur: $("tvBlur").selected, clock: $("tvClock").selected, idle: $("tvIdle").value } }); st.tv = r.tv; toast("Saved.", { kind: "ok" }); }
    catch (e) { toast(e.message); }
    tvBusy = false;
  }, 500);
}
$("tvBg").addEventListener("input", () => { tvBgSet = true; saveTv(); });
$("tvBgReset").addEventListener("click", () => { tvBgSet = false; $("tvBg").value = "#0b0d12"; saveTv(); });
["tvName", "tvAccent"].forEach((i) => $(i).addEventListener("input", saveTv));
["tvLayout", "tvTheme", "tvIdle", "tvBlur", "tvClock", "tvDynamic"].forEach((i) => $(i).addEventListener("change", saveTv));

// ---- tab icons (Kubai Icons)
if (window.UCIcons) document.querySelectorAll("#tabs md-tab").forEach((t, i) => { const e = window.UCIcons.make(["music", "speaker", "tv", "board", "settings"][i], { size: 22 }); e.slot = "icon"; t.append(e); });

// ---- go
let start = 0; try { start = Math.min(4, Math.max(0, parseInt(localStorage.getItem("uc-tab") || "0", 10) || 0)); } catch {}
customElements.whenDefined("md-tabs").then(() => { $("tabs").activeTabIndex = start; });
showTab(start);
poll(); setInterval(() => { if (!document.hidden) poll(); }, 1000);
setInterval(() => { if (!document.hidden && tab === 1) { loadBt(); loadSinks(); } }, 6000);

export { api, toast, $, saveTv, getState };
