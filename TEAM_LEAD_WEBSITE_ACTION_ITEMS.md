# Website: decisions and information needed from the team lead

Everything else on the website is done. Each item below is filled in from `site.config.mjs`, and the site shows no placeholder until then.

| # | Item | Missing | Why and where used | Needed from team lead |
|---|------|---------|--------------------|-----------------------|
| 1 | Support email | `supportEmail` is empty | Shows the Contact section on Support, Terms and Privacy Policy. Without it the site has no contact route. The same address must go into the iOS app (`AppLinks.supportEmail`). | The official address. |
| 2 | Legal owner name | `legalName` is empty | Copyright line in the footer and the "provided by" sentence in Privacy and Terms. | The exact legal or business name. |
| 3 | App Store URL | `appStoreUrl` is empty | Replaces every "Coming soon to the App Store" button with a download link, and adds `installUrl` to the page data. | The final App Store link once the app is live. |
| 4 | Firebase retention setting | Console setting not confirmed. **Not verified by us.** | The website Privacy Policy says Google keeps event data for 14 months (your decision). The Firebase/Google Analytics console setting cannot be read from the code: the repo holds only `GoogleService-Info-Production.plist`, which has no retention value. The app repo's draft `store/privacy-policy.md` does not contradict the website, but still reads "[OWNER TO SET: 2 or 14 months]" (plus date, legal name and contact placeholders), so it must be filled with the same 14 months before it is used for App Store privacy answers. | Someone with console access confirms Event data retention is 14 months (Admin, Data collection and retention) and says so. If the console shows 2 months, the website text must change to 2 months. |
| 5 | Formal legal and compliance sign-off | Only an owner review is recorded | `legalApproved` is `true` (draft notice and `noindex` removed) on the owner's word. No lawyer has signed off. This also covers whether Apple's standard licence is enough for the Terms, and that the App Store privacy answers match the policy. | Confirm who approved, or request legal review. |
| 6 | Public domain | `siteUrl` is the GitHub Pages address | Canonical URLs, social previews and the sitemap use it. The Privacy Policy names GitHub Pages as host. | Keep GitHub Pages, or give the custom domain (the policy's website section then needs updating). |
| 7 | Reset Pro products | Not confirmed in App Store Connect | The site describes monthly, yearly and lifetime Pro with no price. | Confirm the three products exist and are approved. |
| 8 | Medical review of in-app content | Exercises and the 90-day program show 0 reviewed entries in the app's `content.json` | The site describes slow breathing, other short exercises and the 90-day program. Release builds omit unreviewed content, so the site may promise more than ships. | Qualified review, or confirmation of what ships in release. |


Checked 18 December 2026: items 1 to 3 are external facts; 4 needs console access; 5 is an approval; 6 is a hosting decision; 7 needs App Store Connect; 8 needs a qualified reviewer. None can be settled from the website code.
