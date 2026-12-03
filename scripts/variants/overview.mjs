// Variant "overview": a plain GitHub README with two kinds of native-looking inserts.
// An activity Box (numbers, weekly bars, language bar) and pinned-repository cards.
// Everything else is markdown, so the page reads as one profile, not a gallery of images.

import * as G from "../lib/gh.mjs";

const W = 840;
const PAD = 16;

function activity({ stats }, c) {
  const T = stats.totals;
  const headH = 44;
  let y = headH;
  const out = [];

  // Header row, like a Box-header: subtle fill, bottom border.
  out.push(`<clipPath id="bx"><rect x="0.5" y="0.5" width="${W - 1}" height="9999" rx="6"/></clipPath>`);
  out.push(`<rect x="0" y="0" width="${W}" height="${headH}" fill="${c.subtle}" clip-path="url(#bx)"/>`);
  out.push(`<line x1="0" x2="${W}" y1="${headH - 0.5}" y2="${headH - 0.5}" stroke="${c.border}"/>`);
  out.push(G.oct("pulse", PAD, 14, c.muted));
  out.push(G.t(PAD + 24, 27, "Last 12 months", { fill: c.fg, cls: "b" }));
  out.push(G.t(W - PAD, 27, `updated ${G.kyivTime(stats.generatedAt)} Kyiv`, { size: 12, fill: c.muted, anchor: "end" }));

  // Numbers.
  const kpis = [
    { icon: "commit", color: c.muted, value: T.contributionsLastYear, label: "contributions" },
    { icon: "flame", color: stats.streak.current > 0 ? c.severe : c.muted, value: stats.streak.current, label: "day streak" },
    { icon: "merge", color: c.done, value: T.mergedPullRequests, label: "pull requests merged" },
    { icon: "issue", color: c.success, value: T.issues, label: "issues opened" },
  ];
  const colW = (W - PAD * 2) / kpis.length;
  y += 22;
  kpis.forEach((k, i) => {
    const x = PAD + i * colW;
    if (i) out.push(`<line x1="${x - 12.5}" x2="${x - 12.5}" y1="${y}" y2="${y + 48}" stroke="${c.border}"/>`);
    out.push(`<text x="${x}" y="${y + 26}" font-size="26" fill="${c.fg}" class="b" style="font-variant-numeric:tabular-nums">${num(k.value)}</text>`);
    out.push(G.oct(k.icon, x, y + 36, k.color, 14));
    out.push(G.t(x + 20, y + 47, k.label, { size: 12, fill: c.muted }));
  });
  y += 48 + 36;

  // Weekly contributions, coloured like the contribution graph.
  const weeks = G.weeklySums(stats.calendar);
  const lvl = G.leveler(weeks.map((w) => w.count));
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const chartH = 56;
  const gap = 3;
  const bw = (W - PAD * 2 - gap * (weeks.length - 1)) / weeks.length;
  out.push(G.t(PAD, y, "Contributions per week", { size: 12, fill: c.muted }));
  y += 12;
  weeks.forEach((wk, i) => {
    const x = PAD + i * (bw + gap);
    const h = wk.count ? Math.max(3, (Math.sqrt(wk.count) / Math.sqrt(max)) * chartH) : 2;
    out.push(`<rect x="${G.r(x)}" y="${G.r(y + chartH - h)}" width="${G.r(bw)}" height="${G.r(h)}" rx="2" fill="${c.levels[Math.max(1, lvl(wk.count))]}"${wk.count ? "" : ` opacity=".6"`}>` +
      `<animate attributeName="height" from="0" to="${G.r(h)}" dur=".6s" begin="${(i * 0.012).toFixed(3)}s" fill="freeze"/>` +
      `<animate attributeName="y" from="${y + chartH}" to="${G.r(y + chartH - h)}" dur=".6s" begin="${(i * 0.012).toFixed(3)}s" fill="freeze"/></rect>`);
  });
  y += chartH;
  // Month ticks under the first week of each month.
  let lastM = -1;
  weeks.forEach((wk, i) => {
    const m = new Date(wk.start + "T00:00:00Z").getUTCMonth();
    if (m !== lastM && i > 0 && i < weeks.length - 2) {
      out.push(G.t(PAD + i * (bw + gap), y + 16, MONTHS[m], { size: 11, fill: c.muted }));
    }
    lastM = m;
  });
  y += 36;

  // Languages, exactly like the repository sidebar.
  out.push(`<line x1="${PAD}" x2="${W - PAD}" y1="${y - 0.5}" y2="${y - 0.5}" stroke="${c.border}"/>`);
  y += 26;
  out.push(G.t(PAD, y, "Languages", { fill: c.fg, cls: "b" }));
  out.push(G.t(W - PAD, y, "public repositories", { size: 12, fill: c.muted, anchor: "end" }));
  y += 14;
  const langs = top(stats.languages, c);
  out.push(G.langBar(PAD, y, W - PAD * 2, langs, c));
  y += 30;
  const legend = G.langLegend(PAD, y, W - PAD * 2, langs, c);
  out.push(legend.svg);
  y = legend.bottom + 18;

  return G.root({
    w: W, h: y,
    title: "GitHub activity, last 12 months",
    desc: `${T.contributionsLastYear} contributions, ${stats.streak.current}-day streak, ${T.mergedPullRequests} pull requests merged, ${T.issues} issues. Languages: ${langs.map((l) => `${l.name} ${(l.share * 100).toFixed(1)}%`).join(", ")}.`,
    body: [G.box(0, 0, W, y, c), ...out].join("\n"),
  });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
function top(languages, c) {
  const head = languages.filter((l) => l.share >= 0.005).slice(0, 6);
  const rest = 1 - head.reduce((s, l) => s + l.share, 0);
  return rest > 0.0005 ? [...head, { name: "Other", color: c.neutral, share: rest }] : head;
}

const SHORT = { languages: "lang", "mobile & native": "mobile", infrastructure: "infra", "testing & tooling": "quality", workstation: "desk", platforms: "os" };

/** The whole stack in one Box: a row per layer, items flowing with a small logo each. */
function stackCard({ config }, c) {
  const PADX = 16;
  const FS = 11;
  const IC = 13;
  const LH = 19;
  const x0 = PADX + 78;
  const maxX = W - PADX;
  const out = [];
  const used = new Set();
  const headH = 36;
  const total = config.stack.reduce((n, g) => n + g.items.length, 0);
  out.push(`<rect x="0" y="0" width="${W}" height="${headH}" fill="${c.subtle}" clip-path="url(#sb)"/>`);
  out.push(`<line x1="0" x2="${W}" y1="${headH - 0.5}" y2="${headH - 0.5}" stroke="${c.border}"/>`);
  out.push(G.oct("repo", PADX, 10, c.muted));
  out.push(G.t(PADX + 24, 23, "~/stack", { fill: c.fg, cls: "b mono", size: 12 }));
  out.push(G.t(W - PADX, 23, `${total} tools · ${config.stack.length} layers`, { size: 11, fill: c.muted, anchor: "end" }));
  let y = headH;
  config.stack.forEach((g, gi) => {
    if (gi) out.push(`<line x1="${PADX}" x2="${W - PADX}" y1="${y + 0.5}" y2="${y + 0.5}" stroke="${c.border}" stroke-dasharray="2 3"/>`);
    y += 6;
    let x = x0;
    let line = 0;
    out.push(G.t(PADX, y + 13, SHORT[g.layer] ?? g.layer, { size: FS, fill: c.muted, cls: "b mono" }));
    for (const it of g.items) {
      const w = IC + 5 + G.textWidth(it.name, FS) + 11;
      if (x + w - 11 > maxX && x > x0) { x = x0; line++; }
      const ty = y + 13 + line * LH;
      if (it.icon && G.hasIcon(it.icon)) {
        used.add(it.icon);
        out.push(`<use href="#${G.symbolRef(it.icon)}" x="${G.r(x)}" y="${G.r(ty - 10)}" width="${IC}" height="${IC}"/>`);
      } else {
        out.push(`<rect x="${G.r(x + 0.5)}" y="${G.r(ty - 9.5)}" width="${IC - 1}" height="${IC - 1}" rx="3" fill="none" stroke="${c.muted}" stroke-opacity=".55"/>`);
        out.push(G.t(x + IC / 2, ty - 0.5, it.name.replace(/^[^A-Za-z0-9]*/, "")[0].toUpperCase(), { size: 8, fill: c.muted, anchor: "middle", cls: "b mono" }));
      }
      out.push(G.t(x + IC + 5, ty, it.name, { size: FS, fill: c.fg }));
      x += w;
    }
    y += 13 + line * LH + 9;
  });
  y += 2;
  const defs = `<defs><clipPath id="sb"><rect x="0.5" y="0.5" width="${W - 1}" height="9999" rx="6"/></clipPath>` +
    [...used].map((id) => G.iconSymbol(id, c)).join("") + "</defs>";
  return G.root({
    w: W, h: y,
    title: "Stack",
    desc: config.stack.map((g) => `${g.layer}: ${g.items.map((i) => i.name).join(", ")}`).join("; "),
    body: [defs, G.box(0, 0, W, y, c), ...out].join("\n"),
  });
}

export async function render({ stats, config }) {
  const files = { ...G.themed("activity", (c) => activity({ stats }, c)) };
  for (const p of stats.featured) {
    const f = config.featured.find((x) => x.repo === p.name) ?? {};
    Object.assign(files, G.themed(`pin-${p.name.toLowerCase()}`, (c) => G.pinned({ ...p, description: f.blurb ?? p.description }, c)));
  }

  Object.assign(files, G.themed("stack", (c) => stackCard({ config }, c)));

  // Contact buttons.
  const L = config.links;
  const contacts = [
    { key: "telegram", label: "Telegram", href: L.telegram, brand: "telegram" },
    { key: "linkedin", label: "LinkedIn", href: L.linkedin, octicon: "briefcase" },
    { key: "email", label: "Email", href: L.email, octicon: "mail" },
  ].filter((x) => x.href);
  for (const x of contacts) Object.assign(files, G.themed(`btn-${x.key}`, (c) => G.button(x.label, x, c)));

  const first = config.name.split(" ")[0];
  const link = (i) => `<a href="${i.url}">${i.name}</a>`;
  const stackLinks = config.stack.map((g) => `**${g.layer}** · ${g.items.map(link).join(" · ")}`).join("<br>\n");

  const readme = (base) => `### Hi, I'm ${first}

**${config.role}** in ${config.location} · ${config.experience} of experience.<br>
${config.intro ?? config.about}

${G.picture(base, "activity", "GitHub activity over the last 12 months", 'width="100%"')}

#### Open source

<p>
${stats.featured.map((p) => `<a href="${p.url}">${G.picture(base, `pin-${p.name.toLowerCase()}`, `${p.name}: ${p.description}`, 'width="49%"')}</a>`).join("\n")}
</p>

${stats.featured.map((p) => {
  const f = config.featured.find((x) => x.repo === p.name) ?? {};
  const links = [["Code", p.url], ...Object.entries(f.docs ?? {})].map(([k, v]) => `[${k}](${v})`).join(" · ");
  return `**[${p.name}](${p.url})** · ${f.summary ?? p.description}

${(f.notes ?? []).map((n) => `- ${n}`).join("\n")}

<sub>${links}</sub>`;
}).join("\n\n")}

#### Private work

<sub>Closed-source products and the infrastructure under them. Happy to walk through any of it.</sub>

${(config.work ?? []).map((w) => `**${w.name}** · ${w.what}<br>
${w.tags.map((t) => `\`${t}\``).join(" ")}

${w.points.map((n) => `- ${n}`).join("\n")}`).join("\n\n")}

#### Stack

${G.picture(base, "stack", "Stack by layer: " + config.stack.map((g) => `${g.layer}: ${g.items.map((i) => i.name).join(", ")}`).join("; "), 'width="100%"')}

<details>
<summary><sub>Links to every tool</sub></summary>
<br>

<sub>
${stackLinks}
</sub>

</details>

#### Get in touch

<p>
${contacts.map((x) => `<a href="${x.href}">${G.picture(base, `btn-${x.key}`, `${x.label}`, 'height="32"')}</a>`).join("\n")}
</p>

<sub>Numbers and cards redraw daily from the GitHub API · <a href="https://github.com/${config.login}/${config.login}/tree/main/scripts">how it works</a></sub>
`;

  return { files, readme };
}
