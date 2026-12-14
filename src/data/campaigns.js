// Commercial campaign landing pages (6). Content + ad copy prepared, NOT activated.
// Audience focus: Spanish-speaking business owners in the US and Spain.

export const campaigns = [
  {
    slug: 'wordpress-repair',
    es: {
      title: 'Reparación WordPress',
      kicker: 'SOPORTE / ERRORES',
      hero: '¿Tu web de WordPress está rota o lenta? La arreglo.',
      problem: 'Errores tras una actualización, conflictos de plugins, pantallas blancas, formularios que no envían o un sitio que dejó de cargar.',
      solution: 'Diagnóstico de causa raíz y corrección con copia de seguridad previa. Te explico qué pasaba y qué he cambiado.',
      process: ['Reviso el error y el entorno', 'Backup y diagnóstico', 'Aplico la corrección', 'Verifico y te dejo una nota de cambios'],
      includes: ['1–6 errores según plan', 'Revisión de plugins/temas', 'Pruebas responsive básicas', 'Resumen de lo corregido'],
      faq: [
        {q:'¿Cuánto tarda?',a:'Entre 1 y 5 días según la complejidad del error.'},
        {q:'¿Garantizas que no vuelva a pasar?',a:'No garantizo fallos futuros; entrego la corrección y recomendaciones preventivas.'}
      ],
      cta: 'Pedir diagnóstico'
    },
    en: {
      title: 'WordPress repair',
      kicker: 'SUPPORT / ERRORS',
      hero: 'Is your WordPress site broken or slow? I fix it.',
      problem: 'Errors after an update, plugin conflicts, white screens, forms that do not send, or a site that stopped loading.',
      solution: 'Root-cause diagnosis and a backup-first fix. I explain what was wrong and what I changed.',
      process: ['Review the error and environment', 'Backup and diagnosis', 'Apply the fix', 'Verify and leave a change note'],
      includes: ['1–6 errors depending on plan', 'Plugin/theme review', 'Basic responsive tests', 'Summary of what was fixed'],
      faq: [
        {q:'How long does it take?',a:'Between 1 and 5 days depending on the complexity of the error.'},
        {q:'Do you guarantee it will not happen again?',a:'I do not guarantee future failures; I deliver the fix and preventive recommendations.'}
      ],
      cta: 'Request a diagnosis'
    },
    adCopy: {
      headline: '¿Web WordPress rota? Arreglo errores rápido',
      body: 'Errores tras actualizar, conflictos de plugins o formularios que no envían. Diagnóstico y solución con copia de seguridad.',
      audiences: ['Pymes hispanohablantes en EE. UU.', 'Autónomos y negocios locales en España', 'Dueños de tiendas online WordPress']
    }
  },
  {
    slug: 'web-development',
    es: {
      title: 'Desarrollo web profesional',
      kicker: 'DISEÑO / CÓDIGO',
      hero: 'Sitios web profesionales, rápidos y fáciles de mantener.',
      problem: 'Webs lentas, difíciles de editar o construidas con plantillas que no representan bien tu negocio.',
      solution: 'Diseño e implementación a medida en WordPress o stack moderno (Astro/React), con estructura clara y contenido editable por ti.',
      process: ['Definimos objetivos y alcance', 'Estructura y diseño', 'Desarrollo e implementación', 'Publicación y guía de edición'],
      includes: ['Sitio corporativo o de negocio', 'Responsive y accesible', 'SEO on-page básico', 'Guía de edición'],
      faq: [
        {q:'¿Puedo editar el contenido yo mismo?',a:'Sí. Dejo un editor claro para que cambies textos e imágenes sin tocar código.'},
        {q:'¿Cuánto cuesta?',a:'Depende del alcance; te envío una propuesta orientativa por proyecto.'}
      ],
      cta: 'Solicitar propuesta'
    },
    en: {
      title: 'Professional web development',
      kicker: 'DESIGN / CODE',
      hero: 'Professional websites, fast and easy to maintain.',
      problem: 'Slow websites, hard to edit, or built with templates that do not represent your business well.',
      solution: 'Custom design and build in WordPress or a modern stack (Astro/React), with clear structure and content you can edit yourself.',
      process: ['Define goals and scope', 'Structure and design', 'Development and build', 'Launch and editing guide'],
      includes: ['Corporate or business site', 'Responsive and accessible', 'Basic on-page SEO', 'Editing guide'],
      faq: [
        {q:'Can I edit the content myself?',a:'Yes. I leave a clear editor so you can change text and images without touching code.'},
        {q:'How much does it cost?',a:'It depends on scope; I send an indicative per-project proposal.'}
      ],
      cta: 'Request a proposal'
    },
    adCopy: {
      headline: 'Web profesional para tu negocio',
      body: 'Sitios rápidos, responsive y fáciles de editar. WordPress o stack moderno, con SEO on-page básico.',
      audiences: ['Pymes hispanohablantes en EE. UU.', 'Negocios locales en España', 'Startups en etapa temprana']
    }
  },
  {
    slug: 'wordpress-to-astro',
    es: {
      title: 'Migración WordPress a Astro',
      kicker: 'RENDIMIENTO / MIGRACIÓN',
      hero: 'De WordPress lento a un sitio Astro ultrarrápido.',
      problem: 'Un WordPress pesado, con demasiados plugins, que carga lento y es caro de mantener.',
      solution: 'Migro el contenido a Astro para lograr un frontend limpio y rápido, preservando URLs y añadiendo redirecciones.',
      process: ['Auditoría del sitio actual', 'Mapeo de contenido', 'Reconstrucción en Astro', 'Redirecciones y publicación'],
      includes: ['Sitio Astro', 'Componentes reutilizables', 'Mapa de redirecciones', 'Guía de edición'],
      faq: [
        {q:'¿Pierdo mi SEO?',a:'Aplico buenas prácticas técnicas (estructura, metadatos, redirecciones), pero no garantizo posiciones.'},
        {q:'¿Puedo seguir editando?',a:'Sí; el contenido queda en un formato editable y documentado.'}
      ],
      cta: 'Evaluar mi migración'
    },
    en: {
      title: 'WordPress to Astro migration',
      kicker: 'PERFORMANCE / MIGRATION',
      hero: 'From slow WordPress to a lightning-fast Astro site.',
      problem: 'A heavy WordPress site with too many plugins that loads slowly and is expensive to maintain.',
      solution: 'I migrate the content to Astro for a clean, fast frontend, preserving URLs and adding redirects.',
      process: ['Audit the current site', 'Map the content', 'Rebuild in Astro', 'Redirects and launch'],
      includes: ['Astro site', 'Reusable components', 'Redirect map', 'Editing guide'],
      faq: [
        {q:'Will I lose my SEO?',a:'I apply technical best practices (structure, metadata, redirects), but I do not guarantee rankings.'},
        {q:'Can I keep editing?',a:'Yes; the content stays in an editable, documented format.'}
      ],
      cta: 'Assess my migration'
    },
    adCopy: {
      headline: 'Migra tu WordPress a Astro',
      body: 'Más velocidad, menos plugins y mejor rendimiento. Migración cuidando URLs y SEO técnico.',
      audiences: ['Empresas con WordPress lento', 'Negocios con mucho tráfico', 'Agencias con clientes WordPress']
    }
  },
  {
    slug: 'ai-automation',
    es: {
      title: 'Automatización con IA',
      kicker: 'IA / AUTOMATIZACIÓN',
      hero: 'Automatiza tareas repetitivas y conecta tus herramientas.',
      problem: 'Tareas manuales repetitivas, datos repartidos entre herramientas y procesos que consumen tiempo.',
      solution: 'Integro APIs, webhooks y automatizaciones con asistencia de IA (con revisión humana) para conectar tu web, CRM, formularios y email.',
      process: ['Analizamos el proceso', 'Diseñamos la automatización', 'Implementamos e integramos', 'Documentamos y probamos'],
      includes: ['Integraciones API/REST', 'Webhooks y automatizaciones', 'Manejo de errores', 'Documentación'],
      faq: [
        {q:'¿La IA decide sola?',a:'No. La IA apoya el proceso y siempre hay revisión y verificación humana.'},
        {q:'¿Qué herramientas conectáis?',a:'Formularios, CRM, email y servicios externos mediante APIs y webhooks.'}
      ],
      cta: 'Automatizar mi proceso'
    },
    en: {
      title: 'AI automation',
      kicker: 'AI / AUTOMATION',
      hero: 'Automate repetitive tasks and connect your tools.',
      problem: 'Repetitive manual tasks, data scattered across tools, and time-consuming processes.',
      solution: 'I integrate APIs, webhooks and AI-assisted automations (with human review) to connect your site, CRM, forms and email.',
      process: ['Analyse the process', 'Design the automation', 'Build and integrate', 'Document and test'],
      includes: ['API/REST integrations', 'Webhooks and automations', 'Error handling', 'Documentation'],
      faq: [
        {q:'Does the AI decide on its own?',a:'No. AI supports the process and there is always human review and verification.'},
        {q:'Which tools do you connect?',a:'Forms, CRM, email and external services via APIs and webhooks.'}
      ],
      cta: 'Automate my process'
    },
    adCopy: {
      headline: 'Automatiza tu negocio con IA',
      body: 'Conecta formularios, CRM y email. Menos tareas manuales, procesos más fiables y con revisión humana.',
      audiences: ['Pymes con procesos manuales', 'Agencias de marketing', 'Equipos de operaciones']
    }
  },
  {
    slug: 'application-development',
    es: {
      title: 'Desarrollo de aplicaciones',
      kicker: 'APLICACIONES / WEB',
      hero: 'Aplicaciones web a medida para tu negocio.',
      problem: 'Procesos que hoy viven en hojas de cálculo y necesitan convertirse en una aplicación real.',
      solution: 'Desarrollo de aplicaciones web (React/Astro + backend PHP/.NET y base de datos SQL) con funcionalidades a medida, paneles y reportes.',
      process: ['Definimos funcionalidades', 'Modelo de datos', 'Desarrollo e integración', 'Pruebas y despliegue'],
      includes: ['Aplicación web', 'Panel de administración', 'Base de datos', 'Pruebas y documentación'],
      faq: [
        {q:'¿Qué stack usáis?',a:'React/Astro en frontend y PHP o C#/.NET en backend, con SQL Server, MySQL o SQLite.'},
        {q:'¿Incluye mantenimiento?',a:'Puede incluirse como plan mensual.'}
      ],
      cta: 'Contar mi idea'
    },
    en: {
      title: 'Application development',
      kicker: 'APPLICATIONS / WEB',
      hero: 'Custom web applications for your business.',
      problem: 'Processes that live in spreadsheets today and need to become a real application.',
      solution: 'Web application development (React/Astro + PHP/.NET backend and SQL database) with custom features, panels and reports.',
      process: ['Define features', 'Data model', 'Development and integration', 'Testing and deployment'],
      includes: ['Web application', 'Admin panel', 'Database', 'Tests and documentation'],
      faq: [
        {q:'Which stack do you use?',a:'React/Astro on the frontend and PHP or C#/.NET on the backend, with SQL Server, MySQL or SQLite.'},
        {q:'Is maintenance included?',a:'It can be included as a monthly plan.'}
      ],
      cta: 'Tell me your idea'
    },
    adCopy: {
      headline: 'Aplicaciones web a medida',
      body: 'Convierte procesos manuales en aplicaciones reales con paneles, base de datos y reportes.',
      audiences: ['Pymes con procesos manuales', 'Startups en etapa temprana', 'Empresas con necesidades internas']
    }
  },
  {
    slug: 'agency-partnerships',
    es: {
      title: 'Colaboración con agencias',
      kicker: 'WHITE LABEL',
      hero: 'Refuerzo técnico externo para tu agencia.',
      problem: 'El equipo está al límite, hay picos de trabajo y contratar no siempre es viable.',
      solution: 'Me incorporo como colaboradora externa bajo tu marca y tus procesos: WordPress, frontend, rendimiento y mantenimiento. Confidencialidad y reportes de tiempo.',
      process: ['Hablamos de tus procesos', 'Acordamos alcance y tarifas', 'Empiezo con una tarea piloto', 'Colaboración recurrente'],
      includes: ['Entregables técnicos', 'Código heredable', 'Reportes de tiempo', 'Confidencialidad / NDA'],
      faq: [
        {q:'¿Trabajas directamente con mi cliente?',a:'No, salvo que lo pidas. El cliente solo ve tu agencia.'},
        {q:'¿Cómo facturas?',a:'Por proyecto o bolsas de horas, con reportes de tiempo.'}
      ],
      cta: 'Proponer colaboración'
    },
    en: {
      title: 'Agency partnerships',
      kicker: 'WHITE LABEL',
      hero: 'External technical capacity for your agency.',
      problem: 'The team is at its limit, there are work peaks, and hiring is not always viable.',
      solution: 'I join as an external collaborator under your brand and processes: WordPress, frontend, performance and maintenance. Confidentiality and time reports.',
      process: ['Talk about your processes', 'Agree scope and rates', 'Start with a pilot task', 'Ongoing collaboration'],
      includes: ['Technical deliverables', 'Inheritable code', 'Time reports', 'Confidentiality / NDA'],
      faq: [
        {q:'Do you work directly with my client?',a:'No, unless you ask. The client only sees your agency.'},
        {q:'How do you invoice?',a:'Per project or hourly blocks, with time reports.'}
      ],
      cta: 'Propose a collaboration'
    },
    adCopy: {
      headline: '¿Tu agencia necesita manos extra?',
      body: 'Colaboración white label en WordPress, frontend y rendimiento. Bajo tu marca, con NDA y reportes de tiempo.',
      audiences: ['Agencias de diseño', 'Agencias de marketing digital', 'Estudios con picos de trabajo']
    }
  }
];

export const campaignUi = {
  es: {
    problem: 'El problema',
    solution: 'La solución',
    process: 'Cómo trabajo',
    includes: 'Qué incluye',
    faq: 'Preguntas frecuentes',
    ctaTitle: '¿Empezamos?',
    ctaBody: 'Cuéntame tu caso y te respondo con una propuesta orientativa.',
    cta: 'Solicitar presupuesto',
    experience: 'Experiencia demostrable',
    experienceBody: 'Trabajo real y verificable que respalda estos servicios.',
    quoteTitle: 'Solicitar presupuesto',
    quoteIntro: 'Cuéntame tu caso y te responderé con una propuesta orientativa.',
    backServices: 'Ver todos los servicios',
    backHome: 'Volver al inicio'
  },
  en: {
    problem: 'The problem',
    solution: 'The solution',
    process: 'How I work',
    includes: 'What is included',
    faq: 'FAQ',
    ctaTitle: 'Shall we start?',
    ctaBody: 'Tell me about your case and I will reply with an indicative proposal.',
    cta: 'Request a quote',
    experience: 'Demonstrable experience',
    experienceBody: 'Real, verifiable work that backs these services.',
    quoteTitle: 'Request a quote',
    quoteIntro: 'Tell me about your case and I will reply with an indicative proposal.',
    backServices: 'View all services',
    backHome: 'Back to home'
  }
};
