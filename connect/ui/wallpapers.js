// The Wallpapers card on the TV tab: add pictures (shrunk here first), delete them, and choose which one goes behind what. Used by the Board tab too, for each scene's own picture.
import { api, toast, $, saveTv, getState } from "/ui/app.js";

const mk = (tag, props = {}) => Object.assign(document.createElement(tag), props);
let walls = [], sig = "", busy = false;
export const getWalls = () => walls;

// A <md-select> listing "No picture" and every wallpaper by its number.
export function fillWallSelect(sel, value, noneLabel) {
  const opts = [["", noneLabel], ...walls.map((w, i) => [w.id, "Picture " + (i + 1)])];
  sel.replaceChildren(...opts.map(([v, label]) => { const o = mk("md-select-option"); o.value = v; const h = mk("div", { textContent: label }); h.slot = "headline"; o.append(h); return o; }));
  const v = walls.some((w) => w.id === value) ? value : "";
  sel.value = v; requestAnimationFrame(() => { sel.value = v; }); // again once the select has taken its new options, or it shows no text
}

// Big pictures are slow to send and to show: shrink them to 1920 pixels wide (JPEG) before they go up. Small ones go as they are.
async function prepare(file) {
  if (file.size <= 1_500_000) return file;
  try {
    const bmp = await createImageBitmap(file), k = Math.min(1, 1920 / bmp.width), c = mk("canvas");
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.88));
    return blob && blob.size < file.size ? blob : file;
  } catch { return file; }
}
async function upload(files) {
  busy = true; $("wUp").disabled = true;
  let n = 0;
  for (const f of files) {
    $("wUpText").textContent = "Sending " + (++n) + " of " + files.length + "…";
    try {
      const body = await prepare(f);
      const r = await fetch("/api/wallpaper", { method: "POST", headers: { "X-UC": "1", "Content-Type": body.type || "image/jpeg" }, body, credentials: "same-origin" });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not add " + f.name);
      walls = j.walls;
    } catch (e) { toast(e.message, { kind: "err" }); }
  }
  $("wUpText").textContent = ""; $("wUp").disabled = false; busy = false; sig = ""; draw();
  toast(files.length > 1 ? "Pictures added." : "Picture added.", { kind: "ok" });
}
$("wUp").addEventListener("click", () => $("wFile").click());
$("wFile").addEventListener("change", (e) => { const fs = [...e.target.files]; e.target.value = ""; if (fs.length) upload(fs); });

async function remove(id) {
  try { const r = await api("wallpaper/delete", { id }); walls = r.walls; getState().tv = r.tv; sig = ""; draw(); toast("Picture removed.", { kind: "ok" }); } catch (e) { toast(e.message, { kind: "err" }); }
}

function draw() {
  const st = getState(); if (!st || busy) return;
  const t = st.tv;
  const next = JSON.stringify([st.walls, t.wall_idle, t.wall_cover, t.wall_dim]);
  if (next === sig) return;
  sig = next; const was = JSON.stringify(walls); walls = st.walls || [];
  const grid = $("wGrid"); grid.replaceChildren();
  walls.forEach((w, i) => {
    const cell = mk("div", { className: "wth" }), img = mk("img", { alt: "Picture " + (i + 1), loading: "lazy" }); img.src = "/api/wallpaper/" + w.id;
    const del = mk("button", { type: "button", title: "Delete picture " + (i + 1) }); del.setAttribute("aria-label", "Delete picture " + (i + 1));
    del.append(window.UCIcons ? window.UCIcons.make("trash", { size: 18 }) : document.createTextNode("x")); del.addEventListener("click", () => remove(w.id));
    const tag = mk("div", { className: "tag" }); if (t.wall_idle === w.id) tag.append(mk("i", { textContent: "Idle" })); if (t.wall_cover === w.id) tag.append(mk("i", { textContent: "Playing" }));
    cell.append(img, mk("b", { textContent: String(i + 1) }), tag, del); grid.append(cell);
  });
  $("wNone").hidden = walls.length > 0;
  fillWallSelect($("wIdle"), t.wall_idle, "No picture (use the color)"); fillWallSelect($("wCover"), t.wall_cover, "No picture (blurred cover)");
  if (was !== JSON.stringify(walls)) document.dispatchEvent(new Event("uc-walls"));
  $("wDim").value = t.wall_dim; $("wDimText").textContent = t.wall_dim + "%";
}
$("wIdle").addEventListener("change", () => saveTv());
$("wCover").addEventListener("change", () => saveTv());
$("wDim").addEventListener("input", (e) => { $("wDimText").textContent = Math.round(e.target.value) + "%"; });
$("wDim").addEventListener("change", () => saveTv());
setInterval(draw, 1000);
