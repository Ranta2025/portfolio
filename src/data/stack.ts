export interface StackGroup {
  area: { en: string; es: string };
  items: string[];
  /** Only when an item is a phrase that needs translating. */
  itemsEs?: string[];
}

// Only technologies with public evidence in the repositories linked from this site.
export const stack: StackGroup[] = [
  { area: { en: "Languages", es: "Lenguajes" }, items: ["Go", "TypeScript", "Python", "Dart", "Java"] },
  {
    area: { en: "Backend & data", es: "Backend y datos" },
    items: ["Gin", "REST", "WebSockets", "PostgreSQL", "Redis", "SQLite", "MinIO (S3)"],
  },
  {
    area: { en: "Web, mobile & desktop", es: "Web, móvil y escritorio" },
    items: ["React 19", "PWA (service workers, IndexedDB, Web Push)", "Flutter", "tkinter"],
  },
  {
    area: { en: "AI tooling", es: "Herramientas de IA" },
    items: ["Claude Code", "opencode", "MCP servers", "Agent skills and plugins", "Spec-driven development", "AI code review"],
    itemsEs: ["Claude Code", "opencode", "Servidores MCP", "Skills y plugins para agentes", "Desarrollo guiado por especificaciones", "Revisión de código con IA"],
  },
  {
    area: { en: "Quality & delivery", es: "Calidad y entrega" },
    items: ["go test", "Playwright", "pytest", "GitHub Actions", "Docker Compose", "Nginx", "Caddy"],
  },
];
