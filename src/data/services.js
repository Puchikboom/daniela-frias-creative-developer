// Commercial catalogue — 11 categories (Phase 2027).
// Prices are prepared FOR REVIEW ONLY and are not rendered (see SHOW_PRICES).
// `status`: 'available' = offered now; 'development' = capability in progress.
// Technologies list only what is accredited (see src/data/stack.js). No invented experience.

export const SHOW_PRICES = false;

export const categories = [
  {
    slug: 'web-development',
    index: '01',
    icon: '◧',
    status: 'available',
    es: {
      title: 'Desarrollo web',
      lead: 'Sitios y aplicaciones web construidos con código propio y buenas prácticas.',
      description:
        'Desarrollo web de extremo a extremo con WordPress y stack front-end moderno: estructura clara, contenido editable por el cliente y base técnica mantenible. Ideal para sitios corporativos, de negocio y proyectos de contenido.',
      solutions: ['Sitios corporativos y de negocio', 'Sitios de contenido y blogs', 'Desarrollo WordPress a medida', 'Migración WordPress → Astro'],
      deliverables: ['Sitio en producción o staging', 'Temas/plantillas a medida', 'Guía de edición básica', 'Checklist de QA responsive'],
      technologies: ['WordPress', 'PHP', 'Astro', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
      examples: [{label:'Sweven',url:'https://www.swevenfm.com/'},{label:'Techno Global',url:'https://www.technoglobalinc.com/'},{label:'Sweven blog',url:'https://blog.swevenfm.com/'}],
      faq: [
        {q:'¿Trabajas con WordPress y con stack moderno?',a:'Sí. Uso WordPress cuando el cliente necesita editarlo fácilmente y Astro/front-end cuando prima el rendimiento y la simplicidad técnica.'},
        {q:'¿Migras sitios existentes?',a:'Sí, migro sitios de contenido a Astro preservando URLs cuando es posible y añadiendo redirecciones.'}
      ]
    },
    en: {
      title: 'Web Development',
      lead: 'Websites and web apps built with hand-written code and best practices.',
      description:
        'End-to-end web development with WordPress and a modern front-end stack: clear structure, client-editable content and a maintainable technical base. Ideal for corporate, business and content sites.',
      solutions: ['Corporate and business websites', 'Content sites and blogs', 'Custom WordPress development', 'WordPress → Astro migration'],
      deliverables: ['Site in production or staging', 'Custom themes/templates', 'Basic editing guide', 'Responsive QA checklist'],
      technologies: ['WordPress', 'PHP', 'Astro', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
      examples: [{label:'Sweven',url:'https://www.swevenfm.com/'},{label:'Techno Global',url:'https://www.technoglobalinc.com/'},{label:'Sweven blog',url:'https://blog.swevenfm.com/'}],
      faq: [
        {q:'Do you work with both WordPress and a modern stack?',a:'Yes. I use WordPress when the client needs easy editing and Astro/front-end when performance and technical simplicity matter most.'},
        {q:'Do you migrate existing sites?',a:'Yes, I migrate content sites to Astro, preserving URLs where possible and adding redirects.'}
      ]
    },
    priceReview: 'Desde USD 450 · por alcance'
  },
  {
    slug: 'frontend-engineering',
    index: '02',
    icon: '❯',
    status: 'available',
    es: {
      title: 'Ingeniería front-end',
      lead: 'Interfaces modernas, accesibles y responsive con React, TypeScript y Astro.',
      description:
        'Construcción de interfaces front-end con componentes reutilizables, estados claros y atención a la accesibilidad y al rendimiento. React, TypeScript y Astro como base, con integración de APIs.',
      solutions: ['Aplicaciones e interfaces React', 'Componentes reutilizables y design systems', 'Implementación de diseños (Figma → código)', 'Optimización de rendimiento front-end'],
      deliverables: ['Componentes front-end', 'Layouts responsive', 'Integración con APIs', 'Código documentado'],
      technologies: ['React', 'TypeScript', 'Astro', 'Angular', 'JavaScript', 'HTML', 'CSS'],
      examples: [{label:'React API Studio (lab)',url:'/en/playground/'},{label:'Techno Global',url:'https://www.technoglobalinc.com/'}],
      faq: [
        {q:'¿Trabajas con Angular?',a:'Sí, cuento con experiencia profesional en Angular y TypeScript, además de React y Astro.'},
        {q:'¿Incluye accesibilidad?',a:'Aplico bases de accesibilidad (estructura semántica, foco, contraste) en todos los desarrollos front-end.'}
      ]
    },
    en: {
      title: 'Frontend Engineering',
      lead: 'Modern, accessible, responsive interfaces with React, TypeScript and Astro.',
      description:
        'Front-end interface development with reusable components, clear state and attention to accessibility and performance. React, TypeScript and Astro as the base, with API integration.',
      solutions: ['React apps and interfaces', 'Reusable components and design systems', 'Design implementation (Figma → code)', 'Front-end performance optimisation'],
      deliverables: ['Front-end components', 'Responsive layouts', 'API integration', 'Documented code'],
      technologies: ['React', 'TypeScript', 'Astro', 'Angular', 'JavaScript', 'HTML', 'CSS'],
      examples: [{label:'React API Studio (lab)',url:'/en/playground/'},{label:'Techno Global',url:'https://www.technoglobalinc.com/'}],
      faq: [
        {q:'Do you work with Angular?',a:'Yes, I have professional experience with Angular and TypeScript, alongside React and Astro.'},
        {q:'Is accessibility included?',a:'I apply accessibility basics (semantic structure, focus, contrast) in every front-end build.'}
      ]
    },
    priceReview: 'USD 400–1.200 · por alcance'
  },
  {
    slug: 'backend-api',
    index: '03',
    icon: '⌗',
    status: 'available',
    es: {
      title: 'Backend y desarrollo de APIs',
      lead: 'Lógica de servidor, APIs REST e integraciones con bases de datos.',
      description:
        'Desarrollo backend con PHP y C#/.NET/ASP.NET Core, diseño de APIs REST e integración con bases de datos SQL. Funcionalidades de negocio, validación y manejo de errores.',
      solutions: ['APIs REST', 'Funcionalidades de negocio en PHP/.NET', 'Integración con bases de datos SQL', 'Automatizaciones y webhooks'],
      deliverables: ['API documentada', 'Funcionalidades backend', 'Scripts/migraciones de datos', 'Pruebas básicas'],
      technologies: ['PHP', 'C# / .NET / ASP.NET Core', 'REST APIs', 'SQL Server / T-SQL', 'MySQL', 'SQLite'],
      examples: [{label:'Pulse Studio (lab)',url:'/en/playground/'},{label:'Forma Studio (lab)',url:'/en/engineering/forma-studio/'}],
      faq: [
        {q:'¿Qué lenguajes usas en backend?',a:'Principalmente PHP y C#/.NET (ASP.NET Core), con bases de datos SQL Server, MySQL y SQLite.'},
        {q:'¿Incluye pruebas?',a:'Incluyo pruebas básicas y manejo de errores; he trabajado con xUnit para pruebas en .NET.'}
      ]
    },
    en: {
      title: 'Backend & API Development',
      lead: 'Server logic, REST APIs and database integrations.',
      description:
        'Backend development with PHP and C#/.NET/ASP.NET Core, REST API design and SQL database integration. Business functionality, validation and error handling.',
      solutions: ['REST APIs', 'Business logic in PHP/.NET', 'SQL database integration', 'Automations and webhooks'],
      deliverables: ['Documented API', 'Backend functionality', 'Data scripts/migrations', 'Basic tests'],
      technologies: ['PHP', 'C# / .NET / ASP.NET Core', 'REST APIs', 'SQL Server / T-SQL', 'MySQL', 'SQLite'],
      examples: [{label:'Pulse Studio (lab)',url:'/en/playground/'},{label:'Forma Studio (lab)',url:'/en/engineering/forma-studio/'}],
      faq: [
        {q:'Which backend languages do you use?',a:'Mainly PHP and C#/.NET (ASP.NET Core), with SQL Server, MySQL and SQLite databases.'},
        {q:'Are tests included?',a:'I include basic tests and error handling; I have worked with xUnit for .NET testing.'}
      ]
    },
    priceReview: 'USD 350–1.500 · por alcance'
  },
  {
    slug: 'mobile-apps',
    index: '04',
    icon: '▢',
    status: 'development',
    es: {
      title: 'Desarrollo de aplicaciones móviles',
      lead: 'Capacidad en desarrollo: aplicaciones móviles multiplataforma.',
      description:
        'Área en preparación. Estoy construyendo capacidad en desarrollo móvil multiplataforma (React Native/Expo, Flutter) y PWA. Se ofrecerá cuando los proyectos de laboratorio estén documentados y verificables.',
      solutions: ['Aplicaciones multiplataforma (en preparación)', 'PWA (en preparación)'],
      deliverables: ['—'],
      technologies: ['React Native', 'Expo', 'Flutter', 'Capacitor', 'PWA'],
      examples: [],
      faq: [{q:'¿Está disponible ya?',a:'No. Es una capacidad en desarrollo; se publicará cuando haya proyectos propios documentados.'}]
    },
    en: {
      title: 'Mobile App Development',
      lead: 'Capability in progress: cross-platform mobile apps.',
      description:
        'Area in preparation. I am building cross-platform mobile capability (React Native/Expo, Flutter) and PWA. It will be offered once lab projects are documented and verifiable.',
      solutions: ['Cross-platform apps (in progress)', 'PWA (in progress)'],
      deliverables: ['—'],
      technologies: ['React Native', 'Expo', 'Flutter', 'Capacitor', 'PWA'],
      examples: [],
      faq: [{q:'Is it available now?',a:'No. It is a capability in development; it will be published once documented personal projects exist.'}]
    },
    priceReview: 'A definir (en desarrollo)'
  },
  {
    slug: 'desktop-apps',
    index: '05',
    icon: '▣',
    status: 'development',
    es: {
      title: 'Aplicaciones de escritorio',
      lead: 'Capacidad en desarrollo: aplicaciones de escritorio.',
      description:
        'Área en preparación. Estoy explorando aplicaciones de escritorio con Tauri y Electron. Se ofrecerá cuando exista un proyecto propio documentado.',
      solutions: ['Aplicaciones de escritorio (en preparación)'],
      deliverables: ['—'],
      technologies: ['Tauri', 'Electron'],
      examples: [],
      faq: [{q:'¿Está disponible ya?',a:'No. Es una capacidad en desarrollo.'}]
    },
    en: {
      title: 'Desktop Applications',
      lead: 'Capability in progress: desktop applications.',
      description:
        'Area in preparation. I am exploring desktop apps with Tauri and Electron. It will be offered once a documented personal project exists.',
      solutions: ['Desktop applications (in progress)'],
      deliverables: ['—'],
      technologies: ['Tauri', 'Electron'],
      examples: [],
      faq: [{q:'Is it available now?',a:'No. It is a capability in development.'}]
    },
    priceReview: 'A definir (en desarrollo)'
  },
  {
    slug: 'ai-automation',
    index: '06',
    icon: '⌘',
    status: 'available',
    es: {
      title: 'IA y automatización de negocio',
      lead: 'Integraciones y automatización con asistencia de IA.',
      description:
        'Integración de APIs, webhooks y automatización de tareas repetitivas con flujos asistidos por IA. Trabajo con revisión humana y verificación; conecto la web con CRM, formularios, email o sistemas externos.',
      solutions: ['Integraciones API/REST y webhooks', 'Automatización de procesos', 'Flujos asistidos por IA (con revisión humana)', 'Conexión de formularios y CRM'],
      deliverables: ['Integraciones funcionando', 'Automatizaciones documentadas', 'Manejo de errores', 'Documentación'],
      technologies: ['OpenAI / Codex', 'Anthropic / Claude', 'OpenRouter', 'n8n', 'REST APIs', 'MCP'],
      examples: [{label:'Forma Studio (lab, WordPress/PHP)',url:'/en/engineering/forma-studio/'}],
      faq: [
        {q:'¿Usas IA de forma responsable?',a:'Sí: IA como apoyo con revisión humana y verificación antes de dar por completo cualquier resultado.'},
        {q:'¿Qué tipo de automatizaciones?',a:'Conexión de formularios/CRM, sincronización de datos y tareas repetitivas mediante APIs y webhooks.'}
      ]
    },
    en: {
      title: 'AI & Business Automation',
      lead: 'Integrations and automation with AI assistance.',
      description:
        'API and webhook integrations plus automation of repetitive tasks with AI-assisted workflows. I work with human review and verification; I connect the site with CRM, forms, email or external systems.',
      solutions: ['API/REST and webhook integrations', 'Process automation', 'AI-assisted workflows (with human review)', 'Forms and CRM connection'],
      deliverables: ['Working integrations', 'Documented automations', 'Error handling', 'Documentation'],
      technologies: ['OpenAI / Codex', 'Anthropic / Claude', 'OpenRouter', 'n8n', 'REST APIs', 'MCP'],
      examples: [{label:'Forma Studio (lab, WordPress/PHP)',url:'/en/engineering/forma-studio/'}],
      faq: [
        {q:'Do you use AI responsibly?',a:'Yes: AI as support with human review and verification before considering any output complete.'},
        {q:'What kind of automations?',a:'Forms/CRM connection, data sync and repetitive tasks via APIs and webhooks.'}
      ]
    },
    priceReview: 'USD 250–900 · por alcance'
  },
  {
    slug: 'saas-business-apps',
    index: '07',
    icon: '◫',
    status: 'development',
    es: {
      title: 'SaaS y aplicaciones de negocio',
      lead: 'Capacidad en desarrollo: productos SaaS y aplicaciones de negocio.',
      description:
        'Área en preparación. Estoy construyendo capacidad en aplicaciones de negocio y SaaS (Next.js, NestJS, PostgreSQL) a través del proyecto de laboratorio ClientFlow. Se ofrecerá cuando esté documentado y desplegado.',
      solutions: ['Aplicaciones de negocio (en preparación)', 'Productos SaaS (en preparación)'],
      deliverables: ['—'],
      technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'React', 'TypeScript'],
      examples: [],
      faq: [{q:'¿Está disponible ya?',a:'No. Es una capacidad en desarrollo (proyecto ClientFlow en preparación).'}]
    },
    en: {
      title: 'SaaS & Business Applications',
      lead: 'Capability in progress: SaaS products and business apps.',
      description:
        'Area in preparation. I am building business/SaaS capability (Next.js, NestJS, PostgreSQL) through the ClientFlow lab project. It will be offered once documented and deployed.',
      solutions: ['Business applications (in progress)', 'SaaS products (in progress)'],
      deliverables: ['—'],
      technologies: ['Next.js', 'NestJS', 'PostgreSQL', 'React', 'TypeScript'],
      examples: [],
      faq: [{q:'Is it available now?',a:'No. It is a capability in development (ClientFlow project in preparation).'}]
    },
    priceReview: 'A definir (en desarrollo)'
  },
  {
    slug: 'uiux-creative',
    index: '08',
    icon: '✦',
    status: 'available',
    es: {
      title: 'UI/UX y desarrollo creativo',
      lead: 'Diseño de interfaces y desarrollo creativo con base visual sólida.',
      description:
        'Diseño y desarrollo de interfaces con criterio visual, sistemas de componentes y atención al detalle. Base de más de una década en diseño digital y UX/UI, aplicada a implementación real.',
      solutions: ['Diseño de interfaces y sistemas visuales', 'Implementación de diseño en código', 'Prototipos y flujos de usuario', 'Interfaces responsive'],
      deliverables: ['Interfaz diseñada e implementada', 'Sistema de componentes', 'Estados y variantes', 'Documentación visual básica'],
      technologies: ['Figma', 'UI/UX', 'HTML', 'CSS', 'React', 'Astro'],
      examples: [{label:'Sweven',url:'https://www.swevenfm.com/'},{label:'Lunaria (caso)',url:'/en/work/lunaria/'}],
      faq: [
        {q:'¿Diseñas y programas?',a:'Sí. Vengo del diseño visual y UX/UI, y hoy implemento directamente en código.'},
        {q:'¿Haces solo diseño?',a:'No; mi foco es el desarrollo web. El diseño es parte del proceso cuando el proyecto lo requiere.'}
      ]
    },
    en: {
      title: 'UI/UX & Creative Development',
      lead: 'Interface design and creative development with a strong visual base.',
      description:
        'Design and development of interfaces with visual judgement, component systems and attention to detail. A base of over a decade in digital design and UX/UI, applied to real implementation.',
      solutions: ['Interface and visual system design', 'Design-to-code implementation', 'Prototypes and user flows', 'Responsive interfaces'],
      deliverables: ['Designed and implemented interface', 'Component system', 'States and variants', 'Basic visual documentation'],
      technologies: ['Figma', 'UI/UX', 'HTML', 'CSS', 'React', 'Astro'],
      examples: [{label:'Sweven',url:'https://www.swevenfm.com/'},{label:'Lunaria (case)',url:'/en/work/lunaria/'}],
      faq: [
        {q:'Do you both design and code?',a:'Yes. I come from visual/UX design and today I implement directly in code.'},
        {q:'Is it design only?',a:'No; my focus is web development. Design is part of the process when the project needs it.'}
      ]
    },
    priceReview: 'USD 300–1.000 · por alcance'
  },
  {
    slug: 'audits-qa',
    index: '09',
    icon: '✓',
    status: 'available',
    es: {
      title: 'Auditorías técnicas y QA',
      lead: 'Diagnóstico técnico y control de calidad con plan accionable.',
      description:
        'Auditoría técnica de rendimiento, UX básico y SEO técnico, con reporte priorizado. Además, control de calidad: pruebas funcionales, revisión de código y verificación responsive.',
      solutions: ['Auditoría de rendimiento (Core Web Vitals)', 'Auditoría de SEO técnico y UX básico', 'QA funcional y responsive', 'Revisión de código'],
      deliverables: ['Reporte priorizado', 'Matriz impacto/esfuerzo', 'Checklist de implementación', 'Resumen de QA'],
      technologies: ['Lighthouse', 'Playwright', 'WCAG', 'OWASP', 'Git'],
      examples: [],
      faq: [
        {q:'¿Garantizas puntuaciones o posiciones?',a:'No garantizo puntajes ni posiciones en Google; entrego diagnóstico, evidencia y un plan accionable.'},
        {q:'¿Implementas las correcciones?',a:'La auditoría es diagnóstico + plan; la implementación se cotiza aparte.'}
      ]
    },
    en: {
      title: 'Technical Audits & QA',
      lead: 'Technical diagnosis and quality control with an actionable plan.',
      description:
        'Technical audit of performance, basic UX and technical SEO, with a prioritised report. Plus quality control: functional testing, code review and responsive verification.',
      solutions: ['Performance audit (Core Web Vitals)', 'Technical SEO and basic UX audit', 'Functional and responsive QA', 'Code review'],
      deliverables: ['Prioritised report', 'Impact/effort matrix', 'Implementation checklist', 'QA summary'],
      technologies: ['Lighthouse', 'Playwright', 'WCAG', 'OWASP', 'Git'],
      examples: [],
      faq: [
        {q:'Do you guarantee scores or rankings?',a:'I do not guarantee scores or Google rankings; I deliver a diagnosis, evidence and an actionable plan.'},
        {q:'Do you implement the fixes?',a:'The audit is diagnosis + plan; implementation is quoted separately.'}
      ]
    },
    priceReview: 'USD 90–400 · por auditoría'
  },
  {
    slug: 'deployment-maintenance',
    index: '10',
    icon: '⟳',
    status: 'available',
    es: {
      title: 'Despliegue y mantenimiento',
      lead: 'Puesta en producción, mantenimiento y soporte técnico.',
      description:
        'Despliegue de sitios, configuración de hosting/CI y mantenimiento mensual: actualizaciones, copias de seguridad, revisiones básicas de seguridad y pequeños ajustes dentro de un alcance definido.',
      solutions: ['Despliegue y configuración de hosting', 'Mantenimiento mensual WordPress', 'Copias de seguridad y seguridad básica', 'Migraciones de hosting/dominio'],
      deliverables: ['Sitio desplegado', 'Reporte mensual', 'Log de cambios', 'Backups verificados'],
      technologies: ['Cloudflare', 'Azure', 'GitHub Actions', 'Git', 'WordPress', 'MySQL'],
      examples: [],
      faq: [
        {q:'¿Es soporte 24/7?',a:'No. El soporte se presta en horario acordado con tiempos de respuesta según el plan.'},
        {q:'¿Incluye hosting o licencias?',a:'No, salvo acuerdo explícito.'}
      ]
    },
    en: {
      title: 'Deployment & Maintenance',
      lead: 'Going live, maintenance and technical support.',
      description:
        'Site deployment, hosting/CI setup and monthly maintenance: updates, backups, basic security checks and small tweaks within a defined scope.',
      solutions: ['Deployment and hosting setup', 'Monthly WordPress maintenance', 'Backups and basic security', 'Hosting/domain migrations'],
      deliverables: ['Deployed site', 'Monthly report', 'Change log', 'Verified backups'],
      technologies: ['Cloudflare', 'Azure', 'GitHub Actions', 'Git', 'WordPress', 'MySQL'],
      examples: [],
      faq: [
        {q:'Is support 24/7?',a:'No. Support is provided during agreed hours with response times according to the plan.'},
        {q:'Does it include hosting or licences?',a:'No, unless explicitly agreed.'}
      ]
    },
    priceReview: 'USD 120–450 / mes'
  },
  {
    slug: 'white-label',
    index: '11',
    icon: '◨',
    status: 'available',
    es: {
      title: 'Desarrollo white label',
      lead: 'Refuerzo técnico externo para agencias, bajo su marca y procesos.',
      description:
        'Colaboración como desarrolladora externa para agencias: ejecuto entregables técnicos bajo la marca de la agencia, en sus herramientas y procesos. Confidencialidad, reportes de tiempo y código heredable.',
      solutions: ['Desarrollo bajo marca de la agencia', 'Refuerzo en WordPress/frontend', 'Rendimiento y mantenimiento', 'Colaboración recurrente o por proyecto'],
      deliverables: ['Entregables técnicos', 'Código heredable y documentado', 'Reportes de tiempo', 'Confidencialidad'],
      technologies: ['WordPress', 'PHP', 'React', 'Astro', 'TypeScript', 'MySQL'],
      examples: [],
      faq: [
        {q:'¿Trabajas directamente con el cliente de la agencia?',a:'No, salvo que la agencia lo pida. El cliente solo ve la agencia.'},
        {q:'¿Firmas NDA?',a:'Sí, trabajo bajo confidencialidad.'}
      ]
    },
    en: {
      title: 'White Label Development',
      lead: 'External technical capacity for agencies, under your brand and process.',
      description:
        'Collaboration as an external developer for agencies: I deliver technical work under the agency brand, in their tools and processes. Confidentiality, time reports and inheritable code.',
      solutions: ['Development under the agency brand', 'WordPress/frontend reinforcement', 'Performance and maintenance', 'Ongoing or per-project collaboration'],
      deliverables: ['Technical deliverables', 'Inheritable, documented code', 'Time reports', 'Confidentiality'],
      technologies: ['WordPress', 'PHP', 'React', 'Astro', 'TypeScript', 'MySQL'],
      examples: [],
      faq: [
        {q:'Do you work directly with the agency client?',a:'No, unless the agency asks. The client only sees the agency.'},
        {q:'Do you sign NDAs?',a:'Yes, I work under confidentiality.'}
      ]
    },
    priceReview: 'USD 30/hora · bolsas por proyecto'
  }
];

export const servicesUi = {
  es: {
    nav: 'Servicios',
    eyebrow: 'SERVICIOS / COLABORACIÓN',
    title1: 'Servicios',
    title2: 'de desarrollo',
    intro:
      'Trabajo web de extremo a extremo: desarrollo, front-end, backend, auditorías y mantenimiento. Colaboro con empresas y agencias que necesitan ejecución técnica fiable, en remoto y con entregables claros.',
    sectionServices: 'Catálogo',
    sectionServicesSub: 'Categorías con soluciones, entregables, tecnologías acreditadas, ejemplos y preguntas frecuentes.',
    available: 'Disponible',
    development: 'En desarrollo',
    solutions: 'Soluciones',
    deliverables: 'Entregables',
    technologies: 'Tecnologías acreditadas',
    evidence: 'Ejemplos',
    faq: 'Preguntas frecuentes',
    moreDetails: 'Ver detalle del servicio',
    timeline: 'Plazo orientativo',
    cta: 'Solicitar presupuesto',
    ctaMail: 'Escribir por email',
    priceReviewNote: 'Precios orientativos preparados para revisión; aún no publicados.',
    stackLink: 'Ver stack tecnológico y nivel de evidencia',
    agencyEyebrow: 'PARA AGENCIAS',
    agencyTitle: 'Refuerzo técnico externo para tu agencia',
    agencyBody:
      'Si tu equipo necesita manos extra en WordPress, frontend, rendimiento o mantenimiento, puedo entrar como colaboradora externa bajo tu marca y tus procesos.',
    agencyPoints: ['White label bajo tu marca', 'Trabajo en tus herramientas y procesos', 'Reportes de tiempo y entregables claros', 'Colaboración recurrente o por proyecto'],
    formEyebrow: 'CONTACTO',
    formTitle: 'Solicitar presupuesto',
    formIntro: 'Cuéntame tu proyecto y te responderé con una propuesta orientativa.',
    backHome: 'Volver al inicio'
  },
  en: {
    nav: 'Services',
    eyebrow: 'SERVICES / COLLABORATION',
    title1: 'Web development',
    title2: 'services',
    intro:
      'End-to-end web work: development, frontend, backend, audits and maintenance. I collaborate with companies and agencies that need reliable technical execution, remotely and with clear deliverables.',
    sectionServices: 'Catalogue',
    sectionServicesSub: 'Categories with solutions, deliverables, accredited technologies, examples and FAQs.',
    available: 'Available',
    development: 'In development',
    solutions: 'Solutions',
    deliverables: 'Deliverables',
    technologies: 'Accredited technologies',
    evidence: 'Examples',
    faq: 'FAQ',
    moreDetails: 'View service details',
    timeline: 'Indicative timeline',
    cta: 'Request a quote',
    ctaMail: 'Email me',
    priceReviewNote: 'Indicative prices prepared for review; not published yet.',
    stackLink: 'See tech stack and evidence level',
    agencyEyebrow: 'FOR AGENCIES',
    agencyTitle: 'External technical capacity for your agency',
    agencyBody:
      'If your team needs extra hands in WordPress, frontend, performance or maintenance, I can join as an external collaborator under your brand and processes.',
    agencyPoints: ['White-label under your brand', 'Work in your tools and processes', 'Time reports and clear deliverables', 'Ongoing or per-project collaboration'],
    formEyebrow: 'CONTACT',
    formTitle: 'Request a quote',
    formIntro: 'Tell me about your project and I will reply with an indicative proposal.',
    backHome: 'Back to home'
  }
};

export const quoteForm = {
  es: {
    name: 'Nombre', company: 'Empresa', email: 'Correo electrónico', service: 'Servicio requerido',
    budget: 'Presupuesto aproximado', deadline: 'Plazo', description: 'Descripción del proyecto',
    servicePlaceholder: 'Selecciona una categoría', budgetPlaceholder: 'p. ej. 500–1.000 USD', deadlinePlaceholder: 'p. ej. 3 semanas',
    descriptionPlaceholder: 'Cuéntame qué necesitas, el estado actual y los objetivos.',
    submit: 'Enviar solicitud', required: 'Este campo es obligatorio.', invalidEmail: 'Introduce un correo electrónico válido.',
    honeypot: 'No rellenes este campo.', successTitle: '¡Gracias!',
    successBody: 'Tu solicitud se ha preparado en tu cliente de correo. Si no se abre, escríbeme directamente a briefcase.df@gmail.com.',
    mailSubject: 'Solicitud de presupuesto'
  },
  en: {
    name: 'Name', company: 'Company', email: 'Email', service: 'Required service',
    budget: 'Approximate budget', deadline: 'Timeline', description: 'Project description',
    servicePlaceholder: 'Select a category', budgetPlaceholder: 'e.g. USD 500–1,000', deadlinePlaceholder: 'e.g. 3 weeks',
    descriptionPlaceholder: 'Tell me what you need, the current state and your goals.',
    submit: 'Send request', required: 'This field is required.', invalidEmail: 'Enter a valid email address.',
    honeypot: 'Do not fill this field.', successTitle: 'Thank you!',
    successBody: 'Your request has been prepared in your email client. If it does not open, email me directly at briefcase.df@gmail.com.',
    mailSubject: 'Quote request'
  }
};
