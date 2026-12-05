// Toasts: UCToast.show(title, {kind, text, action:{label, run}, ms}) and UCToast.build(id) which says "refresh" once the receiver's page files change.
// Looks like Sileo (MIT, github.com/hiaaryan/sileo): a dark pill that springs in, grows to show more text, and goes away by itself or on a click. Plain JS, no React.
(() => {
  const PATH = { ok: "M5 12.5l4.5 4.5L19 7.5", info: "M12 8v.01M12 11.5v5", warn: "M12 7v6m0 3.5v.01", err: "M7 7l10 10M17 7L7 17", action: "M20 11a8 8 0 1 0-2.3 6M20 5v6h-6" };
  const svg = (k) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("fill", "none"); s.setAttribute("stroke", "currentColor"); s.setAttribute("stroke-width", "2.6"); s.setAttribute("stroke-linecap", "round"); s.setAttribute("stroke-linejoin", "round"); const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", PATH[k] || PATH.info); s.append(p); return s; };
  const KICON = { ok: "ok", info: "info", warn: "warn", err: "warn", action: "refresh" };
  let box = null, seen = null, shownFor = null;
  const dismiss = (el) => { if (el.dead) return; el.dead = true; el.classList.add("out"); el.classList.remove("in"); setTimeout(() => el.remove(), 320); };
  function show(title, o = {}) {
    if (!box) { box = document.createElement("div"); box.id = "toasts"; box.setAttribute("role", "status"); box.setAttribute("aria-live", "polite"); document.body.append(box); }
    const kind = o.kind || "info", el = document.createElement("div");
    el.className = "st"; el.dataset.k = kind;
    const ic = document.createElement("span"); ic.className = "ic";
    const kub = window.UCIcons && !document.body.classList.contains("tvpage") ? window.UCIcons.make(KICON[kind] || "info", { size: 18, trigger: "none" }) : null;
    ic.append(kub || svg(kind)); // kubai icons where that file is loaded (the control page), a plain glyph otherwise
    const t = document.createElement("span"); t.className = "t"; t.textContent = title;
    el.append(ic, t);
    if (o.text) { const d = document.createElement("div"); d.className = "d"; d.textContent = o.text; el.append(d); }
    if (o.action) { const b = document.createElement("button"); b.type = "button"; b.className = "a"; b.textContent = o.action.label; b.addEventListener("click", (e) => { e.stopPropagation(); o.action.run(); dismiss(el); }); el.append(b); }
    el.addEventListener("click", () => dismiss(el));
    while (box.children.length >= 3) dismiss(box.firstChild);
    box.append(el);
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add("in"); if (o.text || o.action) setTimeout(() => el.classList.add("open"), 280); }));
    const ms = o.ms === undefined ? 4000 : o.ms;
    if (ms) setTimeout(() => dismiss(el), ms + (o.text ? 1500 : 0));
    return el;
  }
  // The page was loaded with one set of files. If the receiver now serves different ones, tell the person once.
  function build(id, opt = {}) {
    if (!id) return;
    if (seen === null) { seen = id; return; }
    if (id === seen || id === shownFor) return;
    shownFor = id;
    show("The receiver was updated", { kind: "action", text: opt.tv ? "Refresh this page (press F5, or reload it) to get the new look." : "Refresh the page to get the new look and features.", ms: opt.tv ? 40000 : 0,
      action: opt.tv ? null : { label: "Refresh now", run: () => location.reload() } });
  }
  window.UCToast = { show, build };
})();
