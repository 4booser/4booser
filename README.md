### Hi, I'm Alex

**Backend-first developer** in Kyiv, Ukraine · 3+ years of experience.<br>
I build products end to end: Rust and .NET services, PostgreSQL, web and mobile clients, and the Kubernetes cluster they run on. Most of it runs in restaurants and a clinic.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/activity-dark.svg"><img src="assets/activity-light.svg" alt="GitHub activity over the last 12 months" width="100%"></picture>

#### Open source

<p>
<a href="https://github.com/4booser/Shifter"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/pin-shifter-dark.svg"><img src="assets/pin-shifter-light.svg" alt="Shifter: Shift planning and earnings tracking for people paid by the hour." width="49%"></picture></a>
<a href="https://github.com/4booser/Polypsy"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/pin-polypsy-dark.svg"><img src="assets/pin-polypsy-light.svg" alt="Polypsy: A pilot platform for assessment workflows. In late beta: clinical validation is still ahead." width="49%"></picture></a>
</p>

**[Shifter](https://github.com/4booser/Shifter)** · A calendar, overtime calculations, tips, deductions, and a clear picture of what a working day earns.

- Earnings rules (overtime, tips, deductions) live on the server, so web and mobile show the same number.
- Auth on rotating refresh tokens with reuse detection, Google sign-in, separate token database.
- Tests catch unsafe migrations and wrong column defaults before they reach production.
- Expo app with native Swift modules: a Live Activity for the running shift and voice dictation.

<sub>[Code](https://github.com/4booser/Shifter) · [Architecture & setup](https://github.com/4booser/Shifter#readme)</sub>

**[Polypsy](https://github.com/4booser/Polypsy)** · Questionnaires, scoring, appointments, role-based workspaces, and a shared web/mobile core. Currently in late beta; clinical validation and clinical use are still ahead.

- One scoring engine, zod schemas and dictionaries shared by the API, web and mobile apps.
- PostgreSQL row-level security under the role checks; audit trail and revision checks on clinical records.
- Risk alerts from scores; appointments, conclusions, safety plans and referrals around the results.
- Three languages end to end; tests fail on any hard-coded string in server, web or mobile code.

<sub>[Code](https://github.com/4booser/Polypsy) · [Architecture](https://github.com/4booser/Polypsy/blob/main/docs/ARCHITECTURE.md)</sub>

#### Private work

<sub>Closed-source products and the infrastructure under them. Happy to walk through any of it.</sub>

**Sellix** · Restaurant POS for Ukraine: iPad till, iPhone waiter, kitchen display, Mac, back office, guest web.<br>
`Rust` `SwiftUI` `PostgreSQL` `React` `Preact`

- Rust core (domain, deterministic engine, SQLite WAL event log) runs inside the Apple app through UniFFI; the same domain crate runs in the cloud.
- A hub in the venue is the single writer that orders events over WebSockets, so the floor keeps working offline and syncs to the cloud later.
- Own software cash register (ПРРО): fiscal XML for the tax service, offline numbering, hash chain, an isolated qualified e-signature service; Checkbox as an alternative.
- ESC/POS printing over TCP 9100 with a persistent queue, PrivatBank card terminals, benches with performance budgets.

**BarStock + Syrve Dashboard** · Stock control and analytics for restaurants running Syrve.<br>
`NestJS` `React` `Expo` `PostgreSQL`

- Weighted-average cost per base unit, recalculated up the recipe tree when a component price changes; reversals take their effect back.
- Stock takes counted from several devices at once with live updates; each closed Syrve sales day is posted as consumption.
- Invoice photos and PDFs (iPhone HEIC too) recognised by Azure Document Intelligence and matched to the catalogue with memory per supplier; a Telegram bot takes invoices from chat.
- Owner AI chat over order data, scoped to the selected dates; Expo app with a home-screen widget, shipped through TestFlight.

**Infrastructure** · The cluster everything above runs on.<br>
`k3s` `Flux CD` `CloudNativePG` `Cloudflare`

- k3s with no public entry: traffic comes in through Cloudflare Tunnel, the Kubernetes API only through an SSH tunnel.
- GitOps: GitHub Actions builds images, a commit to the Flux repo deploys them; migrations run as a Job before services start.
- Postgres on CloudNativePG, daily backups to R2, a policy that stops data from being deleted by a manifest change.
- Secrets live in git encrypted with SOPS + age; monitoring in Grafana Cloud; each decision is written down as an ADR.

**JUICE** · Website and back office for a Kyiv nightclub.<br>
`Astro` `three.js` `Turso`

- A 3D scene of the club and table booking on a 3D floor plan (three.js with post-processing).
- Back office for the month: events with posters, DJ line-ups, table requests, roles; SSR on Vercel with Turso.

#### Stack

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg"><img src="assets/stack-light.svg" alt="Stack by layer: languages: TypeScript, JavaScript, Rust, Swift, Dart, C++, Python, Bash, C#, SQL; backend: .NET 10, Node.js, Bun, NestJS, Hono, Tokio, OpenAPI, OpenTelemetry, ASP.NET Core, EF Core, MediatR, Serilog, Axum, SQLx, WebSockets, Telegram Bot API, APNs push; frontend: React, Next.js, Vite, TanStack, React Router, Tailwind, Radix UI, shadcn/ui, Framer Motion, Astro, Three.js, GSAP, Preact, Angular; mobile &amp; native: Expo, Xcode, Flutter, Expo UI, React Native, Expo Router, SwiftUI, Reanimated; data: PostgreSQL, Drizzle, SQLite, Row-level security; security: JWT, nmap, Metasploit, Wireshark, Burp Suite, Hydra, sqlmap, refresh-token rotation, Google OAuth, BCrypt / Argon2; infrastructure: Docker, Kubernetes, Flux CD, Helm, Cloudflare Tunnel / R2, GitHub Actions CI/CD, Caddy, nginx, Vercel, Grafana Cloud, Turborepo, AWS, Prometheus, Kustomize, GHCR, TestFlight; ai: GPT, Claude, Gemini, DeepSeek, Kimi, Qwen, Ollama, Claude Code, OpenCode; platforms: Linux, macOS, Windows, iOS, Android, Web / PWA; testing &amp; tooling: Vitest, Jest, Testing Library, Biome, ESLint, xUnit v3, Playwright" width="100%"></picture>

<details>
<summary><sub>Links to every tool</sub></summary>
<br>

<sub>
**languages** · <a href="https://www.typescriptlang.org">TypeScript</a> · <a href="https://developer.mozilla.org/docs/Web/JavaScript">JavaScript</a> · <a href="https://www.rust-lang.org">Rust</a> · <a href="https://www.swift.org">Swift</a> · <a href="https://dart.dev">Dart</a> · <a href="https://isocpp.org">C++</a> · <a href="https://www.python.org">Python</a> · <a href="https://www.gnu.org/software/bash/">Bash</a> · <a href="https://learn.microsoft.com/dotnet/csharp/">C#</a> · <a href="https://www.postgresql.org/docs/current/plpgsql.html">SQL</a><br>
**backend** · <a href="https://dotnet.microsoft.com">.NET 10</a> · <a href="https://nodejs.org">Node.js</a> · <a href="https://bun.sh">Bun</a> · <a href="https://nestjs.com">NestJS</a> · <a href="https://hono.dev">Hono</a> · <a href="https://tokio.rs">Tokio</a> · <a href="https://swagger.io">OpenAPI</a> · <a href="https://opentelemetry.io">OpenTelemetry</a> · <a href="https://learn.microsoft.com/aspnet/core">ASP.NET Core</a> · <a href="https://learn.microsoft.com/ef/core">EF Core</a> · <a href="https://github.com/jbogard/MediatR">MediatR</a> · <a href="https://serilog.net">Serilog</a> · <a href="https://github.com/tokio-rs/axum">Axum</a> · <a href="https://github.com/launchbadge/sqlx">SQLx</a> · <a href="https://developer.mozilla.org/docs/Web/API/WebSockets_API">WebSockets</a> · <a href="https://core.telegram.org/bots/api">Telegram Bot API</a> · <a href="https://developer.apple.com/documentation/usernotifications">APNs push</a><br>
**frontend** · <a href="https://react.dev">React</a> · <a href="https://nextjs.org">Next.js</a> · <a href="https://vite.dev">Vite</a> · <a href="https://tanstack.com">TanStack</a> · <a href="https://reactrouter.com">React Router</a> · <a href="https://tailwindcss.com">Tailwind</a> · <a href="https://www.radix-ui.com">Radix UI</a> · <a href="https://ui.shadcn.com">shadcn/ui</a> · <a href="https://motion.dev">Framer Motion</a> · <a href="https://astro.build">Astro</a> · <a href="https://threejs.org">Three.js</a> · <a href="https://gsap.com">GSAP</a> · <a href="https://preactjs.com">Preact</a> · <a href="https://angular.dev">Angular</a><br>
**mobile & native** · <a href="https://expo.dev">Expo</a> · <a href="https://developer.apple.com/xcode/">Xcode</a> · <a href="https://flutter.dev">Flutter</a> · <a href="https://docs.expo.dev/versions/latest/sdk/ui/">Expo UI</a> · <a href="https://reactnative.dev">React Native</a> · <a href="https://docs.expo.dev/router/introduction/">Expo Router</a> · <a href="https://developer.apple.com/xcode/swiftui/">SwiftUI</a> · <a href="https://docs.swmansion.com/react-native-reanimated/">Reanimated</a><br>
**data** · <a href="https://www.postgresql.org">PostgreSQL</a> · <a href="https://orm.drizzle.team">Drizzle</a> · <a href="https://sqlite.org">SQLite</a> · <a href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html">Row-level security</a><br>
**security** · <a href="https://jwt.io">JWT</a> · <a href="https://nmap.org">nmap</a> · <a href="https://www.metasploit.com">Metasploit</a> · <a href="https://www.wireshark.org">Wireshark</a> · <a href="https://portswigger.net/burp">Burp Suite</a> · <a href="https://github.com/vanhauser-thc/thc-hydra">Hydra</a> · <a href="https://sqlmap.org">sqlmap</a> · <a href="https://datatracker.ietf.org/doc/html/rfc6819">refresh-token rotation</a> · <a href="https://developers.google.com/identity">Google OAuth</a> · <a href="https://github.com/P-H-C/phc-winner-argon2">BCrypt / Argon2</a><br>
**infrastructure** · <a href="https://www.docker.com">Docker</a> · <a href="https://kubernetes.io">Kubernetes</a> · <a href="https://fluxcd.io">Flux CD</a> · <a href="https://helm.sh">Helm</a> · <a href="https://www.cloudflare.com">Cloudflare Tunnel / R2</a> · <a href="https://github.com/features/actions">GitHub Actions CI/CD</a> · <a href="https://caddyserver.com">Caddy</a> · <a href="https://nginx.org">nginx</a> · <a href="https://vercel.com">Vercel</a> · <a href="https://grafana.com">Grafana Cloud</a> · <a href="https://turborepo.com">Turborepo</a> · <a href="https://aws.amazon.com">AWS</a> · <a href="https://prometheus.io">Prometheus</a> · <a href="https://kustomize.io">Kustomize</a> · <a href="https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-container-registry">GHCR</a> · <a href="https://expo.dev/eas">TestFlight</a><br>
**ai** · <a href="https://openai.com">GPT</a> · <a href="https://claude.ai">Claude</a> · <a href="https://gemini.google.com">Gemini</a> · <a href="https://www.deepseek.com">DeepSeek</a> · <a href="https://www.kimi.com">Kimi</a> · <a href="https://qwenlm.github.io">Qwen</a> · <a href="https://ollama.com">Ollama</a> · <a href="https://www.anthropic.com/claude-code">Claude Code</a> · <a href="https://opencode.ai">OpenCode</a><br>
**platforms** · <a href="https://kernel.org">Linux</a> · <a href="https://www.apple.com/macos/">macOS</a> · <a href="https://www.microsoft.com/windows">Windows</a> · <a href="https://developer.apple.com/ios/">iOS</a> · <a href="https://developer.android.com">Android</a> · <a href="https://web.dev/explore/progressive-web-apps">Web / PWA</a><br>
**testing & tooling** · <a href="https://vitest.dev">Vitest</a> · <a href="https://jestjs.io">Jest</a> · <a href="https://testing-library.com">Testing Library</a> · <a href="https://biomejs.dev">Biome</a> · <a href="https://eslint.org">ESLint</a> · <a href="https://xunit.net">xUnit v3</a> · <a href="https://playwright.dev">Playwright</a>
</sub>

</details>

#### Get in touch

<p>
<a href="https://t.me/abooser"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/btn-telegram-dark.svg"><img src="assets/btn-telegram-light.svg" alt="Telegram" height="32"></picture></a>
<a href="https://linkedin.com/in/oleksii-chepurniak"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/btn-linkedin-dark.svg"><img src="assets/btn-linkedin-light.svg" alt="LinkedIn" height="32"></picture></a>
<a href="mailto:4booser@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/btn-email-dark.svg"><img src="assets/btn-email-light.svg" alt="Email" height="32"></picture></a>
</p>

<sub>Numbers and cards redraw daily from the GitHub API · <a href="https://github.com/4booser/4booser/tree/main/scripts">how it works</a></sub>
