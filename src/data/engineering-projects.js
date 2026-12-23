export const engineeringProjects = [
  {
    "slug": "enterprise-core",
    "name": "Enterprise Core",
    "category": "systems",
    "stack": [
      "Angular",
      "ASP.NET Core",
      "PostgreSQL"
    ],
    "flow": [
      "Angular workspace",
      ".NET API",
      "PostgreSQL transaction"
    ],
    "problem": {
      "en": "A procurement workflow must reject competing decisions and record the accepted transition.",
      "es": "Un flujo de compras debe rechazar decisiones simultáneas y registrar la transición aceptada."
    },
    "decision": {
      "en": "Row locking, version checks and an audit event in a single database transaction.",
      "es": "Bloqueo de fila, control de versión y evento de auditoría en una sola transacción."
    },
    "evidence": {
      "en": "Angular build and real PostgreSQL HTTP integration, including concurrent approvals.",
      "es": "Compilación Angular e integración HTTP con PostgreSQL, incluyendo aprobaciones simultáneas."
    },
    "scope": {
      "en": "Local prototype; no identity, RBAC or production deployment.",
      "es": "Prototipo local sin identidad, RBAC ni despliegue productivo."
    },
    "run": 51073735571,
    "demo": "/{lang}/engineering/demos/enterprise-core/",
    "featured": true
  },
  {
    "slug": "eventflow",
    "name": "EventFlow",
    "category": "systems",
    "stack": [
      "Python",
      "RabbitMQ",
      "SQLite"
    ],
    "flow": [
      "Order + outbox",
      "Confirmed delivery",
      "Idempotent projection"
    ],
    "problem": {
      "en": "Reliable delivery requires recovery without duplicating business effects.",
      "es": "Una entrega fiable exige recuperarse sin duplicar efectos de negocio."
    },
    "decision": {
      "en": "Atomic outbox, publisher confirmation, inbox deduplication and consumer acknowledgement.",
      "es": "Outbox atómico, confirmación del broker, deduplicación inbox y acuse del consumidor."
    },
    "evidence": {
      "en": "Rollback, retry, replay and live RabbitMQ integration tests passed.",
      "es": "Pruebas de rollback, reintento, replay e integración RabbitMQ superadas."
    },
    "scope": {
      "en": "Single-host lab; at-least-once delivery, not exactly-once transport.",
      "es": "Laboratorio local; entrega al menos una vez, no transporte exactamente una vez."
    },
    "run": 51075384208,
    "demo": "/{lang}/engineering/demos/eventflow/",
    "featured": true
  },
  {
    "slug": "wp2astro-migration-engine",
    "name": "WP2Astro Migration Engine",
    "category": "web",
    "stack": [
      "Python",
      "WordPress WXR",
      "Astro"
    ],
    "flow": [
      "WXR export",
      "Content staging",
      "Astro JSON + inventory"
    ],
    "problem": {
      "en": "WordPress content needs a predictable migration path before rebuilding templates.",
      "es": "El contenido WordPress necesita una ruta de migración predecible antes de reconstruir plantillas."
    },
    "decision": {
      "en": "Published content filter, slug collision handling, HTML allowlist and media/redirect inventory.",
      "es": "Filtro de contenido publicado, colisiones de slug, lista de HTML permitido e inventario de medios y redirecciones."
    },
    "evidence": {
      "en": "Six tests plus a synthetic WXR export run passed.",
      "es": "Seis pruebas y ejecución con una exportación WXR ficticia superadas."
    },
    "scope": {
      "en": "Content staging only; no full theme, plugin or media migration. Astro route is integration source, not a tested site.",
      "es": "Solo preparación de contenido; sin migración completa de temas, plugins o multimedia. Ruta Astro de integración, no sitio probado."
    },
    "run": 51072743232,
    "demo": "/{lang}/engineering/demos/wp2astro-migration-engine/",
    "featured": true
  },
  {
    "slug": "querylab",
    "name": "QueryLab",
    "category": "data",
    "stack": [
      "PostgreSQL",
      "SQL",
      "Python"
    ],
    "flow": [
      "200,000 synthetic orders",
      "EXPLAIN ANALYZE",
      "Indexed query + comparison"
    ],
    "problem": {
      "en": "An index should be evaluated against equivalent results, not assumed to improve every workload.",
      "es": "Un índice debe evaluarse con resultados equivalentes, no asumir que mejora cualquier carga."
    },
    "decision": {
      "en": "Stable keyset pagination, partial covering index, real execution plans, warm-cache samples and window functions.",
      "es": "Paginación keyset estable, índice parcial de cobertura, planes reales, muestras con caché caliente y funciones de ventana."
    },
    "evidence": {
      "en": "PostgreSQL 16 CI created synthetic records, checked result equivalence and archived measured plans.",
      "es": "CI PostgreSQL 16 generó datos ficticios, comprobó equivalencia y archivó planes medidos."
    },
    "scope": {
      "en": "Synthetic benchmark, not a production performance claim or SLA.",
      "es": "Benchmark ficticio, no afirmación de rendimiento productivo ni SLA."
    },
    "run": 51075294365,
    "demo": "/{lang}/engineering/demos/querylab/",
    "featured": true
  },
  {
    "slug": "sentinel-qa",
    "name": "Sentinel QA",
    "category": "quality",
    "stack": [
      "Python",
      "JUnit",
      "CI/CD"
    ],
    "flow": [
      "Static build",
      "Rules + budgets",
      "JSON / JUnit / HTML"
    ],
    "problem": {
      "en": "A release needs a repeatable quality gate that can distinguish existing defects from regressions.",
      "es": "Un lanzamiento necesita un control repetible que distinga defectos existentes de regresiones."
    },
    "decision": {
      "en": "Offline HTML validation, file-size budgets, multiset baseline comparison and report generation.",
      "es": "Validación HTML offline, presupuestos de tamaño, comparación de línea base e informes."
    },
    "evidence": {
      "en": "Five tests and generation of an actual HTML report passed in CI.",
      "es": "Cinco pruebas y generación de informe HTML real aprobadas en CI."
    },
    "scope": {
      "en": "Static release gate; not a browser audit or measured Core Web Vitals.",
      "es": "Control de lanzamiento estático; no auditoría de navegador ni Core Web Vitals medidos."
    },
    "run": 51072765294,
    "demo": "/{lang}/engineering/demos/sentinel-qa/",
    "featured": true
  },
  {
    "slug": "a11y-inspector",
    "name": "A11y Inspector",
    "category": "quality",
    "stack": [
      "TypeScript",
      "Playwright",
      "axe"
    ],
    "flow": [
      "Local build",
      "Chromium / axe",
      "Findings per viewport"
    ],
    "problem": {
      "en": "Accessibility defects and mobile overflow should be visible before a release.",
      "es": "Los defectos de accesibilidad y desbordamiento móvil deben detectarse antes de publicar."
    },
    "decision": {
      "en": "Loopback server, desktop/mobile browser scans and structured rule-level findings.",
      "es": "Servidor loopback, análisis de escritorio/móvil e informes por regla."
    },
    "evidence": {
      "en": "Clean and deliberately broken fixtures, symlink boundary check and browser scans passed.",
      "es": "Fixtures limpios y defectuosos, límite de enlaces simbólicos y análisis de navegador aprobados."
    },
    "scope": {
      "en": "Automated checks only; manual accessibility review is still required.",
      "es": "Solo comprobaciones automáticas; falta revisión manual de accesibilidad."
    },
    "run": 51075654589,
    "demo": "/{lang}/engineering/demos/a11y-inspector/",
    "featured": true
  },
  {
    "slug": "gamevault",
    "name": "GameVault",
    "category": "systems",
    "stack": [
      "Python",
      "SQLite",
      "JavaScript"
    ],
    "flow": [
      "Browser workspace",
      "Loopback REST API",
      "SQLite + versions"
    ],
    "problem": {
      "en": "A multi-platform library needs persistent tracking without losing edits.",
      "es": "Una biblioteca multiplataforma necesita seguimiento persistente sin perder ediciones."
    },
    "decision": {
      "en": "Parameterized SQL, unique title-platform records and optimistic update/delete versions.",
      "es": "SQL parametrizado, registros únicos por título/plataforma y versiones optimistas de edición/borrado."
    },
    "evidence": {
      "en": "Four tests, including actual loopback HTTP, conflicts and origin restrictions.",
      "es": "Cuatro pruebas, incluida integración HTTP, conflictos y restricciones de origen."
    },
    "scope": {
      "en": "Single-user local prototype. No account, cloud sync, external metadata or browser E2E yet.",
      "es": "Prototipo local de un usuario. Sin cuenta, nube, metadatos externos ni E2E de navegador."
    },
    "run": 51073238182,
    "demo": "/{lang}/engineering/demos/gamevault/",
    "featured": true
  },
  {
    "slug": "pulse-studio",
    "name": "Pulse Studio",
    "category": "web",
    "stack": [
      "React",
      "TypeScript",
      "PHP",
      "SQLite"
    ],
    "flow": [
      "React dashboard",
      "PHP REST API",
      "SQLite"
    ],
    "problem": {
      "en": "Manage and analyze project records through a responsive workspace.",
      "es": "Gestionar y analizar registros de proyectos desde un espacio responsive."
    },
    "decision": {
      "en": "Typed filtering, derived analytics, SQL persistence and browser-local public demo separated from the PHP API.",
      "es": "Filtros tipados, analítica derivada, persistencia SQL y demo pública local separada de la API PHP."
    },
    "evidence": {
      "en": "Build, PHP HTTP integration and browser/accessibility checks passed.",
      "es": "Compilación, integración HTTP PHP y comprobaciones de navegador/accesibilidad aprobadas."
    },
    "scope": {
      "en": "Public demo uses fictional browser-local data; writable backend remains local.",
      "es": "Demo pública con datos ficticios en navegador; backend de escritura local."
    },
    "run": 50884970639,
    "demo": "/pulse-studio/",
    "featured": false
  },
  {
    "slug": "forma-studio",
    "name": "Forma Studio",
    "category": "web",
    "stack": [
      "WordPress",
      "PHP",
      "REST"
    ],
    "flow": [
      "Inquiry form",
      "WordPress hooks",
      "Admin-only REST"
    ],
    "problem": {
      "en": "Accept a validated inquiry while restricting access to submitted records.",
      "es": "Recibir consultas validadas restringiendo el acceso a los registros."
    },
    "decision": {
      "en": "Nonce checks, private content, sanitization and administrator-only API.",
      "es": "Nonces, contenido privado, sanitización y API exclusiva de administradores."
    },
    "evidence": {
      "en": "Disposable WordPress/MySQL integration checks passed.",
      "es": "Pruebas de integración WordPress/MySQL desechable superadas."
    },
    "scope": {
      "en": "Plugin prototype; production security and privacy review pending.",
      "es": "Prototipo de plugin; revisión de seguridad y privacidad productiva pendiente."
    },
    "run": 50884923160,
    "demo": null,
    "featured": false
  },
  {
    "slug": "operations-hub",
    "name": "Operations Hub",
    "category": "systems",
    "stack": [
      "Angular",
      "ASP.NET Core",
      "xUnit"
    ],
    "flow": [
      "Angular UI",
      ".NET minimal API",
      "In-memory records"
    ],
    "problem": {
      "en": "Model work-order creation and valid status transitions.",
      "es": "Modelar creación de órdenes y transiciones de estado válidas."
    },
    "decision": {
      "en": "Reactive forms, domain validation and local API boundaries.",
      "es": "Formularios reactivos, validación de dominio y límites de API local."
    },
    "evidence": {
      "en": "Angular build and xUnit domain tests passed.",
      "es": "Compilación Angular y pruebas xUnit de dominio superadas."
    },
    "scope": {
      "en": "In-memory synthetic records, no database or identity.",
      "es": "Registros ficticios en memoria, sin base de datos ni identidad."
    },
    "run": 50884968539,
    "demo": "/{lang}/engineering/demos/operations-hub/",
    "featured": false
  },
  {
    "slug": "react-api-studio",
    "name": "React API Studio",
    "category": "web",
    "stack": [
      "React 19",
      "TypeScript",
      "Playwright"
    ],
    "flow": [
      "React state",
      "Same-origin fetch",
      "Static JSON"
    ],
    "problem": {
      "en": "A network-driven interface must handle cancellation, error and retry states.",
      "es": "Una interfaz de red debe manejar cancelación, errores y reintentos."
    },
    "decision": {
      "en": "Typed async state, AbortController, stale response protection and derived filters.",
      "es": "Estado asíncrono tipado, AbortController, protección frente a respuestas tardías y filtros derivados."
    },
    "evidence": {
      "en": "Standalone build, desktop/mobile browser and automated accessibility checks passed.",
      "es": "Compilación independiente y pruebas de navegador y accesibilidad superadas."
    },
    "scope": {
      "en": "Real JSON fetch; latency/error scenarios are simulated, not a live backend.",
      "es": "Fetch JSON real; latencia y errores simulados, no backend en vivo."
    },
    "run": 51071530705,
    "demo": "/react-api-studio/?lang={lang}",
    "featured": false
  },
  {
    "slug": "threadlab-configurator",
    "name": "ThreadLab Configurator",
    "category": "web",
    "stack": [
      "Astro",
      "JavaScript",
      "SVG"
    ],
    "flow": [
      "Product controls",
      "Configuration model",
      "SVG preview + export"
    ],
    "problem": {
      "en": "Make garment options visible and shareable without a complex 3D pipeline.",
      "es": "Visualizar y compartir opciones de prendas sin un proceso 3D complejo."
    },
    "decision": {
      "en": "Bilingual controls, normalized configuration, vector preview and shareable state.",
      "es": "Controles bilingües, configuración normalizada, vista vectorial y estado compartible."
    },
    "evidence": {
      "en": "Model tests and standalone Astro build passed.",
      "es": "Pruebas de modelo y compilación Astro independiente superadas."
    },
    "scope": {
      "en": "Original SVG prototype, not a 3D manufacturing tool.",
      "es": "Prototipo SVG original, no herramienta de fabricación 3D."
    },
    "run": 51071627511,
    "demo": "/{lang}/threadlab/",
    "featured": false
  },
  {
    "slug": "data-analysis-lab",
    "name": "Data Analysis Lab",
    "category": "data",
    "stack": [
      "JavaScript",
      "Data model",
      "Visualization"
    ],
    "flow": [
      "Synthetic records",
      "Pure selectors",
      "Interactive metrics"
    ],
    "problem": {
      "en": "Explore a small dataset with consistent filters and derived measures.",
      "es": "Explorar un conjunto pequeño de datos con filtros y medidas consistentes."
    },
    "decision": {
      "en": "Pure data functions and filtered indicators kept separate from rendering.",
      "es": "Funciones de datos puras e indicadores filtrados separados del renderizado."
    },
    "evidence": {
      "en": "Deterministic data model tests passed.",
      "es": "Pruebas deterministas del modelo de datos superadas."
    },
    "scope": {
      "en": "Synthetic dataset, not a data warehouse or live analytics service.",
      "es": "Datos ficticios, no data warehouse ni servicio analítico en vivo."
    },
    "run": 51071710641,
    "demo": "/{lang}/engineering/demos/data-analysis-lab/",
    "featured": false
  },
  {
    "slug": "typed-api-contract-checker",
    "name": "Typed API Contract Checker",
    "category": "quality",
    "stack": [
      "TypeScript",
      "Node.js",
      "REST"
    ],
    "flow": [
      "Contract definitions",
      "GET checks",
      "Structured results"
    ],
    "problem": {
      "en": "Detect status and required-key mismatches before integration.",
      "es": "Detectar diferencias de estado y claves requeridas antes de integrar."
    },
    "decision": {
      "en": "Runtime contract validation, same-origin constraint, timeout and injectable fetch.",
      "es": "Validación de contratos en tiempo de ejecución, mismo origen, timeout y fetch inyectable."
    },
    "evidence": {
      "en": "Native Node tests for parsing, status, shape and cross-origin rejection passed.",
      "es": "Pruebas Node de parseo, estado, forma y rechazo de otro origen superadas."
    },
    "scope": {
      "en": "Smoke testing; not full OpenAPI schema validation.",
      "es": "Pruebas smoke; no validación completa de esquemas OpenAPI."
    },
    "run": null,
    "demo": "/{lang}/engineering/demos/typed-api-contract-checker/",
    "featured": false
  },
  {
    "slug": "wordpress-security-auditor",
    "name": "WordPress Security Auditor",
    "category": "quality",
    "stack": [
      "Node.js",
      "WordPress",
      "HTTP"
    ],
    "flow": [
      "Canonical URL",
      "Passive observations",
      "JSON report"
    ],
    "problem": {
      "en": "Identify basic deployment observations without active exploitation.",
      "es": "Identificar observaciones básicas de un despliegue sin explotación activa."
    },
    "decision": {
      "en": "Passive header and endpoint checks with timeouts, no redirects and explicit unknown results.",
      "es": "Comprobaciones pasivas de cabeceras y endpoints con límites, sin redirecciones y resultados desconocidos."
    },
    "evidence": {
      "en": "Four offline regression tests passed.",
      "es": "Cuatro pruebas offline de regresión superadas."
    },
    "scope": {
      "en": "Observations only, not proof of vulnerabilities or penetration testing.",
      "es": "Solo observaciones, no prueba de vulnerabilidades ni pentesting."
    },
    "run": 51070657332,
    "demo": "/{lang}/engineering/demos/wordpress-security-auditor/",
    "featured": false
  },
  {
    "slug": "website-qa-auditor",
    "name": "Website QA Auditor",
    "category": "quality",
    "stack": [
      "Python",
      "HTML",
      "CI/CD"
    ],
    "flow": [
      "Static pages",
      "Link + metadata checks",
      "JSON findings"
    ],
    "problem": {
      "en": "Catch broken routes, fragments and missing metadata in static builds.",
      "es": "Detectar rutas, fragmentos y metadatos ausentes en compilaciones estáticas."
    },
    "decision": {
      "en": "Offline HTML parsing, normalized link resolution and site-boundary checks.",
      "es": "Parseo HTML offline, resolución de enlaces y límites del sitio."
    },
    "evidence": {
      "en": "Five tests covering basic defects, encoded fragments and escaping symlinks passed.",
      "es": "Cinco pruebas de defectos, fragmentos codificados y enlaces simbólicos superadas."
    },
    "scope": {
      "en": "No rendering or external URL crawling; not a full accessibility audit.",
      "es": "Sin renderizado ni rastreo externo; no auditoría completa de accesibilidad."
    },
    "run": 51070654459,
    "demo": "/{lang}/engineering/demos/website-qa-auditor/",
    "featured": false
  },
  {
    "slug": "repo-review-agent",
    "name": "Repo Review Agent",
    "category": "quality",
    "stack": [
      "Python",
      "Static checks",
      "Human review"
    ],
    "flow": [
      "Local source",
      "Bounded heuristics",
      "Redacted findings"
    ],
    "problem": {
      "en": "Review likely debug hooks and secret-like values without modifying source.",
      "es": "Revisar posibles trazas y valores parecidos a secretos sin modificar código."
    },
    "decision": {
      "en": "Read-only scanning, file and size limits, redaction and human review.",
      "es": "Escaneo de solo lectura, límites de archivos y tamaño, redacción y revisión humana."
    },
    "evidence": {
      "en": "Six tests for redaction, environment files and file boundaries passed.",
      "es": "Seis pruebas de redacción, archivos de entorno y límites superadas."
    },
    "scope": {
      "en": "Deterministic prototype; no LLM execution, autonomous agent or full security audit.",
      "es": "Prototipo determinista; sin ejecución LLM, agente autónomo ni auditoría completa."
    },
    "run": 51070649918,
    "demo": "/{lang}/engineering/demos/repo-review-agent/",
    "featured": false
  },
{
  "slug": "nexus-commerce",
  "name": "Nexus Commerce",
  "category": "systems",
  "stack": [
    "Node.js 24",
    "SQLite",
    "JavaScript",
    "REST"
  ],
  "flow": [
    "Storefront",
    "HTTP API",
    "SQLite transaction"
  ],
  "problem": {
    "en": "A storefront must validate prices and inventory server-side without duplicating orders.",
    "es": "Una tienda debe validar precios e inventario en el servidor sin duplicar pedidos."
  },
  "decision": {
    "en": "Integer cents, atomic stock reservation, normalized cart and idempotency keys bound to each order.",
    "es": "Importes en centavos, reserva atómica de inventario, carrito normalizado y claves de idempotencia por orden."
  },
  "evidence": {
    "en": "Integration and persistence tests plus Chromium checkout on a mobile viewport passed in CI.",
    "es": "Pruebas de integración y persistencia, además de compra en Chromium móvil, aprobadas en CI."
  },
  "scope": {
    "en": "Runnable loopback prototype with fictional inventory. No real payments, identity or production deployment.",
    "es": "Prototipo ejecutable local con inventario ficticio. Sin pagos reales, identidad ni despliegue productivo."
  },
  "run": 51093803203,
  "demo": "/{lang}/engineering/demos/nexus-commerce/",
  "featured": true
},
{
  "slug": "forge-cms",
  "name": "Forge CMS",
  "category": "web",
  "stack": [
    "Node.js 24",
    "SQLite",
    "JavaScript",
    "REST"
  ],
  "flow": [
    "Editorial workspace",
    "JSON API",
    "Versioned content store"
  ],
  "problem": {
    "en": "Editorial teams need revision history, consistent publishing and protection against stale edits.",
    "es": "Los equipos editoriales necesitan historial de revisiones, publicación consistente y protección ante ediciones obsoletas."
  },
  "decision": {
    "en": "Transactional content store, unique slugs, draft/published states, optimistic concurrency and append-only revision records.",
    "es": "Almacén transaccional, slugs únicos, estados borrador/publicado, concurrencia optimista e historial de revisiones."
  },
  "evidence": {
    "en": "HTTP lifecycle, persistence and stale-write tests plus Chromium editorial workflow passed in CI.",
    "es": "Pruebas del ciclo HTTP, persistencia y escrituras obsoletas, más flujo editorial en Chromium, aprobadas en CI."
  },
  "scope": {
    "en": "Loopback prototype with fictional content, no authentication, multi-tenancy or production deployment.",
    "es": "Prototipo local con contenido ficticio, sin autenticación, múltiples inquilinos ni despliegue productivo."
  },
  "run": 51093815617,
  "demo": "/{lang}/engineering/demos/forge-cms/",
  "featured": true
}
,
{
  "slug": "atlas-api-gateway",
  "name": "Atlas API Gateway",
  "category": "systems",
  "stack": [
    "C#",
    "ASP.NET Core 8",
    "Redis 7"
  ],
  "flow": [
    "Loopback client",
    "Redis atomic quota",
    "Fixed catalog upstream"
  ],
  "problem": {
    "en": "A gateway needs a bounded request quota before forwarding traffic to a fixed upstream.",
    "es": "Un gateway necesita una cuota de solicitudes limitada antes de reenviar tráfico a un servicio fijo."
  },
  "decision": {
    "en": "Atomic Redis Lua counter with expiry, HTTP 429 and Retry-After, fixed loopback route and JSON schema validation.",
    "es": "Contador Lua atómico en Redis con expiración, HTTP 429 y Retry-After, ruta local fija y validación de esquema JSON."
  },
  "evidence": {
    "en": "GitHub Actions compiled .NET 8 and ran a concurrent ten-request burst against disposable Redis, verifying five successes, five throttled responses and window reset.",
    "es": "GitHub Actions compiló .NET 8 y ejecutó diez solicitudes simultáneas con Redis desechable, verificando cinco éxitos, cinco límites y reinicio de ventana."
  },
  "scope": {
    "en": "Local prototype; global fixed-window quota, not tenant-specific. No authentication, production deployment or throughput SLA.",
    "es": "Prototipo local con cuota global de ventana fija, sin aislamiento por usuario, autenticación, despliegue productivo ni SLA."
  },
  "run": 51116516339,
  "demo": null,
  "featured": true
}
,
{
  "slug": "localai-studio",
  "name": "LocalAI Studio",
  "category": "ai",
  "stack": [
    "FastAPI",
    "React",
    "TypeScript",
    "Ollama",
    "SQLite"
  ],
  "flow": [
    "Vite chat interface",
    "FastAPI SSE + SQLite",
    "Local / trusted Ollama"
  ],
  "problem": {
    "en": "A local model workspace needs responsive streaming, persistent conversations and hardware-aware generation.",
    "es": "Un espacio de modelos locales necesita streaming, conversaciones persistentes y generación adaptada al hardware."
  },
  "decision": {
    "en": "SSE streaming and cancellation, local history, configurable generation and sequential comparisons for constrained VRAM.",
    "es": "Streaming SSE y cancelación, historial local, generación configurable y comparación secuencial con VRAM limitada."
  },
  "evidence": {
    "en": "The main-branch CI run passed. The repository documents offline backend tests using mocked Ollama, frontend builds and browser checks.",
    "es": "CI en main aprobada. El repositorio documenta pruebas backend offline con Ollama simulado, compilación frontend y pruebas de navegador."
  },
  "scope": {
    "en": "Local application requiring an installed Ollama model; remote endpoints are trusted private hosts. Mocked CI does not validate real GPU performance.",
    "es": "Aplicación local que requiere un modelo Ollama instalado; los endpoints remotos son privados de confianza. CI simulada no valida rendimiento GPU real."
  },
  "run": 49373038700,
  "demo": null,
  "featured": true
},
{
  "slug": "modelbench",
  "name": "ModelBench",
  "category": "ai",
  "stack": [
    "FastAPI",
    "React",
    "SQLite",
    "Ollama"
  ],
  "flow": [
    "Deterministic tasks",
    "Sequential model runs",
    "Scores + metrics"
  ],
  "problem": {
    "en": "Model selection should use repeatable quality checks and measured latency rather than unverified rankings.",
    "es": "La selección de modelos debe usar comprobaciones repetibles de calidad y latencia medida, no clasificaciones sin verificar."
  },
  "decision": {
    "en": "Code-defined suites, sequential evaluation, deterministic scoring, persisted results and exports in JSON, CSV and Markdown.",
    "es": "Suites definidas en código, evaluación secuencial, puntuación determinista, resultados persistentes y exportaciones JSON, CSV y Markdown."
  },
  "evidence": {
    "en": "Main-branch CI passed; the repository documents mocked backend tests, a production frontend build and a hardware-specific example result.",
    "es": "CI de main aprobada; el repositorio documenta pruebas backend simuladas, compilación frontend y un resultado de ejemplo en hardware específico."
  },
  "scope": {
    "en": "Local evaluation bench; scores depend on task suites and configuration. No universal model ranking or production SLA.",
    "es": "Banco de evaluación local; las puntuaciones dependen de tareas y configuración. No clasificación universal ni SLA productivo."
  },
  "run": 49374536529,
  "demo": null,
  "featured": true
},
{
  "slug": "evidence-api",
  "name": "Evidence AI",
  "category": "ai",
  "stack": [
    "Python",
    "FastAPI",
    "SQLite FTS5",
    "TF-IDF",
    "Ollama"
  ],
  "flow": [
    "Validated query",
    "BM25 + vector fusion",
    "Exact citations / abstention"
  ],
  "problem": {
    "en": "Document assistants need to find relevant evidence across wording variations and refuse unsupported answers.",
    "es": "Los asistentes documentales necesitan encontrar evidencia ante variaciones de lenguaje y rechazar respuestas sin respaldo."
  },
  "decision": {
    "en": "Hybrid lexical and vector retrieval, reciprocal rank fusion, coverage gating, and validation of exact quotations. Offline TF-IDF by default; optional loopback Ollama adapter.",
    "es": "Recuperación híbrida léxica y vectorial, fusión recíproca de rankings, umbral de cobertura y validación de citas exactas. TF-IDF sin conexión; adaptador Ollama local opcional."
  },
  "evidence": {
    "en": "14 integration and adapter tests, plus 9/9 cases in a reproducible offline evaluation. Public interactive view replays actual recorded results.",
    "es": "14 pruebas de integración y adaptador, más 9/9 casos en una evaluación reproducible sin conexión. La vista pública interactiva reproduce resultados registrados."
  },
  "scope": {
    "en": "Five fictional English notes; public view is recorded, not a live API. Optional Ollama inference only tested with mocks; no production backend, authentication or ingestion.",
    "es": "Cinco notas ficticias en inglés; vista pública grabada, no API en vivo. Inferencia Ollama opcional probada con simulaciones; sin backend productivo, autenticación ni ingesta."
  },
  "run": null,
  "source": "https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/evidence-api",
  "verification": "https://github.com/Puchikboom/daniela-frias-creative-developer/actions/workflows/evidence-api.yml",
  "demo": "/evidence-ai/?lang={lang}",
  "featured": false
},
{
  "slug": "observability-hub",
  "name": "Observability Hub",
  "category": "systems",
  "stack": [
    "Python",
    "HTTP",
    "Prometheus",
    "Docker"
  ],
  "flow": [
    "Gateway HTTP request",
    "Correlated inventory call",
    "Trace ring + latency histogram"
  ],
  "problem": {
    "en": "A slow or failing dependency must be distinguishable from a healthy response using measured request evidence.",
    "es": "Una dependencia lenta o fallida debe distinguirse de una respuesta normal mediante evidencia medida de cada solicitud."
  },
  "decision": {
    "en": "Two loopback HTTP servers, fixed fault scenarios, opaque correlation IDs, bounded trace retention and cumulative latency histograms.",
    "es": "Dos servidores HTTP locales, escenarios de fallo acotados, identificadores de correlación opacos, retención limitada de trazas e histogramas acumulativos de latencia."
  },
  "evidence": {
    "en": "Three standard-library integration tests exercise real HTTP success, 503, timeout, input validation and bounded traces; the public dashboard contains an actual recorded local run.",
    "es": "Tres pruebas de integración con biblioteca estándar cubren HTTP real, éxito, 503, timeout, validación y trazas acotadas; el panel público muestra una captura real de la ejecución local."
  },
  "scope": {
    "en": "Two threaded servers in one process, fictional inventory and recorded public view; no production backend, OpenTelemetry collector or Grafana yet.",
    "es": "Dos servidores con hilos en un proceso, inventario ficticio y vista pública de captura; sin backend productivo, colector OpenTelemetry ni Grafana todavía."
  },
  "run": null,
  "source": "https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/observability-hub",
  "verification": "https://github.com/Puchikboom/daniela-frias-creative-developer/actions/workflows/observability-hub.yml",
  "demo": "/observability-hub/?lang={lang}",
  "featured": true
},
{
  "slug": "collabspace",
  "name": "CollabSpace",
  "category": "systems",
  "stack": [
    "Node.js",
    "HTTP / SSE",
    "Web Locks",
    "JavaScript"
  ],
  "flow": [
    "Document draft",
    "Revision-checked mutation",
    "Accepted revision + live update"
  ],
  "problem": {
    "en": "Collaborative editorial work must avoid silently overwriting unsaved drafts when two editors revise the same document.",
    "es": "El trabajo editorial colaborativo debe evitar sobrescribir borradores sin aviso cuando dos personas editan el mismo documento."
  },
  "decision": {
    "en": "A responsive bilingual editor with explicit save, editable drafts, conflict recovery, comments, and immutable snapshots. A Node HTTP server validates revisions and broadcasts accepted updates through SSE.",
    "es": "Editor bilingüe y adaptable con guardado explícito, borradores editables, recuperación de conflictos, comentarios y copias históricas. Un servidor HTTP Node valida revisiones y transmite cambios aceptados por SSE."
  },
  "evidence": {
    "en": "Five automated tests cover stale writes, comment resolution, snapshot restoration, field validation, bounded history, and actual concurrent HTTP requests and SSE delivery.",
    "es": "Cinco pruebas automatizadas cubren escrituras obsoletas, resolución de comentarios, restauración, validación, historial acotado y solicitudes HTTP concurrentes con transmisión SSE real."
  },
  "scope": {
    "en": "Original one-document prototype with synthetic data. Browser demo syncs same-origin tabs via Web Locks and localStorage; local server uses in-memory state. Not rich text, CRDT, authenticated or remotely hosted.",
    "es": "Prototipo original de un documento con datos ficticios. La demo sincroniza pestañas mediante Web Locks y localStorage; el servidor local guarda en memoria. Sin texto enriquecido, CRDT, autenticación ni hosting del backend."
  },
  "run": null,
  "source": "https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/collabspace",
  "verification": "https://github.com/Puchikboom/daniela-frias-creative-developer/actions/workflows/collabspace.yml",
  "demo": "/collabspace/?lang={lang}",
  "featured": true
},
{
  "slug": "identity-core",
  "name": "Identity Core",
  "category": "quality",
  "stack": [
    "Node.js",
    "HTTP",
    "RBAC",
    "scrypt",
    "JavaScript"
  ],
  "flow": [
    "Opaque session",
    "Server-side role policy",
    "Access decision + audit"
  ],
  "problem": {
    "en": "Identity tools must communicate why access is denied and prevent revoked sessions from making protected requests.",
    "es": "Las herramientas de identidad deben explicar por qué se deniega el acceso e impedir solicitudes protegidas con sesiones revocadas."
  },
  "decision": {
    "en": "A distinct dark bilingual policy workspace shares an explicit role matrix with a loopback HTTP API. The server verifies hashed opaque sessions, expiry, ownership, and permissions per request.",
    "es": "Un espacio oscuro y bilingüe comparte una matriz explícita de roles con una API HTTP local. El servidor verifica sesiones opacas mediante hashes, caducidad, propiedad y permisos en cada solicitud."
  },
  "evidence": {
    "en": "Eight Node test cases and subtests validate fail-closed RBAC, real HTTP sessions, cross-origin rejection, ownership, revocation, expiry, logout and login quota.",
    "es": "Ocho pruebas y subpruebas Node validan RBAC denegado por defecto, sesiones HTTP reales, rechazo de origen externo, propiedad, revocación, caducidad, cierre y cuota de acceso."
  },
  "scope": {
    "en": "Synthetic browser-only policy simulator; separate loopback HTTP API with public fixture accounts and in-memory state. No production authentication, persistent data, OAuth, MFA or passkeys.",
    "es": "Simulador de políticas en navegador con datos ficticios; API HTTP local separada, cuentas públicas de prueba y estado en memoria. Sin autenticación productiva, persistencia, OAuth, MFA ni passkeys."
  },
  "run": null,
  "source": "https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/identity-core",
  "verification": "https://github.com/Puchikboom/daniela-frias-creative-developer/actions/workflows/identity-core.yml",
  "demo": "/identity-core/?lang={lang}",
  "featured": true
},
{
  "slug": "orbit-erp",
  "name": "Orbit ERP",
  "category": "systems",
  "stack": [
    "Node.js 24",
    "SQLite",
    "HTTP",
    "JavaScript"
  ],
  "flow": [
    "Purchase order approval",
    "Validated partial receipt",
    "Atomic stock + audit commit"
  ],
  "problem": {
    "en": "Procurement teams must receive physical goods without double counting, losing concurrent edits or exceeding ordered quantities.",
    "es": "Los equipos de compras necesitan recibir mercancía sin duplicar movimientos, perder cambios concurrentes ni superar las cantidades solicitadas."
  },
  "decision": {
    "en": "An original responsive purchasing workspace shares a pure order state machine with an HTTP/SQLite backend. Immediate transactions, revision checks, integer-cent costs and idempotent commands protect stock and audit records.",
    "es": "Un espacio de compras original y adaptable comparte una máquina de estados con un backend HTTP/SQLite. Transacciones inmediatas, comprobación de revisiones, costes en centavos y comandos idempotentes protegen inventario y auditoría."
  },
  "evidence": {
    "en": "Five automated tests cover legal transitions, partial receipts, over-receipt rejection, cancellation, integer-cent metrics, persistent restart, concurrent HTTP writes and idempotent replay.",
    "es": "Cinco pruebas automatizadas cubren transiciones, recepción parcial, rechazo de exceso, cancelación, métricas en centavos, persistencia tras reinicio, solicitudes HTTP concurrentes y repetición idempotente."
  },
  "scope": {
    "en": "Fictional procurement data; one warehouse and one SKU per order. Browser demo uses temporary state; local API persists SQLite. No authentication, tax, payments, general ledger or production deployment.",
    "es": "Datos ficticios de compras; un almacén y un SKU por orden. La demo usa estado temporal; la API local persiste SQLite. Sin autenticación, impuestos, pagos, libro mayor ni despliegue productivo."
  },
  "run": null,
  "source": "https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/orbit-erp",
  "verification": "https://github.com/Puchikboom/daniela-frias-creative-developer/actions/workflows/orbit-erp.yml",
  "demo": "/orbit-erp/?lang={lang}",
  "featured": true
},
{
  "slug": "academy-os",
  "name": "Academy OS",
  "category": "web",
  "stack": [
    "Node.js 24",
    "SQLite",
    "JavaScript",
    "CSS"
  ],
  "flow": [
    "Sequential learning",
    "Assessment gating",
    "Server grading + revision check"
  ],
  "problem": {
    "en": "Learners need a clear progression through lessons and a meaningful assessment without bypassing prerequisites.",
    "es": "El alumnado necesita una progresión clara y una evaluación que respete los prerrequisitos."
  },
  "decision": {
    "en": "An original editorial learning studio shares a pure progression model with a persistent HTTP/SQLite API. The server grades submissions and rejects stale revisions.",
    "es": "Un estudio de aprendizaje editorial comparte un modelo de progresión con una API HTTP/SQLite persistente. El servidor evalúa respuestas y rechaza revisiones obsoletas."
  },
  "evidence": {
    "en": "Five automated tests cover prerequisites, duplicate lesson completion, assessment retries, validation, concurrent HTTP writes and persistence after restart.",
    "es": "Cinco pruebas cubren prerrequisitos, lecciones duplicadas, reintentos, validación, solicitudes concurrentes y persistencia tras reinicio."
  },
  "scope": {
    "en": "Fictional course, single learner, temporary browser demo separate from loopback API. No production LMS, authentication, SCORM or multi-user isolation.",
    "es": "Curso ficticio, un alumno, demo temporal separada de la API local. Sin LMS productivo, autenticación, SCORM ni aislamiento multiusuario."
  },
  "run": null,
  "source": "https://github.com/Puchikboom/daniela-frias-creative-developer/tree/main/labs/academy-os",
  "verification": "https://github.com/Puchikboom/daniela-frias-creative-developer/actions/workflows/academy-os.yml",
  "demo": "/academy-os/?lang={lang}",
  "featured": true
}
];
export const repositoryUrl = p => p.source ?? 'https://github.com/Puchikboom/'+p.slug;
export const evidenceUrl = p => p.verification ?? repositoryUrl(p)+'/actions'+(p.run?'/runs/'+p.run:'');





