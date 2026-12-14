// Tally Free integration (USD 0). Embedded forms, no mailto.
//
// SETUP (one-time, requires your Tally account):
//   1. Create two forms (ES + EN) at https://tally.so (free plan).
//   2. Fields: Nombre/Name, Empresa/Company, Correo/Email, Servicio/Servicio, Presupuesto/Budget, Plazo/Timeline, Descripción/Description.
//   3. Add hidden fields (free): ref, originPage, utm_source, utm_medium, utm_campaign.
//   4. Enable "Self email notifications" to briefcase.df@gmail.com.
//   5. Connect the Google Sheets integration (free) → provisional CRM.
//   6. Copy each form ID from the share link https://tally.so/r/<FORM_ID> and paste it below.
//
// Free-plan note: Tally branding cannot be removed and custom CSS is not available
// (Pro features). Visual match relies on transparent background + hidden title + theme colours.

export const TALLY = {
  formIdEs: '', // paste ES form ID here, e.g. 'nPA50m'
  formIdEn: '', // paste EN form ID here
  embedBase: 'https://tally.so/embed/',
  // Free embed options: hide the form title, transparent background, dynamic height, left aligned.
  options: 'alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1',
  // Hidden fields the embed forwards automatically (page URL + query params).
  hiddenFields: ['ref', 'originPage', 'utm_source', 'utm_medium', 'utm_campaign']
};

export const tallyFormId = (lang) => (lang === 'es' ? TALLY.formIdEs : TALLY.formIdEn);
export const tallyEnabled = (lang) => Boolean(String(tallyFormId(lang) || '').trim());

export const tallySrc = (lang) => {
  const id = tallyFormId(lang);
  if (!id) return null;
  return `${TALLY.embedBase}${id}?${TALLY.options}`;
};
