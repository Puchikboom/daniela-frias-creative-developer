# Infraestructura gratuita (USD 0) — Portafolio y Lab

Regla: nada de tarjetas, suscripciones, dominios de pago ni pruebas que generen cargos. Verificar cuotas antes de implementar.

## Portafolio
- **Cloudflare Pages** (actual): plan **Free** — 500 compilaciones/mes, ancho de banda y peticiones ilimitadas, subdominio `*.pages.dev` gratuito. Se mantiene el subdominio existente.
- **Formularios**: **Tally Free** (ver `tally-setup.md`).
- **CRM provisional**: **Google Sheets** (gratuito).

## Proyectos Lab — stack gratuito
- **Cloudflare**: Pages (front estático), Workers/D1/KV/R2 en plan Free (con límites diarios). Ideal para desplegar demos.
- **Supabase Free**: 500 MB de base de datos, 50.000 usuarios activos/mes, 1 GB de almacenamiento, 5 GB de egreso, **2 proyectos activos**. ⚠️ Los proyectos Free **se pausan tras 1 semana de inactividad** (se reactivan desde el panel). Sin tarjeta.
- **GitHub Free**: repositorios públicos/privados ilimitados, GitHub Actions (2.000 min/mes en privados; ilimitado en públicos).
- **Open source local**: Node.js, PostgreSQL/SQLite, Docker (autoalojado), Ollama para LLM locales — todo ejecutable en la máquina, sin coste.

## Restricciones aplicadas
- No se activan planes de pago ni pruebas temporales que después cobren.
- No se introducen tarjetas.
- Precios comerciales del portafolio **ocultos** hasta tu revisión (`SHOW_PRICES=false`).
- La publicidad es el único gasto comercial posible y requiere **autorización independiente**.

## Notas por proyecto prioritario (coste 0 viable)
- **ClientFlow** (Next.js, NestJS, PostgreSQL): desarrollo local; demo desplegable en Cloudflare Pages + Supabase Free.
- **StockPilot** (Angular, ASP.NET Core, SQL Server): desarrollo local; SQL Server en Docker o SQLite para la demo.
- **WebPulse** (SvelteKit, Node.js, Playwright, Lighthouse): local + Cloudflare Pages.
- **DocMind** (React, Python, FastAPI, RAG): local con Ollama (modelos locales) para evitar costes de API.
- **ModelBench** (Python, FastAPI, React, Ollama): 100% local, sin APIs de pago.
