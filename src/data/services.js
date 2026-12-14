// Commercial services data — Phase 3 (bilingual).
// Prices are prepared FOR REVIEW ONLY and are not rendered (see SHOW_PRICES).
// Evidence uses only real, authorised public work.

export const SHOW_PRICES = false; // set to true only after the owner approves the prices

export const services = [
  {
    slug: 'wordpress-custom',
    index: '01',
    icon: '◧',
    es: {
      title: 'Desarrollo WordPress personalizado',
      lead: 'Temas, plantillas y funcionalidades a medida, construidos con buenas prácticas y código mantenible.',
      description:
        'Desarrollo y personalización de WordPress con código propio: temas hijo, plantillas, bloques y funcionalidades específicas. Estructura pensada para que el cliente pueda editar el contenido sin romper el diseño.',
      deliverables: ['Tema/plantilla a medida', 'Funcionalidades y campos personalizados', 'Editor claro para el cliente', 'Documentación básica de edición'],
      benefits: ['Código mantenible y heredable', 'Sitio fácil de actualizar', 'Base sólida para crecer'],
      timeline: '1–3 semanas según alcance'
    },
    en: {
      title: 'Custom WordPress development',
      lead: 'Custom themes, templates and features built with best practices and maintainable code.',
      description:
        'WordPress development and customisation with hand-written code: child themes, templates, blocks and specific features. Structured so the client can edit content without breaking the design.',
      deliverables: ['Custom theme/template', 'Custom features and fields', 'Clear editing experience', 'Basic editing documentation'],
      benefits: ['Maintainable, inheritable code', 'Easy-to-update site', 'A solid base to grow'],
      timeline: '1–3 weeks depending on scope'
    },
    priceReview: 'Desde USD 450 · paquete por alcance',
    evidence: [{ label: 'Sweven blog / FM Insights', url: 'https://blog.swevenfm.com/' }]
  },
  {
    slug: 'bug-fixing',
    index: '02',
    icon: '⚑',
    es: {
      title: 'Reparaciones y resolución de errores',
      lead: 'Diagnóstico y corrección de errores de WordPress, PHP, JavaScript, temas y plugins.',
      description:
        'Resuelvo errores con enfoque de causa raíz: conflictos de plugins/temas, fallos PHP/JS, maquetación rota, formularios y funcionalidad puntual. Flujo con copia de seguridad previa y un resumen de lo corregido.',
      deliverables: ['Diagnóstico del problema', 'Corrección aplicada', 'Nota de cambios', 'Recomendaciones preventivas'],
      benefits: ['Sitio estable y funcional', 'Menos incidencias repetidas', 'Comunicación clara del fix'],
      timeline: '1–5 días según complejidad'
    },
    en: {
      title: 'Bug fixing and troubleshooting',
      lead: 'Diagnosing and fixing WordPress, PHP, JavaScript, theme and plugin errors.',
      description:
        'I fix issues with a root-cause approach: plugin/theme conflicts, PHP/JS errors, broken layouts, form problems and small functionality fixes. Backup-first workflow with a short summary of what was fixed.',
      deliverables: ['Problem diagnosis', 'Applied fix', 'Change note', 'Preventive recommendations'],
      benefits: ['Stable, working site', 'Fewer repeat incidents', 'Clear communication of the fix'],
      timeline: '1–5 days depending on complexity'
    },
    priceReview: 'USD 60–300 por incidencia',
    evidence: []
  },
  {
    slug: 'wordpress-to-astro',
    index: '03',
    icon: '↗',
    es: {
      title: 'Migraciones WordPress a Astro',
      lead: 'Muevo sitios de contenido a Astro para lograr un frontend más rápido y limpio.',
      description:
        'Migración de sitios WordPress centrados en contenido a Astro. Mapeo de contenido, reconstrucción de plantillas y componentes, preservación de la estructura de URLs cuando es posible e implementación responsive.',
      deliverables: ['Sitio Astro', 'Componentes reutilizables', 'Mapa de redirecciones', 'Guía de edición básica'],
      benefits: ['Mejor rendimiento y Core Web Vitals', 'Menos dependencias', 'Frontend mantenible'],
      timeline: '1–3 semanas según páginas'
    },
    en: {
      title: 'WordPress to Astro migrations',
      lead: 'Moving content sites to Astro for a faster, cleaner frontend.',
      description:
        'Migrating content-focused WordPress sites to Astro. Content mapping, template and component rebuilds, preserving URL structure where possible, and responsive implementation.',
      deliverables: ['Astro site', 'Reusable components', 'Redirect map', 'Basic editing guide'],
      benefits: ['Better performance and Core Web Vitals', 'Fewer dependencies', 'Maintainable frontend'],
      timeline: '1–3 weeks depending on pages'
    },
    priceReview: 'USD 450–1.800 por alcance',
    evidence: [
      { label: 'Sweven', url: 'https://www.swevenfm.com/' },
      { label: 'Techno Global', url: 'https://www.technoglobalinc.com/' }
    ]
  },
  {
    slug: 'frontend-react-astro',
    index: '04',
    icon: '❯',
    es: {
      title: 'Desarrollo frontend con React y Astro',
      lead: 'Interfaces modernas, accesibles y responsive con React, Astro y TypeScript.',
      description:
        'Desarrollo de interfaces front-end con React, Astro, JavaScript/TypeScript, HTML y CSS. Componentes reutilizables, estados claros y atención a la accesibilidad y al comportamiento responsive.',
      deliverables: ['Componentes front-end', 'Layouts responsive', 'Integración con APIs', 'Código documentado'],
      benefits: ['Interfaces rápidas y accesibles', 'Componentes reutilizables', 'Fácil mantenimiento'],
      timeline: '1–3 semanas según alcance'
    },
    en: {
      title: 'Frontend development with React and Astro',
      lead: 'Modern, accessible, responsive interfaces with React, Astro and TypeScript.',
      description:
        'Front-end interface development with React, Astro, JavaScript/TypeScript, HTML and CSS. Reusable components, clear states, and attention to accessibility and responsive behaviour.',
      deliverables: ['Front-end components', 'Responsive layouts', 'API integration', 'Documented code'],
      benefits: ['Fast, accessible interfaces', 'Reusable components', 'Easy to maintain'],
      timeline: '1–3 weeks depending on scope'
    },
    priceReview: 'USD 400–1.200 por alcance',
    evidence: [{ label: 'Techno Global', url: 'https://www.technoglobalinc.com/' }]
  },
  {
    slug: 'figma-to-code',
    index: '05',
    icon: '▤',
    es: {
      title: 'Implementación de diseños Figma',
      lead: 'Convierto diseños de Figma en sitios responsive y fieles al diseño.',
      description:
        'Implementación de diseños de Figma en web (WordPress, Astro o front-end HTML/CSS/JS/React) con alta fidelidad visual, estructura limpia y accesibilidad básica. Revisión de breakpoints y estados.',
      deliverables: ['Implementación responsive', 'Componentes reutilizables', 'QA visual', 'Notas de componentes'],
      benefits: ['Diseño fiel al original', 'Responsive cuidado', 'Código listo para mantener'],
      timeline: '3 días – 2 semanas'
    },
    en: {
      title: 'Figma design implementation',
      lead: 'Turning Figma designs into responsive, design-faithful websites.',
      description:
        'Implementing Figma designs on the web (WordPress, Astro or front-end HTML/CSS/JS/React) with high visual fidelity, clean structure and basic accessibility. Breakpoint and state review.',
      deliverables: ['Responsive implementation', 'Reusable components', 'Visual QA', 'Component notes'],
      benefits: ['Faithful to the original design', 'Careful responsive behaviour', 'Code ready to maintain'],
      timeline: '3 days – 2 weeks'
    },
    priceReview: 'USD 150–800 por alcance',
    evidence: []
  },
  {
    slug: 'landing-corporate',
    index: '06',
    icon: '▭',
    es: {
      title: 'Landing pages y sitios corporativos',
      lead: 'Páginas orientadas a conversión y sitios corporativos claros y rápidos.',
      description:
        'Diseño y desarrollo de landings y sitios corporativos con estructura clara, secciones bien jerarquizadas y carga rápida. Construidos en WordPress o en stack front-end moderno según el proyecto.',
      deliverables: ['Landing o sitio corporativo', 'Formularios/contacto', 'SEO on-page básico', 'Optimización básica'],
      benefits: ['Mensaje claro y enfocado', 'Carga rápida', 'Base para captar clientes'],
      timeline: '3 días – 2 semanas'
    },
    en: {
      title: 'Landing pages and corporate sites',
      lead: 'Conversion-oriented pages and clear, fast corporate websites.',
      description:
        'Design and development of landing pages and corporate sites with clear structure, well-organised sections and fast loading. Built in WordPress or a modern front-end stack depending on the project.',
      deliverables: ['Landing or corporate site', 'Forms/contact', 'Basic on-page SEO', 'Basic optimisation'],
      benefits: ['Clear, focused message', 'Fast loading', 'A base to win clients'],
      timeline: '3 days – 2 weeks'
    },
    priceReview: 'USD 180–650 por alcance',
    evidence: [{ label: 'Techno Global', url: 'https://www.technoglobalinc.com/' }]
  },
  {
    slug: 'performance',
    index: '07',
    icon: '⚡',
    es: {
      title: 'Optimización de rendimiento web',
      lead: 'Mejora de velocidad y Core Web Vitals con acciones concretas.',
      description:
        'Optimización de rendimiento con mejoras prácticas: imágenes y assets, caché, limpieza de frontend, revisión de plugins/temas y correcciones orientadas a Core Web Vitals. Reporte antes/después con herramientas disponibles.',
      deliverables: ['Optimización aplicada', 'Reporte antes/después', 'Revisión de plugins/temas', 'Recomendaciones'],
      benefits: ['Sitio más rápido', 'Mejor experiencia de usuario', 'Mejor base para SEO técnico'],
      timeline: '3 días – 1 semana'
    },
    en: {
      title: 'Web performance optimisation',
      lead: 'Speed and Core Web Vitals improvements with concrete actions.',
      description:
        'Performance optimisation with practical improvements: images and assets, caching, frontend clean-up, plugin/theme review and Core Web Vitals-focused fixes. Before/after report using available tools.',
      deliverables: ['Applied optimisation', 'Before/after report', 'Plugin/theme review', 'Recommendations'],
      benefits: ['Faster site', 'Better user experience', 'A better base for technical SEO'],
      timeline: '3 days – 1 week'
    },
    priceReview: 'USD 120–550 por alcance',
    evidence: []
  },
  {
    slug: 'maintenance',
    index: '08',
    icon: '⟳',
    es: {
      title: 'Mantenimiento técnico',
      lead: 'Mantenimiento mensual de WordPress: actualizaciones, copias y pequeños ajustes.',
      description:
        'Mantenimiento mensual con tranquilidad: actualizaciones de WordPress/plugins/temas, verificación de copias de seguridad, revisiones básicas de seguridad y disponibilidad, pequeños ajustes de contenido y corrección de errores dentro de un alcance mensual definido.',
      deliverables: ['Reporte mensual', 'Log de actualizaciones/cambios', 'Horas usadas/restantes', 'Soporte dentro de alcance'],
      benefits: ['Sitio al día y seguro', 'Menos sorpresas', 'Soporte con tiempos definidos'],
      timeline: 'Mensual (plan continuo)'
    },
    en: {
      title: 'Technical maintenance',
      lead: 'Monthly WordPress maintenance: updates, backups and small tweaks.',
      description:
        'Monthly maintenance for peace of mind: WordPress/plugin/theme updates, backup checks, basic security and uptime checks, small content tweaks and bug fixes within a defined monthly scope.',
      deliverables: ['Monthly report', 'Update/change log', 'Hours used/remaining', 'In-scope support'],
      benefits: ['Up-to-date, secure site', 'Fewer surprises', 'Support with defined response times'],
      timeline: 'Monthly (ongoing plan)'
    },
    priceReview: 'USD 120–450 / mes',
    evidence: []
  },
  {
    slug: 'white-label',
    index: '09',
    icon: '◫',
    es: {
      title: 'Desarrollo white label para agencias',
      lead: 'Refuerzo técnico externo para agencias, bajo su marca y sus procesos.',
      description:
        'Colaboración como desarrolladora externa para agencias: ejecuto entregables técnicos bajo la marca de la agencia, en sus herramientas y con sus procesos. Confidencialidad, reportes de tiempo y código heredable.',
      deliverables: ['Entregables técnicos', 'Código heredable y documentado', 'Reportes de tiempo', 'Confidencialidad'],
      benefits: ['Más capacidad sin contratar', 'Plazos cumplidos', 'El cliente solo ve la agencia'],
      timeline: 'Por proyecto o bolsa de horas'
    },
    en: {
      title: 'White-label development for agencies',
      lead: 'External technical capacity for agencies, under your brand and processes.',
      description:
        'Collaboration as an external developer for agencies: I deliver technical work under the agency brand, in their tools and processes. Confidentiality, time reports and inheritable code.',
      deliverables: ['Technical deliverables', 'Inheritable, documented code', 'Time reports', 'Confidentiality'],
      benefits: ['Extra capacity without hiring', 'Deadlines met', 'Your client only sees your agency'],
      timeline: 'Per project or hourly block'
    },
    priceReview: 'USD 30/hora · bolsas por proyecto',
    evidence: []
  },
  {
    slug: 'api-ai',
    index: '10',
    icon: '⌘',
    es: {
      title: 'Integraciones API y automatización con IA',
      lead: 'Conexión de servicios y automatización de tareas repetitivas.',
      description:
        'Integración de APIs REST, webhooks y servicios de terceros, y automatización de tareas con flujos asistidos por IA. Pensado para conectar la web con CRM, formularios, email o sistemas externos de forma fiable.',
      deliverables: ['Integraciones API/REST', 'Webhooks y automatizaciones', 'Manejo de errores', 'Documentación'],
      benefits: ['Menos trabajo manual', 'Datos conectados entre sistemas', 'Procesos más fiables'],
      timeline: '1–3 semanas según integraciones'
    },
    en: {
      title: 'API integrations and AI automation',
      lead: 'Connecting services and automating repetitive tasks.',
      description:
        'Integration of REST APIs, webhooks and third-party services, plus task automation with AI-assisted workflows. Aimed at reliably connecting the site with CRM, forms, email or external systems.',
      deliverables: ['API/REST integrations', 'Webhooks and automations', 'Error handling', 'Documentation'],
      benefits: ['Less manual work', 'Data connected across systems', 'More reliable processes'],
      timeline: '1–3 weeks depending on integrations'
    },
    priceReview: 'USD 250–900 por alcance',
    evidence: []
  }
];

export const servicesUi = {
  es: {
    nav: 'Servicios',
    eyebrow: 'SERVICIOS / COLABORACIÓN',
    title1: 'Servicios',
    title2: 'de desarrollo web',
    intro:
      'Trabajo web de extremo a extremo: desarrollo, mantenimiento, rendimiento e integraciones. Colaboro con empresas y agencias que necesitan ejecución técnica fiable, en remoto y con entregables claros.',
    sectionServices: 'Qué ofrezco',
    sectionServicesSub: 'Servicios con alcance, entregables y plazos definidos.',
    deliverables: 'Entregables',
    benefits: 'Beneficios',
    timeline: 'Plazo orientativo',
    evidence: 'Trabajo real',
    cta: 'Solicitar presupuesto',
    ctaMail: 'Escribir por email',
    priceReviewNote: 'Precios orientativos preparados para revisión; aún no publicados.',
    agencyEyebrow: 'PARA AGENCIAS',
    agencyTitle: 'Refuerzo técnico externo para tu agencia',
    agencyBody:
      'Si tu equipo necesita manos extra en WordPress, frontend, rendimiento o mantenimiento, puedo entrar como colaboradora externa bajo tu marca y tus procesos. Confidencialidad, plazos y código heredable.',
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
      'End-to-end web work: development, maintenance, performance and integrations. I collaborate with companies and agencies that need reliable technical execution, remotely and with clear deliverables.',
    sectionServices: 'What I offer',
    sectionServicesSub: 'Services with defined scope, deliverables and timelines.',
    deliverables: 'Deliverables',
    benefits: 'Benefits',
    timeline: 'Indicative timeline',
    evidence: 'Real work',
    cta: 'Request a quote',
    ctaMail: 'Email me',
    priceReviewNote: 'Indicative prices prepared for review; not published yet.',
    agencyEyebrow: 'FOR AGENCIES',
    agencyTitle: 'External technical capacity for your agency',
    agencyBody:
      'If your team needs extra hands in WordPress, frontend, performance or maintenance, I can join as an external collaborator under your brand and processes. Confidentiality, deadlines and inheritable code.',
    agencyPoints: ['White-label under your brand', 'Work in your tools and processes', 'Time reports and clear deliverables', 'Ongoing or per-project collaboration'],
    formEyebrow: 'CONTACT',
    formTitle: 'Request a quote',
    formIntro: 'Tell me about your project and I will reply with an indicative proposal.',
    backHome: 'Back to home'
  }
};

export const quoteForm = {
  es: {
    name: 'Nombre',
    company: 'Empresa',
    email: 'Correo electrónico',
    service: 'Servicio requerido',
    budget: 'Presupuesto aproximado',
    deadline: 'Plazo',
    description: 'Descripción del proyecto',
    servicePlaceholder: 'Selecciona un servicio',
    budgetPlaceholder: 'p. ej. 500–1.000 USD',
    deadlinePlaceholder: 'p. ej. 3 semanas',
    descriptionPlaceholder: 'Cuéntame qué necesitas, el estado actual y los objetivos.',
    submit: 'Enviar solicitud',
    required: 'Este campo es obligatorio.',
    invalidEmail: 'Introduce un correo electrónico válido.',
    honeypot: 'No rellenes este campo.',
    successTitle: '¡Gracias!',
    successBody:
      'Tu solicitud se ha preparado en tu cliente de correo. Si no se abre, escríbeme directamente a briefcase.df@gmail.com.',
    mailSubject: 'Solicitud de presupuesto'
  },
  en: {
    name: 'Name',
    company: 'Company',
    email: 'Email',
    service: 'Required service',
    budget: 'Approximate budget',
    deadline: 'Timeline',
    description: 'Project description',
    servicePlaceholder: 'Select a service',
    budgetPlaceholder: 'e.g. USD 500–1,000',
    deadlinePlaceholder: 'e.g. 3 weeks',
    descriptionPlaceholder: 'Tell me what you need, the current state and your goals.',
    submit: 'Send request',
    required: 'This field is required.',
    invalidEmail: 'Enter a valid email address.',
    honeypot: 'Do not fill this field.',
    successTitle: 'Thank you!',
    successBody:
      'Your request has been prepared in your email client. If it does not open, email me directly at briefcase.df@gmail.com.',
    mailSubject: 'Quote request'
  }
};
