import { buildingEs, caseStudiesEs, teamProjectsEs } from "./projects.es";

export interface Decision {
  choice: string;
  why: string;
}

export interface Metric {
  value: string;
  label: string;
}

export type Repo = { url: string };

export type Frame = "browser" | "phone" | "landscape" | "window";

export interface Shot {
  /** File name inside src/assets/work/<slug>/. Missing files are skipped at build time. */
  file: string;
  alt: string;
  frame: Frame;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  period: string;
  status: string;
  kind: string;
  stack: string[];
  repo: Repo;
  live?: string;
  shots: Shot[];
  metrics: Metric[];
  context: string;
  constraints: string[];
  decisions: Decision[];
  built: string[];
  note?: string;
  platform: "web" | "mobile" | "desktop";
  /** Shown in "Selected work" on the home page, in this order. */
  featured?: number;
}

/** Work done with other people: shown with a description and no link to the code. */
export interface TeamProject {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  role: string;
  stack: string[];
  shots: Shot[];
}

export interface Building {
  repo: string;
  branch: string;
  title: string;
  note: string;
  /** Case-study page that explains the project. */
  slug: string;
}

const gh = (repo: string): Repo => ({ url: `https://github.com/Ranta2025/${repo}` });

export const caseStudies: CaseStudy[] = [
  {
    slug: "salon-saas",
    platform: "web",
    featured: 3,
    title: "Salon SaaS — multi-tenant platform for salons",
    summary:
      "A multi-tenant SaaS where every salon gets an isolated space: bookings, clients, services, point of sale and cash closing, realtime notifications and an offline-first PWA for the front desk.",
    period: "Nov 2026 — present",
    status: "In development · live demo",
    kind: "SaaS · Backend · Multi-tenant",
    stack: ["Go", "React", "PostgreSQL 16", "PWA", "WebSockets", "Docker", "Cloudflare Pages", "Render"],
    repo: gh("salon-saas"),
    live: "https://salon-saas-5p9.pages.dev",
    shots: [
      { file: "landing.png", alt: "Public page of a demo salon, where clients book", frame: "phone" },
      { file: "panel.png", alt: "Owner panel with the summary of the day", frame: "phone" },
    ],
    metrics: [
      { value: "1", label: "Go package per feature, hexagonal inside" },
      { value: "409", label: "not two rows: overlaps blocked by the database" },
      { value: "¢", label: "money stored as integer cents, never floats" },
      { value: "MIT", label: "open source with a public demo" },
    ],
    context:
      "A product to show real engineering decisions instead of a toy CRUD: multi-tenancy, concurrency, offline use and ports and adapters, with a public demo seeded with a full salon.",
    constraints: [
      "Every row belongs to a salon; another salon's data must be invisible, not just forbidden.",
      "Two clients booking the same slot at the same time must never both succeed.",
      "The front desk keeps working when the connection drops.",
      "Free hosting: the API sleeps after 15 minutes and SMTP ports are blocked.",
    ],
    decisions: [
      {
        choice: "Code organized by feature, hexagonal inside each one",
        why: "domain, ports and kernel know nothing about HTTP or SQL; cmd/api is the only composition root that wires concrete adapters.",
      },
      {
        choice: "Tenant isolation on salon_id",
        why: "Without membership the API answers 403, and a resource from another salon answers 404 so its existence does not leak.",
      },
      {
        choice: "No double bookings enforced by Postgres (EXCLUDE USING gist)",
        why: "A check before inserting is not enough under concurrency; the database turns the second request into a 409.",
      },
      {
        choice: "Photos outside the database behind ports.PhotoStorage",
        why: "A local volume today, the same interface S3 or MinIO would implement tomorrow.",
      },
    ],
    built: [
      "Public landing where clients book, with the booking appearing live in the salon's agenda.",
      "Owner panel: agenda, clients with photos, services, team, schedules, products and packages.",
      "Point of sale and cash closing (in progress on the current milestone).",
      "Documented free deployment, traps included.",
    ],
  },
  {
    slug: "mipyme-os",
    platform: "web",
    title: "MiPyme OS — management system for Cuban small businesses",
    summary:
      "One system to run a Cuban MiPyME: inventory with kardex, a point of sale that keeps selling offline, purchasing, multi-currency treasury, payroll, assets, accounting and tax compliance.",
    period: "Nov 2026 — present",
    status: "In development · phase 1",
    kind: "Business software · Backend · Monorepo",
    stack: ["NestJS", "TypeScript", "React 19", "Vite", "Tailwind CSS 4", "PostgreSQL 18", "Drizzle", "Docker Compose"],
    repo: gh("mipyme-os"),
    shots: [],
    metrics: [
      { value: "210+", label: "commits in reviewable units" },
      { value: "3", label: "layers with enforced import rules" },
      { value: "1", label: "command to run the whole stack" },
    ],
    context:
      "Private businesses in Cuba juggle several currencies, strict reporting and unreliable internet. The project starts from research on Cuban registration and tax obligations and turns it into a modular product.",
    constraints: [
      "The point of sale must keep selling without internet.",
      "Several currencies coexist in the same cash register.",
      "Modules must grow without turning into a tangle of imports.",
    ],
    decisions: [
      {
        choice: "Modular hexagonal monolith organized by feature",
        why: "One deployable, but each feature only exposes its index.ts; domain and application never import NestJS, HTTP or the ORM.",
      },
      {
        choice: "Architecture rules that test themselves",
        why: "dependency-cruiser checks the boundaries, and a second check writes one broken fixture per rule to prove each rule really rejects its violation.",
      },
      {
        choice: "Shared contracts package between API and web",
        why: "The API types are written once and the panel cannot drift from them.",
      },
      {
        choice: "Migrations as a separate Compose step",
        why: "The API waits for migrate to finish successfully, so it never serves against an unmigrated schema.",
      },
    ],
    built: [
      "Research document on Cuban registries and obligations, and the module plan.",
      "Foundation: Docker Compose stack with database, API, panel and backups, health probes on every service.",
      "Phase 1 in progress: product catalog and kardex.",
    ],
  },
  {
    slug: "chatapp",
    platform: "web",
    featured: 1,
    title: "ChatApp — real-time messaging",
    summary:
      "A complete real-time messaging platform: Go backend, React 19 PWA that keeps working offline, seven Docker services.",
    period: "Jan 2026 — Oct 2026",
    status: "Shipped · paused since Oct 2026",
    kind: "Full stack · Real-time · PWA",
    stack: ["Go", "Gin", "React 19", "PostgreSQL 16", "Redis", "MinIO", "WebSockets", "Playwright", "Docker", "Nginx"],
    repo: gh("chatapp"),
    shots: [
      { file: "chatapp-desktop-chat.png", alt: "ChatApp desktop: conversation list and an open 1:1 chat", frame: "browser" },
      { file: "chatapp-desktop-group.png", alt: "ChatApp desktop: group chat with roles", frame: "browser" },
      { file: "chatapp-mobile.png", alt: "ChatApp installed as a PWA on a phone", frame: "phone" },
    ],
    metrics: [
      { value: "128", label: "Go test files" },
      { value: "148", label: "frontend test files" },
      { value: "7", label: "Docker services" },
      { value: "CI", label: "unit, integration and e2e" },
    ],
    context:
      "A product-grade project to own a real-time system end to end: authentication, delivery semantics, media, groups, calls and offline behavior — not a tutorial chat.",
    constraints: [
      "Users on unreliable connections: messages written offline must not be lost.",
      "Sessions must survive token theft attempts and brute force.",
      "Must run on free tiers (Render + Vercel) or on a single machine behind Cloudflare Tunnel.",
    ],
    decisions: [
      {
        choice: "15-minute JWT in an HttpOnly cookie plus an opaque, rotated, revocable refresh token",
        why: "No token is readable from JavaScript, and a leaked access token expires fast.",
      },
      {
        choice: "Layered defenses on auth",
        why: "bcrypt, account lockout after 5 failed attempts, one-time codes and per-IP rate limits on login, codes and email sending.",
      },
      {
        choice: "Group permissions enforced on the server for both REST and WebSocket",
        why: "The client only reflects permissions; it never decides them.",
      },
      {
        choice: "Service worker caches the app shell only",
        why: "API, WebSocket and media always go to the network, so users never see stale data. Updates wait for user confirmation instead of replacing a running tab.",
      },
      {
        choice: "Offline outbox in IndexedDB",
        why: "Text messages written without a connection survive reloads and are sent in order on reconnect.",
      },
      {
        choice: "S3-compatible object storage (MinIO)",
        why: "Media storage can move to any S3 provider without code changes.",
      },
    ],
    built: [
      "1:1 and group chat with sent → delivered → seen states, typing indicators and presence.",
      "Edit, delete-for-everyone, reply and forward, voice notes, stickers and media uploads with content verification.",
      "Group roles and WhatsApp-style permissions with persisted system messages.",
      "Voice and video calls through ZegoCloud with per-room tokens, plus call history.",
      "Web Push notifications (VAPID) that open the right chat.",
      "Go unit and integration tests behind build tags, and Playwright e2e covering login, groups with media, offline sending and Web Push, all in GitHub Actions.",
    ],
  },
  {
    slug: "el-impostor",
    platform: "mobile",
    featured: 2,
    title: "El Impostor",
    summary:
      "A party word game for Android: play offline by passing one phone around, or online from the app and the browser with rooms, chat and voice.",
    period: "Dec 2026",
    status: "Published · version 0.4",
    kind: "Mobile app · Game · Online",
    stack: ["Flutter", "Dart", "TypeScript", "React 19", "PWA", "WebSockets", "WebRTC", "Cloudflare Workers"],
    repo: gh("el-impostor"),
    live: "https://importor.vercel.app",
    shots: [
      { file: "pistas.png", alt: "Clue round: whose turn it is and the time left", frame: "phone" },
      { file: "inicio.png", alt: "Home: players, mode and categories", frame: "phone" },
      { file: "votar.png", alt: "Vote for the impostor", frame: "phone" },
      { file: "fin.png", alt: "End of the round with the scores", frame: "phone" },
      { file: "web.png", alt: "Web version: create a room or join with a code", frame: "browser" },
    ],
    metrics: [
      { value: "8", label: "game modes" },
      { value: "3–20", label: "players per game" },
      { value: "2", label: "clients on the same rooms: app and web" },
      { value: "0", label: "accounts needed to play" },
    ],
    context:
      "A game for a table full of friends. Everybody gets the same secret word except the impostors, and the group has to find them by talking. It had to work with no connection at all, and later also with friends who are somewhere else.",
    constraints: [
      "The in-person game must work with no internet, accounts or payments.",
      "Nobody may see another player's card, on the shared phone or over the network.",
      "Updates have to survive slow connections, because the app is distributed as an APK.",
    ],
    decisions: [
      {
        choice: "The server owns the online game",
        why: "Rooms live in a Cloudflare Durable Object that deals the cards and counts the votes, so each client only receives what its player may see.",
      },
      {
        choice: "One set of rules for the app and the web",
        why: "Android players and browser players share the same rooms, so nobody has to install anything to join.",
      },
      {
        choice: "In-app updates that resume",
        why: "A download continues from the bytes already saved, and the file is checked against its SHA-256 before it is installed.",
      },
      {
        choice: "One suite for every package",
        why: "The app, the server and the web run the same checks on every pull request.",
      },
    ],
    built: [
      "Eight modes, 16 categories, optional roles and a time limit, with the rules explained inside the app.",
      "Online rooms with secret votes, chat and open-mic voice, from the Android app or the web.",
      "Eight themes and a set of original characters whose faces change with the game.",
      "A reporting form in the app that opens an issue without putting any token on the phone.",
    ],
  },
  {
    slug: "salon-manager",
    platform: "mobile",
    featured: 4,
    title: "Salon Manager",
    summary:
      "Offline-first mobile app that runs a beauty salon's income, expenses, clients and appointments on the phone, with no backend.",
    period: "Sep 2026",
    status: "Shipped · now gaining a client app and API",
    kind: "Client work · Mobile · Offline-first",
    stack: ["Flutter", "Dart", "sqflite", "Provider", "fl_chart", "PDF/CSV export"],
    repo: gh("gestion-salon"),
    shots: [
      { file: "salon-dashboard.png", alt: "Dashboard with monthly balance and charts", frame: "phone" },
      { file: "salon-movements.png", alt: "Income and expenses with filters and totals", frame: "phone" },
      { file: "salon-appointments.png", alt: "Appointments agenda", frame: "phone" },
      { file: "salon-clients.png", alt: "Client list with visit history", frame: "phone" },
      { file: "salon-reports.png", alt: "Reports with filters and export", frame: "phone" },
    ],
    metrics: [
      { value: "100%", label: "offline" },
      { value: "0", label: "servers to pay for" },
      { value: "Real", label: "SQLite in tests, no DB mocks" },
      { value: "2", label: "platforms (Android, iOS)" },
    ],
    context:
      "Built for a real, independent beauty salon. The owner needed to manage income, expenses and appointments and see whether the business was profitable, without paying for a server or depending on mobile data.",
    constraints: [
      "No backend and no running cost.",
      "Must work without data for days.",
      "Data loss is unacceptable: it is the business's only record.",
    ],
    decisions: [
      {
        choice: "SQLite on the device as the single source of truth",
        why: "Zero infrastructure, instant reads and nothing to sync.",
      },
      {
        choice: "UI → controllers → repositories → database, with Provider and no code generation",
        why: "The simplest structure that keeps business logic out of widgets at this size.",
      },
      {
        choice: "Repository tests against real in-memory SQLite (sqflite_common_ffi)",
        why: "Tests catch real SQL and migration bugs that mocks would hide.",
      },
      {
        choice: "Validated JSON backup and restore",
        why: "Restore checks format and version first and never touches existing data if the file is invalid.",
      },
    ],
    built: [
      "Income and expense capture with service catalog, suggested prices and payment methods.",
      "Dashboard with balance by day, week, month and year, category breakdown and monthly trend.",
      "Clients with visit history, appointments with local reminders, daily cash closing and monthly goals.",
      "PDF and Excel-compatible CSV reports generated on the device.",
      "Paged lists and covering indexes, so years of records open as fast as the first month.",
    ],
  },
];

export const teamProjects: TeamProject[] = [
  {
    slug: "xilef",
    title: "Xilef",
    kind: "Web · Business management",
    summary:
      "Point of sale and back office for small businesses: sales in several currencies, stock with reception reports, invoicing, cash counts and licenses that are checked offline.",
    role: "Backend in NestJS and much of the React panel, as part of a team.",
    stack: ["NestJS", "MongoDB", "React 19", "TypeScript", "Material UI"],
    shots: [],
  },
  {
    slug: "dior",
    title: "DIOR",
    kind: "Web · Operator panel",
    summary:
      "Panel for the operator of a betting service: registers each round, works out the payouts in USD and CUP, keeps the history and sends the results over WhatsApp.",
    role: "API and its connection with the panel, as part of a team.",
    stack: ["Node.js", "Express", "PostgreSQL", "React 19", "Material UI"],
    shots: [],
  },
];

/** What is moving on my branches right now (update when a branch merges). */
export const building: Building[] = [
  { repo: "salon-saas", branch: "feat/m9-caja", title: "Cash register and closing (milestone 9)", note: "Go · React", slug: "salon-saas" },
  { repo: "mipyme-os", branch: "feat/phase-1-catalog", title: "Product catalog and kardex", note: "NestJS · React", slug: "mipyme-os" },
  { repo: "gestion-salon", branch: "feat/cliente-movil-api", title: "Client app and API sync", note: "Flutter", slug: "salon-manager" },
];

/** Projects in the requested language; Spanish falls back to English for anything untranslated. */
export function localizedProjects(lang: "en" | "es") {
  if (lang === "en") return { caseStudies, teamProjects, building };
  return {
    caseStudies: caseStudies.map((study): CaseStudy => {
      const es = caseStudiesEs[study.slug];
      if (!es) return study;
      return {
        ...study,
        title: es.title,
        summary: es.summary,
        period: es.period,
        status: es.status,
        kind: es.kind,
        metrics: study.metrics.map((m, i) => ({ ...m, label: es.metricLabels[i] ?? m.label })),
        context: es.context,
        constraints: es.constraints,
        decisions: es.decisions,
        built: es.built,
        note: es.note ?? study.note,
        shots: study.shots.map((shot, i) => ({ ...shot, alt: es.shotAlts?.[i] ?? shot.alt })),
      };
    }),
    teamProjects: teamProjects.map((p): TeamProject => ({ ...p, ...teamProjectsEs[p.slug] })),
    building: building.map((b): Building => ({ ...b, title: buildingEs[b.repo] ?? b.title })),
  };
}
