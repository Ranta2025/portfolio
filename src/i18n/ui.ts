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
    menu: "Main menu",
    language: "Language",
    theme: { toDark: "Switch to dark theme", toLight: "Switch to light theme" },
    nav: { work: "Work", ai: "AI", about: "About", cv: "CV", contact: "Contact" },
    footer: "Built with Astro, no trackers",
    facts: [
      { label: "Based in", value: "Havana, moving to La Palma, Spain" },
      { label: "Available for", value: "Remote and on-site roles" },
      { label: "Work permit", value: "Spanish citizen, no visa needed in the EU" },
      { label: "Languages", value: "Spanish (native), English (B1)" },
    ],
    headline: "Junior web and mobile developer",
    intro: 
      "I build web applications with React and Go, and mobile apps with Flutter. I have delivered software to real clients, taking care of the whole process from requirements to support.",
    role: "Junior Web & Mobile Developer",
    seeWork: "See selected work",
    emailMe: "Email me",
    work: {
      title: "Selected projects",
      lead: "Four open-source projects, each with the decisions behind it. All screens show sample data.",
      readCase: "See the project",
      live: "Open",
    },
    team: { title: "Team projects", lead: "Private projects built with other developers, so the source code is not public.", role: "My role" },
    building: { title: "Currently working on" },
    ai: {
      title: "How I use AI",
      badge: "Open source, MIT license",
      bridge:
        "A tool I built to connect Claude Code with gentle-shell agents, which run on the gentle-ai environment. It assigns tasks to agents in other terminal panes, confirms delivery and tracks each one to completion. A rule-based approver and a memory limit keep unattended work within safe bounds.",
      extra: "I have also built a side panel for Claude Code, a background-agents plugin for opencode and custom agent skills.",
      workflow: [
        { step: "Specify", body: "I turn requirements into numbered specifications that keep the client's own examples." },
        { step: "Delegate", body: "Coding agents implement each task as a small, reviewable change on its own branch." },
        { step: "Verify", body: "Every change goes through tests, an AI review and my own reading of the diff before it is merged." },
        { step: "Take responsibility", body: "I understand and answer for all the code I deliver, however it was written." },
      ],
      facts: [
        { value: "197", label: "automated tests with a simulated terminal" },
        { value: "8", label: "tracked task states, from queued to completed" },
        { value: "0", label: "automatic approvals for pushes, forced commands or secrets" },
      ],
    },
    about: {
      title: "About me",
      stack: "Stack",
      principles: [
        { title: "End-to-end delivery", body: "I cover requirements, architecture, testing, packaging and support. A feature is finished when people can use it, not when it compiles." },
        { title: "Designed to work offline", body: "I treat a lost connection as a normal situation, not an error: data stays on the device and pending changes are queued and safe to retry." },
        { title: "Documented decisions", body: "I write down why each tool was chosen and which alternatives were ruled out, so anyone joining the project has the context they need." },
        { title: "Realistic testing", body: "I test against real SQLite and PostgreSQL databases and real browsers, and keep mocks for external services." },
      ],
      education: "B.Eng. in Computer Science (Ingeniería en Ciencias Informáticas), University of Information Sciences (UCI), Havana. Third of four years, expected graduation in 2028.",
    },
    contact: {
      title: "Let's talk",
      body: "I am open to junior web, mobile and backend roles, as well as freelance projects. Write to me and I will get back to you.",
      cvEn: "CV in English",
      cvEs: "CV in Spanish",
    },
    repo: { source: "Source on GitHub" },
    case: {
      all: "All projects",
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
      next: "Next project",
    },
  },
  es: {
    htmlLang: "es",
    skip: "Ir al contenido",
    menu: "Menú principal",
    language: "Idioma",
    theme: { toDark: "Cambiar a tema oscuro", toLight: "Cambiar a tema claro" },
    nav: { work: "Proyectos", ai: "IA", about: "Sobre mí", cv: "CV", contact: "Contacto" },
    footer: "Hecho con Astro, sin rastreadores",
    facts: [
      { label: "Ubicación", value: "La Habana, próximamente La Palma, España" },
      { label: "Disponible para", value: "Trabajo remoto y presencial" },
      { label: "Permiso de trabajo", value: "Ciudadano español, sin visado en la UE" },
      { label: "Idiomas", value: "Español (nativo), inglés (B1)" },
    ],
    headline: "Desarrollador junior web y móvil",
    intro: 
      "Desarrollo aplicaciones web con React y Go, y aplicaciones móviles con Flutter. He entregado software a clientes reales y me he ocupado de todo el proceso, desde los requisitos hasta el soporte.",
    role: "Desarrollador junior web y móvil",
    seeWork: "Ver proyectos",
    emailMe: "Contactar",
    work: {
      title: "Proyectos destacados",
      lead: "Cuatro proyectos de código abierto, con las decisiones que hay detrás de cada uno. Las pantallas muestran datos de ejemplo.",
      readCase: "Ver el proyecto",
      live: "Abrir",
    },
    team: { title: "Proyectos en equipo", lead: "Proyectos privados desarrollados con otros programadores, por lo que el código no es público.", role: "Mi función" },
    building: { title: "En desarrollo actualmente" },
    ai: {
      title: "Cómo uso la IA",
      badge: "Código abierto, licencia MIT",
      bridge:
        "Herramienta que desarrollé para conectar Claude Code con los agentes de gentle-shell, que funcionan sobre el entorno de gentle-ai. Asigna tareas a agentes en otros paneles de la terminal, confirma la entrega y sigue cada una hasta que termina. Un sistema de aprobación por reglas y un límite de memoria mantienen el trabajo autónomo dentro de márgenes seguros.",
      extra: "También he creado un panel lateral para Claude Code, un plugin de agentes en segundo plano para opencode y skills propias para agentes.",
      workflow: [
        { step: "Especificar", body: "Convierto los requisitos en especificaciones numeradas que conservan los ejemplos del cliente." },
        { step: "Delegar", body: "Los agentes de código implementan cada tarea como un cambio pequeño y revisable, en su propia rama." },
        { step: "Verificar", body: "Cada cambio pasa por pruebas, una revisión con IA y mi propia lectura del código antes de integrarse." },
        { step: "Asumir la responsabilidad", body: "Entiendo todo el código que entrego y respondo por él, sin importar cómo se haya escrito." },
      ],
      facts: [
        { value: "197", label: "pruebas automatizadas con una terminal simulada" },
        { value: "8", label: "estados de seguimiento, desde en cola hasta completada" },
        { value: "0", label: "aprobaciones automáticas de push, comandos forzados o secretos" },
      ],
    },
    about: {
      title: "Sobre mí",
      stack: "Tecnologías",
      principles: [
        { title: "Entrega de principio a fin", body: "Me ocupo de los requisitos, la arquitectura, las pruebas, el empaquetado y el soporte. Una funcionalidad está terminada cuando se puede usar, no cuando compila." },
        { title: "Diseño para funcionar sin conexión", body: "Trato la pérdida de conexión como una situación normal, no como un error: los datos permanecen en el dispositivo y los cambios pendientes se guardan en cola y se pueden reintentar sin riesgo." },
        { title: "Decisiones documentadas", body: "Dejo por escrito por qué se eligió cada herramienta y qué alternativas se descartaron, para que quien se incorpore al proyecto tenga todo el contexto." },
        { title: "Pruebas realistas", body: "Pruebo con bases de datos SQLite y PostgreSQL y navegadores reales, y reservo los mocks para los servicios externos." },
      ],
      education: "Ingeniería en Ciencias Informáticas, Universidad de las Ciencias Informáticas (UCI), La Habana. Tercer curso de cuatro, con graduación prevista en 2028.",
    },
    contact: {
      title: "Hablemos",
      body: "Busco puestos junior de desarrollo web, móvil o backend, y también acepto proyectos freelance. Escríbeme y te responderé.",
      cvEn: "CV en inglés",
      cvEs: "CV en español",
    },
    repo: { source: "Código en GitHub" },
    case: {
      all: "Todos los proyectos",
      keyNumbers: "Números clave",
      period: "Período",
      status: "Estado",
      source: "Código",
      live: "Aplicación",
      openApp: "Abrir la app",
      stack: "Tecnologías",
      context: "Contexto",
      constraints: "Restricciones",
      decisions: "Decisiones clave",
      built: "Qué desarrollé",
      screens: "Pantallas",
      next: "Siguiente proyecto",
    },
  },
} as const;

export type UI = (typeof ui)[Lang];
