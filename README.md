# Reset website

Static marketing site for the Reset iPhone app. No dependencies, backend, analytics or third-party requests. Needs Node 18 or later.

```bash
npm run preview   # build and serve at http://localhost:4321
npm run build     # build into dist/
npm run check     # build, then check links, headings, metadata, third-party requests and contrast
```

Deploy the contents of `dist/` to any static host. The host must serve `folder/index.html` for `folder/` and use `404.html` for missing pages. If `siteUrl` (or the `SITE_URL` environment variable) has a folder, links are prefixed with it. Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.

## Layout

| Path | Contents |
|---|---|
| `site.config.mjs` | Launch values and feature switches |
| `src/layout.mjs` | Document head, header, footer, theme boot script |
| `src/components.mjs` | Buttons, App Store CTA, phone frame, feature rows, FAQ, pricing, CTA |
| `src/pages/` | One module per page |
| `src/assets/` | `styles.css`, `main.js` |
| `src/shots.mjs` | Screenshot names and alt text |
| `public/` | Files copied as they are |
| `assets-source/` | App icon, original captures, App Store promo drafts |

## Routes

`/`, `/features/`, `/how-it-works/`, `/pricing/`, `/support/`, `/faq/`, `/privacy-policy/`, `/terms/`, `404.html`.

## Theme

System, Light and Dark. A manual choice is stored in `localStorage` as `reset-theme`; System removes it. An inline script in the head applies it before first paint. Colour tokens are at the top of `styles.css`. Without JavaScript the control is hidden and the system setting applies.

## Configuration (`site.config.mjs`)

| Value | Effect when set |
|---|---|
| `appStoreUrl` | Every "Coming soon" label becomes a "Download on the App Store" link. Apple's official badge may be used instead, following Apple's marketing guidelines |
| `siteUrl` | Canonical URLs, absolute Open Graph URLs, `sitemap.xml` and its robots.txt line |
| `supportEmail` | Shown on Support and in the privacy policy. Set `AppLinks.supportEmail` in the iOS app to the same address |
| `analyticsRetention` | Privacy policy. Set to `14 months`; must match the Event data retention setting in the Firebase/Google Analytics console |
| `legalName` | Copyright line and privacy policy |
| `effectiveDate`, `lastUpdated` | Privacy policy dates |
| `legalApproved` | Removes the draft notices and `noindex` from Privacy and Terms. Remove every `placeholder` span first |

After flipping a switch, read every page: some copy and the screenshots also need updating. Wording that assumes no release is also in `src/pages/faq.mjs` and `src/layout.mjs`.

## App screens

`public/images/screens/` holds the screens the pages show, in light and dark, at 480 and 900 px JPEG. They were captured on 2026-12-17 from a Debug simulator build (iPhone 17, iOS 26.5) of the iOS working tree, launched with `-uitest -uitest-reset -uitest-gallery -uitest-premium`, which seeds made-up records. Names and alt text are in `src/shots.mjs`.

Colours follow the app's Lilac asset catalog. App icons come from the app's `AppIcon`. The older folders `assets-source/` and `public/images/app-screenshots/` show an earlier design and are not shipped.

## Privacy policy

Written from the iOS source; the terms page relies on Apple’s standard licence. Evidence and limits are in [docs/PRIVACY_VERIFICATION.md](docs/PRIVACY_VERIFICATION.md).

## Required before public launch

- Release the app and set `appStoreUrl`.
- Domain: set `siteUrl`; confirm the host and its log retention in the privacy policy.
- Support email (site and app).
- Legal owner name; formal legal and privacy sign-off. `legalApproved` is `true` on the owner's word that the pages were reviewed; `effectiveDate` is 18 December 2026.
- Terms: whether Apple’s standard licence is enough.
- Firebase console: confirm event data retention is set to 14 months (the policy says so).
- Confirm the product name (the iOS project calls "Reset" a working name) and trademark availability.
- Qualified medical review of the 90-day program and exercises. Translations other than English are not native-speaker reviewed; the FAQ says so and the owner confirmed it.
- Create the monthly, yearly and lifetime products in App Store Connect, test them in sandbox.
- Test the widget and Quick log shortcut on a physical iPhone; the site mentions them.
- Decide on countries. The site names no country.
- Retake `public/images/screens/` from the release build (see `src/shots.mjs`) and draw a wide social image.
- Check that the App Store privacy answers match the policy.

## Feature and flow screens

Features and How it works show real captures with numbered pins (`pins` in `src/pages/features.mjs` and `how-it-works.mjs`: `[x%, y%, title, text]`, measured on the screenshot). `public/images/screens/watch-today.jpg` is the real watch app, captured 18 December 2026 from a Debug watchOS simulator build with `-watch-sample`. `public/images/widgets/` holds real Home Screen widget captures (Today and Quick log small, medium and large, Craving help small) and a Lock Screen strip (Quick log, Craving help, Today), each in light and dark, taken on an iOS simulator from a signed Debug build with `-uitest-widgetdata`. The Widgets feature shows them through `widgetGallery()` in `src/pages/features.mjs`. Re-capture them if the widgets are redesigned. Only one Apple Watch screen is captured; the watch copy beyond it (tap a product to log one use, free craving button) is confirmed from the watch source, not from a screenshot.
