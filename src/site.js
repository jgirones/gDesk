// Settings of the website that are not text.
export const site = {
  // Public address, used for canonical links and the sitemap.
  url: 'https://gdeskpoint.medixxi.com',
  // Where the contact form is sent.
  contactEndpoint: '/api/contact.php',
  // The gDeskPoint installer. Copy the MSI of each new version to this path.
  downloadUrl: '/download/gDeskPoint-x64.msi',
  // Name of the product in search results and when the page is shared.
  name: 'gDesk',
  // The first language is the one served at "/"; the others at "/<code>/".
  languages: [
    { code: 'es', label: 'Español', short: 'ES', locale: 'es_ES' },
    { code: 'ca', label: 'Català', short: 'CA', locale: 'ca_ES' },
    { code: 'en', label: 'English', short: 'EN', locale: 'en_US' },
  ],
};

export function pathOf(code) {
  return code === site.languages[0].code ? '/' : `/${code}/`;
}
