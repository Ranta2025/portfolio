// Spanish copy of the project texts. Keys are slugs (case studies), or
// repo names (building). Anything missing here falls back to the English text.
import type { Decision } from "./projects";

export interface CaseStudyEs {
  title: string;
  summary: string;
  period: string;
  status: string;
  kind: string;
  metricLabels: string[];
  context: string;
  constraints: string[];
  decisions: Decision[];
  built: string[];
  note?: string;
  /** Same order as `shots` in projects.ts. */
  shotAlts?: string[];
}

export const caseStudiesEs: Record<string, CaseStudyEs> = {
  "salon-saas": {
    title: "Salón SaaS — plataforma multi-tenant para salones",
    shotAlts: ["Página pública de un salón de prueba, donde se reserva", "Panel del dueño con el resumen del día"],
    summary:
      "Un SaaS multi-tenant donde cada salón tiene su espacio aislado: agenda de turnos, clientes, servicios, punto de venta y cierre de caja, notificaciones en tiempo real y una PWA offline-first para el mostrador.",
    period: "Nov 2026 — hoy",
    status: "En desarrollo · demo en vivo",
    kind: "SaaS · Backend · Multi-tenant",
    metricLabels: [
      "paquete Go por funcionalidad, hexagonal por dentro",
      "y no dos filas: la base de datos bloquea los solapes",
      "dinero en centavos enteros, nunca floats",
      "código abierto con demo pública",
    ],
    context:
      "Un producto para mostrar decisiones de ingeniería reales y no un CRUD de juguete: multi-tenancy, concurrencia, uso offline y puertos y adaptadores, con una demo pública cargada con un salón completo.",
    constraints: [
      "Cada fila pertenece a un salón; los datos de otro salón tienen que ser invisibles, no solo prohibidos.",
      "Dos clientas que reservan el mismo hueco a la vez nunca pueden ganar las dos.",
      "El mostrador sigue funcionando cuando se cae la conexión.",
      "Hosting gratuito: la API se duerme a los 15 minutos y los puertos SMTP están bloqueados.",
    ],
    decisions: [
      {
        choice: "Código ordenado por funcionalidad, hexagonal dentro de cada una",
        why: "domain, ports y kernel no conocen HTTP ni SQL; cmd/api es el único composition root que conecta adaptadores concretos.",
      },
      {
        choice: "Aislamiento por salon_id",
        why: "Sin membresía la API responde 403, y un recurso de otro salón responde 404 para no filtrar que existe.",
      },
      {
        choice: "Sin reservas dobles, garantizado por Postgres (EXCLUDE USING gist)",
        why: "Un chequeo antes de insertar no alcanza con concurrencia; la base convierte la segunda petición en un 409.",
      },
      {
        choice: "Fotos fuera de la base, detrás de ports.PhotoStorage",
        why: "Hoy un volumen local; mañana la misma interfaz la implementa S3 o MinIO.",
      },
    ],
    built: [
      "Landing pública donde las clientas reservan, y el turno aparece al instante en la agenda del salón.",
      "Panel del dueño: agenda, clientes con fotos, servicios, equipo, horarios, productos y paquetes.",
      "Punto de venta y cierre de caja (en curso en el hito actual).",
      "Despliegue gratuito documentado, trampas incluidas.",
    ],
  },
  "mipyme-os": {
    title: "MiPyme OS — gestión integral para MiPyMEs cubanas",
    summary:
      "Un sistema para llevar una MiPyME cubana: inventario con kardex, un punto de venta que sigue vendiendo sin internet, compras, tesorería multimoneda, nómina, activos, contabilidad y cumplimiento fiscal.",
    period: "Nov 2026 — hoy",
    status: "En desarrollo · fase 1",
    kind: "Software de gestión · Backend · Monorepo",
    metricLabels: ["commits en unidades revisables", "capas con reglas de importación verificadas", "comando para levantar todo el sistema"],
    context:
      "Las empresas privadas en Cuba manejan varias monedas, reportes estrictos e internet poco fiable. El proyecto parte de una investigación sobre registros y obligaciones fiscales en Cuba y la convierte en un producto modular.",
    constraints: [
      "El punto de venta tiene que seguir vendiendo sin internet.",
      "Varias monedas conviven en la misma caja.",
      "Los módulos tienen que crecer sin volverse una maraña de imports.",
    ],
    decisions: [
      {
        choice: "Monolito modular hexagonal, ordenado por funcionalidad",
        why: "Un solo despliegue, pero cada funcionalidad expone solo su index.ts; domain y application nunca importan NestJS, HTTP ni el ORM.",
      },
      {
        choice: "Reglas de arquitectura que se prueban a sí mismas",
        why: "dependency-cruiser revisa los límites, y un segundo chequeo escribe un caso roto por regla para probar que cada regla de verdad rechaza su violación.",
      },
      {
        choice: "Paquete de contratos compartido entre API y web",
        why: "Los tipos de la API se escriben una vez y el panel no puede desfasarse.",
      },
      {
        choice: "Migraciones como paso aparte de Compose",
        why: "La API espera a que migrate termine bien, así que nunca atiende con un esquema sin migrar.",
      },
    ],
    built: [
      "Investigación sobre registros y obligaciones en Cuba, y el plan de módulos.",
      "Base: sistema en Docker Compose con base de datos, API, panel y respaldos, con sondas de salud en cada servicio.",
      "Fase 1 en curso: catálogo de productos y kardex.",
    ],
  },
  chatapp: {
    title: "ChatApp — mensajería en tiempo real",
    shotAlts: ["ChatApp en el escritorio: lista de chats y una conversación abierta", "ChatApp en el escritorio: chat de grupo", "ChatApp instalada en un teléfono"],
    summary:
      "Una plataforma completa de mensajería en tiempo real: backend en Go, PWA en React 19 que sigue funcionando offline, siete servicios en Docker.",
    period: "Ene 2026 — Oct 2026",
    status: "Publicado · pausado desde oct 2026",
    kind: "Full stack · Tiempo real · PWA",
    metricLabels: ["archivos de tests en Go", "archivos de tests en el frontend", "servicios en Docker", "unitarios, integración y e2e"],
    context:
      "Un proyecto con calidad de producto para hacerme cargo de un sistema en tiempo real de punta a punta: autenticación, semántica de entrega, multimedia, grupos, llamadas y comportamiento offline. No un chat de tutorial.",
    constraints: [
      "Usuarios con conexiones inestables: los mensajes escritos offline no se pueden perder.",
      "Las sesiones tienen que resistir intentos de robo de tokens y fuerza bruta.",
      "Tiene que correr en planes gratuitos (Render + Vercel) o en una sola máquina detrás de Cloudflare Tunnel.",
    ],
    decisions: [
      {
        choice: "JWT de 15 minutos en una cookie HttpOnly más un refresh token opaco, rotado y revocable",
        why: "Ningún token se puede leer desde JavaScript, y un access token filtrado vence rápido.",
      },
      {
        choice: "Defensas en capas en la autenticación",
        why: "bcrypt, bloqueo de cuenta tras 5 intentos fallidos, códigos de un solo uso y límites por IP en login, códigos y envío de correos.",
      },
      {
        choice: "Permisos de grupo validados en el servidor, tanto en REST como en WebSocket",
        why: "El cliente solo refleja los permisos; nunca los decide.",
      },
      {
        choice: "El service worker cachea solo la estructura de la app",
        why: "API, WebSocket y multimedia van siempre a la red, así que nunca se ven datos viejos. Las actualizaciones esperan a que el usuario confirme.",
      },
      {
        choice: "Bandeja de salida offline en IndexedDB",
        why: "Los mensajes escritos sin conexión sobreviven a recargas y se envían en orden al reconectar.",
      },
      {
        choice: "Almacenamiento de objetos compatible con S3 (MinIO)",
        why: "La multimedia se puede mover a cualquier proveedor S3 sin tocar código.",
      },
    ],
    built: [
      "Chat 1:1 y grupal con estados enviado → entregado → visto, indicador de escritura y presencia.",
      "Editar, borrar para todos, responder y reenviar, notas de voz, stickers y subida de archivos con verificación de contenido.",
      "Roles de grupo y permisos estilo WhatsApp con mensajes de sistema persistidos.",
      "Llamadas de voz y video con ZegoCloud con tokens por sala, más historial de llamadas.",
      "Notificaciones Web Push (VAPID) que abren el chat correcto.",
      "Tests unitarios y de integración en Go con build tags, y e2e con Playwright de login, grupos con multimedia, envío offline y Web Push, todo en GitHub Actions.",
    ],
  },
  "el-impostor": {
    title: "El Impostor",
    summary:
      "Un juego de palabras para Android: se juega sin internet pasando un solo teléfono, u online desde la app y el navegador, con salas, chat y voz.",
    period: "Dic 2026",
    status: "Publicado · versión 0.4",
    kind: "App móvil · Juego · Online",
    metricLabels: ["modos de juego", "jugadores por partida", "clientes en las mismas salas: app y web", "cuentas para poder jugar"],
    context:
      "Un juego para una mesa llena de amigos. Todos reciben la misma palabra secreta menos los impostores, y el grupo tiene que encontrarlos hablando. Tenía que funcionar sin ninguna conexión y, después, también con amigos que están en otro lugar.",
    constraints: [
      "La partida en persona tiene que funcionar sin internet, cuentas ni pagos.",
      "Nadie puede ver la carta de otro, ni en el teléfono compartido ni por la red.",
      "Las actualizaciones tienen que aguantar conexiones lentas, porque la app se distribuye como APK.",
    ],
    decisions: [
      {
        choice: "El servidor lleva la partida online",
        why: "Las salas viven en un Durable Object de Cloudflare que reparte las cartas y cuenta los votos, así cada cliente recibe solo lo que su jugador puede ver.",
      },
      {
        choice: "Las mismas reglas para la app y la web",
        why: "Quien juega en Android y quien juega en el navegador comparten sala, así nadie tiene que instalar nada para entrar.",
      },
      {
        choice: "Actualizaciones dentro de la app que se reanudan",
        why: "La descarga sigue desde lo que ya se guardó, y el archivo se compara con su SHA-256 antes de instalarlo.",
      },
      { choice: "Una sola suite para todos los paquetes", why: "La app, el servidor y la web pasan las mismas revisiones en cada pull request." },
    ],
    built: [
      "Ocho modos, 16 categorías, roles opcionales y límite de tiempo, con las reglas explicadas dentro de la app.",
      "Salas online con votos secretos, chat y voz, desde la app de Android o la web.",
      "Ocho temas y un grupo de personajes originales que cambian de cara según la partida.",
      "Un formulario de reportes que abre un issue sin guardar ningún token en el teléfono.",
    ],
    shotAlts: [
      "Ronda de pistas: a quién le toca y cuánto tiempo queda",
      "Inicio: jugadores, modo y categorías",
      "Votación para encontrar al impostor",
      "Fin de la ronda con los puntos",
      "Versión web: crear una sala o entrar con un código",
    ],
  },
  "salon-manager": {
    title: "Gestión de Salón",
    shotAlts: [
      "Inicio con el balance del mes y los gráficos",
      "Ingresos y gastos con filtros y totales",
      "Agenda de citas",
      "Clientes con su historial de visitas",
      "Reportes con filtros y exportación",
    ],
    summary:
      "App móvil offline-first que lleva los ingresos, gastos, clientes y turnos de un salón de belleza en el teléfono, sin backend.",
    period: "Sep 2026",
    status: "Publicada · ahora suma app cliente y API",
    kind: "Cliente real · Móvil · Offline-first",
    metricLabels: ["offline", "servidores que pagar", "SQLite en los tests, sin mocks de la base", "plataformas (Android, iOS)"],
    context:
      "Hecha para un salón de belleza independiente real. La dueña necesitaba llevar ingresos, gastos y turnos y ver si el negocio era rentable, sin pagar un servidor ni depender de datos móviles.",
    constraints: [
      "Sin backend y sin costo mensual.",
      "Tiene que funcionar días sin datos.",
      "Perder datos es inaceptable: es el único registro del negocio.",
    ],
    decisions: [
      { choice: "SQLite en el dispositivo como única fuente de verdad", why: "Cero infraestructura, lecturas instantáneas y nada que sincronizar." },
      {
        choice: "UI → controladores → repositorios → base de datos, con Provider y sin generación de código",
        why: "La estructura más simple que mantiene la lógica de negocio fuera de los widgets a este tamaño.",
      },
      {
        choice: "Tests de repositorios contra SQLite real en memoria (sqflite_common_ffi)",
        why: "Los tests atrapan errores reales de SQL y migraciones que los mocks esconderían.",
      },
      {
        choice: "Respaldo y restauración en JSON validados",
        why: "La restauración revisa formato y versión primero y nunca toca los datos existentes si el archivo es inválido.",
      },
    ],
    built: [
      "Registro de ingresos y gastos con catálogo de servicios, precios sugeridos y medios de pago.",
      "Panel con balance por día, semana, mes y año, desglose por categoría y tendencia mensual.",
      "Clientes con historial de visitas, turnos con recordatorios locales, cierre de caja diario y metas mensuales.",
      "Reportes en PDF y CSV compatible con Excel generados en el dispositivo.",
      "Listas por partes e índices en la base, para que años de registros abran tan rápido como el primer mes.",
    ],
  },
};

export const teamProjectsEs: Record<string, { kind: string; summary: string; role: string }> = {
  xilef: {
    kind: "Web · Gestión de negocios",
    summary:
      "Punto de venta y administración para negocios pequeños: ventas en varias monedas, inventario con informes de recepción, facturación, cuadre de caja y licencias que se comprueban sin conexión.",
    role: "Backend en NestJS y buena parte del panel en React, en equipo.",
  },
  dior: {
    kind: "Web · Panel de operador",
    summary:
      "Panel para el operador de un servicio de apuestas: registra cada ronda, calcula los pagos en USD y CUP, guarda el historial y envía los resultados por WhatsApp.",
    role: "API y su conexión con el panel, en equipo.",
  },
};

export const buildingEs: Record<string, string> = {
  "salon-saas": "Caja y cierre de caja (hito 9)",
  "mipyme-os": "Catálogo de productos y kardex",
  "gestion-salon": "App para clientes y sincronización con la API",
};
