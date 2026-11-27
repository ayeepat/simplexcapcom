/**
 * Everything that differs between the English site (simplex-cap.com) and the
 * Russian site lives here, so both repositories run identical component code.
 */
export const SITE = {
  email: 'ir@simplex-cap.com',
  office: {
    city: { en: 'Abu Dhabi', ru: 'Москва' },
    country: { en: 'UAE', ru: 'Россия' },
  },
  legal: { privacy: '/PrivacyPolicy', terms: '/TermsOfUse' },
  /** Show the EN / RU switch in the navigation. */
  langToggle: false,
  /** The site has a /Team page (footer link, home card). */
  teamPage: true,
};

export const officeLabel = (lang) => `${SITE.office.city[lang] || SITE.office.city.en}, ${SITE.office.country[lang] || SITE.office.country.en}`;
