// The TV page: shows what is playing and cannot control anything. It asks the receiver (same address) for the state once a second.
(() => {
  const $ = (id) => document.getElementById(id);
  const key = new URLSearchParams(location.search).get("key") || "";
  const time = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const clock = () => new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  let d = null, lastAt = 0, coverUrl = "", failed = 0;
  async function poll() {
    try {
      const r = await fetch("/api/display", { headers: key ? { "X-UC-Display": key } : {}, credentials: "same-origin", cache: "no-store" });
      if (!r.ok) throw new Error(r.status === 401 ? "This address needs its key." : "Cannot reach the receiver.");
      d = await r.json(); if (window.UCToast) window.UCToast.build(d.build, { tv: true }); lastAt = performance.now(); failed = 0; $("problem").hidden = true;
    } catch (e) { failed++; if (failed > 2) { $("problem").hidden = false; $("problem").textContent = e.message; } }
    draw();
  }
  // ---- the background: a colour, a wallpaper, or colours taken from the cover or the wallpaper
  const q = key ? "?key=" + encodeURIComponent(key) : "";
  let wallNow = "", layer = 0, pal = { src: "", p: null }, palTry = 0;
  function setWall(id) {
    if (id === wallNow) return;
    wallNow = id;
    const a = $(layer ? "wallB" : "wallA"), b = $(layer ? "wallA" : "wallB"); layer = 1 - layer;
    if (id) { a.style.backgroundImage = "url(/api/wallpaper/" + id + q + ")"; a.classList.add("on"); } else a.classList.remove("on");
    b.classList.remove("on");
  }
  // ---- fonts: loaded from the receiver, used once they are ready (until then the page keeps its normal font)
  const fonts = {};
  function font(id) {
    if (!id || fonts[id] || !window.FontFace) return fonts[id] === "ok" ? "uc" + id : "";
    fonts[id] = "loading";
    new FontFace("uc" + id, "url(/api/font/" + id + q + ")").load().then((f) => { document.fonts.add(f); fonts[id] = "ok"; }).catch(() => { fonts[id] = "bad"; });
    return "";
  }
  const stack = (id) => (id && fonts[id] === "ok" ? '"uc' + id + '", system-ui, sans-serif' : "");
  function scene(t, n, board) {
    const root = document.documentElement, sb = board && window.UCBoard ? window.UCBoard.bg() : null, playing = n.has_track;
    const fid = (sb && sb.font) || t.font, cid = t.font_clock || fid; font(fid); font(cid);
    for (const [k, v] of [["--font", stack(fid)], ["--font-clock", stack(cid)]]) v ? root.style.setProperty(k, v) : root.style.removeProperty(k);
    const wall = sb && sb.wall ? sb.wall : board || !playing ? (t.wall_idle || "") : (t.wall_cover || "");
    setWall(wall);
    $("wallShade").style.opacity = wall ? t.wall_dim / 100 : 0;
    $("shade").style.opacity = wall ? 0 : 1;
    // colours: dynamic ones (from the cover, else the wallpaper) win over the chosen colour, and a scene's own colour wins over the board's
    const color = sb && sb.color ? sb.color : t.bg;
    let src = "", url = "";
    if (t.dynamic && !(sb && sb.color)) {
      if (playing && !board && n.cover) { src = t.theme + "cover:" + n.cover; url = "/api/cover" + (q ? q + "&" : "?") + "c=" + encodeURIComponent(n.cover); }
      else if (wall) { src = t.theme + "wall:" + wall; url = "/api/wallpaper/" + wall + q; }
    }
    if (src && pal.src !== src) { pal = { src, p: null }; palTry = 0; load(src, url, t.theme); }
    const p = src && pal.src === src ? pal.p : null;
    root.style.setProperty("--accent", p ? p.accent : t.accent);
    for (const [k, v] of [["--bg", p ? p.bg : color], ["--fg", p && p.fg], ["--dim", p && p.dim], ["--glass", p && p.glass]]) v ? root.style.setProperty(k, v) : root.style.removeProperty(k);
  }
  function load(src, url, theme) {
    const img = new Image();
    img.onload = () => { if (pal.src === src && window.UCPalette) pal.p = window.UCPalette.fromImage(img, theme === "light" ? "light" : "dark"); };
    img.src = url;
  }
  function draw() {
    if (!d) return;
    const t = d.tv, n = d.now, root = document.documentElement;
    root.dataset.theme = t.theme === "light" ? "light" : "dark";
    root.dataset.layout = t.layout;
    $("title").textContent = t.name || "";
    const playing = n.has_track;
    const board = (t.board_always || (!playing && t.idle === "board")) && d.board && window.UCBoard;
    scene(t, n, board);
    $("clock").hidden = !t.clock || !playing || !!board;
    $("clock").textContent = clock();
    $("now").hidden = !playing || !!board; $("idle").hidden = playing || !!board; $("board").hidden = !board;
    if (board) window.UCBoard.update($("board"), d);
    $("off").style.display = !playing && t.idle === "blank" ? "block" : "none";
    if (!playing) {
      $("idleClock").textContent = t.idle === "clock" ? clock() : "";
      $("idleName").textContent = t.idle === "blank" ? "" : (t.name || d.device);
      $("idleHint").textContent = t.idle === "blank" ? "" : "Nothing playing";
    } else {
      $("song").textContent = n.title || "Playing";
      $("artist").textContent = n.artist; $("album").textContent = n.album;
      $("cover").hidden = !n.cover; if (n.cover !== coverUrl) { coverUrl = n.cover; $("img").src = n.cover || ""; }
      const pos = n.pos + (n.playing ? (performance.now() - lastAt) / 1000 : 0);
      const p = Math.min(pos, n.dur || pos);
      $("fill").style.width = n.dur ? (100 * p / n.dur).toFixed(2) + "%" : "0";
      $("pos").textContent = time(p); $("dur").textContent = n.dur ? time(n.dur) : "";
      document.title = (n.playing ? "" : "Paused: ") + (n.title || "Now playing") + (n.artist ? " - " + n.artist : "");
    }
    const bg = $("bg"), show = t.blur && playing && n.cover && !board && !wallNow;
    bg.style.opacity = show ? ".55" : "0";
    if (show && bg.dataset.u !== n.cover) { bg.dataset.u = n.cover; paintBg(n.cover); }
  }
  // The blurred background: the cover drawn small (so the blur is cheap) and stretched over the screen by the browser.
  function paintBg(url) {
    const c = $("bg"), g = c.getContext("2d"), img = new Image();
    img.referrerPolicy = "no-referrer";
    img.onload = () => {
      if (c.dataset.u !== url || !img.naturalWidth) return;
      const s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight) * 1.15, w = img.naturalWidth * s, h = img.naturalHeight * s;
      g.clearRect(0, 0, c.width, c.height);
      g.filter = "blur(3px) saturate(1.4)";
      g.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
    };
    img.src = url;
  }
  poll(); setInterval(poll, 1000); setInterval(draw, 500);
})();
