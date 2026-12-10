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

  // US storefront price of the one-time purchase (iOS repository ADR-017).
  priceUSD: '24.99',

  // The app's design is changing. Keep off until new captures of the shipping build exist.
  showScreenshots: false,

  // Flip only when reviewed content actually ships in a Release build
  // (iOS repository ADR-027 and ADR-028).
  guidedExercisesAvailable: false,
  supportResourcesAvailable: false,
  programAvailable: false,

  // Privacy policy and terms stay marked as drafts until legal review.
  legalApproved: false,
  effectiveDate: null,
  lastUpdated: '10 December 2026',
};
