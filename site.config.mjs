// Single place for launch values. Leave a value null until it is real; the site
// then shows an honest "not yet available" state instead of a placeholder link.
export default {
  name: 'Reset',

  // Public origin, e.g. 'https://example.com'. Enables canonical URLs, absolute
  // Open Graph URLs and sitemap.xml.
  // The deploy workflow passes the GitHub Pages address as SITE_URL.
  siteUrl: process.env.SITE_URL || null,

  // Public App Store page of the released app.
  appStoreUrl: null,

  // Verified support address. Also set AppLinks.supportEmail in the iOS app.
  supportEmail: null,

  // Legal owner for the copyright line, privacy policy and terms.
  legalName: null,

  // Google Analytics event-data retention, confirmed as 14 months by the owner on 2026-12-18.
  // The Firebase console setting itself cannot be read from code; see TEAM_LEAD_WEBSITE_ACTION_ITEMS.md.
  analyticsRetention: '14 months',
  // Owner confirmed the privacy policy and terms were reviewed. false adds a draft notice and noindex.
  legalApproved: true,
  effectiveDate: '18 December 2026',
  lastUpdated: '18 December 2026',
};
