# Configuración de Tally Free (formulario de presupuesto) — USD 0

Sustituye el `mailto` por **Tally Free** integrado en el portafolio. Requiere tu cuenta de Tally (gratuita) para crear los formularios y copiar los IDs.

## 1. Qué incluye Tally Free (verificado 2026-12-14)
- Formularios y envíos **ilimitados** (dentro de su política de uso justo).
- **Integración con Google Sheets**, Notion, Airtable, Zapier, Make y Webhooks.
- **Notificación por email al propietario** (self email notifications).
- **Campos ocultos** (hidden fields).
- **Embeds** (standard, popup, full page).
- **Solo Pro (de pago)**: quitar branding de Tally, CSS personalizado, dominios propios, formularios multilingües automáticos y emails personalizados. **No los usamos.**

## 2. Crear los formularios (2: ES y EN)
En https://tally.so → *Create form*. Crea dos formularios con los mismos campos:

| Campo (ES) | Campo (EN) | Tipo |
|---|---|---|
| Nombre | Name | Texto (obligatorio) |
| Empresa | Company | Texto |
| Correo electrónico | Email | Email (obligatorio) |
| Servicio requerido | Required service | Selección |
| Presupuesto aproximado | Approximate budget | Texto |
| Plazo | Timeline | Texto |
| Descripción del proyecto | Project description | Texto largo (obligatorio) |

**Servicio requerido** (opciones = categorías):
`Desarrollo web · Ingeniería front-end · Backend y APIs · Aplicaciones móviles · Aplicaciones de escritorio · IA y automatización · SaaS y aplicaciones de negocio · UI/UX y desarrollo creativo · Auditorías y QA · Despliegue y mantenimiento · White label`

## 3. Campos ocultos (tracking de campaña)
Añade bloques `/hidden` con estos nombres (se rellenan solos desde la URL de la página):
`ref`, `originPage`, `utm_source`, `utm_medium`, `utm_campaign`.
Las CTAs de las landing ya envían `?ref=<campaña>` (p. ej. `?ref=wordpress-repair`).

## 4. Notificación al correo profesional
En el formulario → **Settings → Notifications** → activa *Self email notifications* a **briefcase.df@gmail.com**.

## 5. Google Sheets como CRM provisional
En el formulario → **Integrations → Google Sheets** → conecta una hoja nueva llamada `Clientes 2027`.
Columnas sugeridas (el orden lo fija Tally al conectar):
`Fecha · Nombre · Empresa · Email · Servicio · Presupuesto · Plazo · Descripción · ref · originPage · utm_source · utm_medium · utm_campaign · Estado · Notas`
Añade manualmente las columnas **Estado** (p. ej. *nuevo / contactado / propuesta / cerrado*) y **Notas** para gestionarlo como CRM hasta terminar ClientFlow.

## 6. Publicar el ID en el portafolio
En `src/data/tally.js` pega el ID de cada formulario (el de la URL `https://tally.so/r/<FORM_ID>`):

```js
export const TALLY = {
  formIdEs: 'TU_ID_ES',
  formIdEn: 'TU_ID_EN',
  ...
};
```

Al guardar los IDs, el portafolio **sustituye automáticamente** el formulario de respaldo por el embed de Tally (mismo diseño de sección, fondo transparente y título oculto).

## 7. Prueba de recepción efectiva (tras publicar los IDs)
1. Abrir `/es/servicios/?ref=test` y enviar una solicitud de prueba.
2. Verificar: (a) email de notificación en `briefcase.df@gmail.com`; (b) fila nueva en la hoja `Clientes 2027`; (c) columna `ref` = `test`.
3. Registrar el resultado en `job-search-2026-2027/reports/fase-2027-informe.md`.

## 8. Limitaciones del plan gratuito (honestidad visual)
- El **branding de Tally** permanece visible (quitar branding es Pro).
- **No hay CSS personalizado** (Pro). La cercanía visual se logra con: fondo transparente, título oculto, altura dinámica y tema/colores básicos de Tally.
- **Multilingüe** = dos formularios separados (uno por idioma), no traducción automática.

> No se requiere tarjeta ni plan de pago. No usamos funciones Pro.
