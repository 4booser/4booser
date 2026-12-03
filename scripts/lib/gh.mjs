// GitHub-native building blocks: SVGs that look like part of github.com rather than pictures
// pasted into it. System font, Primer colours, transparent background, 1px borders, 6px radius.
// Every component is rendered twice, light and dark, and the README picks one with <picture>,
// which follows the theme chosen on GitHub, not the OS.

import { esc, r, num } from "./svg.mjs";
export { r };

// Primer tokens (github.com, 2025+ palette).
export const THEMES = {
  light: {
    fg: "#1f2328", muted: "#59636e", border: "#d1d9e0", subtle: "#f6f8fa", accent: "#0969da",
    success: "#1a7f37", done: "#8250df", attention: "#9a6700", danger: "#d1242f", severe: "#bc4c00",
    neutral: "#818b98", track: "#eff2f5",
    levels: ["#eff2f5", "#aceebb", "#4ac26b", "#2da44e", "#116329"],
  },
  dark: {
    fg: "#f0f6fc", muted: "#9198a1", border: "#3d444d", subtle: "#151b23", accent: "#4493f8",
    success: "#3fb950", done: "#ab7df8", attention: "#d29922", danger: "#f85149", severe: "#db6d28",
    neutral: "#656c76", track: "#212830",
    levels: ["#151b23", "#033a16", "#196c2e", "#2ea043", "#56d364"],
  },
};

const SANS = `-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace`;

// Helvetica advance widths per 1000 em. The real face is the viewer's system font, so layout
// that depends on width keeps a margin instead of trusting this to the pixel.
const HELV = {
  " ": 278, "!": 278, '"': 355, "#": 556, "%": 889, "&": 667, "'": 191, "(": 333, ")": 333, "+": 584,
  ",": 278, "-": 333, ".": 278, "/": 278, ":": 278, ";": 278, "?": 556, "@": 1015, "·": 278, "—": 1000,
  "–": 556, "×": 584, A: 667, B: 667, C: 722, D: 722, E: 667, F: 611, G: 778, H: 722, I: 278, J: 500,
  K: 667, L: 556, M: 833, N: 722, O: 778, P: 667, Q: 778, R: 722, S: 667, T: 611, U: 722, V: 667,
  W: 944, X: 667, Y: 667, Z: 611, a: 556, b: 556, c: 500, d: 556, e: 556, f: 278, g: 556, h: 556,
  i: 222, j: 222, k: 500, l: 222, m: 833, n: 556, o: 556, p: 556, q: 556, r: 333, s: 500, t: 278,
  u: 556, v: 500, w: 722, x: 500, y: 500, z: 500,
};
/** Approximate width of system-font text; `bold` for 600 weight. Errs wide (SF is wider). */
export function textWidth(text, size, bold = false) {
  let w = 0;
  for (const ch of String(text)) w += HELV[ch] ?? (/\d/.test(ch) ? 556 : 600);
  return (w / 1000) * size * (bold ? 1.1 : 1.05);
}

/** Greedy word wrap to a pixel width. */
export function wrapPx(text, size, maxW, maxLines = 2) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (textWidth(next, size) > maxW && line) { lines.push(line); line = w; } else line = next;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (textWidth(last + "…", size) > maxW) last = last.replace(/\s*\S+$/, "");
    kept[maxLines - 1] = last + "…";
    return kept;
  }
  return lines;
}

// Octicons (MIT), 16px.
export const OCT = {
  repo: "M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z",
  star: "M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z",
  merge: "M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0 0 .005V3.25Z",
  pr: "M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z",
  issue: "M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z",
  flame: "M9.533.753V.752c.217 2.385 1.463 3.626 2.653 4.81C13.37 6.74 14.498 7.863 14.498 10c0 3.5-3 6-6.5 6S1.5 13.512 1.5 10c0-1.298.536-2.56 1.425-3.286.376-.308.862 0 1.035.454C4.46 8.487 5.581 8.419 6 8c.282-.282.341-.811-.003-1.5C4.34 3.187 7.035.75 8.77.146c.39-.137.726.204.763.607ZM7.998 14.5c2.832 0 5-1.98 5-4.5 0-1.463-.68-2.19-1.879-3.383l-.036-.037c-1.013-1.008-2.3-2.29-2.834-4.434-.322.256-.63.579-.864.953-.432.696-.621 1.58-.046 2.73.473.947.67 2.284-.278 3.232-.61.61-1.545.84-2.403.633a2.79 2.79 0 0 1-1.436-.874A3.198 3.198 0 0 0 3 10c0 2.53 2.164 4.5 4.998 4.5Z",
  commit: "M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5Zm-1.43-.75a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z",
  mail: "M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 12.251c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V5.809L8.38 9.397a.75.75 0 0 1-.76 0L1.5 5.809v6.442Zm13-8.181v-.32a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25v.32L8 7.88Z",
  plane: "M.989 8 .064 2.68a1.342 1.342 0 0 1 1.85-1.462l13.402 5.744a1.13 1.13 0 0 1 0 2.076L1.913 14.782a1.343 1.343 0 0 1-1.85-1.463L.99 8Zm.603-5.288L2.38 7.25h4.87a.75.75 0 0 1 0 1.5H2.38l-.788 4.538L13.929 8Z",
  briefcase: "M6.75 0h2.5C10.216 0 11 .784 11 1.75V3h3.25c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25v-8.5C0 3.784.784 3 1.75 3H5V1.75C5 .784 5.784 0 6.75 0ZM3.5 9.5a3.49 3.49 0 0 1-2-.627v4.377c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25V8.873a3.49 3.49 0 0 1-2 .627Zm-1.75-5a.25.25 0 0 0-.25.25V6a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V4.75a.25.25 0 0 0-.25-.25H1.75ZM9.5 3V1.75a.25.25 0 0 0-.25-.25h-2.5a.25.25 0 0 0-.25.25V3Z",
  pulse: "M6 2c.306 0 .582.187.696.471L10 10.731l1.304-3.26A.751.751 0 0 1 12 7h3.25a.75.75 0 0 1 0 1.5h-2.742l-1.812 4.528a.751.751 0 0 1-1.392 0L6 4.77 4.696 8.03A.75.75 0 0 1 4 8.5H.75a.75.75 0 0 1 0-1.5h2.742l1.812-4.529A.751.751 0 0 1 6 2Z",
};

export const oct = (name, x, y, fill, size = 16) =>
  `<path transform="translate(${r(x)} ${r(y)})${size !== 16 ? ` scale(${r(size / 16, 4)})` : ""}" d="${OCT[name]}" fill="${fill}"/>`;

export function root({ w, h, title, desc = "", body, style = "" }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<style>text{font-family:${SANS}}.mono{font-family:${MONO}}.b{font-weight:600}${style}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}</style>
${body}
</svg>
`;
}

export const t = (x, y, text, { size = 14, fill, cls = "", anchor = "", extra = "" } = {}) =>
  `<text x="${r(x)}" y="${r(y)}" font-size="${size}" fill="${fill}"${cls ? ` class="${cls}"` : ""}${anchor ? ` text-anchor="${anchor}"` : ""}${extra ? " " + extra : ""}>${esc(text)}</text>`;

export const box = (x, y, w, h, c, { fill = "none", rx = 6 } = {}) =>
  `<rect x="${r(x + 0.5)}" y="${r(y + 0.5)}" width="${r(w - 1)}" height="${r(h - 1)}" rx="${rx}" fill="${fill}" stroke="${c.border}"/>`;

/** GitHub's repository language bar: 8px, rounded ends, 2px gaps between segments. */
export function langBar(x, y, w, langs, c, h = 8) {
  const gap = 2;
  const avail = w - gap * (langs.length - 1);
  let cx = x;
  const segs = langs.map((l) => {
    const sw = Math.max(2, avail * l.share);
    const s = `<rect x="${r(cx)}" y="${r(y)}" width="${r(sw)}" height="${h}" fill="${l.color}"/>`;
    cx += sw + gap;
    return s;
  });
  const id = `lb${Math.round(x)}${Math.round(y)}`;
  return `<clipPath id="${id}"><rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${h}" rx="${h / 2}"/></clipPath><g clip-path="url(#${id})">${segs.join("")}</g>`;
}

/** Language legend as GitHub prints it under the bar: ● Name 85.2%, flowing onto new lines. */
export function langLegend(x, y, w, langs, c, { size = 12, lh = 22 } = {}) {
  let cx = x;
  let cy = y;
  let out = "";
  for (const l of langs) {
    const p = `${(l.share * 100).toFixed(1)}%`;
    const iw = 8 + 6 + textWidth(l.name, size, true) + 4 + textWidth(p, size) + 16;
    if (cx + iw > x + w && cx > x) { cx = x; cy += lh; }
    out += `<circle cx="${r(cx + 4)}" cy="${r(cy - size * 0.33)}" r="4" fill="${l.color}"/>`;
    out += `<text x="${r(cx + 14)}" y="${r(cy)}" font-size="${size}"><tspan fill="${c.fg}" class="b">${esc(l.name)}</tspan><tspan fill="${c.muted}" dx="4">${p}</tspan></text>`;
    cx += iw;
  }
  return { svg: out, bottom: cy };
}

/** Contribution level 0–4 the way GitHub buckets them: quartiles of the non-zero days. */
export function leveler(counts) {
  const nz = counts.filter((n) => n > 0).sort((a, b) => a - b);
  const q = (p) => nz[Math.min(nz.length - 1, Math.floor(p * nz.length))] ?? 1;
  const [a, b, d] = [q(0.25), q(0.5), q(0.75)];
  return (n) => (n <= 0 ? 0 : n <= a ? 1 : n <= b ? 2 : n <= d ? 3 : 4);
}

/** Last 52 complete-or-current weeks as weekly sums. */
export function weeklySums(calendar) {
  const out = [];
  for (let i = 0; i < calendar.length; i += 7) {
    const wk = calendar.slice(i, i + 7);
    out.push({ start: wk[0].date, count: wk.reduce((s, d) => s + d.count, 0) });
  }
  return out.slice(-52);
}

/** Pinned-repository card, as on a GitHub profile. */
export function pinned(p, c, { w = 420, h = 124 } = {}) {
  const pad = 16;
  const desc = wrapPx(p.description ?? "", 12, w - pad * 2, 2);
  const nameW = textWidth(p.name, 14, true);
  const label = "Public";
  const lw = textWidth(label, 12) + 14;
  const lx = pad + 24 + nameW + 8;
  let fx = pad;
  let foot = "";
  if (p.language) {
    foot += `<circle cx="${fx + 6}" cy="${h - 22}" r="6" fill="${p.language.color}"/>`;
    foot += t(fx + 16, h - 18, p.language.name, { size: 12, fill: c.muted });
    fx += 16 + textWidth(p.language.name, 12) + 16;
  }
  foot += oct("star", fx, h - 30, c.muted);
  foot += t(fx + 20, h - 18, String(p.stars ?? 0), { size: 12, fill: c.muted });
  fx += 20 + textWidth(String(p.stars ?? 0), 12) + 16;
  if (p.commits) {
    foot += oct("commit", fx, h - 30, c.muted);
    foot += t(fx + 20, h - 18, `${num(p.commits, ",")} commits`, { size: 12, fill: c.muted });
  }
  return root({
    w, h, title: p.name, desc: p.description ?? "",
    body: [
      box(0, 0, w, h, c),
      oct("repo", pad, pad + 1, c.muted),
      t(pad + 24, pad + 13, p.name, { fill: c.accent, cls: "b" }),
      `<rect x="${r(lx + 0.5)}" y="${pad - 0.5}" width="${r(lw)}" height="19" rx="9.5" fill="none" stroke="${c.border}"/>`,
      t(lx + lw / 2 + 0.5, pad + 12.5, label, { size: 12, fill: c.muted, anchor: "middle" }),
      ...desc.map((line, i) => t(pad, pad + 40 + i * 18, line, { size: 12, fill: c.muted })),
      foot,
    ].join("\n"),
  });
}

/** Render a component for both themes: { "name-light.svg": ..., "name-dark.svg": ... }. */
export function themed(name, fn) {
  return Object.fromEntries(Object.entries(THEMES).map(([k, c]) => [`${name}-${k}.svg`, fn(c, k)]));
}

/** <picture> that follows the GitHub theme. */
export const picture = (base, name, alt, attrs = "") =>
  `<picture><source media="(prefers-color-scheme: dark)" srcset="${base}${name}-dark.svg"><img src="${base}${name}-light.svg" alt="${esc(alt)}"${attrs ? " " + attrs : ""}></picture>`;

export function kyivTime(iso) {
  return new Date(iso).toLocaleString("en-GB", { timeZone: "Europe/Kyiv", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });
}

// ---------------------------------------------------------------------------------------------
// Icon tiles and buttons

import { icons } from "../icons.mjs";
import { extra } from "../icons-extra.mjs";

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lum = (h) => {
  const [a, b, d] = rgb(h).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * a + 0.7152 * b + 0.0722 * d;
};
export const contrast = (x, y) => {
  const [hi, lo] = [lum(x), lum(y)].sort((p, q) => q - p);
  return (hi + 0.05) / (lo + 0.05);
};

/** Brand colour, pulled toward the text colour until it reads on the tile (black logos on dark, lime on white). */
export function brandOn(hex, c) {
  if (contrast(hex, c.tile) < 1.6) return c.fg; // monochrome logos: invert, don't grey out
  const mix = (a, b, k) => "#" + rgb(a).map((v, i) => Math.round((v + (rgb(b)[i] - v) * k) * 255).toString(16).padStart(2, "0")).join("");
  for (let k = 0; k <= 1; k += 0.05) {
    const col = k ? mix(hex, c.fg, k) : hex;
    if (contrast(col, c.tile) >= 3) return col;
  }
  return c.fg;
}

THEMES.light.tile = "#f6f8fa";
THEMES.dark.tile = "#151b23";

/** Square tile with a brand glyph, like an app icon in GitHub's Marketplace lists. */
export function techTile(slug, name, c, s = 48) {
  const i = icons[slug];
  const g = 26;
  const k = g / 24;
  const off = (s - g) / 2;
  return root({
    w: s, h: s, title: name,
    body: `<rect x=".5" y=".5" width="${s - 1}" height="${s - 1}" rx="10" fill="${c.tile}" stroke="${c.border}"/>` +
      `<path transform="translate(${off} ${off}) scale(${r(k, 4)})" d="${i.path}" fill="${brandOn(i.hex, c)}"/>`,
  });
}

/** Primer default button: 32px, subtle fill, border, 16px icon + label. */
export function button(label, { octicon, brand }, c) {
  const h = 32;
  const tw = textWidth(label, 14, true);
  const w = Math.ceil(12 + 16 + 8 + tw + 14);
  let glyph = "";
  if (octicon) glyph = oct(octicon, 12, 8, c.muted);
  if (brand) glyph = `<path transform="translate(12 8) scale(${r(16 / 24, 4)})" d="${icons[brand].path}" fill="${brandOn(icons[brand].hex, c)}"/>`;
  return root({
    w, h, title: label,
    body: `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="6" fill="${c.tile}" stroke="${c.border}"/>${glyph}` +
      t(36, 21, label, { fill: c.fg, cls: "b" }),
  });
}
export const hasIcon = (s) => Boolean(icons[s] || extra[s]);

/** A brand glyph at `size`, coloured to read on the theme's canvas. */
export function brand(slug, x, y, size, c) {
  const i = icons[slug];
  return `<path transform="translate(${r(x)} ${r(y)}) scale(${r(size / 24, 4)})" d="${i.path}" fill="${brandOn(i.hex, { ...c, tile: c.canvas })}"/>`;
}
THEMES.light.canvas = "#ffffff";
THEMES.dark.canvas = "#0d1117";
export const iconPath = (slug) => icons[slug].path;
export const brandColor = (slug, c) => brandOn(icons[slug].hex, { ...c, tile: c.canvas });

/**
 * <symbol> for any icon id: a simple-icons slug (one path, brand colour) or an Iconify id
 * (its own markup; monochrome sets draw with currentColor, set here to the text colour).
 */
export function iconSymbol(id, c) {
  if (icons[id]) return `<symbol id="i-${id}" viewBox="0 0 24 24"><path d="${icons[id].path}" fill="${brandColor(id, c)}"/></symbol>`;
  const e = extra[id];
  const safe = id.replace(/[^a-z0-9-]/gi, "_");
  // Ids inside multi-colour logos (gradients, masks) must stay unique per symbol.
  const body = e.body.replace(/id="([^"]+)"/g, `id="${safe}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${safe}-$1)`).replace(/href="#([^"]+)"/g, `href="#${safe}-$1"`);
  return `<symbol id="i-${safe}" viewBox="0 0 ${e.w} ${e.h}" color="${c.fg}">${body}</symbol>`;
}
export const symbolRef = (id) => `i-${id.replace(/[^a-z0-9-]/gi, "_")}`;
