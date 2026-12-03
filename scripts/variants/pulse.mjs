// Variant "pulse": the profile's numbers laid out like a repository's Insights → Pulse page,
// the one place GitHub itself shows "what happened lately". Pinned cards for projects.

import * as G from "../lib/gh.mjs";

const W = 840;
const PAD = 16;
const num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Proportion bar with caption, like Pulse's "N Active pull requests". */
function split(x, y, w, parts, caption, c) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  let cx = x;
  const id = `sp${Math.round(x)}`;
  const segs = parts.map((p) => {
    const sw = (w * p.value) / total;
    const s = `<rect x="${G.r(cx)}" y="${y}" width="${G.r(sw)}" height="8" fill="${p.color}"/>`;
    cx += sw;
    return s;
  });
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="8" rx="4"/></clipPath>` +
    `<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${c.track}"/><g clip-path="url(#${id})">${segs.join("")}</g>` +
    `<text x="${x + w / 2}" y="${y + 30}" font-size="14" text-anchor="middle" fill="${c.fg}"><tspan class="b">${esc(caption[0])}</tspan> ${esc(caption[1])}</text>`;
}
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

function pulse({ stats }, c) {
  const T = stats.totals;
  const out = [];
  let y = 0;

  // Title row: "Pulse" + period button.
  out.push(G.t(0, 22, "Pulse", { size: 20, fill: c.fg }));
  const btn = "Period: 1 year";
  const bw = G.textWidth(btn, 12, true) + 38;
  out.push(`<rect x="${W - bw + 0.5}" y="2.5" width="${G.r(bw - 1)}" height="27" rx="6" fill="${c.subtle}" stroke="${c.border}"/>`);
  out.push(G.t(W - bw + 12, 20, btn, { size: 12, fill: c.fg, cls: "b" }));
  out.push(`<path d="M${W - 19} 14l4 4 4-4" fill="none" stroke="${c.muted}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`);
  y = 40;
  out.push(`<line x1="0" x2="${W}" y1="${y + 0.5}" y2="${y + 0.5}" stroke="${c.border}"/>`);
  y += 16;

  // Overview box.
  const boxY = y;
  const half = W / 2;
  y += 24;
  out.push(split(PAD + 8, y, half - PAD * 2 - 16, [
    { value: T.mergedPullRequests, color: c.done },
    { value: T.pullRequests - T.mergedPullRequests, color: c.success },
  ], [num(T.pullRequests), "pull requests"], c));
  out.push(split(half + PAD + 8, y, half - PAD * 2 - 16, [
    { value: T.commits, color: c.accent },
    { value: T.privateContributions, color: c.neutral },
    { value: T.issues, color: c.success },
    { value: T.pullRequests + T.reviews, color: c.done },
  ], [num(T.contributionsLastYear), "contributions"], c));
  y += 52;
  out.push(`<line x1="0" x2="${W}" y1="${y + 0.5}" y2="${y + 0.5}" stroke="${c.border}"/>`);

  const cells = [
    { icon: "merge", color: c.done, v: T.mergedPullRequests, l: "Merged pull requests" },
    { icon: "pr", color: c.success, v: T.pullRequests - T.mergedPullRequests, l: "Open pull requests" },
    { icon: "issue", color: c.success, v: T.issues, l: "Issues opened" },
    { icon: "flame", color: stats.streak.current ? c.severe : c.muted, v: stats.streak.current, l: "Day streak" },
  ];
  const cw = W / cells.length;
  cells.forEach((k, i) => {
    const cx = i * cw + cw / 2;
    if (i) out.push(`<line x1="${G.r(i * cw) + 0.5}" x2="${G.r(i * cw) + 0.5}" y1="${y}" y2="${y + 84}" stroke="${c.border}"/>`);
    out.push(`<text x="${G.r(cx)}" y="${y + 40}" font-size="26" text-anchor="middle" fill="${c.fg}" style="font-variant-numeric:tabular-nums">${num(k.v)}</text>`);
    const lw = G.textWidth(k.l, 12) + 20;
    out.push(G.oct(k.icon, cx - lw / 2, y + 54, k.color, 14));
    out.push(G.t(cx - lw / 2 + 20, y + 65, k.l, { size: 12, fill: c.muted }));
  });
  y += 84;
  out.push(G.box(0, boxY, W, y - boxY, c));
  y += 28;

  // The Pulse sentence, next to a commits-by-weekday chart.
  const day = new Date(stats.busiestDay.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  const lines = [
    [["Excluding merges, ", 0], ["1 author", 1], [" has pushed ", 0]],
    [[`${num(T.commits)} commits`, 1], [" across public and private", 0]],
    [["repositories in the last year.", 0]],
    [],
    [["Busiest day: ", 0], [`${num(stats.busiestDay.count)} contributions`, 1], [` on ${day}.`, 0]],
    [["Active on ", 0], [`${stats.calendar.slice(-365).filter((d) => d.count > 0).length} of 365 days`, 1], [".", 0]],
  ];
  lines.forEach((segs, i) => {
    if (!segs.length) return;
    out.push(`<text x="0" y="${y + 8 + i * 22}" font-size="14" fill="${c.muted}">${segs.map(([s, b]) => b ? `<tspan fill="${c.fg}" class="b">${esc(s)}</tspan>` : esc(s)).join("")}</text>`);
  });

  // Weekday bars.
  const chartX = half + 40;
  const chartW = W - chartX;
  const chartH = 96;
  const max = Math.max(1, ...stats.weekdays);
  const slot = chartW / 7;
  const barW = slot * 0.56;
  stats.weekdays.forEach((v, i) => {
    const h = Math.max(2, (v / max) * chartH);
    const x = chartX + i * slot + (slot - barW) / 2;
    const top = y + chartH - h - 4;
    out.push(`<rect x="${G.r(x)}" y="${G.r(top)}" width="${G.r(barW)}" height="${G.r(h)}" rx="3" fill="${c.accent}" opacity="${v === max ? 1 : 0.55}">` +
      `<animate attributeName="height" from="0" to="${G.r(h)}" dur=".7s" begin="${(i * 0.06).toFixed(2)}s" fill="freeze"/>` +
      `<animate attributeName="y" from="${G.r(top + h)}" to="${G.r(top)}" dur=".7s" begin="${(i * 0.06).toFixed(2)}s" fill="freeze"/></rect>`);
    out.push(G.t(x + barW / 2, y + chartH + 14, DAYS[i], { size: 11, fill: c.muted, anchor: "middle" }));
  });
  out.push(`<line x1="${chartX}" x2="${W}" y1="${y + chartH - 3.5}" y2="${y + chartH - 3.5}" stroke="${c.border}"/>`);
  y += chartH + 24;

  return G.root({
    w: W, h: y,
    title: "Pulse, last 12 months",
    desc: `${T.contributionsLastYear} contributions, ${T.commits} commits, ${T.mergedPullRequests} of ${T.pullRequests} pull requests merged, ${T.issues} issues, ${stats.streak.current}-day streak. Busiest day ${stats.busiestDay.count} contributions on ${stats.busiestDay.date}.`,
    body: out.join("\n"),
  });
}

function languages({ stats }, c) {
  const head = stats.languages.filter((l) => l.share >= 0.005).slice(0, 6);
  const rest = 1 - head.reduce((s, l) => s + l.share, 0);
  const langs = rest > 0.0005 ? [...head, { name: "Other", color: c.neutral, share: rest }] : head;
  const body = [G.langBar(0, 0, W, langs, c)];
  const legend = G.langLegend(0, 30, W, langs, c);
  body.push(legend.svg);
  return G.root({ w: W, h: legend.bottom + 8, title: "Languages", desc: langs.map((l) => `${l.name} ${(l.share * 100).toFixed(1)}%`).join(", "), body: body.join("\n") });
}

export async function render({ stats, config }) {
  const files = {
    ...G.themed("pulse", (c) => pulse({ stats }, c)),
    ...G.themed("languages", (c) => languages({ stats }, c)),
  };
  for (const p of stats.featured) {
    const f = config.featured.find((x) => x.repo === p.name) ?? {};
    Object.assign(files, G.themed(`pin-${p.name.toLowerCase()}`, (c) => G.pinned({ ...p, description: f.blurb ?? p.description }, c)));
  }
  const first = config.name.split(" ")[0];
  const L = config.links;

  const readme = (base) => `## ${first} <sub><sup>· ${config.role.toLowerCase()} · ${config.location}</sup></sub>

${config.about}

${G.picture(base, "pulse", "Pulse for the last 12 months: contributions, pull requests, issues, streak and commits by weekday", 'width="100%"')}

### Pinned

<p>
${stats.featured.map((p) => `<a href="${p.url}">${G.picture(base, `pin-${p.name.toLowerCase()}`, `${p.name}: ${p.description}`, 'width="49%"')}</a>`).join("\n")}
</p>

### Languages

${G.picture(base, "languages", "Languages across public repositories", 'width="100%"')}

${config.stack.map((g) => `**${g.layer}** ${g.items.map((i) => `\`${i.name}\``).join(" ")}`).join("<br>\n")}

### Contact

[Telegram](${L.telegram}) · [LinkedIn](${L.linkedin}) · [Email](${L.email})
`;

  return { files, readme };
}
