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

  // Reset Pro (monthly, yearly, lifetime). Flip only when the products exist in
  // App Store Connect. No price is shown here: the App Store sets it.
  proOnSale: false,

  // Privacy policy and terms stay marked as drafts until legal review.
  legalApproved: false,
  effectiveDate: null,
  lastUpdated: '17 December 2026',
};
