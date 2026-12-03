// Everything personal lives here: edit this file, not the renderers.

export const config = {
  // Which design becomes README.md: "overview", "pulse", "console" (GitHub-native),
  // or the older full-image designs "tty", "blueprint", "orbit".
  variant: "overview",

  login: "4booser",
  name: "Alex",
  role: "Backend-first developer",
  location: "Kyiv, Ukraine",
  coords: "50.4501° N, 30.5234° E",
  experience: "3+ years",
  tagline: "Backend-first, full-stack when needed. Building things I can explain.",

  // `$ whoami` in the README, as key = value lines.
  whoami: [
    ["name", "Alex / 4booser"],
    ["location", "Kyiv, Ukraine"],
    ["focus", "backend engineering + full-stack applications"],
    ["building", "Shifter, Polypsy, and the tools around them"],
    ["interests", "API design, authentication, Linux, debugging"],
    ["approach", "follow the request; understand the failure"],
    ["offscreen", "basketball, music, making Linux feel like home"],
  ],
  // First paragraph of the "overview" README.
  intro:
    "I build products end to end: Rust and .NET services, PostgreSQL, web and mobile clients, " +
    "and the Kubernetes cluster they run on. Most of it runs in restaurants and a clinic.",
  about:
    "I build applications from the API and database up to the interface. " +
    "I like understanding what happens between a click, a request, and a saved record, " +
    "especially when one of those steps goes wrong.",

  // `$ cat engineering.notes`
  notes: [
    "Trace the request through the whole system before choosing where to fix it.",
    "Keep business rules in one place and make important assumptions testable.",
    "Treat authentication, migrations, and deployment as part of the product.",
    "Understand the trade-off well enough to explain it in plain language.",
  ],

  // What is on the bench right now. Shown in the hero of every variant.
  now: [
    "Shifter: shift planning and earnings for hourly work",
    "Polypsy: assessment platform pilot, in late beta",
    "4booser: this profile, drawn from the GitHub API",
  ],

  links: {
    email: "mailto:4booser@gmail.com",
    telegram: "https://t.me/abooser",
    linkedin: "https://linkedin.com/in/oleksii-chepurniak",
    github: "https://github.com/4booser",
  },

  // Public repositories shown as projects. Private ones are skipped automatically.
  // `blurb` (the card) and `stack` override what the API returns; `summary`, `notes`
  // and `docs` go into the README text under the cards.
  featured: [
    {
      repo: "Shifter",
      blurb: "Shift planning and earnings tracking for people paid by the hour.",
      stack: ["C#", "ASP.NET Core / .NET 10", "React / Next.js", "PostgreSQL", "Docker"],
      summary:
        "A calendar, overtime calculations, tips, deductions, and a clear picture of what a working day earns.",
      notes: [
        "Earnings rules (overtime, tips, deductions) live on the server, so web and mobile show the same number.",
        "Auth on rotating refresh tokens with reuse detection, Google sign-in, separate token database.",
        "Tests catch unsafe migrations and wrong column defaults before they reach production.",
        "Expo app with native Swift modules: a Live Activity for the running shift and voice dictation.",
      ],
      docs: { "Architecture & setup": "https://github.com/4booser/Shifter#readme" },
    },
    {
      repo: "Polypsy",
      blurb: "A pilot platform for assessment workflows. In late beta: clinical validation is still ahead.",
      stack: ["TypeScript", "Bun / Hono", "React / React Native", "PostgreSQL", "Drizzle"],
      summary:
        "Questionnaires, scoring, appointments, role-based workspaces, and a shared web/mobile core. " +
        "Currently in late beta; clinical validation and clinical use are still ahead.",
      notes: [
        "One scoring engine, zod schemas and dictionaries shared by the API, web and mobile apps.",
        "PostgreSQL row-level security under the role checks; audit trail and revision checks on clinical records.",
        "Risk alerts from scores; appointments, conclusions, safety plans and referrals around the results.",
        "Three languages end to end; tests fail on any hard-coded string in server, web or mobile code.",
      ],
      docs: { Architecture: "https://github.com/4booser/Polypsy/blob/main/docs/ARCHITECTURE.md" },
    },
  ],


  // Private work: described, not linked. Shown under the public projects.
  work: [
    {
      name: "Sellix",
      what: "Restaurant POS for Ukraine: iPad till, iPhone waiter, kitchen display, Mac, back office, guest web.",
      tags: ["Rust", "SwiftUI", "PostgreSQL", "React", "Preact"],
      points: [
        "Rust core (domain, deterministic engine, SQLite WAL event log) runs inside the Apple app through UniFFI; the same domain crate runs in the cloud.",
        "A hub in the venue is the single writer that orders events over WebSockets, so the floor keeps working offline and syncs to the cloud later.",
        "Own software cash register (ПРРО): fiscal XML for the tax service, offline numbering, hash chain, an isolated qualified e-signature service; Checkbox as an alternative.",
        "ESC/POS printing over TCP 9100 with a persistent queue, PrivatBank card terminals, benches with performance budgets.",
      ],
    },
    {
      name: "BarStock + Syrve Dashboard",
      what: "Stock control and analytics for restaurants running Syrve.",
      tags: ["NestJS", "React", "Expo", "PostgreSQL"],
      points: [
        "Weighted-average cost per base unit, recalculated up the recipe tree when a component price changes; reversals take their effect back.",
        "Stock takes counted from several devices at once with live updates; each closed Syrve sales day is posted as consumption.",
        "Invoice photos and PDFs (iPhone HEIC too) recognised by Azure Document Intelligence and matched to the catalogue with memory per supplier; a Telegram bot takes invoices from chat.",
        "Owner AI chat over order data, scoped to the selected dates; Expo app with a home-screen widget, shipped through TestFlight.",
      ],
    },
    {
      name: "Infrastructure",
      what: "The cluster everything above runs on.",
      tags: ["k3s", "Flux CD", "CloudNativePG", "Cloudflare"],
      points: [
        "k3s with no public entry: traffic comes in through Cloudflare Tunnel, the Kubernetes API only through an SSH tunnel.",
        "GitOps: GitHub Actions builds images, a commit to the Flux repo deploys them; migrations run as a Job before services start.",
        "Postgres on CloudNativePG, daily backups to R2, a policy that stops data from being deleted by a manifest change.",
        "Secrets live in git encrypted with SOPS + age; monitoring in Grafana Cloud; each decision is written down as an ADR.",
      ],
    },
    {
      name: "JUICE",
      what: "Website and back office for a Kyiv nightclub.",
      tags: ["Astro", "three.js", "Turso"],
      points: [
        "A 3D scene of the club and table booking on a 3D floor plan (three.js with post-processing).",
        "Back office for the month: events with posters, DJ line-ups, table requests, roles; SSR on Vercel with Turso.",
      ],
    },
  ],

  // Build glue and generated code that would otherwise skew the language chart.
  ignoreLanguages: ["Makefile", "CMake", "Batchfile", "Dockerfile", "Objective-C", "Ruby", "Kotlin"],

  // The stack, grouped by layer: everything that shows up in my repositories.
  // `icon` is a simple-icons slug (scripts/icons.mjs) or an Iconify id like "tabler:radar"
  // (scripts/icons-extra.mjs). `url` is where the item links in the README.
  stack: [
    {
      layer: "languages",
      items: [
        { name: "TypeScript", icon: "typescript", url: "https://www.typescriptlang.org" },
        { name: "JavaScript", icon: "javascript", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
        { name: "Rust", icon: "rust", url: "https://www.rust-lang.org" },
        { name: "Swift", icon: "swift", url: "https://www.swift.org" },
        { name: "Dart", icon: "dart", url: "https://dart.dev" },
        { name: "C++", icon: "cplusplus", url: "https://isocpp.org" },
        { name: "Python", icon: "python", url: "https://www.python.org" },
        { name: "Bash", icon: "gnubash", url: "https://www.gnu.org/software/bash/" },
        { name: "C#", icon: "dotnet", url: "https://learn.microsoft.com/dotnet/csharp/" },
        { name: "SQL", icon: "postgresql", url: "https://www.postgresql.org/docs/current/plpgsql.html" },
      ],
    },
    {
      layer: "backend",
      items: [
        { name: ".NET 10", icon: "dotnet", url: "https://dotnet.microsoft.com" },
        { name: "Node.js", icon: "nodedotjs", url: "https://nodejs.org" },
        { name: "Bun", icon: "bun", url: "https://bun.sh" },
        { name: "NestJS", icon: "nestjs", url: "https://nestjs.com" },
        { name: "Hono", icon: "hono", url: "https://hono.dev" },
        { name: "Tokio", icon: "tokio", url: "https://tokio.rs" },
        { name: "OpenAPI", icon: "swagger", url: "https://swagger.io" },
        { name: "OpenTelemetry", icon: "opentelemetry", url: "https://opentelemetry.io" },
        { name: "ASP.NET Core", icon: "dotnet", url: "https://learn.microsoft.com/aspnet/core" },
        { name: "EF Core", icon: "dotnet", url: "https://learn.microsoft.com/ef/core" },
        { name: "MediatR", icon: "tabler:route", url: "https://github.com/jbogard/MediatR" },
        { name: "Serilog", icon: "tabler:logs", url: "https://serilog.net" },
        { name: "Axum", icon: "tokio", url: "https://github.com/tokio-rs/axum" },
        { name: "SQLx", icon: "tabler:database-cog", url: "https://github.com/launchbadge/sqlx" },
        { name: "WebSockets", icon: "tabler:arrows-left-right", url: "https://developer.mozilla.org/docs/Web/API/WebSockets_API" },
        { name: "Telegram Bot API", icon: "telegram", url: "https://core.telegram.org/bots/api" },
        { name: "APNs push", icon: "tabler:bell-ringing", url: "https://developer.apple.com/documentation/usernotifications" },
      ],
    },
    {
      layer: "frontend",
      items: [
        { name: "React", icon: "react", url: "https://react.dev" },
        { name: "Next.js", icon: "nextdotjs", url: "https://nextjs.org" },
        { name: "Vite", icon: "vite", url: "https://vite.dev" },
        { name: "TanStack", icon: "tanstack", url: "https://tanstack.com" },
        { name: "React Router", icon: "reactrouter", url: "https://reactrouter.com" },
        { name: "Tailwind", icon: "tailwindcss", url: "https://tailwindcss.com" },
        { name: "Radix UI", icon: "radixui", url: "https://www.radix-ui.com" },
        { name: "shadcn/ui", icon: "shadcnui", url: "https://ui.shadcn.com" },
        { name: "Framer Motion", icon: "framer", url: "https://motion.dev" },
        { name: "Astro", icon: "astro", url: "https://astro.build" },
        { name: "Three.js", icon: "threedotjs", url: "https://threejs.org" },
        { name: "GSAP", icon: "gsap", url: "https://gsap.com" },
        { name: "Preact", icon: "preact", url: "https://preactjs.com" },
        { name: "Angular", icon: "angular", url: "https://angular.dev" },
      ],
    },
    {
      layer: "mobile & native",
      items: [
        { name: "Expo", icon: "expo", url: "https://expo.dev" },
        { name: "Xcode", icon: "xcode", url: "https://developer.apple.com/xcode/" },
        { name: "Flutter", icon: "flutter", url: "https://flutter.dev" },
        { name: "Expo UI", icon: "expo", url: "https://docs.expo.dev/versions/latest/sdk/ui/" },
        { name: "React Native", icon: "react", url: "https://reactnative.dev" },
        { name: "Expo Router", icon: "expo", url: "https://docs.expo.dev/router/introduction/" },
        { name: "SwiftUI", icon: "swift", url: "https://developer.apple.com/xcode/swiftui/" },
        { name: "Reanimated", icon: "tabler:wand", url: "https://docs.swmansion.com/react-native-reanimated/" },
      ],
    },
    {
      layer: "data",
      items: [
        { name: "PostgreSQL", icon: "postgresql", url: "https://www.postgresql.org" },
        { name: "Drizzle", icon: "drizzle", url: "https://orm.drizzle.team" },
        { name: "SQLite", icon: "sqlite", url: "https://sqlite.org" },
        { name: "Row-level security", icon: "postgresql", url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html" },
      ],
    },
    {
      layer: "security",
      items: [
        { name: "JWT", icon: "jsonwebtokens", url: "https://jwt.io" },
        { name: "nmap", icon: "tabler:radar", url: "https://nmap.org" },
        { name: "Metasploit", icon: "metasploit", url: "https://www.metasploit.com" },
        { name: "Wireshark", icon: "wireshark", url: "https://www.wireshark.org" },
        { name: "Burp Suite", icon: "burpsuite", url: "https://portswigger.net/burp" },
        { name: "Hydra", icon: "game-icons:hydra", url: "https://github.com/vanhauser-thc/thc-hydra" },
        { name: "sqlmap", icon: "tabler:database-exclamation", url: "https://sqlmap.org" },
        { name: "refresh-token rotation", icon: "tabler:refresh", url: "https://datatracker.ietf.org/doc/html/rfc6819" },
        { name: "Google OAuth", icon: "google", url: "https://developers.google.com/identity" },
        { name: "BCrypt / Argon2", icon: "tabler:hash", url: "https://github.com/P-H-C/phc-winner-argon2" },
      ],
    },
    {
      layer: "infrastructure",
      items: [
        { name: "Docker", icon: "docker", url: "https://www.docker.com" },
        { name: "Kubernetes", icon: "kubernetes", url: "https://kubernetes.io" },
        { name: "Flux CD", icon: "flux", url: "https://fluxcd.io" },
        { name: "Helm", icon: "helm", url: "https://helm.sh" },
        { name: "Cloudflare Tunnel / R2", icon: "cloudflare", url: "https://www.cloudflare.com" },
        { name: "GitHub Actions CI/CD", icon: "githubactions", url: "https://github.com/features/actions" },
        { name: "Caddy", icon: "caddy", url: "https://caddyserver.com" },
        { name: "nginx", icon: "nginx", url: "https://nginx.org" },
        { name: "Vercel", icon: "vercel", url: "https://vercel.com" },
        { name: "Grafana Cloud", icon: "grafana", url: "https://grafana.com" },
        { name: "Turborepo", icon: "turborepo", url: "https://turborepo.com" },
        { name: "AWS", icon: "mdi:aws", url: "https://aws.amazon.com" },
        { name: "Prometheus", icon: "prometheus", url: "https://prometheus.io" },
        { name: "Kustomize", icon: "kubernetes", url: "https://kustomize.io" },
        { name: "GHCR", icon: "octicon:package-16", url: "https://docs.github.com/packages/working-with-a-github-packages-registry/working-with-the-container-registry" },
        { name: "TestFlight", icon: "expo", url: "https://expo.dev/eas" },
      ],
    },
    {
      layer: "ai",
      items: [
        { name: "GPT", icon: "ri:openai-fill", url: "https://openai.com" },
        { name: "Claude", icon: "claude", url: "https://claude.ai" },
        { name: "Gemini", icon: "googlegemini", url: "https://gemini.google.com" },
        { name: "DeepSeek", icon: "deepseek", url: "https://www.deepseek.com" },
        { name: "Kimi", icon: "kimi", url: "https://www.kimi.com" },
        { name: "Qwen", icon: "qwen", url: "https://qwenlm.github.io" },
        { name: "Ollama", icon: "ollama", url: "https://ollama.com" },
        { name: "Claude Code", icon: "claude", url: "https://www.anthropic.com/claude-code" },
        { name: "OpenCode", icon: "opencode", url: "https://opencode.ai" },
      ],
    },
    {
      layer: "platforms",
      items: [
        { name: "Linux", icon: "linux", url: "https://kernel.org" },
        { name: "macOS", icon: "mdi:apple", url: "https://www.apple.com/macos/" },
        { name: "Windows", icon: "logos:microsoft-windows-icon", url: "https://www.microsoft.com/windows" },
        { name: "iOS", icon: "mdi:apple-ios", url: "https://developer.apple.com/ios/" },
        { name: "Android", icon: "android", url: "https://developer.android.com" },
        { name: "Web / PWA", icon: "tabler:world", url: "https://web.dev/explore/progressive-web-apps" },
      ],
    },
    {
      layer: "testing & tooling",
      items: [
        { name: "Vitest", icon: "vitest", url: "https://vitest.dev" },
        { name: "Jest", icon: "jest", url: "https://jestjs.io" },
        { name: "Testing Library", icon: "testinglibrary", url: "https://testing-library.com" },
        { name: "Biome", icon: "biome", url: "https://biomejs.dev" },
        { name: "ESLint", icon: "eslint", url: "https://eslint.org" },
        { name: "xUnit v3", icon: "tabler:test-pipe", url: "https://xunit.net" },
        { name: "Playwright", icon: "logos:playwright", url: "https://playwright.dev" },
      ],
    },
  ],
};
