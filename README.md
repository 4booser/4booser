### Hi, I'm Alex

**Full-stack JavaScript developer** in Kyiv, Ukraine · 3+ years of experience.<br>
My main stack is TypeScript end to end: Node.js, NestJS and Bun on the server, React and Next.js on the web, React Native with Expo on mobile, PostgreSQL underneath. Rust, Swift and .NET when a project needs them.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/activity-dark.svg"><img src="assets/activity-light.svg" alt="GitHub activity over the last 12 months" width="100%"></picture>

#### Open source

<p>
<a href="https://github.com/4booser/Shifter"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/pin-shifter-dark.svg"><img src="assets/pin-shifter-light.svg" alt="Shifter: Shift planning and earnings tracking for people paid by the hour." width="49%"></picture></a>
<a href="https://github.com/4booser/Polypsy"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/pin-polypsy-dark.svg"><img src="assets/pin-polypsy-light.svg" alt="Polypsy: A pilot platform for assessment workflows. In late beta: clinical validation is still ahead." width="49%"></picture></a>
</p>

**[Shifter](https://github.com/4booser/Shifter)** · Shift calendar with overtime, tips and deductions. Next.js web, Expo app, .NET API.

- Earnings rules live on the server: web and mobile show the same number.
- Rotating refresh tokens with reuse detection, Google sign-in, separate token database.
- Tests block unsafe migrations and wrong column defaults.
- Native Swift modules in the Expo app: Live Activity for the running shift, voice dictation.

<sub>[Code](https://github.com/4booser/Shifter) · [Architecture & setup](https://github.com/4booser/Shifter#readme)</sub>

**[Polypsy](https://github.com/4booser/Polypsy)** · TypeScript monorepo: Bun + Hono API, React web, React Native app. Late beta, not clinically validated yet.

- One scoring engine, zod schemas and dictionaries shared by API, web and mobile.
- PostgreSQL row-level security under the role checks; audit trail on clinical records.
- Risk alerts from scores; appointments, conclusions, safety plans, referrals.
- Three languages; tests fail on any hard-coded string.

<sub>[Code](https://github.com/4booser/Polypsy) · [Architecture](https://github.com/4booser/Polypsy/blob/main/docs/ARCHITECTURE.md)</sub>

#### Private work

<sub>Closed source.</sub>

**Sellix** · Restaurant POS: iPad till, waiter app, kitchen display, back office, guest web.<br>
`Rust` `SwiftUI` `TypeScript` `React` `PostgreSQL`

- Rust core inside the SwiftUI app via UniFFI; the same domain crate runs in the cloud.
- In-venue hub orders events over WebSockets: the floor works offline and syncs later.
- Own software cash register (ПРРО): fiscal XML, offline numbering, hash chain, isolated e-signature service.
- ESC/POS printing with a persistent queue, PrivatBank card terminals.

**BarStock + Syrve Dashboard** · Stock control and analytics for Syrve restaurants.<br>
`TypeScript` `NestJS` `React` `Expo` `PostgreSQL`

- Weighted-average cost, recalculated up the recipe tree on every price change.
- Multi-device stock takes with live updates; closed Syrve sales days posted as consumption.
- Invoice OCR via Azure Document Intelligence, matched per supplier; Telegram bot for invoices.
- AI chat over order data; Expo app with a home-screen widget on TestFlight.

**Infrastructure** · The cluster all of the above runs on.<br>
`k3s` `Flux CD` `CloudNativePG` `Cloudflare`

- k3s with no public entry: Cloudflare Tunnel in, Kubernetes API over SSH only.
- GitOps: Actions builds images, Flux deploys; migrations run as a Job first.
- CloudNativePG with daily backups to R2; SOPS + age secrets; Grafana Cloud monitoring.

**JUICE** · Site and back office for a Kyiv nightclub.<br>
`TypeScript` `Astro` `three.js` `Turso`

- 3D club scene and table booking on a 3D floor plan.
- Back office: events, line-ups, table requests, roles; SSR on Vercel.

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
