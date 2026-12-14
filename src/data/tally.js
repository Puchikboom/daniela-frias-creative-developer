// Tally Free integration (USD 0). Embedded forms, no mailto.
//
// LIVE FORMS (created + published 2026-12-14 via the official Tally MCP server,
// https://api.tally.so/mcp, authenticated with OAuth — no API key, no copied tokens):
//   ES "Solicitar presupuesto — Daniela Frías"  https://tally.so/r/OQAZVk
//   EN "Request a Quote — Daniela Frías"        https://tally.so/r/GerV7O
// Both forms: fields Nombre/Name, Empresa/Company, Correo/Email, Servicio/Service,
// Presupuesto/Budget, Plazo/Timeline, Descripción/Description; hidden fields
// ref, originPage, utm_source, utm_medium, utm_campaign; owner email notification
// to briefcase.df@gmail.com; portfolio palette (ink #201a21 / paper #efece5 /
// cream #faf7ef / accent #ab4d6f) with the DM Sans typeface.
//
// Free-plan note: Tally branding cannot be removed and custom CSS / advanced form
// customisation are Pro features. Visual match relies on transparent background +
// hidden title + the theme colours set on each form.

export const TALLY = {
  formIdEs: 'OQAZVk', // https://tally.so/r/OQAZVk
  formIdEn: 'GerV7O', // https://tally.so/r/GerV7O
  urlEs: 'https://tally.so/r/OQAZVk',
  urlEn: 'https://tally.so/r/GerV7O',
  embedBase: 'https://tally.so/embed/',
  // Free embed options: hide the form title, transparent background, dynamic height, left aligned.
  options: 'alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
  // Hidden fields the embed forwards automatically (page URL + query params).
  hiddenFields: ['ref', 'originPage', 'utm_source', 'utm_medium', 'utm_campaign']
};

export const tallyFormUrl = (lang) => (lang === 'es' ? TALLY.urlEs : TALLY.urlEn);

export const tallyFormId = (lang) => (lang === 'es' ? TALLY.formIdEs : TALLY.formIdEn);
export const tallyEnabled = (lang) => Boolean(String(tallyFormId(lang) || '').trim());

export const tallySrc = (lang) => {
  const id = tallyFormId(lang);
  if (!id) return null;
  return `${TALLY.embedBase}${id}?${TALLY.options}`;
};
