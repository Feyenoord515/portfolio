export const projects = [
  {
    title: "Countries app",
    subtitle: "PERN Stack",
    description:
    "La idea general fue crear una aplicación en la que se pueda ver información de diferentes países, utilizando la API externa restcountries. Desde ella, se puede, entre otras cosas: buscar países, filtrarlos/ordenarlos y crear actividades turísticas. Para las funcionalidades de filtrado y ordenamiento no utilizamos los endpoints de la API externa que ya devuelven los resultados filtrados o ordenados, sino que tuvimos que hacerlo nosotros mismos. En particular, algunos de los ordenamientos o filtrados debían hacerse desde el frontend.",
    image: "/countries.png", 
    link: "https://github.com/Feyenoord515/",
  },
  {
    title: "Winery project",
    subtitle: "PERN Stack",
    description:
    "El proyecto consistió en planificar de manera integral un e-commerce completo, con base de datos, backend y frontend. En este caso fue el proyecto Bodega, con acceso para usuarios y administradores. Con control de stock, ventas, pasarelas de pago, opiniones sobre los distintos productos, acceso con usuario y contraseña para los usuarios registrados, formulario de registro de usuario, ubicación con mapas de los distintos puntos de retiro.",
    image: "/wines.jpg",
    link: "https://pg-vinos.vercel.app/",
  },
  {
    title: "Recipes search",
    subtitle: "PERN Stack",
    description:
    "La idea aquí era resolver qué cocinar con lo que tengo en casa. Un motor de búsqueda de recetas por ingredientes. Al hacer clic en la receta, se puede acceder a los ingredientes completos y al paso a paso. Base de datos con recetas, backend y frontend. Los estilos son minimalistas debido al contexto en el que se usará la aplicación.",  
    image: "/recipes3.png",
    link: "https://github.com/Feyenoord515/",
  },
  {
    title: "MelaTube",
    subtitle: "React Hooks",
    description:
    "Página web diseñada para mis hijos pequeños. La idea fue hacer un clon de YouTube y personalizarlo, tanto el front-end como la restricción de los canales y las búsquedas a los que se puede acceder. Cumple la función de control parental.",
    image: "/MelaTube1.png", 
    link: "https://github.com/Feyenoord515/melatube",
  },
  {
    title: "Tic-Tac-Toe",
    subtitle: "React Hooks",
    description:
    "El clásico juego, para dos jugadores, con un marcador.",
    image: "/tictactoe.png",
    link: "https://github.com/Feyenoord515/",
  },
  {
    title: "Music Player",
    subtitle: "React Hooks",
    description:
    "Reproductor de musica consumiendo la api de Spotify. Funciones de busqueda por genero, artista, playlist y album. Canciones mas conocidas del artista, playlist mas escuchadas, entre otras funciones.",
    image: "/musicplayer1.png",
    link: "https://github.com/Feyenoord515/",
  },
  
];

export const testimonials = [
  {
    quote:
     "The secret of moving forward is to start",
    image: "https://cdn.pixabay.com/photo/2016/08/18/05/05/mark-twain-1602117_1280.jpg",
    name: "Mark Twain",
    company: "Writer. Tireless adventurer",
  },
  {
    quote:
     "The only way to do a great job is to love what you do...",
    image: "https://cdn.pixabay.com/photo/2018/12/19/14/50/steve-jobs-3884205__340.png",
    name: "Steve Jobs",
    company: "Co-founder and CEO of Apple",
  },
];

export const skills = [
  "TypeScript",
  "JavaScript (ES6+)",
  "Node.js",
  "NestJS",
  "Express",
  "React",
  "Tailwind CSS",
  "SAP B1 Service Layer",
  "SAP HANA DB (@sap/hana-client)",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Shopify & MercadoLibre APIs",
  "Docker",
  "Linux / Nginx / PM2",
  "GCP Cloud Functions",
  "Git & GitHub",
];

// Experiencia profesional
export const experiences = [
  {
    company: "Distrinando",
    role: "Middleware & Full Stack Developer",
    period: "Ago 2023 – Presente",
    location: "Buenos Aires, AR",
    summary:
      "Arquitectura e integraciones e-commerce (Shopify, MercadoLibre, VTEX, Magento) ↔ SAP HANA con Node.js, NestJS/Express y SAP Service Layer. Servicios de analítica y alertas en producción.",
    highlights: [
      "Orquestación de órdenes: clientes, direcciones, lotes, descuentos y pagos diferenciados",
      "Integración dual SAP: Service Layer (OData/UserQueries con session locks) + conexión directa a SAP HANA DB (@sap/hana-client con pooling y paginación)",
      "Motor de consultas asíncronas (SQL parser, schedules en MongoDB y exportación masiva ExcelJS/gzip)",
      "APIs de analítica multi-tienda (Shopify y MercadoLibre) con sync incremental, OAuth persistente, MongoDB y PM2/Nginx",
      "Alertador de inventario cross-channel cruzando almacén SAP Service Layer con canales e-commerce",
      "Facturación dinámica (reserva/común) + integración Facturante API y webhooks para foliado fiscal",
      "Conciliaciones, reportes programados y funciones críticas en Google Cloud Functions",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Express",
      "SAP B1 Service Layer",
      "SAP HANA DB",
      "MongoDB",
      "PostgreSQL",
      "Nginx / PM2",
      "GCP Functions",
    ],
  },
  {
    company: "IemData",
    role: "Full Stack Developer",
    period: "Feb 2023 – Oct 2023",
    location: "Buenos Aires, AR",
    summary:
      "Funcionalidades para tiendas online con React/Redux y backend Node/Nest.",
    highlights: [
      "Conexión con MySQL, PostgreSQL y MongoDB",
      "Acompañamiento end-to-end con prácticas Scrum",
    ],
    tech: [
      "React",
      "Redux",
      "Node.js",
      "Nest.js",
      "Express",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    company: "ONG Grupo Barrial",
    role: "Full Stack Developer",
    period: "Dic 2022 – Ene 2023",
    location: "Buenos Aires, AR",
    summary:
      "Herramientas educativas y utilidades con Firebase y Docker.",
    highlights: ["Tic‑Tac‑Toe, reproductor de música, app del clima"],
    tech: ["Firebase", "Docker", "AntDesign", "React"],
  },
];

export const integrations = [
  {
    title: "E‑commerce ↔ SAP Business One (Service Layer & HANA DB)",
    description:
      "Middleware híbrido que combina SAP Service Layer (OData/UserQueries) y acceso SQL directo a SAP HANA DB para sincronizar órdenes, stock, facturación y reportes masivos.",
    capabilities: [
      "Alta de clientes y direcciones; asignación de lotes, pagos diferenciados y facturación dinámica",
      "Pool de conexiones a SAP HANA (@sap/hana-client) con paginación y validación SQL",
      "Manejo de sesiones Service Layer con locks de concurrencia y ROUTEID",
      "Emisión fiscal automática vía Facturante API + webhooks y conciliaciones",
    ],
    tech: [
      "Node.js",
      "Express",
      "SAP B1 SL (OData)",
      "SAP HANA DB",
      "GCP Functions",
      "PostgreSQL",
      "Webhooks",
    ],
    links: [{ label: "Consultar por arquitectura", href: "#contact" }],
  },
  {
    title: "Plataformas de Analítica & Monitoreo (Shopify / MeLi)",
    description:
      "Microservicios en producción sobre VPS Linux (Nginx + PM2 + MongoDB) para consolidar ventas, rankings, reclamos y stock multi-marca.",
    capabilities: [
      "Sync incremental automático con renovación persistente de tokens OAuth",
      "Rankings de productos, métricas de cancelaciones/reclamos y stock por SKU",
      "Alertador local que cruza SAP Almacén contra APIs de Shopify y MercadoLibre",
      "Dashboards operativos en React + Tailwind CSS",
    ],
    tech: [
      "Node.js",
      "MongoDB",
      "Shopify API",
      "MercadoLibre API",
      "Nginx",
      "PM2",
      "React",
    ],
    links: [{ label: "Ver casos de estudio", href: "#case-studies" }],
  },
];

export const currentProjects = [
  {
    title: "Abastecer 500",
    category: "Logística & Stock SAP",
    domainLabel: "devhub / abastecer-500",
    description:
      "Tablero operativo y ejecutivo para planificación y reposición del depósito e‑commerce (Almacén 500), analizando curvas completas/rotas y disponibilidad real en SAP Business One.",
    image: "/current/abastecer500-ejecutivo.png",
    views: [
      { label: "Vista Ejecutiva", image: "/current/abastecer500-ejecutivo.png" },
      { label: "Vista Operativa", image: "/current/abastecer500.png" },
    ],
    tech: ["React", "Tailwind CSS", "Node.js", "SAP B1 Service Layer"],
  },
  {
    title: "Dashboard iisnode",
    category: "Observabilidad & Infraestructura",
    domainLabel: "devhub / iisnode-dashboard",
    description:
      "Panel de monitoreo para servicios Node.js corriendo bajo IIS / iisnode: inspección de logs en tiempo real, estado de procesos, tiempos de respuesta y diagnóstico rápido de errores.",
    image: "/current/dashboard-iisnode.png",
    tech: ["Node.js", "Express", "IIS / iisnode", "React"],
  },
  {
    title: "Monitor Facturante",
    category: "Facturación Fiscal & Webhooks",
    domainLabel: "devhub / monitor-facturante",
    description:
      "Consola de seguimiento para emisión de comprobantes electrónicos vía Facturante API y webhooks de foliado automático en SAP, con detección de rechazos y reintentos.",
    image: "/current/monitor-facturante.png",
    tech: ["Node.js", "Facturante API", "Webhooks", "SAP B1 SL"],
  },
  {
    title: "Monitor de Procesamiento E‑commerce",
    category: "Orquestación de Órdenes",
    domainLabel: "devhub / monitor-ecommerce",
    description:
      "Visor end-to-end del pipeline de órdenes entre tiendas online y SAP HANA: seguimiento de colas, estados de sincronización, lotes, pagos, KPIs de throughput horario y resolución de desvíos.",
    image: "/current/monitor-ecommerce-kpis.png",
    views: [
      { label: "Vista KPIs", image: "/current/monitor-ecommerce-kpis.png" },
      { label: "Vista Órdenes", image: "/current/monitor-ecommerce.png" },
    ],
    tech: ["Node.js", "MongoDB", "PostgreSQL", "SAP HANA", "React"],
  },
];
