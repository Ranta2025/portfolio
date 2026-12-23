export type Lang = "en" | "es";

export interface CvProject {
  title: string;
  /** Who the work was delivered to, for client work. */
  client?: string;
  period: string;
  stack: string;
  repo?: string;
  bullets: string[];
}

export interface CvContent {
  lang: Lang;
  role: string;
  location: string;
  authorization: string;
  labels: {
    summary: string;
    experience: string;
    ai: string;
    projects: string;
    skills: string;
    education: string;
    languages: string;
    print: string;
    otherLang: string;
  };
  summary: string;
  experience: CvProject[];
  ai: string[];
  projects: CvProject[];
  skills: { area: string; items: string }[];
  education: string;
  languages: string[];
}

const repo = (name: string) => `github.com/Ranta2025/${name}`;

export const cv: Record<Lang, CvContent> = {
  en: {
    lang: "en",
    role: "Junior Full-Stack Developer · Web and mobile",
    location: "Havana, Cuba · relocating to La Palma, Spain",
    authorization: "Spanish citizen · EU work authorization",
    labels: {
      summary: "Profile",
      experience: "Freelance experience",
      ai: "AI-assisted development",
      projects: "Selected projects",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
      print: "Save as PDF",
      otherLang: "Versión en español",
    },
    summary:
      "Junior full-stack developer and third-year Computer Science student. I have delivered software to real clients, covering requirements, development, testing, packaging and support. I work with Go and TypeScript on the backend, React on the web, Flutter on mobile and Python on the desktop. I use AI coding agents with written specifications, automated tests and code review, and I take full responsibility for the code I deliver.",
    experience: [
      {
        title: "Salon Manager — offline mobile app",
        client: "Freelance · beauty salon",
        period: "Sep 2026",
        stack: "Flutter, Dart, sqflite, Provider",
        repo: repo("gestion-salon"),
        bullets: [
          "Gathered requirements with the owner and delivered an app for finances, clients, appointments with reminders, cash closing and PDF/CSV reports. It works fully offline, with no server costs.",
          "Tested data access against a real SQLite database and added backups that are validated before any data is restored.",
        ],
      },
      {
        title: "Salary Fund Distribution — Acuerdo 10199/2025",
        client: "Freelance · organization",
        period: "Oct 2026",
        stack: "Python, tkinter, pytest, PyInstaller",
        repo: repo("fondo-salario-acuerdo-10199"),
        bullets: [
          "Translated a 2025 Cuban regulation into an offline desktop app that distributes unspent salary funds, with weights each unit can configure.",
          "Ensured totals match to the cent, covered the calculation logic with more than 100 automated tests and added an auditable Excel export.",
        ],
      },
    ],
    ai: [
      "I write numbered specifications that coding agents (Claude Code, opencode) implement in small changes. Each change goes through automated tests, an AI review and my own code review.",
      "Built agent-bridge (github.com/Ranta2025/agent-bridge, MIT): a tool that assigns tasks from Claude Code to gentle-shell agents and tracks them to completion, with delivery confirmation, retries, rule-based approvals and 197 automated tests.",
    ],
    projects: [
      {
        title: "Salon SaaS — multi-tenant platform for salons",
        period: "Nov 2026 – present",
        stack: "Go, React, PostgreSQL 16, PWA, WebSockets, Docker",
        repo: repo("salon-saas"),
        bullets: [
          "Developed a Go backend with hexagonal architecture that isolates each salon's data and prevents double bookings through PostgreSQL constraints.",
          "Built bookings, point of sale, inventory, staff pay and a front desk that keeps working offline, with more than 330 test files.",
        ],
      },
      {
        title: "ChatApp — real-time messaging platform",
        period: "Jan 2026 – Oct 2026",
        stack: "Go, Gin, React 19, PostgreSQL, Redis, MinIO, WebSockets, Docker, Playwright",
        repo: repo("chatapp"),
        bullets: [
          "Designed and developed a seven-service platform with one-to-one and group chat, media, voice notes, video calls and push notifications.",
          "Added an offline message queue, server-side group permissions, and unit, integration and end-to-end tests in continuous integration.",
        ],
      },
      {
        title: "El Impostor — party word game for Android and the web",
        period: "Dec 2026",
        stack: "Flutter, Dart, TypeScript, React 19, Cloudflare Workers, WebSockets, WebRTC",
        repo: repo("el-impostor"),
        bullets: [
          "Published a game to play offline on a single phone, or online from Android and the browser (importor.vercel.app).",
          "Kept the online game logic on the server, so each client receives only the information its player is allowed to see.",
        ],
      },
    ],
    skills: [
      { area: "Languages", items: "Go, TypeScript, Python, Dart, GDScript, Java" },
      { area: "Backend & data", items: "Gin, REST, WebSockets, PostgreSQL, Redis, SQLite, PocketBase, S3/MinIO" },
      { area: "Web & mobile", items: "React 19, PWA (service workers, IndexedDB, Web Push), Flutter, Godot 4" },
      { area: "AI tooling", items: "Claude Code, opencode, MCP, agent skills and plugins, spec-driven development" },
      { area: "Quality & delivery", items: "go test, Playwright, pytest, GUT, GitHub Actions, Docker Compose, Nginx, Caddy" },
    ],
    education:
      "B.Eng. in Computer Science, University of Information Sciences (UCI), Havana. Third of four years, expected graduation in 2028",
    languages: ["Spanish: native", "English: B1 (certification exam in March 2027)"],
  },
  es: {
    lang: "es",
    role: "Desarrollador full stack junior · Web y móvil",
    location: "La Habana, Cuba · traslado a La Palma, España",
    authorization: "Ciudadano español · permiso de trabajo en la UE",
    labels: {
      summary: "Perfil",
      experience: "Experiencia freelance",
      ai: "Desarrollo asistido por IA",
      projects: "Proyectos destacados",
      skills: "Competencias",
      education: "Formación",
      languages: "Idiomas",
      print: "Guardar como PDF",
      otherLang: "English version",
    },
    summary:
      "Desarrollador full stack junior y estudiante de tercer curso de Ingeniería en Ciencias Informáticas. He entregado software a clientes reales, con requisitos, desarrollo, pruebas, empaquetado y soporte a mi cargo. Trabajo con Go y TypeScript en el backend, React en la web, Flutter en móvil y Python en escritorio. Utilizo agentes de IA con especificaciones escritas, pruebas automatizadas y revisión de código, y asumo plena responsabilidad por el código que entrego.",
    experience: [
      {
        title: "Gestión de Salón — aplicación móvil sin conexión",
        client: "Freelance · salón de belleza",
        period: "sep. 2026",
        stack: "Flutter, Dart, sqflite, Provider",
        repo: repo("gestion-salon"),
        bullets: [
          "Definí los requisitos con la propietaria y entregué una app para finanzas, clientes, citas con recordatorios, cierre de caja e informes PDF/CSV. Funciona sin conexión y sin costes de servidor.",
          "Probé el acceso a datos con una base SQLite real e incorporé copias de seguridad que se validan antes de restaurarse.",
        ],
      },
      {
        title: "Reparto del fondo de salario — Acuerdo 10199/2025",
        client: "Freelance · organización",
        period: "oct. 2026",
        stack: "Python, tkinter, pytest, PyInstaller",
        repo: repo("fondo-salario-acuerdo-10199"),
        bullets: [
          "Trasladé una normativa cubana de 2025 a una aplicación de escritorio sin conexión que reparte el fondo de salario no ejecutado, con ponderaciones configurables por unidad.",
          "Garanticé que los totales cuadran al céntimo, cubrí la lógica de cálculo con más de 100 pruebas automatizadas y añadí una exportación auditable a Excel.",
        ],
      },
    ],
    ai: [
      "Redacto especificaciones numeradas que los agentes de código (Claude Code, opencode) implementan en cambios pequeños. Cada cambio pasa por pruebas automatizadas, una revisión con IA y mi propia revisión del código.",
      "Desarrollé agent-bridge (github.com/Ranta2025/agent-bridge, MIT), que asigna tareas de Claude Code a agentes de gentle-shell y las sigue hasta que terminan, con reintentos, aprobaciones por reglas y 197 pruebas automatizadas.",
    ],
    projects: [
      {
        title: "Salón SaaS — plataforma de gestión para salones",
        period: "nov. 2026 – actualidad",
        stack: "Go, React, PostgreSQL 16, PWA, WebSockets, Docker",
        repo: repo("salon-saas"),
        bullets: [
          "Desarrollé un backend en Go con arquitectura hexagonal que aísla los datos de cada salón e impide las reservas dobles mediante restricciones de PostgreSQL.",
          "Implementé reservas, punto de venta, inventario, pagos al equipo y uso sin conexión, con más de 330 archivos de pruebas.",
        ],
      },
      {
        title: "ChatApp — plataforma de mensajería en tiempo real",
        period: "ene. 2026 – oct. 2026",
        stack: "Go, Gin, React 19, PostgreSQL, Redis, MinIO, WebSockets, Docker, Playwright",
        repo: repo("chatapp"),
        bullets: [
          "Diseñé y desarrollé una plataforma de siete servicios con chat individual y grupal, multimedia, notas de voz, videollamadas y notificaciones push.",
          "Incorporé una cola de mensajes sin conexión, permisos de grupo validados en el servidor y pruebas unitarias, de integración y de extremo a extremo en integración continua.",
        ],
      },
      {
        title: "El Impostor — juego de palabras para Android y la web",
        period: "dic. 2026",
        stack: "Flutter, Dart, TypeScript, React 19, Cloudflare Workers, WebSockets, WebRTC",
        repo: repo("el-impostor"),
        bullets: [
          "Publiqué un juego para usar sin conexión en un solo teléfono, o en línea desde Android y el navegador (importor.vercel.app).",
          "Situé la lógica de la partida en el servidor, de modo que cada cliente recibe solo lo que su jugador puede ver.",
        ],
      },
    ],
    skills: [
      { area: "Lenguajes", items: "Go, TypeScript, Python, Dart, GDScript, Java" },
      { area: "Backend y datos", items: "Gin, REST, WebSockets, PostgreSQL, Redis, SQLite, PocketBase, S3/MinIO" },
      { area: "Web y móvil", items: "React 19, PWA (service workers, IndexedDB, Web Push), Flutter, Godot 4" },
      { area: "Herramientas de IA", items: "Claude Code, opencode, MCP, skills y plugins para agentes, desarrollo guiado por especificaciones" },
      { area: "Calidad y entrega", items: "go test, Playwright, pytest, GUT, GitHub Actions, Docker Compose, Nginx, Caddy" },
    ],
    education:
      "Ingeniería en Ciencias Informáticas, UCI (La Habana). Tercer curso de cuatro, con graduación prevista en 2028",
    languages: ["Español: nativo", "Inglés: B1 (examen de certificación en marzo de 2027)"],
  },
};
