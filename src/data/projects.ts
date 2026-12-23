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
      "Bookings, clients, point of sale and cash closing for multiple salons, with each salon's data fully isolated. The front desk keeps working offline.",
    period: "Nov 2026 — present",
    status: "In development",
    kind: "SaaS · Backend · Multi-tenant",
    stack: ["Go", "React", "PostgreSQL 16", "PWA", "WebSockets", "Docker", "Cloudflare Pages", "Render"],
    repo: gh("salon-saas"),
    shots: [
      { file: "landing.png", alt: "Public page of a demo salon, where clients book", frame: "phone" },
      { file: "panel.png", alt: "Owner panel with the summary of the day", frame: "phone" },
    ],
    metrics: [
      { value: "330+", label: "test files across API and web" },
      { value: "409", label: "conflict response: the database rejects overlapping bookings" },
      { value: "38", label: "versioned SQL migrations" },
      { value: "MIT", label: "open source" },
    ],
    context:
      "A platform for managing several salons from a single system. I built it to work on problems that appear in production software: data isolation between customers, simultaneous bookings and offline use.",
    constraints: [
      "Every record belongs to one salon, and no salon may find out that another salon's data exists.",
      "Two clients must never be able to book the same slot, even at the same instant.",
      "The front desk must keep working when the connection drops.",
      "It must run on free hosting, where the API sleeps after 15 minutes and SMTP ports are blocked.",
    ],
    decisions: [
      {
        choice: "Code organized by feature, with hexagonal architecture",
        why: "Business rules do not depend on HTTP or SQL, and concrete adapters are connected in a single place (cmd/api).",
      },
      {
        choice: "Tenant isolation on salon_id",
        why: "Users without membership get a 403. Requests for another salon's resources get a 404, which does not reveal that they exist.",
      },
      {
        choice: "Double bookings prevented by PostgreSQL (EXCLUDE USING gist)",
        why: "Checking availability before inserting is not enough under concurrency, so the database rejects the second request and the API returns a 409.",
      },
      {
        choice: "Photos stored outside the database, behind an interface",
        why: "They use a local volume today and can move to S3 or MinIO without changing the business logic.",
      },
    ],
    built: [
      "Public booking page where clients book, cancel or reschedule, with changes shown in the salon's calendar in real time.",
      "Calendar for each professional, with weekly schedules, time off, absence cover and limited-capacity stations.",
      "Point of sale with inventory, prepaid packages, loyalty rewards and cash closing.",
      "Staff pay (fixed, commission or mixed) with closed payroll periods, plus expense and profit tracking.",
      "Waiting list, post-visit reviews, audit log and optional two-factor authentication for owners.",
      "Online deposit flow with a replaceable payment gateway, currently connected to a simulated bank with signed notifications.",
    ],
  },
  {
    slug: "chatapp",
    platform: "web",
    featured: 1,
    title: "ChatApp — real-time messaging",
    summary:
      "A complete messaging platform with a Go backend and an installable React 19 web app that keeps working offline.",
    period: "Jan 2026 — Oct 2026",
    status: "Completed, paused since October 2026",
    kind: "Full stack · Real-time · PWA",
    stack: ["Go", "Gin", "React 19", "PostgreSQL 16", "Redis", "MinIO", "WebSockets", "Playwright", "Docker", "Nginx"],
    repo: gh("chatapp"),
    shots: [
      { file: "chatapp-desktop-chat.png", alt: "ChatApp desktop: conversation list and an open 1:1 chat", frame: "browser" },
      { file: "chatapp-desktop-light.png", alt: "ChatApp desktop: the same conversation in the light theme", frame: "browser" },
      { file: "chatapp-mobile.png", alt: "ChatApp installed as a PWA on a phone", frame: "phone" },
    ],
    metrics: [
      { value: "128", label: "Go test files" },
      { value: "148", label: "frontend test files" },
      { value: "7", label: "Docker services" },
      { value: "CI", label: "unit, integration and end-to-end tests" },
    ],
    context:
      "I built ChatApp to develop a complete real-time system on my own, covering authentication, message delivery, media, groups, calls and offline use.",
    constraints: [
      "Messages written on an unreliable connection must not be lost.",
      "Accounts must be protected against token theft and brute-force attacks.",
      "It must run on free hosting plans (Render and Vercel) or on a single machine behind Cloudflare Tunnel.",
    ],
    decisions: [
      {
        choice: "15-minute JWT in an HttpOnly cookie, with a rotating, revocable refresh token",
        why: "JavaScript cannot read any token, and a leaked access token expires quickly.",
      },
      {
        choice: "Several layers of protection for authentication",
        why: "Passwords are hashed with bcrypt, accounts lock after five failed attempts, and login, one-time codes and emails have per-IP rate limits.",
      },
      {
        choice: "Group permissions enforced on the server for both REST and WebSocket",
        why: "The client only displays permissions and never decides them.",
      },
      {
        choice: "Service worker caches the app shell only",
        why: "API, WebSocket and media requests always go to the network, so users never see outdated data. Updates are applied only when the user confirms.",
      },
      {
        choice: "Offline outbox in IndexedDB",
        why: "Text messages written offline survive page reloads and are sent in order when the connection returns.",
      },
      {
        choice: "S3-compatible object storage (MinIO)",
        why: "Media files can move to any S3 provider without code changes.",
      },
    ],
    built: [
      "One-to-one and group chat with sent, delivered and seen states, typing indicators and online presence.",
      "Message editing, deletion for everyone, replies, forwarding, voice notes, stickers and media uploads with content verification.",
      "Group roles and permissions, with system messages saved in the conversation history.",
      "Voice and video calls through ZegoCloud, with per-room tokens and call history.",
      "Web Push notifications that open the corresponding chat.",
      "Unit and integration tests in Go, and Playwright end-to-end tests for login, groups, offline sending and Web Push, all run in GitHub Actions.",
    ],
  },
  {
    slug: "el-impostor",
    platform: "mobile",
    featured: 2,
    title: "El Impostor — party word game",
    summary:
      "A word game for Android and the web. Groups can play offline on a single phone, or online in rooms with chat and voice.",
    period: "Dec 2026",
    status: "Published, version 0.4",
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
      { value: "2", label: "platforms in the same rooms: app and web" },
      { value: "0", label: "accounts needed to play" },
    ],
    context:
      "A game for groups of friends. Everyone receives the same secret word except the impostors, and the group has to identify them through conversation. It was first designed for offline play and later extended to online games.",
    constraints: [
      "The in-person game must work with no internet, accounts or payments.",
      "No player may see another player's card, either on a shared phone or over the network.",
      "Updates must tolerate slow connections, because the app is distributed as an APK.",
    ],
    decisions: [
      {
        choice: "Online game logic runs on the server",
        why: "Each room is a Cloudflare Durable Object that deals the cards and counts the votes, so every client receives only what its player is allowed to see.",
      },
      {
        choice: "One set of rules for the app and the web",
        why: "Android and browser players share the same rooms, so nobody needs to install anything to join.",
      },
      {
        choice: "Resumable in-app updates",
        why: "Interrupted downloads continue where they stopped, and each file is verified with SHA-256 before it is installed.",
      },
      {
        choice: "A single set of checks for every package",
        why: "The app, the server and the web client are verified together on every pull request.",
      },
    ],
    built: [
      "Eight modes, 16 categories, optional roles and a time limit, with the rules explained inside the app.",
      "Online rooms with secret voting, text chat and voice, available from the Android app and the web.",
      "Eight visual themes and a set of original characters whose expressions change during the game.",
      "In-app problem reports that create a GitHub issue without storing any credentials on the phone.",
    ],
  },
  {
    slug: "salon-manager",
    platform: "mobile",
    featured: 4,
    title: "Salon Manager — offline app for a real salon",
    summary:
      "Mobile app to manage a beauty salon's income, expenses, clients and appointments, with all data stored on the phone.",
    period: "Sep 2026",
    status: "Delivered, with a client app and API in development",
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
      { value: "0", label: "server costs" },
      { value: "SQLite", label: "real database in tests, without mocks" },
      { value: "2", label: "platforms (Android, iOS)" },
    ],
    context:
      "Developed for an independent beauty salon. The owner needed to manage income, expenses and appointments and see whether the business was profitable, without paying for a server or depending on mobile data.",
    constraints: [
      "No backend and no recurring costs.",
      "It must work for days without a connection.",
      "Data loss is unacceptable, because the app holds the business's only records.",
    ],
    decisions: [
      {
        choice: "SQLite on the device as the single source of truth",
        why: "It requires no infrastructure or synchronization, and data loads instantly.",
      },
      {
        choice: "Layered architecture with Provider: interface, controllers, repositories and database",
        why: "It is the simplest structure that keeps business logic out of the interface in an app of this size.",
      },
      {
        choice: "Repository tests against real in-memory SQLite (sqflite_common_ffi)",
        why: "These tests catch SQL and migration errors that mocks would hide.",
      },
      {
        choice: "Validated JSON backup and restore",
        why: "The app checks the format and version first, and leaves existing data untouched if the file is invalid.",
      },
    ],
    built: [
      "Income and expense tracking with a service catalog, suggested prices and payment methods.",
      "Dashboard with balance by day, week, month and year, category breakdown and monthly trend.",
      "Clients with visit history, appointments with local reminders, daily cash closing and monthly goals.",
      "PDF and Excel-compatible CSV reports generated on the device.",
      "Paginated lists and database indexes that keep the app fast as records grow.",
    ],
  },
];

export const teamProjects: TeamProject[] = [
  {
    slug: "xilef",
    title: "Xilef",
    kind: "Web · Business management",
    summary:
      "Point of sale and back office for small businesses: sales in several currencies, stock and goods-received reports, invoicing, cash counts and offline license validation.",
    role: "I developed the NestJS backend and a large part of the React panel.",
    stack: ["NestJS", "MongoDB", "React 19", "TypeScript", "Material UI"],
    shots: [
      {
        file: "dashboard.png",
        alt: "Xilef dashboard with sample data: balance, income, expenses and stock, plus a chart of income against expenses over six months",
        frame: "browser",
      },
    ],
  },
  {
    slug: "dior",
    title: "DIOR",
    kind: "Web · Operator panel",
    summary:
      "Management panel for the operator of a betting service. It records each round, calculates payouts in USD and CUP, keeps the full history and sends results over WhatsApp.",
    role: "I developed the API and its integration with the panel.",
    stack: ["Node.js", "Express", "PostgreSQL", "React 19", "Material UI"],
    shots: [
      {
        file: "history.png",
        alt: "DIOR operator panel with sample data: history of rounds with filters by region and currency, and the bank total with a chart by winner",
        frame: "browser",
      },
    ],
  },
];

/** What I am working on right now (update when a branch merges). */
export const building: Building[] = [
  {
    repo: "salon-saas",
    title: "Offline synchronization for Salon SaaS",
    note: "Changes made offline on two devices will be merged field by field instead of being discarded, using a synchronization library I wrote in Go.",
    slug: "salon-saas",
  },
  {
    repo: "gestion-salon",
    title: "Client app for Salon Manager",
    note: "A companion app and an API that will let clients book from their own phone.",
    slug: "salon-manager",
  },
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
    teamProjects: teamProjects.map((p): TeamProject => {
      const { shotAlts, ...es } = teamProjectsEs[p.slug] ?? {};
      return { ...p, ...es, shots: p.shots.map((shot, i) => ({ ...shot, alt: shotAlts?.[i] ?? shot.alt })) };
    }),
    building: building.map((b): Building => ({ ...b, ...buildingEs[b.repo] })),
  };
}
