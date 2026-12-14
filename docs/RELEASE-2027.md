# Release 2027 — preparación de despliegue (Cloudflare Pages, USD 0)

Estado: **listo para revisión y aprobación**. **No desplegado.**

## Comando de build (Cloudflare Pages)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node:** 20.3+ / 22 (Astro 5)
- El build completo (`npm run build`) compila el sitio Astro **y** los laboratorios (`pulse-studio`, `react-api-studio`) y regenera el `sitemap.xml`.

## Infraestructura (solo gratuita)
- **Cloudflare Pages** (plan Free): subdominio `*.pages.dev` existente. Sin coste.
- **Tally Free**: formularios de presupuesto ES/EN (`OQAZVk` / `GerV7O`), Google Sheets y notificación al correo. Sin coste.
- Sin dominios, tarjetas, planes de pago ni publicidad.

## Contenido y funciones
- **Navegación:** Home · Work · Services · Lab · About · Contact (Contact como CTA). Stack, Playground, Engineering y Visual Archive siguen accesibles como páginas secundarias (nav móvil y footer); no se eliminó ninguna ruta.
- **Footer:** titular LET'S MAKE IT WORK (+ ES), propuesta profesional, CTAs *Start a project* / *Hire me*, email, LinkedIn, GitHub, disponibilidad y disciplinas.
- **Servicios:** 11 categorías con estado (Disponible / En desarrollo) y detalle plegable.
- **Landings comerciales:** propuesta de valor, problema, solución, proceso, entregables, **experiencia demostrable**, FAQ, **formulario Tally** y CTA final.
- **Lab:** roadmap de 10 productos propios (diferenciados de los casos profesionales de Work).
- **Precios:** **ocultos** (`SHOW_PRICES=false`).

## QA final (realizado)
- **Build:** 57 páginas Astro + labs + sitemap (58 URLs). Sin errores.
- **Enlaces internos:** 1.330 comprobados, **0 rotos**.
- **Desbordamiento horizontal:** 0 en 19 páginas × 5 anchos (390/768/1024/1440/1920).
- **Ambas lenguas:** rutas y conmutador de idioma verificados (incluidas subrutas de campañas `/en/services/<slug>/` ↔ `/es/servicios/<slug>/`).
- **Formularios:** embeds de Tally activos; parámetros UTM/`ref` propagados (p. ej. `&ref=wordpress-repair`).
- **SEO:** canonical + hreflang cruzados; sitemap regenerado.
- **Accesibilidad:** skip-link, `aria-label` de navegación, foco visible, `aria-required`/`aria-invalid`.
- **Secretos:** escaneo de Git sin claves/tokens. `opencode.json` solo contiene la URL del MCP de Tally (sin credenciales).
- **Robustez:** el contenido ya no depende de JS (reveal progresivo).

## Capturas
- `docs/qa/ui-refinement/before/` y `after/` (refinamiento) · `docs/qa/ui-refinement/final/` (estado final).

## Pendiente de tu aprobación
1. Revisar la versión local (servidor de preview activo).
2. Aprobar el despliegue a producción en Cloudflare Pages (no se ha subido nada).
3. Opcional: revisar textos/precios antes de publicarlos.
