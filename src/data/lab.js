// Lab — own products and technical experiments (roadmap).
// status: 'planned' | 'in-progress'. Nothing here is published as finished.
// priority: true = build order priority (ClientFlow, StockPilot, WebPulse, DocMind, ModelBench).

export const labProjects = [
  {
    slug: 'clientflow', name: 'ClientFlow', index: '01', priority: true, status: 'in-progress',
    stack: ['Next.js', 'NestJS', 'PostgreSQL'],
    es: { summary: 'Plataforma de gestión de clientes y proyectos (CRM ligero) para equipos pequeños.', features: ['Clientes y proyectos', 'Tareas y seguimiento', 'Panel de métricas', 'Autenticación y roles'] },
    en: { summary: 'Client and project management platform (lightweight CRM) for small teams.', features: ['Clients and projects', 'Tasks and tracking', 'Metrics dashboard', 'Auth and roles'] }
  },
  {
    slug: 'stockpilot', name: 'StockPilot', index: '02', priority: true, status: 'planned',
    stack: ['Angular', 'ASP.NET Core', 'SQL Server'],
    es: { summary: 'Gestión de inventario y almacén con informes y control de stock.', features: ['Productos y almacenes', 'Entradas/salidas', 'Alertas de stock', 'Informes'] },
    en: { summary: 'Inventory and warehouse management with reports and stock control.', features: ['Products and warehouses', 'Stock in/out', 'Low-stock alerts', 'Reports'] }
  },
  {
    slug: 'webpulse', name: 'WebPulse', index: '03', priority: true, status: 'planned',
    stack: ['SvelteKit', 'Node.js', 'Playwright', 'Lighthouse'],
    es: { summary: 'Monitor de rendimiento y disponibilidad de sitios, con informes de Core Web Vitals.', features: ['Comprobaciones programadas', 'Core Web Vitals', 'Alertas', 'Informes históricos'] },
    en: { summary: 'Website performance and uptime monitor with Core Web Vitals reports.', features: ['Scheduled checks', 'Core Web Vitals', 'Alerts', 'Historical reports'] }
  },
  {
    slug: 'docmind', name: 'DocMind', index: '04', priority: true, status: 'planned',
    stack: ['React', 'Python', 'FastAPI', 'RAG'],
    es: { summary: 'Asistente de documentación que responde sobre tus propios documentos (RAG).', features: ['Ingesta de documentos', 'Búsqueda semántica', 'Respuestas con citas', 'Panel de administración'] },
    en: { summary: 'Documentation assistant that answers over your own documents (RAG).', features: ['Document ingestion', 'Semantic search', 'Answers with citations', 'Admin panel'] }
  },
  {
    slug: 'modelbench', name: 'ModelBench', index: '05', priority: true, status: 'planned',
    stack: ['Python', 'FastAPI', 'React', 'Ollama'],
    es: { summary: 'Banco de pruebas para comparar modelos LLM locales con métricas reproducibles.', features: ['Comparación de modelos', 'Conjuntos de prueba', 'Métricas y puntuaciones', 'Exportación de resultados'] },
    en: { summary: 'Test bench to compare local LLM models with reproducible metrics.', features: ['Model comparison', 'Test sets', 'Metrics and scores', 'Result export'] }
  },
  {
    slug: 'gamevault', name: 'GameVault', index: '06', priority: false, status: 'planned',
    stack: ['React Native', 'Expo', 'Supabase'],
    es: { summary: 'Aplicación móvil para catalogar y puntuar tu colección de videojuegos.', features: ['Catálogo personal', 'Puntuaciones', 'Listas', 'Sincronización'] },
    en: { summary: 'Mobile app to catalogue and rate your video game collection.', features: ['Personal catalogue', 'Ratings', 'Lists', 'Sync'] }
  },
  {
    slug: 'bookly', name: 'Bookly', index: '07', priority: false, status: 'planned',
    stack: ['Vue', 'Nuxt', 'Laravel', 'MySQL'],
    es: { summary: 'Gestión de citas y reservas para pequeños negocios.', features: ['Calendario y reservas', 'Servicios y profesionales', 'Recordatorios', 'Panel de negocio'] },
    en: { summary: 'Appointment and booking management for small businesses.', features: ['Calendar and bookings', 'Services and staff', 'Reminders', 'Business dashboard'] }
  },
  {
    slug: 'diskflow', name: 'DiskFlow', index: '08', priority: false, status: 'planned',
    stack: ['Tauri', 'Rust', 'TypeScript'],
    es: { summary: 'Aplicación de escritorio para analizar y liberar espacio en disco.', features: ['Análisis de carpetas', 'Duplicados', 'Limpieza segura', 'Informes'] },
    en: { summary: 'Desktop app to analyse and free up disk space.', features: ['Folder analysis', 'Duplicates', 'Safe cleanup', 'Reports'] }
  },
  {
    slug: 'fintrack', name: 'FinTrack', index: '09', priority: false, status: 'planned',
    stack: ['Flutter', 'Dart', 'SQLite'],
    es: { summary: 'App móvil de finanzas personales con categorías y presupuestos.', features: ['Gastos e ingresos', 'Categorías', 'Presupuestos', 'Gráficos'] },
    en: { summary: 'Personal finance mobile app with categories and budgets.', features: ['Income and expenses', 'Categories', 'Budgets', 'Charts'] }
  },
  {
    slug: 'immersive-studio', name: 'Immersive Studio', index: '10', priority: false, status: 'planned',
    stack: ['Astro', 'Three.js', 'GSAP'],
    es: { summary: 'Experimentos web inmersivos: escenas 3D y animación ligera en el navegador.', features: ['Escenas 3D', 'Animaciones GSAP', 'Rendimiento cuidado', 'Accesibilidad'] },
    en: { summary: 'Immersive web experiments: 3D scenes and light animation in the browser.', features: ['3D scenes', 'GSAP animations', 'Performance-aware', 'Accessibility'] }
  }
];

export const labUi = {
  es: {
    nav: 'Lab',
    eyebrow: 'LAB / PRODUCTOS PROPIOS',
    title1: 'Laboratorio',
    title2: 'de productos',
    intro:
      'Proyectos propios y experimentos técnicos que estoy construyendo. Son un roadmap: cada producto tendrá funcionalidades reales, repositorio propio, README, arquitectura documentada, pruebas, datos de demostración ficticios y despliegue cuando sea viable. Nada aquí se presenta como terminado.',
    priorityLabel: 'Prioridad de construcción',
    statusLabel: 'Estado',
    statusPlanned: 'Planificado',
    statusInProgress: 'En desarrollo',
    stackLabel: 'Stack',
    featuresLabel: 'Funcionalidades previstas',
    note: 'Los proyectos del laboratorio son personales y usan datos ficticios. No incluyen información confidencial de clientes.',
    existingLabel: 'Ya disponible',
    existingBody: 'Estos laboratorios ya están publicados y se pueden explorar ahora:',
    backServices: 'Ver servicios',
    backHome: 'Volver al inicio'
  },
  en: {
    nav: 'Lab',
    eyebrow: 'LAB / OWN PRODUCTS',
    title1: 'Product',
    title2: 'lab',
    intro:
      'Own projects and technical experiments I am building. This is a roadmap: each product will have real features, its own repository, README, documented architecture, tests, fictional demo data and deployment where viable. Nothing here is presented as finished.',
    priorityLabel: 'Build priority',
    statusLabel: 'Status',
    statusPlanned: 'Planned',
    statusInProgress: 'In progress',
    stackLabel: 'Stack',
    featuresLabel: 'Planned features',
    note: 'Lab projects are personal and use fictional data. They do not include confidential client information.',
    existingLabel: 'Already available',
    existingBody: 'These labs are already published and can be explored now:',
    backServices: 'View services',
    backHome: 'Back to home'
  }
};

export const existingLabs = [
  { label: 'Forma Studio', hrefEn: '/en/engineering/forma-studio/', hrefEs: '/es/engineering/forma-studio/' },
  { label: 'Playground (React API Studio, Pulse Studio, Data Lab)', hrefEn: '/en/playground/', hrefEs: '/es/playground/' }
];
