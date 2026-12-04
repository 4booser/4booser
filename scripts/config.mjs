// Everything personal lives here: edit this file, not the renderers.

export const config = {
  // Which design becomes README.md: "overview", "pulse", "console" (GitHub-native),
  // or the older full-image designs "tty", "blueprint", "orbit".
  variant: "overview",

  login: "4booser",
  name: "Alex",
  role: "Full-stack JavaScript developer",
  location: "Kyiv, Ukraine",
  coords: "50.4501° N, 30.5234° E",
  experience: "3+ years",
  tagline: "Full-stack JavaScript: TypeScript from the database to the phone.",

  // `$ whoami` in the README, as key = value lines.
  whoami: [
    ["name", "Alex / 4booser"],
    ["location", "Kyiv, Ukraine"],
    ["focus", "full-stack JavaScript / TypeScript"],
    ["stack", "Node.js, NestJS, Bun, React, Next.js, React Native, PostgreSQL"],
    ["building", "Shifter, Polypsy, Sellix, BarStock"],
    ["interests", "API design, auth, Linux, debugging"],
    ["offscreen", "basketball, music"],
  ],
  // First paragraph of the "overview" README.
  intro:
    "My main stack is TypeScript end to end: Node.js, NestJS and Bun on the server, React and Next.js on the web, " +
    "React Native with Expo on mobile, PostgreSQL underneath. Rust, Swift and .NET when a project needs them.",
  about:
    "Full-stack JavaScript developer. Main stack: TypeScript, Node.js, React, React Native, PostgreSQL.",

  // `$ cat engineering.notes`
  notes: [
    "Trace the request through the whole system before choosing where to fix it.",
    "Keep business rules in one place and make important assumptions testable.",
    "Treat authentication, migrations, and deployment as part of the product.",
  ],

  // What is on the bench right now. Shown in the hero of every variant.
  now: [
    "Shifter: shift planning and earnings for hourly work",
    "Polypsy: assessment platform, late beta",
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
      blurb: "Shift planning and earnings for hourly work.",
      stack: ["C#", "ASP.NET Core / .NET 10", "React / Next.js", "PostgreSQL", "Docker"],
      summary: "Shift calendar with overtime, tips and deductions. Next.js web, Expo app, .NET API.",
      notes: [
        "Earnings rules live on the server: web and mobile show the same number.",
        "Rotating refresh tokens with reuse detection, Google sign-in, separate token database.",
        "Tests block unsafe migrations and wrong column defaults.",
        "Native Swift modules in the Expo app: Live Activity for the running shift, voice dictation.",
      ],
      docs: { "Architecture & setup": "https://github.com/4booser/Shifter#readme" },
    },
    {
      repo: "Polypsy",
      blurb: "Assessment platform: questionnaires, scoring, appointments. Late beta.",
      stack: ["TypeScript", "Bun / Hono", "React / React Native", "PostgreSQL", "Drizzle"],
      summary: "TypeScript monorepo: Bun + Hono API, React web, React Native app. Late beta, not clinically validated yet.",
      notes: [
        "One scoring engine, zod schemas and dictionaries shared by API, web and mobile.",
        "PostgreSQL row-level security under the role checks; audit trail on clinical records.",
        "Risk alerts from scores; appointments, conclusions, safety plans, referrals.",
        "Three languages; tests fail on any hard-coded string.",
      ],
      docs: { Architecture: "https://github.com/4booser/Polypsy/blob/main/docs/ARCHITECTURE.md" },
    },
  ],

  // Private work: described, not linked. Shown under the public projects.
  work: [
    {
      name: "Sellix",
      what: "Restaurant POS: iPad till, waiter app, kitchen display, back office, guest web.",
      tags: ["Rust", "SwiftUI", "TypeScript", "React", "PostgreSQL"],
      points: [
        "Rust core inside the SwiftUI app via UniFFI; the same domain crate runs in the cloud.",
        "In-venue hub orders events over WebSockets: the floor works offline and syncs later.",
        "Own software cash register (ПРРО): fiscal XML, offline numbering, hash chain, isolated e-signature service.",
        "ESC/POS printing with a persistent queue, PrivatBank card terminals.",
      ],
    },
    {
      name: "BarStock + Syrve Dashboard",
      what: "Stock control and analytics for Syrve restaurants.",
      tags: ["TypeScript", "NestJS", "React", "Expo", "PostgreSQL"],
      points: [
        "Weighted-average cost, recalculated up the recipe tree on every price change.",
        "Multi-device stock takes with live updates; closed Syrve sales days posted as consumption.",
        "Invoice OCR via Azure Document Intelligence, matched per supplier; Telegram bot for invoices.",
        "AI chat over order data; Expo app with a home-screen widget on TestFlight.",
      ],
    },
    {
      name: "Infrastructure",
      what: "The cluster all of the above runs on.",
      tags: ["k3s", "Flux CD", "CloudNativePG", "Cloudflare"],
      points: [
        "k3s with no public entry: Cloudflare Tunnel in, Kubernetes API over SSH only.",
        "GitOps: Actions builds images, Flux deploys; migrations run as a Job first.",
        "CloudNativePG with daily backups to R2; SOPS + age secrets; Grafana Cloud monitoring.",
      ],
    },
    {
      name: "JUICE",
      what: "Site and back office for a Kyiv nightclub.",
      tags: ["TypeScript", "Astro", "three.js", "Turso"],
      points: [
        "3D club scene and table booking on a 3D floor plan.",
        "Back office: events, line-ups, table requests, roles; SSR on Vercel.",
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
