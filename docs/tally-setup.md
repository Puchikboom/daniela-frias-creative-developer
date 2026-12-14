# Configuración de Tally Free (formulario de presupuesto) — USD 0

> **Estado: COMPLETADO** (2026-12-14) mediante el servidor MCP oficial de Tally
> (`https://api.tally.so/mcp`), autenticado con **OAuth** desde OpenCode.
> No se usaron API keys, ni tokens copiados de otras apps, ni puentes.

## 0. Resumen de lo hecho

| Elemento | Estado |
|---|---|
| Servidor MCP remoto de Tally en OpenCode | ✅ `opencode.json` → `mcp.servers.tally` |
| Autenticación OAuth (navegador) | ✅ conexión `✓ tally connected` |
| Formulario ES (presupuesto) | ✅ **https://tally.so/r/OQAZVk** (id `OQAZVk`) |
| Formulario EN (presupuesto) | ✅ **https://tally.so/r/GerV7O** (id `GerV7O`) |
| Campos + obligatoriedad | ✅ |
| Campos ocultos de procedencia comercial | ✅ |
| Notificación al propietario | ✅ `briefcase.df@gmail.com` |
| Identidad visual del portafolio | ✅ (paleta + tipografía; ver §7) |
| IDs en `src/data/tally.js` | ✅ |
| Integración local Astro | ✅ (build + preview + embed) |
| Prueba de envío ES + EN y recepción | ✅ (ver §8) |
| Integración Google Sheets | ⚠️ **no soportada por MCP** → paso manual gratis (§5) |

## 1. Qué incluye Tally Free (verificado 2026-12-14)
- Formularios y envíos **ilimitados** (dentro de su política de uso justo).
- **Integración con Google Sheets**, Notion, Airtable, Zapier, Make y Webhooks.
- **Notificación por email al propietario** (self email notifications).
- **Campos ocultos** (hidden fields) y **embeds** (standard, popup, full page).
- **Solo Pro (de pago)**: quitar branding de Tally, CSS personalizado,
  **customización avanzada de formulario**, dominios propios, emails
  personalizados, traducciones automáticas. **No los usamos.**
- El **servidor MCP de Tally es gratis en todos los planes** (incluido Free).

## 2. Formularios creados (ES + EN) — ✅ hecho
Ambos formularios comparten los mismos campos:

| Campo (ES) | Campo (EN) | Tipo | Obligatorio |
|---|---|---|---|
| Nombre | Name | Texto | Sí |
| Empresa | Company | Texto | No |
| Correo electrónico | Email | Email | Sí |
| Servicio requerido | Required service | Selección (11 categorías) | Sí |
| Presupuesto aproximado | Approximate budget | Texto | No |
| Plazo | Timeline | Texto | No |
| Descripción del proyecto | Project description | Texto largo | Sí |

**Servicio requerido** (opciones = las 11 categorías del catálogo):

- ES: Desarrollo web · Ingeniería front-end · Backend y desarrollo de APIs ·
  Desarrollo de aplicaciones móviles · Aplicaciones de escritorio ·
  IA y automatización de negocio · SaaS y aplicaciones de negocio ·
  UI/UX y desarrollo creativo · Auditorías técnicas y QA ·
  Despliegue y mantenimiento · Desarrollo white label
- EN: Web Development · Frontend Engineering · Backend & API Development ·
  Mobile App Development · Desktop Applications · AI & Business Automation ·
  SaaS & Business Applications · UI/UX & Creative Development ·
  Technical Audits & QA · Deployment & Maintenance · White Label Development

## 3. Campos ocultos (procedencia comercial) — ✅ hecho
Los dos formularios incluyen un bloque `HIDDEN_FIELDS` con:
`ref`, `originPage`, `utm_source`, `utm_medium`, `utm_campaign`.

El embed de Tally (`https://tally.so/widgets/embed.js`) **rellena solos** estos
campos desde la URL de la página del portafolio. Verificado en local: el `src`
del iframe se reescribe a, p. ej.:

```
https://tally.so/embed/OQAZVk?...&originPage=%2Fes%2Fservicios%2F&ref=test-embed&utm_source=embed-qa
```

Las CTAs de las landings ya envían `?ref=<campaña>` (p. ej.
`/es/servicios/?ref=wordpress-repair#quote`).

## 4. Notificación al correo profesional — ✅ hecho
En ambos formularios: *Self email notifications* activadas con destinatario
**briefcase.df@gmail.com** (vía `update_settings` → `selfEmail.to`).

## 5. Google Sheets como CRM provisional — ⚠️ paso manual (gratis)
**El servidor MCP de Tally NO expone ninguna herramienta para conectar
integraciones** (ni Google Sheets, ni Notion, ni Airtable). Solo permite
*webhooks*. Por tanto esta operación **no es soportada por MCP** y debe hacerse
una vez desde la interfaz web de Tally (1 clic, incluido en Free):

1. Abrir el formulario → **Integrations → Google Sheets**.
2. Conectar una hoja nueva llamada `Clientes 2027` (hacerlo para ES y para EN,
   o apuntar ambos a la misma hoja).
3. Tally crea las columnas automáticamente. Añadir a mano **Estado**
   (*nuevo / contactado / propuesta / cerrado*) y **Notas** para usarla como CRM
   hasta terminar ClientFlow.

> Alternativa 100 % gratuita sin interfaz: `create_webhook` puede enviar cada
> envío a un Web App de Google Apps Script que escriba en la hoja. Requiere tu
> cuenta de Google para publicar el script, así que no se ha configurado.

## 6. Publicar los IDs en el portafolio — ✅ hecho
`src/data/tally.js` ya contiene los IDs reales:

```js
export const TALLY = {
  formIdEs: 'OQAZVk', // https://tally.so/r/OQAZVk
  formIdEn: 'GerV7O', // https://tally.so/r/GerV7O
  ...
};
```

El portafolio **sustituye automáticamente** el formulario de respaldo por el
embed de Tally (misma sección, fondo transparente, título oculto, altura
dinámica).

## 7. Identidad visual — ✅ aplicada (con límite de plan)
Se aplicó a ambos formularios: tema `CUSTOM`, fondo `#efece5` (paper), texto
`#201a21` (ink), acento `#ab4d6f`, botón `#201a21`/`#faf7ef` y tipografía
**DM Sans** (Google Fonts), con texto de botón *Enviar solicitud* / *Send request*.

**Límite honesto:** la *customización avanzada* (bordes de input, radios,
alineación, alto de campo) es **Pro**. En el plan Free se aplica en la vista
previa del editor pero **no** al formulario publicado. No se usa Pro.

## 8. Prueba de recepción efectiva — ✅ verificada
Se enviaron dos solicitudes de prueba y se comprobó su recepción vía la API MCP
(`fetch_submissions`):

| Idioma | Envío | Fecha (UTC) | `ref` | `utm_source` | `utm_medium` |
|---|---|---|---|---|---|
| ES | `Dqg9GLl` | 2026-12-14T15:57:52Z | `test` | `qa` | `automated` |
| EN | `aO7XLNb` | 2026-12-14T15:58:06Z | `test` | `qa` | `automated` |

Ambos envíos llegaron **completos** con todos los campos y los campos ocultos.
También se verificó en local (`astro build` + `astro preview`) que las páginas
`/es/servicios/` y `/en/services/` responden 200 y montan el embed de Tally.

> Los dos envíos son de prueba; se pueden borrar desde Tally → Results cuando
> quieras.

## 9. Limitaciones del plan gratuito (honestidad visual)
- El **branding de Tally** permanece visible (quitarlo es Pro).
- **No hay CSS personalizado** ni **customización avanzada** (Pro).
- **Multilingüe** = dos formularios separados (uno por idioma), no traducción
  automática (Pro).
- **Google Sheets**: no configurable por MCP; requiere el clic manual de §5.

## 10. Operaciones NO soportadas por el MCP de Tally (identificadas)
- **Conectar la integración con Google Sheets** (u otras integraciones nativas):
  sin herramienta MCP. → paso manual de §5.
- Editar los **textos traducidos** de un formulario multilingüe: solo por CSV en
  la interfaz de Tally (además es Pro).
- Configurar un **dominio propio** o **quitar el branding**: Pro.

> No se requiere tarjeta ni plan de pago. No usamos funciones Pro.
