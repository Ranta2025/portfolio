// Spanish copy of the project texts. Keys are slugs (case studies), titles (side projects)
// or repo names (building). Anything missing here falls back to the English text.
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
  "salary-fund": {
    title: "Distribución del Fondo de Salario",
    summary:
      "App de escritorio offline que distribuye el fondo de salario no ejecutado de una unidad presupuestada según el Acuerdo 10199/2025, cuadrada al centavo.",
    period: "Oct 2026",
    status: "Completa",
    kind: "Cliente real · Escritorio · Finanzas",
    metricLabels: ["tests con pytest", "desfase por redondeo", "carpeta para instalar", "indicadores ponderados"],
    context:
      "El Acuerdo 10199 (Gaceta Oficial, ago 2025) permite a las unidades presupuestadas usar el fondo de salario no ejecutado como estímulo, pero no fija los criterios de distribución: cada unidad aprueba los suyos. Recursos humanos hacía las cuentas a mano.",
    constraints: [
      "Offline, en PCs de oficina, para usuarios no técnicos.",
      "Los criterios cambian de una unidad a otra.",
      "El dinero tiene que cuadrar exacto y cada número tiene que poder auditarse.",
    ],
    decisions: [
      {
        choice: "Pesos y escalas configurables en lugar de reglas fijas",
        why: "Los valores por defecto siguen el documento de referencia (25 / 40 / 20 / 15), pero cada unidad puede ajustarlos a su reglamento.",
      },
      { choice: "Redondeo al centavo por mayores restos", why: "Los montos por trabajador siempre suman exactamente lo que se distribuye." },
      {
        choice: "Paquetes separados para dominio, persistencia, importadores, exportación e interfaz",
        why: "El cálculo se prueba solo, sin abrir una ventana.",
      },
      {
        choice: "Build de PyInstaller en una carpeta con un flag --selftest",
        why: "Nada que instalar en la PC destino, y el ejecutable demuestra que arranca.",
      },
    ],
    built: [
      "Áreas, cargos y trabajadores, editables en la app o importados desde Excel/CSV.",
      "Asignación por área según plazas vacantes × salario × meses no ejecutados, y luego coeficientes individuales a partir de cuatro indicadores.",
      "Reporte en Excel con montos por área, coeficientes, prenómina y los parámetros usados, listo para imprimir.",
    ],
  },
  ortosim: {
    title: "OrtoSim CUBA: Hombro",
    summary:
      "Juego serio offline que enseña ortopedia del hombro en teléfonos Android de gama baja, hecho completamente con herramientas de código abierto.",
    period: "Oct 2026 — hoy",
    status: "Tesis de grado · prototipo en desarrollo",
    kind: "Tesis · Móvil · Motor de juegos",
    metricLabels: ["archivos de tests (GUT)", "presupuesto del APK", "RAM del dispositivo objetivo", "tipos de pasos de caso"],
    context:
      "Mi tesis de grado. Una maestría en medicina diseñó un juego para entrenar a estudiantes en el examen y diagnóstico del hombro, y yo convertí ese documento de diseño en software. Los estudiantes usan teléfonos Android de gama baja en Cuba, donde los datos son escasos y caros y las tiendas de apps no son una opción.",
    constraints: [
      "Android 7.0+, OpenGL ES 3.0, 2 GB de RAM, fijo a 30 FPS.",
      "Totalmente usable offline; la red es solo para actualizaciones y sincronización opcional.",
      "Sin Play Store: distribución por APK y un servidor de actualizaciones propio.",
      "Las sanciones de EE. UU. bloquean herramientas como Unity en Cuba, así que solo software libre sin activación de cuenta.",
      "Los médicos tienen que poder agregar casos nuevos sin escribir código.",
    ],
    decisions: [
      { choice: "Godot 4 con el renderer Compatibility", why: "Código abierto, sin activación de cuenta, y su renderer GLES3 corre en los teléfonos objetivo." },
      {
        choice: "Motor de casos guiado por datos",
        why: "Un caso clínico es un documento JSON de pasos tipados validado con JSON Schema, así que el contenido crece sin tocar código.",
      },
      {
        choice: "Arquitectura hexagonal dentro de Godot",
        why: "El dominio es GDScript puro detrás de puertos (ContentRepository, ProgressStore, EventLog, SyncGateway, Clock). Se prueba con GUT sin abrir una escena, con reloj y azar inyectados para que sea determinista.",
      },
      {
        choice: "Paquetes de contenido .pck versionados con un manifiesto SHA-256",
        why: "Las actualizaciones de contenido llegan sin reinstalar el APK, y la integridad se verifica al descargar.",
      },
      {
        choice: "PocketBase para sincronización, ranking y telemetría de investigación",
        why: "Un solo binario propio. Los eventos se encolan localmente en JSONL y se sincronizan cuando aparece conexión.",
      },
      {
        choice: "Presupuestos de rendimiento estrictos",
        why: "< 50k triángulos para el modelo del hombro con LOD, texturas ETC2 ≤ 1024 px, < 100 draw calls por frame: medidos, no supuestos.",
      },
    ],
    built: [
      "Biblioteca de anatomía 3D interactiva con capas que se activan (huesos, músculos, nervios, bursas), procesada desde Z-Anatomy con Blender sin interfaz en Docker.",
      "Motor de casos con 12 tipos de pasos: anamnesis, palpación sobre el modelo 3D, pruebas especiales guiadas por ángulos articulares, ranking diferencial, línea de tratamiento y más.",
      "Gamificación configurable, incluida la calibración de confianza antes de cada diagnóstico.",
      "Un contrato de nombres entre los modelos 3D y el código (bone_, muscle_, landmark_…) para reemplazar modelos borrador sin cambiar código.",
    ],
    note: "Todo el contenido clínico es un borrador pendiente de validación por un médico.",
  },
};

export const sideProjectsEs: Record<string, { title?: string; summary: string; status?: string }> = {
  "OrtoSim CUBA": {
    summary: "Mi tesis de grado: un juego sin conexión que enseña a examinar el hombro en teléfonos Android de gama baja.",
    status: "Tesis",
  },
  "MiPyme OS": {
    summary: "Sistema de gestión para MiPyMEs cubanas. La base está lista y el primer módulo, catálogo y kardex, está en marcha.",
    status: "En desarrollo",
  },
  "Salary Fund Distribution": {
    title: "Distribución del Fondo de Salario",
    summary: "App de escritorio que distribuye un fondo de salario según el Acuerdo 10199/2025, con redondeo exacto al centavo y un build empaquetado que se autoverifica.",
  },
  "AC Estudio": { summary: "Sitio interactivo para estudiar Arquitectura de Computadoras, con su propio simulador de ensamblador 8086 y un laboratorio de memoria DDR." },
  "Lenier Impresiones": { summary: "Sitio web para una imprenta, hecho y entregado para un cliente real y publicado en Vercel.", status: "Cliente real" },
  "Matemática III": { summary: "Sitio para preparar el examen: teoría paso a paso, ejemplos resueltos y 185 ejercicios autocorregibles." },
  "Powerball Oracle": { summary: "Analizador de tendencias de lotería que pide a modelos LLM gratuitos justificar cada número. Patrones, no promesas." },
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
