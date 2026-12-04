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
      return { root, data(wx) {
        const k = JSON.stringify(wx); if (k === last) return; last = k; root.replaceChildren();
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
      return { root, data(wx) {
        const d = wx && wx.data, k = JSON.stringify(d || wx); if (k === last) return; last = k; root.replaceChildren();
        const days = d ? d.days.slice(0, w.opt.days || 5) : [];
        if (!days.length) { root.append(el("div", "wmsg", d ? "No forecast from this source." : wx && wx.error ? wx.error : "Getting the weather…")); return; }
        for (const day of days) {
          const row = el("div", "fday"), name = new Date(day.date + "T12:00:00").toLocaleDateString([], { weekday: "short" });
          row.append(el("span", "fname", name), icon(day.icon, false), el("span", "fhi", deg(day.hi)), el("span", "flo", deg(day.lo))); root.append(row);
        }
      } };
    },
  };

  let layoutKey = "", live = [];
  window.UCBoard = {
    update(root, d) {
      const ws = (d.board && d.board.widgets) || [], key = JSON.stringify(ws);
      if (key !== layoutKey) {
        layoutKey = key; live = []; root.replaceChildren();
        for (const w of ws) {
          const mk = RENDER[w.type]; if (!mk) continue;
          const part = mk(w), cell = el("section", "bw bw-" + w.type);
          cell.style.gridColumn = (w.x + 1) + " / span " + w.w; cell.style.gridRow = (w.y + 1) + " / span " + w.h;
          cell.append(part.root); root.append(cell); live.push(part);
        }
        if (!ws.length) root.append(el("div", "wmsg empty", "The board is empty. Add widgets on the Board tab of the control page."));
      }
      for (const p of live) { if (p.tick) p.tick(); if (p.data) p.data(d.weather); }
    },
  };
})();
