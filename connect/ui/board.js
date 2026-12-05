// The idle board on the TV page: a grid of widgets (clock, text, weather, forecast). Everything shown comes from the receiver; text always goes in with textContent.
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const s = (tag, attrs, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); e.append(...kids); return e; };
  // Weather icons are drawn here (not emoji): a small computer may have no emoji font.
  const CLOUD = "M17 18H7a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.25 4.25 0 0 1 0 8.5z";
  function icon(key, night) {
    const g = [], line = (x1, y1, x2, y2) => s("line", { x1, y1, x2, y2, stroke: "currentColor", "stroke-width": 1.6, "stroke-linecap": "round" });
    const sun = (cx, cy, r) => { g.push(s("circle", { cx, cy, r, fill: "var(--sun)" })); if (r > 3.5) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = Math.cos(a), n = Math.sin(a); g.push(s("line", { x1: cx + c * (r + 2), y1: cy + n * (r + 2), x2: cx + c * (r + 4), y2: cy + n * (r + 4), stroke: "var(--sun)", "stroke-width": 1.6, "stroke-linecap": "round" })); } };
    const moon = () => g.push(s("path", { d: "M18 14.5A7 7 0 0 1 9.5 6a7 7 0 1 0 8.5 8.5z", fill: "var(--moon)" }));
    const cloud = (t) => g.push(s("path", { d: CLOUD, fill: "var(--cloud)", transform: t || "" }));
    if (key === "clear") night ? moon() : sun(12, 12, 5);
    else if (key === "partly") { night ? moon() : sun(9, 9, 4); cloud("translate(1 2)"); }
    else if (key === "cloudy") cloud();
    else if (key === "fog") { cloud("translate(0 -2)"); [16, 19, 22].forEach((y, i) => g.push(line(5 + i, y - 1, 19 - i, y - 1))); }
    else if (key === "drizzle" || key === "rain") { cloud("translate(0 -3)"); (key === "rain" ? [8, 12, 16] : [9, 15]).forEach((x) => g.push(line(x, 17, x - 1.5, 21))); }
    else if (key === "snow") { cloud("translate(0 -3)"); [8, 12, 16].forEach((x, i) => g.push(s("circle", { cx: x, cy: 18.5 + (i % 2) * 2, r: 1.1, fill: "currentColor" }))); }
    else if (key === "thunder") { cloud("translate(0 -3)"); g.push(s("path", { d: "M12.5 14 9.5 19h2.5l-1 4 4-6h-2.5z", fill: "var(--sun)" })); }
    else g.push(s("path", { d: "M12 3a2 2 0 0 0-2 2v8.2a4 4 0 1 0 4 0V5a2 2 0 0 0-2-2z", fill: "currentColor" })); // a thermometer when there is only a temperature
    return s("svg", { viewBox: "0 0 24 24", class: "wicon" }, ...g);
  }

  const timeText = (o) => new Date().toLocaleTimeString([], { hour: o.h24 ? "2-digit" : "numeric", minute: "2-digit", second: o.seconds ? "2-digit" : undefined, hour12: !o.h24 });
  const dateText = () => new Date().toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  const deg = (v) => (v == null ? "–" : v + "°");

  const RENDER = {
    clock(w) {
      const t = el("div", "ctime"), d = el("div", "cdate"), root = el("div", "clockw", ""); root.append(t, d);
      return { root, tick() { const x = timeText(w.opt); t.textContent = x; t.style.setProperty("--ch", x.length); d.textContent = w.opt.date ? dateText() : ""; } };
    },
    text(w) {
      const root = el("div", "textw s" + (w.opt.size || 2), w.opt.text); return { root };
    },
    weather(w) {
      const root = el("div", "weatherw"); let last = "";
      return { root, data(all) {
        const wx = all.weather, k = JSON.stringify(wx); if (k === last) return; last = k; root.replaceChildren();
        const d = wx && wx.data;
        if (!d) { root.append(el("div", "wmsg", wx && wx.error ? wx.error : "Getting the weather…")); return; }
        const top = el("div", "wtop"), temp = el("div", "wtemp", deg(d.temp));
        top.append(icon(d.icon, d.night), temp); root.append(top);
        if (d.label) root.append(el("div", "wlabel", d.label));
        if (d.place) root.append(el("div", "wplace", d.place));
        const more = [d.feels != null ? "Feels like " + deg(d.feels) : "", d.humidity != null ? "Humidity " + d.humidity + "%" : "", d.wind != null ? "Wind " + d.wind + " " + d.wind_unit : ""].filter(Boolean);
        if (more.length) root.append(el("div", "wmore", more.join("  ·  ")));
        if (d.sunrise) root.append(el("div", "wmore", "Sunrise " + d.sunrise + "  ·  Sunset " + d.sunset));
        if (wx.error) root.append(el("div", "wmore", "(old data: " + wx.error + ")"));
      } };
    },
    forecast(w) {
      const root = el("div", "forecastw"); let last = "";
      return { root, data(dd) {
        const wx = dd.weather, d = wx && wx.data, k = JSON.stringify(d || wx); if (k === last) return; last = k; root.replaceChildren();
        const days = d ? d.days.slice(0, w.opt.days || 5) : [];
        if (!days.length) { root.append(el("div", "wmsg", d ? "No forecast from this source." : wx && wx.error ? wx.error : "Getting the weather…")); return; }
        for (const day of days) {
          const row = el("div", "fday"), name = new Date(day.date + "T12:00:00").toLocaleDateString([], { weekday: "short" });
          row.append(el("span", "fname", name), icon(day.icon, false), el("span", "fhi", deg(day.hi)), el("span", "flo", deg(day.lo))); root.append(row);
        }
      } };
    },
  };

  const age = (ts) => { if (!ts) return ""; const m = Math.max(0, Math.round((Date.now() / 1000 - ts) / 60)); return m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " d ago"; };
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
  function feedsOf(w, d) { return (w.opt.feeds || []).map((u) => ({ u, f: d.feeds && d.feeds[u] })); }
  RENDER.news = (w) => {
    const root = el("div", "newsw"); let last = "";
    return { root, data(d) {
      const fs = feedsOf(w, d), k = JSON.stringify(fs); if (k === last) return; last = k; root.replaceChildren();
      if (!fs.length) { root.append(el("div", "wmsg", "No news source yet. Add one on the Board tab.")); return; }
      const items = fs.flatMap(({ f }) => (f && f.data ? f.data.items : [])).sort((a, b) => b.ts - a.ts).slice(0, w.opt.count || 5);
      if (!items.length) { const e = fs.map(({ f }) => f && f.error).find(Boolean); root.append(el("div", "wmsg", e ? "Could not get the news: " + e : "Getting the news…")); return; }
      for (const i of items) { const row = el("div", "nitem"); row.append(el("div", "nhead", i.title), el("div", "nmeta", [i.source, age(i.ts)].filter(Boolean).join("  ·  "))); root.append(row); }
    } };
  };
  RENDER.podcasts = (w) => {
    const root = el("div", "podw"); let last = "";
    return { root, data(d) {
      const fs = feedsOf(w, d), k = JSON.stringify(fs); if (k === last) return; last = k; root.replaceChildren();
      if (!fs.length) { root.append(el("div", "wmsg", "No podcast yet. Add one on the Board tab.")); return; }
      for (const { u, f } of fs) {
        const show = el("div", "pshow");
        if (f && f.data && f.data.image) { const i = new Image(); i.alt = ""; i.referrerPolicy = "no-referrer"; i.src = f.data.image; i.className = "part"; show.append(i); }
        const box = el("div", "ptext");
        if (!f || !f.data) { box.append(el("div", "ptitle", host(u)), el("div", "nmeta", f && f.error ? "Could not read it: " + f.error : "Getting the episodes…")); }
        else { box.append(el("div", "ptitle", f.data.title || host(u))); for (const e of f.data.items.slice(0, w.opt.count || 2)) { const r = el("div", "nitem"); r.append(el("div", "nhead", e.title), el("div", "nmeta", age(e.ts))); box.append(r); } }
        show.append(box); root.append(show);
      }
    } };
  };

  RENDER.photos = (w) => {
    const key = new URLSearchParams(location.search).get("key") || "", root = el("div", "photow"), msg = el("div", "wmsg pmsg", "Looking for pictures…");
    const imgs = [el("img", "ph"), el("img", "ph")]; imgs.forEach((i) => { i.alt = ""; i.referrerPolicy = "no-referrer"; i.style.objectFit = w.opt.fit === "contain" ? "contain" : "cover"; });
    root.append(...imgs, msg);
    let names = [], rev = null, order = [], idx = -1, front = 0, last = 0, busy = false;
    const url = (n) => "/api/photo?w=" + encodeURIComponent(w.id) + "&f=" + encodeURIComponent(n) + (key ? "&key=" + encodeURIComponent(key) : "");
    const every = (w.opt.interval || 15) * 1000;
    function next() {
      if (!order.length || busy) return; busy = true;
      idx = (idx + 1) % order.length;
      const back = imgs[1 - front];
      back.onload = () => { back.classList.add("on"); imgs[front].classList.remove("on"); front = 1 - front; last = Date.now(); busy = false; msg.hidden = true; };
      back.onerror = () => { last = Date.now() - every + 1500; busy = false; }; // a picture that will not load: try the next soon
      back.src = url(order[idx]);
    }
    async function list() {
      try {
        const r = await fetch("/api/photolist?w=" + encodeURIComponent(w.id), { headers: key ? { "X-UC-Display": key } : {}, credentials: "same-origin", cache: "no-store" });
        if (!r.ok) return; const j = await r.json(); names = j.names; rev = j.rev;
        order = names.slice(); if (w.opt.shuffle !== false) for (let i = order.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [order[i], order[k]] = [order[k], order[i]]; }
        idx = -1; last = 0;
      } catch { /* try again at the next change */ }
    }
    return { root,
      tick() { if (order.length && Date.now() - last >= every) next(); },
      data(d) {
        const info = d.photos && d.photos[w.id];
        if (!info || info.error || !info.count) { msg.hidden = false; msg.textContent = info && info.error ? info.error : "Looking for pictures…"; imgs.forEach((i) => i.classList.remove("on")); names = []; order = []; rev = null; return; }
        if (info.rev !== rev) { rev = info.rev; list(); }
      } };
  };

  RENDER.sun = (w) => {
    const root = el("div", "sunw"); let last = "";
    return { root, data(d) {
      const x = d.sun, k = JSON.stringify(x); if (k === last) return; last = k; root.replaceChildren();
      if (!x || x.error) { root.append(el("div", "wmsg", x && x.error ? x.error : "…")); return; }
      const m = x.moon, p = m.phase, kk = Math.cos(2 * Math.PI * p);
      const lit = s("path", { d: "M0 -10 A10 10 0 0 1 0 10 A" + (Math.abs(kk) * 10).toFixed(2) + " 10 0 0 " + (kk > 0 ? 0 : 1) + " 0 -10 Z", fill: "var(--moon)", transform: p < 0.5 ? "" : "scale(-1 1)" });
      root.append(s("svg", { viewBox: "-11 -11 22 22", class: "moon" }, s("circle", { r: 10, fill: "rgba(128,138,160,.28)" }), lit));
      root.append(el("div", "wlabel", m.name), el("div", "wmore", m.lit + "% lit"));
      if (x.sunrise) { const h = Math.floor(x.daylight / 60), mi = x.daylight % 60; root.append(el("div", "sunrow", "Sunrise " + x.sunrise + "   ·   Sunset " + x.sunset), el("div", "wmore", h + " h " + mi + " min of daylight")); }
      else root.append(el("div", "sunrow", x.polar === "day" ? "The sun stays up all day" : "The sun stays down all day"));
    } };
  };
  const span = (n) => { const d = Math.floor(n / 86400), h = Math.floor(n % 86400 / 3600), m = Math.floor(n % 3600 / 60); return d ? d + " d " + h + " h" : h ? h + " h " + m + " min" : m + " min"; };
  RENDER.status = (w) => {
    const root = el("div", "statw"); let last = "";
    return { root, data(d) {
      const x = d.status, k = JSON.stringify(x); if (k === last) return; last = k; root.replaceChildren();
      if (!x) { root.append(el("div", "wmsg", "…")); return; }
      const rows = [["Name", x.name], ["Address", x.ip], ["CPU temperature", x.temp != null ? x.temp + " °C" : null], ["Load", x.load != null ? x.load + (x.cpus ? " (" + x.cpus + " cores)" : "") : null], ["Memory used", x.mem != null ? x.mem + "%" : null], ["Disk used", x.disk != null ? x.disk + "%" : null], ["Up for", x.uptime != null ? span(x.uptime) : null]];
      for (const [a, b] of rows) if (b != null) root.append(el("div", "sk", a), el("div", "sv", String(b)));
    } };
  };
  RENDER.countdown = (w) => {
    const root = el("div", "cdw"), n = el("div", "cdnum"), t = el("div", "cdtext"); root.append(n, t);
    return { root, tick() {
      if (!w.opt.date) { n.textContent = ""; t.textContent = "Pick a date on the Board tab."; return; }
      const a = new Date(); a.setHours(0, 0, 0, 0); const days = Math.round((new Date(w.opt.date + "T00:00:00") - a) / 86400000), label = w.opt.label || w.opt.date;
      if (days === 0) { n.textContent = "Today"; t.textContent = label; } else { n.textContent = Math.abs(days); t.textContent = (Math.abs(days) === 1 ? "day " : "days ") + (days > 0 ? "until " : "since ") + label; }
    } };
  };
  RENDER.ha = (w) => {
    const root = el("div", "haw"); let last = "";
    return { root, data(d) {
      const h = d.ha, k = JSON.stringify(h); if (k === last) return; last = k; root.replaceChildren();
      if (!w.opt.entities.length) { root.append(el("div", "wmsg", "Pick what to show on the Board tab.")); return; }
      if (h && h.error) { root.append(el("div", "wmsg", h.error)); return; }
      for (const id of w.opt.entities) {
        const t = h && h.tiles && h.tiles[id], tile = el("div", "hat"), v = el("div", "hav");
        v.append(el("span", "", t ? t.state : "…"), el("small", "", t && t.unit ? " " + t.unit : "")); tile.append(el("div", "han", t ? t.name : id), v); root.append(tile);
      }
    } };
  };
  RENDER.recent = (w) => {
    const root = el("div", "recw"); let last = "";
    return { root, data(d) {
      const r = (d.recent || []).slice(0, w.opt.count || 5), k = JSON.stringify(r); if (k === last) return; last = k; root.replaceChildren(el("div", "ptitle", "Played lately"));
      if (!r.length) { root.append(el("div", "wmsg", "Nothing played since this receiver started.")); return; }
      for (const i of r) { const row = el("div", "nitem"); row.append(el("div", "nhead", i.title), el("div", "nmeta", [i.artist, age(i.ts)].filter(Boolean).join("  ·  "))); root.append(row); }
    } };
  };

  let cfgKey = "", idx = 0, since = 0, shown = "", live = [], lastSeen = 0, switching = false;
  let curBg = null;
  function build(root, scenes, sc) {
    curBg = { ...(sc.bg || {}), font: sc.font || "" }; live = []; root.replaceChildren();
    for (const w of sc.widgets) {
      const mk = RENDER[w.type]; if (!mk) continue;
      const part = mk(w), cell = el("section", "bw bw-" + w.type);
      cell.style.gridColumn = (w.x + 1) + " / span " + w.w; cell.style.gridRow = (w.y + 1) + " / span " + w.h;
      cell.append(part.root); root.append(cell); live.push(part);
    }
    if (!sc.widgets.length) root.append(el("div", "wmsg empty", "This scene is empty. Add widgets on the Board tab of the control page."));
    if (scenes.length > 1) { const dots = el("div", "sdots"); scenes.forEach((x, i) => dots.append(el("i", i === idx ? "on" : ""))); root.append(dots); }
  }
  window.UCBoard = {
    bg: () => curBg,
    update(root, d) {
      const scenes = (d.board && d.board.scenes) || [], now = Date.now(), key = JSON.stringify(scenes);
      if (now - lastSeen > 3000) since = now; // the board was away (music played): start the scene's time again
      lastSeen = now;
      if (key !== cfgKey) { cfgKey = key; if (idx >= scenes.length) idx = 0; }
      if (switching || !scenes.length) return;
      if (scenes.length > 1 && now - since >= scenes[idx].seconds * 1000) { idx = (idx + 1) % scenes.length; since = now; }
      const sc = scenes[idx], sk = sc.id + "|" + idx + "|" + JSON.stringify(sc.widgets) + scenes.length;
      if (sk !== shown) {
        const change = shown && shown.split("|")[0] !== sc.id;
        shown = sk;
        if (change) { switching = true; root.style.opacity = 0; setTimeout(() => { build(root, scenes, sc); root.style.opacity = 1; switching = false; }, 450); return; }
        build(root, scenes, sc);
      }
      for (const p of live) { if (p.tick) p.tick(); if (p.data) p.data(d); }
    },
  };
})();
