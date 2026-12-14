# UI/UX refinement — auditoría y cambios (2026-12-14)

Rama `feature/services-commercial` (base con Tally `OQAZVk`/`GerV7O` intactos). **No desplegado.**
Capturas reales antes/después en `before/` y `after/` (1440, 1920, 768, 390 px; EN y ES).

## Alcance auditado
Home · About · Work · Services · Stack · Lab · landings comerciales · formularios · navegación y footer.
Método: navegador real (Playwright), capturas full-page por viewport, ambas lenguas, con scroll para disparar animaciones.

## Hallazgos (antes)
1. **Contenido oculto sin JS (riesgo real).** `[data-reveal]{opacity:0}` dejaba invisibles los bloques hasta que el
   IntersectionObserver los revelaba. Sin JS (o si el script falla) el contenido no se ve; además las capturas
   full-page mostraban grandes vacíos (Home "Projects", Services "Catalogue", Lab). Afecta robustez, accesibilidad y SEO.
2. **Saturación en Servicios.** Las 11 categorías mostraban a la vez descripción + soluciones + entregables + chips +
   ejemplos + FAQ → exceso de texto y poca jerarquía (justo lo que había que evitar).
3. **Iconografía inconsistente.** Cada categoría usaba un glifo unicode distinto (◧ ❯ ⌗ ▢ ▣ ⌘ ◫ ✦ ✓ ⟳ ◨), sin sistema.
4. **Positivo (se conserva):** Home, Work, Stack y las landings ya eran editoriales, sobrias y con buena jerarquía;
   bordes finos, sin degradados, tipografía protagonista.

## Cambios implementados
1. **Reveal como mejora progresiva.** `global.css`: por defecto `[data-reveal]` es visible; la animación solo aplica
   con `html.js` (clase añadida por un script inline en `<head>`). Resultado: sin JS todo es visible; con JS se mantiene
   la animación sutil; `prefers-reduced-motion` sigue respetado.
2. **Servicios desaturado.** Cada categoría muestra ahora: índice tipográfico, estado (Disponible/En desarrollo),
   título, lead, **soluciones** compactas y **chips de tecnologías**. La descripción, entregables, ejemplos y FAQ pasan a
   un desplegable **«Ver detalle del servicio»** (`<details>`, accesible). Menos texto a la vista, misma información.
3. **Iconografía consistente.** Se retiran los glifos dispares; se usan **números tipográficos** y los mismos badges en
   todo el sitio.
4. **Diferenciación Work vs Lab.** Work = casos profesionales (media real, borde sólido). Lab = productos propios
   (borde discontinuo cuando están planificados, badges de prioridad y estado, y nota de "nada terminado").
5. **Tally sin tocar.** Embed intacto (IDs `GerV7O`/`OQAZVk`), con fondo transparente y título oculto (opciones gratis).

## Validación
- **Build:** 57 páginas, sin errores.
- **Rutas:** 200 en Home, Services, Stack, Lab y landings (EN/ES).
- **SEO:** canonical + `hreflang` cruzados presentes.
- **Accesibilidad:** skip-link, `aria-label` de navegación, `aria-required`/`aria-invalid` en el formulario, foco visible.
- **Responsive:** revisado a 1440, 1920, 768 y 390 px en ambos idiomas.
- **Funcionalidad:** Tally embed activo; sin dependencias nuevas; sin servicios de pago; precios ocultos.

## Pendiente / limitaciones
- **Tally Free** no permite CSS personalizado ni quitar su branding → la integración es "lo más natural posible" dentro
  de las opciones gratuitas (fondo transparente, título oculto, altura dinámica, paleta del formulario).
- Posible pulido adicional (opcional): microajustes de espaciado en la rejilla de 11 categorías y en el bloque de agencias.
- **No desplegado**: pendiente de tu aprobación.
