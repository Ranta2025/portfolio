export interface StackGroup {
  area: { en: string; es: string };
  items: string[];
}

// Only technologies with public evidence in the repositories linked from this site.
export const stack: StackGroup[] = [
  { area: { en: "Languages", es: "Lenguajes" }, items: ["Go", "TypeScript", "Python", "Dart", "GDScript", "Java"] },
  {
    area: { en: "Backend & data", es: "Backend y datos" },
    items: ["Gin", "REST", "WebSockets", "PostgreSQL", "Redis", "SQLite", "PocketBase", "MinIO (S3)"],
  },
  {
    area: { en: "Web, mobile & desktop", es: "Web, móvil y escritorio" },
    items: ["React 19", "PWA (service workers, IndexedDB, Web Push)", "Flutter", "Godot 4", "tkinter"],
  },
  {
    area: { en: "AI tooling", es: "Herramientas de IA" },
    items: ["Claude Code", "opencode", "MCP servers", "Agent skills, hooks & plugins", "Spec-driven development", "AI code review"],
  },
  {
    area: { en: "Quality & delivery", es: "Calidad y entrega" },
    items: ["go test", "Playwright", "pytest", "GUT", "GitHub Actions", "Docker Compose", "Nginx", "Caddy"],
  },
];
