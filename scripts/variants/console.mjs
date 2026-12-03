// Variant "console": almost all text. GitHub's own syntax highlighting does the colour
// (ini, diff, yaml), the numbers are regenerated into the markdown daily, and the only image
// is a thin strip: weekly activity over a language bar, transparent so it sits on the page.

import * as G from "../lib/gh.mjs";

const W = 840;
const num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

function strip({ stats }, c) {
  const out = [];
  const weeks = G.weeklySums(stats.calendar);
  const lvl = G.leveler(weeks.map((w) => w.count));
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const chartH = 40;
  const gap = 3;
  const bw = (W - gap * (weeks.length - 1)) / weeks.length;
  weeks.forEach((wk, i) => {
    const h = wk.count ? Math.max(3, (Math.sqrt(wk.count) / Math.sqrt(max)) * chartH) : 2;
    out.push(`<rect x="${G.r(i * (bw + gap))}" y="${G.r(chartH - h)}" width="${G.r(bw)}" height="${G.r(h)}" rx="2" fill="${c.levels[Math.max(1, lvl(wk.count))]}"${wk.count ? "" : ` opacity=".6"`}/>`);
  });
  const head = stats.languages.filter((l) => l.share >= 0.005).slice(0, 6);
  const rest = 1 - head.reduce((s, l) => s + l.share, 0);
  const langs = rest > 0.0005 ? [...head, { name: "Other", color: c.neutral, share: rest }] : head;
  out.push(G.langBar(0, chartH + 16, W, langs, c));
  const legend = G.langLegend(0, chartH + 46, W, langs, c);
  out.push(legend.svg);
  return G.root({
    w: W, h: legend.bottom + 8,
    title: "Weekly activity and languages",
    desc: `Contributions per week over the last year, then languages: ${langs.map((l) => `${l.name} ${(l.share * 100).toFixed(1)}%`).join(", ")}.`,
    body: out.join("\n"),
  });
}

export async function render({ stats, config }) {
  const files = G.themed("strip", (c) => strip({ stats }, c));
  const T = stats.totals;
  const L = config.links;
  const key = Math.max(...config.whoami.map(([k]) => k.length)) + 1;
  const updated = G.kyivTime(stats.generatedAt);
  const busiest = new Date(stats.busiestDay.date + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const active = stats.calendar.slice(-365).filter((d) => d.count > 0).length;
  const keyW = Math.max(...config.stack.map((g) => g.layer.length)) + 1;

  const readme = (base) => `\`\`\`ini
${config.whoami.map(([k, v]) => `${k.padEnd(key)}= ${v.replace(/;\s*/g, ", ")}`).join("\n")}
\`\`\`

${config.about}

\`\`\`diff
@@ github.com/${config.login} · last 12 months · ${updated} Kyiv @@
+ ${num(T.contributionsLastYear)} contributions on ${active} active days
+ ${stats.streak.current}-day streak${stats.streak.current && stats.streak.current === stats.streak.longest ? ", longest yet" : ""}
+ ${num(T.commits)} commits, ${T.mergedPullRequests}/${T.pullRequests} pull requests merged, ${num(T.issues)} issues
! busiest day: ${num(stats.busiestDay.count)} contributions on ${busiest}
\`\`\`

${G.picture(base, "strip", "Contributions per week over the last year and languages across public repositories", 'width="100%"')}

### Projects

${stats.featured.map((p) => {
  const f = config.featured.find((x) => x.repo === p.name) ?? {};
  return `- **[${p.name}](${p.url})** · ${f.summary ?? p.description}`;
}).join("\n")}

### Stack

\`\`\`yaml
${config.stack.map((g) => `${(g.layer + ":").padEnd(keyW + 1)}[${g.items.map((i) => i.name).join(", ")}]`).join("\n")}
\`\`\`

[Telegram](${L.telegram}) · [LinkedIn](${L.linkedin}) · [Email](${L.email})
`;
  return { files, readme };
}
