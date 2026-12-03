### Hi, I'm Alex

**Backend-first developer** in Kyiv, Ukraine · 3+ years of experience.<br>
I build applications from the API and database up to the interface. I like understanding what happens between a click, a request, and a saved record, especially when one of those steps goes wrong.

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/activity-dark.svg"><img src="assets/activity-light.svg" alt="GitHub activity over the last 12 months" width="100%"></picture>

#### Building

<p>
<a href="https://github.com/4booser/Shifter"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/pin-shifter-dark.svg"><img src="assets/pin-shifter-light.svg" alt="Shifter: Shift planning and earnings tracking for people paid by the hour." width="49%"></picture></a>
<a href="https://github.com/4booser/Polypsy"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/pin-polypsy-dark.svg"><img src="assets/pin-polypsy-light.svg" alt="Polypsy: A pilot platform for assessment workflows. In late beta: clinical validation is still ahead." width="49%"></picture></a>
</p>

<details>
<summary><b>Shifter</b> · under the hood</summary>
<br>

A calendar, overtime calculations, tips, deductions, and a clear picture of what a working day earns.

- Earnings rules live on the server, so the client displays the same calculation everywhere.
- Authentication uses rotating refresh tokens with reuse detection.
- Database changes have tests for unsafe migration operations and incorrect defaults.
- The repository includes application tests, CI, and a container deployment workflow.

[Architecture & setup](https://github.com/4booser/Shifter#readme)

</details>

<details>
<summary><b>Polypsy</b> · under the hood</summary>
<br>

Questionnaires, scoring, appointments, role-based workspaces, and a shared web/mobile core. Currently in late beta; clinical validation and clinical use are still ahead.

- Shared types, validation, and scoring logic connect the API, web, and mobile clients.
- PostgreSQL row-level security supports application access controls.
- Audit trails, revision checks, and automated tests cover sensitive workflows.
- Deployment and backup/restore tooling live alongside the application code.

[Architecture](https://github.com/4booser/Polypsy/blob/main/docs/ARCHITECTURE.md)

</details>

#### Stack

<picture><source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg"><img src="assets/stack-light.svg" alt="Stack by layer: languages: TypeScript, JavaScript, Rust, Swift, Dart, C++, Python, Bash, C#, SQL / PL/pgSQL; backend: .NET 10, Node.js, Bun, NestJS, Hono, Express, Tokio, Swagger / OpenAPI, OpenTelemetry, ASP.NET Core, EF Core, MediatR, Serilog, QuestPDF, Axum, SQLx, UniFFI, tracing, Passport, WebSockets, Nodemailer, sharp, Telegram Bot API, APNs push; frontend: React 19, Next.js, Vite, TanStack, React Router, Tailwind v4, Radix UI, shadcn/ui, React Hook Form, Framer Motion, Astro, Three.js, GSAP, Preact, Angular, RxJS, i18next, CodeMirror, Zustand, Recharts, Lenis, cmdk, PWA; mobile &amp; native: Expo, Xcode, Flutter, Expo UI, CocoaPods, React Native, Expo Router, Expo Modules (Swift), SwiftUI, WidgetKit / Live Activities, Reanimated, NativeWind, Skia, FlashList, Bloc, Dio, Hive, auto_route, easy_localization, XcodeGen, Swift Package Manager; data: PostgreSQL, Drizzle, SQLite, Turso / libSQL, Zod, OpenAPI, CloudNativePG, Row-level security, Npgsql, orval, openapi-typescript, ExcelJS, pdf-lib; security: JWT, nmap, Metasploit, Wireshark, Burp Suite, Hydra, sqlmap, refresh-token rotation, Google OAuth, BCrypt / Argon2, rustls, MLS, post-quantum KEM (X-Wing), noble crypto, SOPS + age, gitleaks, cargo-deny; infrastructure: Docker, Kubernetes, Flux CD, Helm, Cloudflare, GitHub Actions, Caddy, nginx, Vercel, GitHub Pages, Grafana Cloud, Turborepo, AWS, Prometheus, ngrok, rclone, Kustomize, Cloudflare Tunnel &amp; R2, GHCR, EAS / TestFlight, CI/CD pipelines, actionlint, hadolint, kubeconform; ai: GPT, Claude, Gemini, DeepSeek, Kimi, Qwen, Ollama, Claude Code, OpenCode, TRAE, Qoder, LLM APIs in products; platforms: Linux, macOS, Windows, iOS / iPadOS, Android, Web / PWA; testing &amp; tooling: Vitest, Jest, Testing Library, Biome, ESLint, Prettier, Oxlint, xUnit v3, Playwright, axe-core, Testcontainers, proptest, criterion, Supertest, jsdom, CMake; workstation: Arch Linux, Hyprland, zsh, tmux, Git, Obsidian, VS Code, Rider, Typst, Quickshell, kitty, byobu, btop, cava, HyprPanel, Waybar, Rofi, mako" width="100%"></picture>

<details>
<summary><sub>Links to every tool</sub></summary>
<br>

<sub>
**languages** · <a href="https://www.typescriptlang.org">TypeScript</a> · <a href="https://developer.mozilla.org/docs/Web/JavaScript">JavaScript</a> · <a href="https://www.rust-lang.org">Rust</a> · <a href="https://www.swift.org">Swift</a> · <a href="https://dart.dev">Dart</a> · <a href="https://isocpp.org">C++</a> · <a href="https://www.python.org">Python</a> · <a href="https://www.gnu.org/software/bash/">Bash</a> · <a href="https://learn.microsoft.com/dotnet/csharp/">C#</a> · <a href="https://www.postgresql.org/docs/current/plpgsql.html">SQL / PL/pgSQL</a><br>
**backend** · <a href="https://dotnet.microsoft.com">.NET 10</a> · <a href="https://nodejs.org">Node.js</a> · <a href="https://bun.sh">Bun</a> · <a href="https://nestjs.com">NestJS</a> · <a href="https://hono.dev">Hono</a> · <a href="https://expressjs.com">Express</a> · <a href="https://tokio.rs">Tokio</a> · <a href="https://swagger.io">Swagger / OpenAPI</a> · <a href="https://opentelemetry.io">OpenTelemetry</a> · <a href="https://learn.microsoft.com/aspnet/core">ASP.NET Core</a> · <a href="https://learn.microsoft.com/ef/core">EF Core</a> · <a href="https://github.com/jbogard/MediatR">MediatR</a> · <a href="https://serilog.net">Serilog</a> · <a href="https://www.questpdf.com">QuestPDF</a> · <a href="https://github.com/tokio-rs/axum">Axum</a> · <a href="https://github.com/launchbadge/sqlx">SQLx</a> · <a href="https://mozilla.github.io/uniffi-rs/">UniFFI</a> · <a href="https://github.com/tokio-rs/tracing">tracing</a> · <a href="https://www.passportjs.org">Passport</a> · <a href="https://developer.mozilla.org/docs/Web/API/WebSockets_API">WebSockets</a> · <a href="https://nodemailer.com">Nodemailer</a> · <a href="https://sharp.pixelplumbing.com">sharp</a> · <a href="https://core.telegram.org/bots/api">Telegram Bot API</a> · <a href="https://developer.apple.com/documentation/usernotifications">APNs push</a><br>
**frontend** · <a href="https://react.dev">React 19</a> · <a href="https://nextjs.org">Next.js</a> · <a href="https://vite.dev">Vite</a> · <a href="https://tanstack.com">TanStack</a> · <a href="https://reactrouter.com">React Router</a> · <a href="https://tailwindcss.com">Tailwind v4</a> · <a href="https://www.radix-ui.com">Radix UI</a> · <a href="https://ui.shadcn.com">shadcn/ui</a> · <a href="https://react-hook-form.com">React Hook Form</a> · <a href="https://motion.dev">Framer Motion</a> · <a href="https://astro.build">Astro</a> · <a href="https://threejs.org">Three.js</a> · <a href="https://gsap.com">GSAP</a> · <a href="https://preactjs.com">Preact</a> · <a href="https://angular.dev">Angular</a> · <a href="https://rxjs.dev">RxJS</a> · <a href="https://www.i18next.com">i18next</a> · <a href="https://codemirror.net">CodeMirror</a> · <a href="https://zustand.docs.pmnd.rs">Zustand</a> · <a href="https://recharts.org">Recharts</a> · <a href="https://lenis.darkroom.engineering">Lenis</a> · <a href="https://cmdk.paco.me">cmdk</a> · <a href="https://vite-pwa-org.netlify.app">PWA</a><br>
**mobile & native** · <a href="https://expo.dev">Expo</a> · <a href="https://developer.apple.com/xcode/">Xcode</a> · <a href="https://flutter.dev">Flutter</a> · <a href="https://docs.expo.dev/versions/latest/sdk/ui/">Expo UI</a> · <a href="https://cocoapods.org">CocoaPods</a> · <a href="https://reactnative.dev">React Native</a> · <a href="https://docs.expo.dev/router/introduction/">Expo Router</a> · <a href="https://docs.expo.dev/modules/overview/">Expo Modules (Swift)</a> · <a href="https://developer.apple.com/xcode/swiftui/">SwiftUI</a> · <a href="https://developer.apple.com/widgets/">WidgetKit / Live Activities</a> · <a href="https://docs.swmansion.com/react-native-reanimated/">Reanimated</a> · <a href="https://www.nativewind.dev">NativeWind</a> · <a href="https://shopify.github.io/react-native-skia/">Skia</a> · <a href="https://shopify.github.io/flash-list/">FlashList</a> · <a href="https://bloclibrary.dev">Bloc</a> · <a href="https://pub.dev/packages/dio">Dio</a> · <a href="https://pub.dev/packages/hive_ce">Hive</a> · <a href="https://pub.dev/packages/auto_route">auto_route</a> · <a href="https://pub.dev/packages/easy_localization">easy_localization</a> · <a href="https://github.com/yonaskolb/XcodeGen">XcodeGen</a> · <a href="https://www.swift.org/documentation/package-manager/">Swift Package Manager</a><br>
**data** · <a href="https://www.postgresql.org">PostgreSQL</a> · <a href="https://orm.drizzle.team">Drizzle</a> · <a href="https://sqlite.org">SQLite</a> · <a href="https://turso.tech">Turso / libSQL</a> · <a href="https://zod.dev">Zod</a> · <a href="https://www.openapis.org">OpenAPI</a> · <a href="https://cloudnative-pg.io">CloudNativePG</a> · <a href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html">Row-level security</a> · <a href="https://www.npgsql.org">Npgsql</a> · <a href="https://orval.dev">orval</a> · <a href="https://openapi-ts.dev">openapi-typescript</a> · <a href="https://github.com/exceljs/exceljs">ExcelJS</a> · <a href="https://pdf-lib.js.org">pdf-lib</a><br>
**security** · <a href="https://jwt.io">JWT</a> · <a href="https://nmap.org">nmap</a> · <a href="https://www.metasploit.com">Metasploit</a> · <a href="https://www.wireshark.org">Wireshark</a> · <a href="https://portswigger.net/burp">Burp Suite</a> · <a href="https://github.com/vanhauser-thc/thc-hydra">Hydra</a> · <a href="https://sqlmap.org">sqlmap</a> · <a href="https://datatracker.ietf.org/doc/html/rfc6819">refresh-token rotation</a> · <a href="https://developers.google.com/identity">Google OAuth</a> · <a href="https://github.com/P-H-C/phc-winner-argon2">BCrypt / Argon2</a> · <a href="https://github.com/rustls/rustls">rustls</a> · <a href="https://datatracker.ietf.org/doc/rfc9420/">MLS</a> · <a href="https://datatracker.ietf.org/doc/draft-connolly-cfrg-xwing-kem/">post-quantum KEM (X-Wing)</a> · <a href="https://paulmillr.com/noble/">noble crypto</a> · <a href="https://getsops.io">SOPS + age</a> · <a href="https://github.com/gitleaks/gitleaks">gitleaks</a> · <a href="https://github.com/EmbarkStudios/cargo-deny">cargo-deny</a><br>
**infrastructure** · <a href="https://www.docker.com">Docker</a> · <a href="https://kubernetes.io">Kubernetes</a> · <a href="https://fluxcd.io">Flux CD</a> · <a href="https://helm.sh">Helm</a> · <a href="https://www.cloudflare.com">Cloudflare</a> · <a href="https://github.com/features/actions">GitHub Actions</a> · <a href="https://caddyserver.com">Caddy</a> · <a href="https://nginx.org">nginx</a> · <a href="https://vercel.com">Vercel</a> · <a href="https://pages.github.com">GitHub Pages</a> · <a href="https://grafana.com">Grafana Cloud</a> · <a href="https://turborepo.com">Turborepo</a> · <a href="https://aws.amazon.com">AWS</a> · <a href="https://prometheus.io">Prometheus</a> · <a href="https://ngrok.com">ngrok</a> · <a href="https://rclone.org">rclone</a> · <a href="https://kustomize.io">Kustomize</a> · <a href="https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/">Cloudflare Tunnel & R2</a> · <a href="https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-container-registry">GHCR</a> · <a href="https://expo.dev/eas">EAS / TestFlight</a> · <a href="https://docs.github.com/actions">CI/CD pipelines</a> · <a href="https://github.com/rhysd/actionlint">actionlint</a> · <a href="https://github.com/hadolint/hadolint">hadolint</a> · <a href="https://github.com/yannh/kubeconform">kubeconform</a><br>
**ai** · <a href="https://openai.com">GPT</a> · <a href="https://claude.ai">Claude</a> · <a href="https://gemini.google.com">Gemini</a> · <a href="https://www.deepseek.com">DeepSeek</a> · <a href="https://www.kimi.com">Kimi</a> · <a href="https://qwenlm.github.io">Qwen</a> · <a href="https://ollama.com">Ollama</a> · <a href="https://www.anthropic.com/claude-code">Claude Code</a> · <a href="https://opencode.ai">OpenCode</a> · <a href="https://www.trae.ai">TRAE</a> · <a href="https://qoder.com">Qoder</a> · <a href="https://platform.openai.com/docs">LLM APIs in products</a><br>
**platforms** · <a href="https://kernel.org">Linux</a> · <a href="https://www.apple.com/macos/">macOS</a> · <a href="https://www.microsoft.com/windows">Windows</a> · <a href="https://developer.apple.com/ios/">iOS / iPadOS</a> · <a href="https://developer.android.com">Android</a> · <a href="https://web.dev/explore/progressive-web-apps">Web / PWA</a><br>
**testing & tooling** · <a href="https://vitest.dev">Vitest</a> · <a href="https://jestjs.io">Jest</a> · <a href="https://testing-library.com">Testing Library</a> · <a href="https://biomejs.dev">Biome</a> · <a href="https://eslint.org">ESLint</a> · <a href="https://prettier.io">Prettier</a> · <a href="https://oxc.rs">Oxlint</a> · <a href="https://xunit.net">xUnit v3</a> · <a href="https://playwright.dev">Playwright</a> · <a href="https://github.com/dequelabs/axe-core">axe-core</a> · <a href="https://testcontainers.com">Testcontainers</a> · <a href="https://github.com/proptest-rs/proptest">proptest</a> · <a href="https://github.com/bheisler/criterion.rs">criterion</a> · <a href="https://github.com/ladjs/supertest">Supertest</a> · <a href="https://github.com/jsdom/jsdom">jsdom</a> · <a href="https://cmake.org">CMake</a><br>
**workstation** · <a href="https://archlinux.org">Arch Linux</a> · <a href="https://hypr.land">Hyprland</a> · <a href="https://www.zsh.org">zsh</a> · <a href="https://github.com/tmux/tmux">tmux</a> · <a href="https://git-scm.com">Git</a> · <a href="https://obsidian.md">Obsidian</a> · <a href="https://code.visualstudio.com">VS Code</a> · <a href="https://www.jetbrains.com/rider/">Rider</a> · <a href="https://typst.app">Typst</a> · <a href="https://quickshell.org">Quickshell</a> · <a href="https://sw.kovidgoyal.net/kitty/">kitty</a> · <a href="https://www.byobu.org">byobu</a> · <a href="https://github.com/aristocratos/btop">btop</a> · <a href="https://github.com/karlstav/cava">cava</a> · <a href="https://hyprpanel.com">HyprPanel</a> · <a href="https://github.com/Alexays/Waybar">Waybar</a> · <a href="https://github.com/davatorium/rofi">Rofi</a> · <a href="https://github.com/emersion/mako">mako</a>
</sub>

</details>

#### How I work

- Trace the request through the whole system before choosing where to fix it.
- Keep business rules in one place and make important assumptions testable.
- Treat authentication, migrations, and deployment as part of the product.
- Understand the trade-off well enough to explain it in plain language.

#### Get in touch

<p>
<a href="https://t.me/abooser"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/btn-telegram-dark.svg"><img src="assets/btn-telegram-light.svg" alt="Telegram" height="32"></picture></a>
<a href="https://linkedin.com/in/oleksii-chepurniak"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/btn-linkedin-dark.svg"><img src="assets/btn-linkedin-light.svg" alt="LinkedIn" height="32"></picture></a>
<a href="mailto:4booser@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/btn-email-dark.svg"><img src="assets/btn-email-light.svg" alt="Email" height="32"></picture></a>
</p>

<sub>Numbers and cards redraw daily from the GitHub API · <a href="https://github.com/4booser/4booser/tree/main/scripts">how it works</a></sub>
