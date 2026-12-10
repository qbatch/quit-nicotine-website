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
| `showScreenshots` | Off while the app design is changing: no captures are shown or shipped. Turn on only after retaking them from the shipping build |
| `appStoreUrl` | Every "Coming soon" label becomes a "Download on the App Store" link. Apple's official badge may be used instead, following Apple's marketing guidelines |
| `siteUrl` | Canonical URLs, absolute Open Graph URLs, `sitemap.xml` and its robots.txt line |
| `supportEmail` | Shown on Support and in the privacy policy. Set `AppLinks.supportEmail` in the iOS app to the same address |
| `legalName` | Copyright line and privacy policy |
| `effectiveDate`, `lastUpdated` | Privacy policy dates |
| `legalApproved` | Removes the draft notices and `noindex` from Privacy and Terms. Remove every `placeholder` span first |
| `guidedExercisesAvailable`, `supportResourcesAvailable`, `programAvailable` | Switch wording once reviewed content ships in a Release build |
| `priceUSD` | Planned US price |

After flipping a switch, read every page: some copy and the screenshots also need updating. Wording that assumes no release is also in `src/pages/faq.mjs` and `src/layout.mjs`.

## App screenshots

Originals: `assets-source/app-screenshots/` (1206×2622, iPhone 17 Pro simulator, iOS 26.5). Web copies: `public/images/app-screenshots/`.

They were captured on 2026-12-04 from the iOS repository's working tree (branch `06-sprout-redesign-pakistan`, head `d6e40cb`) using a **temporary copy**, so the app repository was not changed. The copy differed in three ways:

1. `scripts/bundle_content.py` dropped unreviewed content in Debug too, so screens match what a Release build ships.
2. A Debug-only launch argument seeded made-up records through the app's own commands.
3. A temporary UI test walked the screens in both appearances.

The interface itself was not edited. Every record shown is synthetic. The store listing screenshots already in the iOS repository were not used because they predate the current design.

To update: capture new 1206×2622 PNGs named `<name>-light.png` and `<name>-dark.png`, put them in `assets-source/app-screenshots/`, then run:

```bash
scripts/optimize-screenshots.sh
```

```bash
swift scripts/make-promo-images.swift
```

`assets-source/app-store-promo/` holds draft App Store images (1320×2868). They have not been submitted; check Apple's current specification and the claims in each caption first.

## Privacy policy

Written from the iOS source; the terms page relies on Apple’s standard licence. Evidence and limits are in [docs/PRIVACY_VERIFICATION.md](docs/PRIVACY_VERIFICATION.md).

## Required before public launch

- Release the app and set `appStoreUrl`.
- Domain: set `siteUrl`; confirm the host and its log retention in the privacy policy.
- Support email (site and app).
- Legal owner name; privacy policy effective date; legal and privacy review.
- Terms: legal review, including whether Apple’s standard licence is enough. Then set `legalApproved` and `effectiveDate`.
- Confirm the product name (the iOS project calls "Reset" a working name) and trademark availability.
- Qualified content review in the iOS project. Until then there are no guided exercises, support contacts or paid program, and an App Store submission has known review risks (`store/app-store.md` in the iOS repository).
- Create the US $24.99 non-consumable in App Store Connect and test it in sandbox.
- Test the widget and Quick log shortcut on a physical iPhone; the site mentions them.
- Decide on countries. The site mentions only a planned United States release.
- Retake screenshots from the release build, redraw `public/images/brand/og.png`, then set `showScreenshots`.
- Check that the App Store privacy answers match the policy.
