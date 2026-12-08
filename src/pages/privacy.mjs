// Verified against the iOS source on 2026-12-08 (see docs/PRIVACY_VERIFICATION.md).
// Re-check whenever the app changes how it handles data.
import config from '../../site.config.mjs';
import { pageHero, draftNotice } from '../components.mjs';

const owner = config.legalName ?? '<span class="placeholder">[Owner legal name — to be added before publication]</span>';
const contact = config.supportEmail
  ? `<a href="mailto:${config.supportEmail}">${config.supportEmail}</a>`
  : '<span class="placeholder">[Privacy contact address — to be added before publication]</span>';

const SECTIONS = [
  ['introduction', 'Introduction', `<p>This policy explains how the Reset iPhone app and this website handle information. Reset is provided by ${owner}.</p>
<p>In short: your Reset records stay on your iPhone. The app has no account and no server of its own, and includes no advertising, analytics or tracking code.</p>`],
  ['information', 'Information the app handles', `<p>You choose what to enter. Depending on what you use, Reset stores:</p>
<ul><li>Setup details: confirmation that you are 18 or older, country, currency, language and region setting, time zone and an optional motivation note.</li>
<li>Your plan: products and units, quit date or daily targets, and optional typical daily use and spending.</li>
<li>Log entries: product, time, amount and optional cost.</li>
<li>Optional product details you type: brand, size, strength, price and how full it is.</li>
<li>An optional savings goal, purchases you say you skipped and your quit-date checklist.</li>
<li>Check-ins: whether a day was use-free, spending confirmation, and optional mood, urge, trigger and note.</li>
<li>Craving sessions, slips, action plans and program progress.</li>
<li>Settings such as appearance, the quick log item and the reminder time.</li></ul>
<p>Some of this is sensitive information about nicotine use. Reset does not ask for your name, email address or phone number.</p>`],
  ['storage', 'Storage on your device', `<p>Records are kept in the app’s private storage on your iPhone, shared only with Reset’s own widget. The app requests iOS file protection for them and excludes them from device backups. Deleting the app or losing the phone loses them.</p>
<p>The appearance setting, the reminder time and a short, neutral widget status message are stored in iOS preferences.</p>`],
  ['use', 'How information is used', '<p>Your entries are used on your iPhone to show your plan, progress, history, charts and savings estimates, and to run the features you open. They are not used for advertising or profiling.</p>'],
  ['sharing', 'Data sharing', `<p>We do not receive your records, so we do not sell or share them. The app contains no third-party software libraries.</p>
<p>Information leaves the app only through actions you take:</p>
<ul><li><strong>Export.</strong> You can send a copy using the iOS share sheet. Whatever you share is then handled by the destination you pick.</li>
<li><strong>Progress card and craving message.</strong> “Share my progress” creates an image with a day or check-in count and no product name. “Message someone you trust” prepares a message saying you are having a craving. Each goes only where you send it.</li>
<li><strong>Success stories.</strong> These links open communities on Reddit in your browser or the Reddit app, only when you tap them. Reset adds none of your records. Reddit applies its own privacy policy.</li>
<li><strong>Support links.</strong> Tapping a call, message or website link opens Phone, Messages or your browser. Reset adds none of your records. The provider you contact applies its own practices.</li>
<li><strong>Copy.</strong> If you copy a number or address, it goes to the iOS clipboard.</li></ul>`],
  ['apple', 'Apple and App Store purchases', `<p>Downloads and any in-app purchase are handled by Apple under <a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple’s privacy policy</a>. Reset uses Apple’s StoreKit to load the price, make or restore a purchase and check whether it is active. We do not receive your payment card details.</p>
<p>Apple may provide app developers with sales information and, depending on your iPhone’s settings, crash and usage diagnostics. This comes from Apple; Reset adds no reporting tool of its own.</p>`],
  ['permissions', 'Notifications and permissions', '<p>Reset can send one daily check-in reminder. It is off unless you turn it on in Profile (the gear on Home), and iOS then asks you to allow notifications. The reminder is scheduled on your iPhone and reads “Time for your daily check-in.” Turning it off or erasing your records cancels it. Reset asks for no access to location, contacts, camera, microphone, photos or health data. You may add Reset’s widgets or assign its “Quick log” shortcut. The quick log widget and shortcut record entries on your device; the craving widget only opens craving help.</p>'],
  ['control', 'Export and deletion', `<p>Tap the gear on Home and open “Privacy, export and erase”. “Export my records” creates a readable JSON file; purchases and receipts are not included. “Erase all records” removes your plan, entries and saved text from the iPhone after you confirm. It does not remove copies you exported, your appearance setting, or your Apple purchase history.</p>
<p>Because we do not hold your records, we cannot retrieve, correct or delete them for you.</p>`],
  ['security', 'Data security', '<p>Reset relies on the protections built into iOS, including file protection tied to your device passcode. No method of storage is completely secure. Use a passcode and take care with exported files.</p>'],
  ['website', 'This website', `<p>This website sets no cookies and uses no analytics, advertising or third-party scripts. If you choose a Light or Dark appearance, that single preference is saved in your browser’s local storage; choosing System removes it. The company hosting the site may keep standard server logs, such as IP addresses. <span class="placeholder">[Hosting provider and its log retention — to be confirmed before publication]</span></p>
${config.supportEmail ? '<p>If you email us, we receive your address and whatever you write, and use it to reply.</p>' : ''}`],
  ['children', 'Children and the adult audience', '<p>Reset is for adults aged 18 or older. Setup asks you to confirm this. If someone says they are under 18, no plan is created and nothing about them is saved.</p>'],
  ['changes', 'Changes to this policy', '<p>If how Reset handles information changes, we will update this page and the dates below.</p>'],
  ['contact', 'Contact', `<p>Questions about this policy: ${contact}</p>`],
];

export default {
  path: '/privacy-policy/',
  title: 'Privacy Policy — Reset',
  description: 'How the Reset iPhone app and website handle information: records stay on your iPhone, with no account, ads or analytics.',
  noindex: !config.legalApproved,
  body: `
${pageHero('Legal', 'Privacy Policy', 'Plain language about what stays on your iPhone and what does not.')}
<div class="wrap legal">
<aside class="toc"><nav aria-label="Policy sections"><h2>Contents</h2><ol>${SECTIONS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav></aside>
<article class="prose">
${draftNotice('policy')}
<p class="dates">Effective date: ${config.effectiveDate ?? '<span class="placeholder">[Set at publication]</span>'}<br>Last updated: ${config.lastUpdated}</p>
${SECTIONS.map(([id, t, html], i) => `<section id="${id}"><h2>${i + 1}. ${t}</h2>${html}</section>`).join('')}
</article>
</div>
`,
};
