// The Fonts card on the TV tab: add font files, delete them, and choose which one the text and the clock use. Used by the Board tab too, for each scene's own font.
import { api, toast, $, saveTv, getState } from "/ui/app.js";

const mk = (tag, props = {}) => Object.assign(document.createElement(tag), props);
let fonts = [], sig = "", busy = false;
const ready = {};
export const getFonts = () => fonts;

export function fillFontSelect(sel, value, noneLabel) {
  const opts = [["", noneLabel], ...fonts.map((f) => [f.id, f.name])];
  sel.replaceChildren(...opts.map(([v, label]) => { const o = mk("md-select-option"); o.value = v; const h = mk("div", { textContent: label }); h.slot = "headline"; o.append(h); return o; }));
  const v = fonts.some((f) => f.id === value) ? value : "";
  sel.value = v; requestAnimationFrame(() => { sel.value = v; }); // again once the select has taken its new options, or it shows no text
}
// Loads a font into this page so its name can be shown in its own letters.
function preview(id) {
  if (ready[id] || !window.FontFace) return;
  ready[id] = "loading";
  new FontFace("uc" + id, "url(/api/font/" + id + ")").load().then((f) => { document.fonts.add(f); ready[id] = "ok"; sig = ""; draw(); }).catch(() => { ready[id] = "bad"; });
}

async function upload(files) {
  busy = true; $("fUp").disabled = true;
  let n = 0, added = 0;
  for (const f of files) {
    $("fUpText").textContent = "Sending " + (++n) + " of " + files.length + "…";
    try {
      const r = await fetch("/api/font?name=" + encodeURIComponent(f.name), { method: "POST", headers: { "X-UC": "1", "Content-Type": "application/octet-stream" }, body: f, credentials: "same-origin" });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not add " + f.name);
      fonts = j.fonts; added += j.ids.length;
    } catch (e) { toast(e.message, { kind: "err" }); }
  }
  $("fUpText").textContent = ""; $("fUp").disabled = false; busy = false; sig = "";
  getState().fonts = fonts; draw();
  if (added) toast(added === 1 ? "Font added." : added + " fonts added.", { kind: "ok" });
}
$("fUp").addEventListener("click", () => $("fFile").click());
$("fFile").addEventListener("change", (e) => { const fs = [...e.target.files]; e.target.value = ""; if (fs.length) upload(fs); });

async function remove(id) {
  try { const r = await api("font/delete", { id }); fonts = r.fonts; getState().fonts = fonts; getState().tv = r.tv; sig = ""; draw(); toast("Font removed.", { kind: "ok" }); } catch (e) { toast(e.message, { kind: "err" }); }
}

function draw() {
  const st = getState(); if (!st || busy) return;
  const t = st.tv, next = JSON.stringify([st.fonts, t.font, t.font_clock, Object.values(ready).join()]);
  if (next === sig) return;
  sig = next; const was = JSON.stringify(fonts); fonts = st.fonts || [];
  $("fList").replaceChildren(...fonts.map((f) => {
    preview(f.id);
    const li = mk("md-list-item"), h = mk("div", { textContent: f.name }), s = mk("div", { textContent: (f.ext === "woff2" ? "WOFF2" : f.ext.toUpperCase()) + " · " + (f.size / 1e6 >= 1 ? (f.size / 1e6).toFixed(1) + " MB" : Math.max(1, Math.round(f.size / 1024)) + " KB") + (t.font === f.id ? " · text" : "") + (t.font_clock === f.id ? " · clock" : "") });
    h.slot = "headline"; s.slot = "supporting-text";
    if (ready[f.id] === "ok") { const p = mk("div", { textContent: "Abc 123 Now playing" }); p.slot = "supporting-text"; p.style.fontFamily = '"uc' + f.id + '", system-ui'; p.style.fontSize = "1.2rem"; li.append(h, p, s); } else li.append(h, s);
    const del = mk("md-button", { color: "text", textContent: "Delete" }); del.slot = "end"; del.addEventListener("click", () => remove(f.id)); li.append(del);
    return li;
  }));
  $("fNone").hidden = fonts.length > 0;
  fillFontSelect($("fText"), t.font, "Default font"); fillFontSelect($("fClock"), t.font_clock, "Same as the text");
  if (was !== JSON.stringify(fonts)) document.dispatchEvent(new Event("uc-fonts"));
}
$("fText").addEventListener("change", () => saveTv());
$("fClock").addEventListener("change", () => saveTv());
setInterval(draw, 1000);
