export type Lang = "en" | "es";
export const langs: Lang[] = ["en", "es"];

/** Path of the same page in a given language: English at the root, Spanish under /es. */
export function localePath(lang: Lang, path: string): string {
  const clean = path.replace(/^\/es(?=\/|$)/, "") || "/";
  return lang === "es" ? `/es${clean === "/" ? "/" : clean}` : clean;
}

export const ui = {
  en: {
    htmlLang: "en",
    skip: "Skip to content",
    nav: { work: "Work", building: "Building", ai: "AI", about: "About", cv: "CV", contact: "Contact" },
    footer: "RantaDev · Built with Astro · no trackers",
    availability: "Open to remote and on-site roles",
    euAuth: "EU work authorization",
    headline: "Full-stack engineer shipping real products with AI agents in the loop.",
    headlineParts: ["Full-stack engineer shipping ", "real products", " with AI agents in the loop."],
    prompt: "whoami → fullstack · web · mobile",
    intro:
      "Go, NestJS and TypeScript backends, React web apps, Flutter mobile apps and desktop tools, delivered end to end for real clients. I work AI-native: coding agents implement from my specs, and every change passes tests and my own review before it lands.",
    role: "Full-Stack Software Engineer",
    seeWork: "See selected work",
    emailMe: "Email me",
    work: { eyebrow: "Selected work", title: "Products shipped end to end", readCase: "Read the case study →", alsoBuilt: "Also built", live: "Live →" },
    building: { eyebrow: "Building now", title: "On my branches right now" },
    ai: {
      eyebrow: "AI-native engineering",
      title: "Agents do the typing. I own the result.",
      badge: "Open source · MIT",
      bridge:
        "The link I built between Claude Code and gentle-shell agents, whose orchestration and environment come from gentle-ai. It hands tasks to agents in other terminal panes, confirms they picked them up and tracks them to completion, with a policy-driven auto-approver and a RAM guard so they can work unattended without doing anything risky.",
      extra: "Plus a Claude Code side-panel mod, an opencode background-agents plugin and custom agent skills.",
      workflow: [
        { step: "Spec", body: "Requirements become numbered specs and task files, with the user's exact examples." },
        { step: "Delegate", body: "Coding agents implement each task in a small, reviewable unit on its own branch." },
        { step: "Verify", body: "Tests, a multi-lens AI review and a read of the diff before anything merges." },
        { step: "Own", body: "I answer for every line that ships, whoever typed it." },
      ],
      facts: [
        { value: "197", label: "tests against a fake terminal multiplexer" },
        { value: "8", label: "task states, from queued to done or stalled" },
        { value: "0", label: "pushes, force flags or secret paths it will approve" },
      ],
    },
    about: {
      eyebrow: "How I work",
      title: "Principles that show up in the code",
      stack: "Stack",
      background: "Background",
      principles: [
        { title: "Ship the whole thing", body: "Requirements with the client, architecture, tests, packaging and support. A feature is done when someone can use it, not when it compiles." },
        { title: "Local first, network second", body: "The device holds the truth. Sync is explicit, queued and safe to retry, so a lost connection is a normal state, not an error." },
        { title: "Decisions on paper", body: "Every repository explains why each tool was chosen and what was rejected, so the next person doesn't have to guess." },
        { title: "Tests against real things", body: "Real SQLite in memory, real Postgres in integration, real browsers in e2e. Mocks only where the boundary is truly external." },
      ],
      education: "B.Eng. in Computer Science (Ingeniería en Ciencias Informáticas), University of Information Sciences (UCI), Havana — 3rd of 4 years, expected 2028.",
      workAuth: "Spanish citizen — authorized to work in the EU, no visa required.",
      languages: ["Spanish — native.", "English — B1 (certification exam March 2027)."],
    },
    contact: {
      eyebrow: "Contact",
      title: "Building a product and need someone to ship it end to end?",
      body: "I answer every email. Tell me what you are building and where you need a hand: backend, web, mobile or AI tooling.",
      cvEn: "CV (English)",
      cvEs: "CV (Español)",
    },
    repo: { source: "Source on GitHub", private: "Private repo · on request", privateTitle: "Private repository. A walkthrough or code sample is available on request." },
    case: {
      all: "← All work",
      keyNumbers: "Key numbers",
      period: "Period",
      status: "Status",
      source: "Source",
      live: "Live",
      openApp: "Open the app",
      stack: "Stack",
      context: "Context",
      constraints: "Constraints",
      decisions: "Key decisions",
      built: "What I built",
      screens: "Screens",
      next: "Next case",
    },
  },
  es: {
    htmlLang: "es",
    skip: "Ir al contenido",
    nav: { work: "Proyectos", building: "En curso", ai: "IA", about: "Sobre mí", cv: "CV", contact: "Contacto" },
    footer: "RantaDev · Hecho con Astro · sin rastreadores",
    availability: "Disponible para trabajo remoto y presencial",
    euAuth: "Permiso de trabajo en la UE",
    headline: "Ingeniero full-stack que lanza productos reales con agentes de IA en el proceso.",
    headlineParts: ["Ingeniero full-stack que lanza ", "productos reales", " con agentes de IA en el proceso."],
    prompt: "whoami → fullstack · web · móvil",
    intro:
      "Backends en Go, NestJS y TypeScript, apps web en React, apps móviles en Flutter y herramientas de escritorio, entregadas de punta a punta para clientes reales. Trabajo de forma nativa con IA: los agentes implementan a partir de mis especificaciones y cada cambio pasa por tests y por mi revisión antes de entrar.",
    role: "Ingeniero de Software Full-Stack",
    seeWork: "Ver proyectos",
    emailMe: "Escríbeme",
    work: { eyebrow: "Proyectos destacados", title: "Productos entregados de punta a punta", readCase: "Leer el caso de estudio →", alsoBuilt: "También hice", live: "En vivo →" },
    building: { eyebrow: "En curso", title: "Lo que está en mis ramas ahora" },
    ai: {
      eyebrow: "Ingeniería nativa con IA",
      title: "Los agentes escriben. El resultado es mío.",
      badge: "Código abierto · MIT",
      bridge:
        "El puente que construí entre Claude Code y los agentes de gentle-shell, cuya orquestación y entorno vienen de gentle-ai. Pasa tareas a agentes en otros paneles de la terminal, confirma que las tomaron y las sigue hasta el final, con un auto-aprobador basado en reglas y un guardián de RAM para que trabajen solos sin hacer nada riesgoso.",
      extra: "Además: un mod de panel lateral para Claude Code, un plugin de agentes en segundo plano para opencode y skills propias.",
      workflow: [
        { step: "Especificar", body: "Los requisitos se vuelven especificaciones numeradas y archivos de tareas, con los ejemplos exactos del usuario." },
        { step: "Delegar", body: "Los agentes implementan cada tarea en una unidad chica y revisable, en su propia rama." },
        { step: "Verificar", body: "Tests, una revisión con IA desde varios ángulos y una lectura del diff antes de que se fusione nada." },
        { step: "Responder", body: "Respondo por cada línea que sale, la haya escrito quien la haya escrito." },
      ],
      facts: [
        { value: "197", label: "tests contra un multiplexor de terminal simulado" },
        { value: "8", label: "estados de tarea, de en cola a terminada o trabada" },
        { value: "0", label: "pushes, flags de fuerza o rutas secretas que aprueba" },
      ],
    },
    about: {
      eyebrow: "Cómo trabajo",
      title: "Principios que se notan en el código",
      stack: "Tecnologías",
      background: "Formación",
      principles: [
        { title: "Entregar todo", body: "Requisitos con el cliente, arquitectura, tests, empaquetado y soporte. Una funcionalidad está lista cuando alguien la puede usar, no cuando compila." },
        { title: "Primero local, después la red", body: "El dispositivo tiene la verdad. La sincronización es explícita, encolada y segura de reintentar: perder la conexión es un estado normal, no un error." },
        { title: "Decisiones por escrito", body: "Cada repositorio explica por qué se eligió cada herramienta y qué se descartó, para que el próximo no tenga que adivinar." },
        { title: "Tests contra cosas reales", body: "SQLite real en memoria, Postgres real en integración, navegadores reales en e2e. Mocks solo donde el límite es realmente externo." },
      ],
      education: "Ingeniería en Ciencias Informáticas, Universidad de las Ciencias Informáticas (UCI), La Habana — 3.º de 4 años, egreso previsto en 2028.",
      workAuth: "Ciudadano español: puedo trabajar en la UE sin visado.",
      languages: ["Español — nativo.", "Inglés — B1 (examen de certificación en marzo de 2027)."],
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Estás creando un producto y necesitas a alguien que lo saque de punta a punta?",
      body: "Respondo todos los correos. Cuéntame qué estás construyendo y dónde necesitas ayuda: backend, web, móvil o herramientas de IA.",
      cvEn: "CV (English)",
      cvEs: "CV (Español)",
    },
    repo: { source: "Código en GitHub", private: "Repo privado · a pedido", privateTitle: "Repositorio privado. Puedo mostrar una demo o un fragmento de código a pedido." },
    case: {
      all: "← Todos los proyectos",
      keyNumbers: "Números clave",
      period: "Período",
      status: "Estado",
      source: "Código",
      live: "En vivo",
      openApp: "Abrir la app",
      stack: "Tecnologías",
      context: "Contexto",
      constraints: "Restricciones",
      decisions: "Decisiones clave",
      built: "Qué construí",
      screens: "Pantallas",
      next: "Siguiente caso",
    },
  },
} as const;

export type UI = (typeof ui)[Lang];
