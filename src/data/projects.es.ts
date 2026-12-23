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
    title: "Salón SaaS — plataforma de gestión para salones",
    shotAlts: ["Página pública de un salón de prueba, donde se reserva", "Panel de administración con el resumen del día"],
    summary:
      "Citas, clientes, punto de venta y cierre de caja para varios salones, con los datos de cada uno totalmente aislados. La recepción sigue funcionando sin conexión.",
    period: "Nov 2026 — hoy",
    status: "En desarrollo",
    kind: "SaaS · Backend · Multi-tenant",
    metricLabels: [
      "archivos de pruebas entre la API y la web",
      "respuesta de conflicto: la base de datos rechaza las citas solapadas",
      "migraciones SQL versionadas",
      "código abierto",
    ],
    context:
      "Una plataforma para gestionar varios salones desde un mismo sistema. La desarrollé para trabajar problemas propios del software en producción: aislamiento de datos entre clientes, reservas simultáneas y uso sin conexión.",
    constraints: [
      "Cada registro pertenece a un salón, y ningún salón puede saber que existen los datos de otro.",
      "Dos personas nunca deben poder reservar la misma hora, ni siquiera en el mismo instante.",
      "La recepción debe seguir funcionando cuando se pierde la conexión.",
      "Debe funcionar en un alojamiento gratuito, donde la API se suspende a los 15 minutos y los puertos SMTP están bloqueados.",
    ],
    decisions: [
      {
        choice: "Código organizado por funcionalidad, con arquitectura hexagonal",
        why: "Las reglas de negocio no dependen de HTTP ni de SQL, y los adaptadores concretos se conectan en un único lugar (cmd/api).",
      },
      {
        choice: "Aislamiento de datos por salon_id",
        why: "Quien no pertenece al salón recibe un 403. Si pide un recurso de otro salón recibe un 404, que no revela su existencia.",
      },
      {
        choice: "Reservas dobles impedidas por PostgreSQL (EXCLUDE USING gist)",
        why: "Comprobar la disponibilidad antes de guardar no basta con peticiones simultáneas: la base de datos rechaza la segunda y la API responde con un 409.",
      },
      {
        choice: "Fotos fuera de la base de datos, detrás de una interfaz",
        why: "Hoy se guardan en un volumen local y pueden pasar a S3 o MinIO sin cambiar la lógica de negocio.",
      },
    ],
    built: [
      "Página pública para reservar, cancelar o cambiar citas, con los cambios reflejados en la agenda del salón en tiempo real.",
      "Agenda por profesional, con horarios semanales, días libres, cobertura de ausencias y puestos de trabajo con capacidad limitada.",
      "Punto de venta con inventario, bonos prepagados, programa de fidelidad y cierre de caja.",
      "Pago al equipo (fijo, por comisión o mixto) con liquidaciones cerradas, y control de gastos y beneficios.",
      "Lista de espera, reseñas después de la visita, registro de auditoría y doble factor de autenticación opcional para la administración.",
      "Depósitos online con una pasarela de pago reemplazable, conectada por ahora a un banco simulado con notificaciones firmadas.",
    ],
  },
  chatapp: {
    title: "ChatApp — mensajería en tiempo real",
    shotAlts: ["ChatApp en el escritorio: lista de chats y una conversación abierta", "ChatApp en el escritorio: la misma conversación en el tema claro", "ChatApp instalada en un teléfono"],
    summary:
      "Una plataforma de mensajería completa, con backend en Go y una aplicación web instalable en React 19 que sigue funcionando sin conexión.",
    period: "Ene 2026 — Oct 2026",
    status: "Completado, en pausa desde octubre de 2026",
    kind: "Full stack · Tiempo real · PWA",
    metricLabels: ["archivos de pruebas en Go", "archivos de pruebas en el frontend", "servicios en Docker", "pruebas unitarias, de integración y de extremo a extremo"],
    context:
      "Desarrollé ChatApp para construir por mi cuenta un sistema completo en tiempo real, con autenticación, entrega de mensajes, multimedia, grupos, llamadas y uso sin conexión.",
    constraints: [
      "Los mensajes escritos con una conexión inestable no se pueden perder.",
      "Las cuentas deben estar protegidas frente al robo de tokens y los ataques de fuerza bruta.",
      "Debe funcionar en planes gratuitos (Render y Vercel) o en una sola máquina detrás de Cloudflare Tunnel.",
    ],
    decisions: [
      {
        choice: "JWT de 15 minutos en una cookie HttpOnly, con un refresh token rotativo y revocable",
        why: "JavaScript no puede leer ningún token, y un token de acceso filtrado caduca en poco tiempo.",
      },
      {
        choice: "Varias capas de protección en la autenticación",
        why: "Las contraseñas se protegen con bcrypt, la cuenta se bloquea tras cinco intentos fallidos, y el inicio de sesión, los códigos de un solo uso y los correos tienen límites por IP.",
      },
      {
        choice: "Permisos de grupo validados en el servidor, tanto en REST como en WebSocket",
        why: "El cliente solo muestra los permisos, nunca los decide.",
      },
      {
        choice: "El service worker guarda solo la estructura de la aplicación",
        why: "La API, los WebSockets y los archivos multimedia siempre van a la red, por lo que nunca se muestran datos desactualizados. Las actualizaciones se aplican solo cuando el usuario las confirma.",
      },
      {
        choice: "Bandeja de salida sin conexión en IndexedDB",
        why: "Los mensajes de texto escritos sin conexión se conservan al recargar la página y se envían en orden cuando vuelve la red.",
      },
      {
        choice: "Almacenamiento de objetos compatible con S3 (MinIO)",
        why: "Los archivos multimedia pueden pasar a cualquier proveedor S3 sin cambiar el código.",
      },
    ],
    built: [
      "Chat individual y grupal con estados de enviado, entregado y visto, indicador de escritura y presencia en línea.",
      "Edición, borrado para todos, respuestas, reenvío, notas de voz, stickers y envío de archivos con verificación de contenido.",
      "Roles y permisos de grupo, con los mensajes del sistema guardados en el historial.",
      "Llamadas de voz y vídeo con ZegoCloud, con tokens por sala e historial de llamadas.",
      "Notificaciones Web Push que abren la conversación correspondiente.",
      "Pruebas unitarias y de integración en Go, y de extremo a extremo con Playwright para el inicio de sesión, los grupos, el envío sin conexión y Web Push, todas en GitHub Actions.",
    ],
  },
  "el-impostor": {
    title: "El Impostor — juego de palabras para grupos",
    summary:
      "Un juego de palabras para Android y la web. Se puede jugar sin conexión con un solo teléfono, o en línea en salas con chat y voz.",
    period: "Dic 2026",
    status: "Publicado, versión 0.4",
    kind: "App móvil · Juego · Online",
    metricLabels: ["modos de juego", "jugadores por partida", "plataformas en las mismas salas: app y web", "cuentas necesarias para jugar"],
    context:
      "Un juego para grupos de amigos. Todos reciben la misma palabra secreta excepto los impostores, y el grupo debe identificarlos conversando. Se diseñó primero para jugar sin conexión y después se amplió a partidas en línea.",
    constraints: [
      "La partida presencial debe funcionar sin internet, cuentas ni pagos.",
      "Ningún jugador puede ver la carta de otro, ni en un teléfono compartido ni a través de la red.",
      "Las actualizaciones deben tolerar conexiones lentas, porque la app se distribuye como APK.",
    ],
    decisions: [
      {
        choice: "La lógica de la partida en línea está en el servidor",
        why: "Cada sala es un Durable Object de Cloudflare que reparte las cartas y cuenta los votos, de modo que cada cliente recibe solo lo que su jugador puede ver.",
      },
      {
        choice: "Las mismas reglas para la app y la web",
        why: "Los jugadores de Android y del navegador comparten las mismas salas, por lo que nadie necesita instalar nada para unirse.",
      },
      {
        choice: "Actualizaciones reanudables desde la app",
        why: "Las descargas interrumpidas continúan donde se quedaron, y cada archivo se verifica con SHA-256 antes de instalarse.",
      },
      { choice: "Las mismas comprobaciones para todos los paquetes", why: "La app, el servidor y el cliente web se verifican juntos en cada pull request." },
    ],
    built: [
      "Ocho modos, 16 categorías, roles opcionales y límite de tiempo, con las reglas explicadas dentro de la app.",
      "Salas en línea con votación secreta, chat de texto y voz, disponibles desde la app de Android y la web.",
      "Ocho temas visuales y un conjunto de personajes originales cuya expresión cambia durante la partida.",
      "Informes de problemas desde la app que crean un issue en GitHub sin guardar credenciales en el teléfono.",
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
    title: "Gestión de Salón — app sin conexión para un salón real",
    shotAlts: [
      "Inicio con el balance del mes y los gráficos",
      "Ingresos y gastos con filtros y totales",
      "Agenda de citas",
      "Clientes con su historial de visitas",
      "Informes con filtros y exportación",
    ],
    summary:
      "Aplicación móvil para gestionar los ingresos, gastos, clientes y citas de un salón de belleza, con todos los datos guardados en el teléfono.",
    period: "Sep 2026",
    status: "Entregada, con app para clientes y API en desarrollo",
    kind: "Cliente real · Móvil · Offline-first",
    metricLabels: ["sin conexión", "costes de servidor", "base de datos real en las pruebas, sin mocks", "plataformas (Android, iOS)"],
    context:
      "Desarrollada para un salón de belleza independiente. La propietaria necesitaba controlar los ingresos, los gastos y las citas, y saber si el negocio era rentable, sin pagar un servidor ni depender de los datos móviles.",
    constraints: [
      "Sin backend ni costes recurrentes.",
      "Debe funcionar durante días sin conexión.",
      "No se pueden perder datos, porque la app guarda el único registro del negocio.",
    ],
    decisions: [
      { choice: "SQLite en el dispositivo como única fuente de verdad", why: "No necesita infraestructura ni sincronización, y los datos se cargan al instante." },
      {
        choice: "Arquitectura por capas con Provider: interfaz, controladores, repositorios y base de datos",
        why: "Es la estructura más sencilla que mantiene la lógica de negocio fuera de la interfaz en una app de este tamaño.",
      },
      {
        choice: "Pruebas de repositorios con SQLite real en memoria (sqflite_common_ffi)",
        why: "Estas pruebas detectan errores de SQL y de migraciones que los mocks ocultarían.",
      },
      {
        choice: "Copia de seguridad y restauración en JSON con validación",
        why: "La app comprueba primero el formato y la versión, y no modifica los datos existentes si el archivo no es válido.",
      },
    ],
    built: [
      "Registro de ingresos y gastos con catálogo de servicios, precios sugeridos y medios de pago.",
      "Panel con balance por día, semana, mes y año, desglose por categoría y tendencia mensual.",
      "Clientes con historial de visitas, citas con recordatorios locales, cierre de caja diario y metas mensuales.",
      "Informes en PDF y CSV compatible con Excel generados en el dispositivo.",
      "Listas paginadas e índices en la base de datos que mantienen la app rápida a medida que crecen los registros.",
    ],
  },
};

export const teamProjectsEs: Record<string, { kind: string; summary: string; role: string; shotAlts?: string[] }> = {
  xilef: {
    kind: "Web · Gestión de negocios",
    summary:
      "Punto de venta y administración para pequeños negocios: ventas en varias monedas, inventario con informes de recepción, facturación, cuadre de caja y validación de licencias sin conexión.",
    role: "Desarrollé el backend en NestJS y gran parte del panel en React.",
    shotAlts: ["Panel de Xilef con datos de ejemplo: balance, ingresos, gastos y existencias, y un gráfico de ingresos y gastos de seis meses"],
  },
  dior: {
    kind: "Web · Panel de operador",
    summary:
      "Panel de gestión para el operador de un servicio de apuestas. Registra cada ronda, calcula los pagos en USD y CUP, conserva el historial completo y envía los resultados por WhatsApp.",
    role: "Desarrollé la API y su integración con el panel.",
    shotAlts: ["Panel de operador de DIOR con datos de ejemplo: historial de rondas con filtros por región y moneda, y el total del banco con un gráfico por ganador"],
  },
};

export const buildingEs: Record<string, { title: string; note: string }> = {
  "salon-saas": {
    title: "Sincronización sin conexión para Salón SaaS",
    note: "Los cambios hechos sin conexión en dos dispositivos se combinarán campo por campo en lugar de descartarse, con una biblioteca de sincronización que escribí en Go.",
  },
  "gestion-salon": {
    title: "App para clientes de Gestión de Salón",
    note: "Una aplicación complementaria y una API para que los clientes reserven desde su propio teléfono.",
  },
};
