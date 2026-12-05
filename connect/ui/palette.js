// Material-You-style colours from a picture: find the main hue of the picture, then build a background, an accent and text colours from it
// (dark or light), using the OKLCH colour space so the lightness is the same for every hue. UCPalette.fromImage(img, "dark") -> {bg, accent, fg, dim, glass} or null.
(() => {
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  function toOklch(r, g, b) {
    r = lin(r / 255); g = lin(g / 255); b = lin(b / 255);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { L, C: Math.hypot(A, B), h: (Math.atan2(B, A) * 180 / Math.PI + 360) % 360 };
  }
  function rgbOf(L, C, h) {
    const a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180);
    const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  }
  const inGamut = (v) => v.every((x) => x >= -0.0005 && x <= 1.0005);
  // A colour of this lightness and hue; the chroma is lowered until the screen can show it.
  function tone(L, C, h) {
    let c = C, v = rgbOf(L, c, h);
    while (!inGamut(v) && c > 0.0005) { c *= 0.92; v = rgbOf(L, c, h); }
    return "#" + v.map((x) => Math.round(Math.max(0, Math.min(1, gam(Math.max(0, Math.min(1, x))))) * 255).toString(16).padStart(2, "0")).join("");
  }
  // The pixels (RGBA bytes) -> the main hue and how colourful it is. Pixels are grouped by hue; a group wins by how many pixels it has times how colourful they are.
  function seed(px) {
    const N = 24, score = new Array(N).fill(0), sum = Array.from({ length: N }, () => [0, 0, 0, 0]);
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 200) continue;
      const o = toOklch(px[i], px[i + 1], px[i + 2]);
      if (o.L < 0.12 || o.L > 0.97 || o.C < 0.03) continue;
      const k = Math.floor(o.h / (360 / N)) % N;
      score[k] += o.C; const s = sum[k]; s[0] += px[i]; s[1] += px[i + 1]; s[2] += px[i + 2]; s[3]++;
    }
    let best = -1, bv = 0;
    for (let k = 0; k < N; k++) { const v = score[k] + 0.5 * (score[(k + 1) % N] + score[(k + N - 1) % N]) * 0.3; if (v > bv && sum[k][3]) { bv = v; best = k; } }
    if (best < 0) return null;
    const s = sum[best], o = toOklch(s[0] / s[3], s[1] / s[3], s[2] / s[3]);
    return { h: o.h, C: o.C };
  }
  function fromPixels(px, theme) {
    const sd = seed(px) || { h: 260, C: 0 }, light = theme === "light", c = Math.min(0.16, Math.max(sd.C, sd.C ? 0.06 : 0)), h = sd.h;
    return light
      ? { bg: tone(0.96, c * 0.12, h), fg: tone(0.22, c * 0.1, h), dim: tone(0.42, c * 0.18, h), accent: tone(0.5, c * 1.1, h), glass: "rgba(" + rgbText(tone(0.96, c * 0.12, h)) + ",.6)" }
      : { bg: tone(0.17, c * 0.32, h), fg: tone(0.95, c * 0.05, h), dim: tone(0.78, c * 0.12, h), accent: tone(0.8, c * 1.05, h), glass: "rgba(" + rgbText(tone(0.17, c * 0.32, h)) + ",.55)" };
  }
  const rgbText = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(",");
  function fromImage(img, theme) {
    try {
      const c = document.createElement("canvas"); c.width = c.height = 40;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0, 40, 40);
      return fromPixels(g.getImageData(0, 0, 40, 40).data, theme);
    } catch { return null; } // a picture from another address cannot be read
  }
  const api = { fromImage, fromPixels, tone, seed };
  if (typeof window !== "undefined") window.UCPalette = api;
  if (typeof module !== "undefined") module.exports = api;
})();
