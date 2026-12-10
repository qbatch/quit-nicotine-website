// Written from the iOS source on 2026-12-10 (see docs/PRIVACY_VERIFICATION.md).
// Re-check whenever the app changes how it handles data.
import config from '../../site.config.mjs';
import { pageHero, draftNotice, icon } from '../components.mjs';

const provider = config.legalName ? ` Reset is provided by ${config.legalName}.` : '';
const contact = config.supportEmail
  ? `<p>Questions about this policy or your privacy: <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.</p>`
  : '<p>Reset has not been released yet. A privacy contact address will be published here before the app is available.</p>';

const SECTIONS = [
  ['introduction', 'Introduction', `<p>This policy explains how the Reset Nicotine app (“Reset”), its widgets and Apple Watch app, and this website handle information.${provider}</p>
<p>In short: what you record stays on your own devices. The app has no account and no server of its own, and includes no advertising, analytics or tracking code.</p>`],
  ['collect', 'Information we collect', `<p>The developer of Reset does not receive the records you make in the app. Two limited exceptions sit outside the app: Apple may give developers sales information and, depending on your iPhone’s settings, crash and usage diagnostics${config.supportEmail ? ', and if you email us we receive your address and message' : ''}.</p>`],
  ['stored', 'Information stored on your device', `<p>You choose what to enter. Depending on what you use, Reset stores:</p>
<ul><li>Setup details: confirmation that you are 18 or older, country, currency, language and region setting, time zone and an optional note about your reason.</li>
<li>Your plan: products and units, quit date or daily targets, and optional typical daily use and spending.</li>
<li>Log entries: product, time, amount and optional cost.</li>
<li>Optional product details you type: brand, size, strength, price and how full it is.</li>
<li>Check-ins: whether a day was use-free, spending confirmation, and optional mood, urge, trigger and note.</li>
<li>Craving sessions, slips, action plans and program progress.</li>
<li>A savings goal, purchases you say you skipped and your quit-date checklist.</li>
<li>Settings such as appearance, app lock, the quick log item and the reminder time.</li></ul>
<p>Much of this is sensitive information about nicotine use and may relate to your health. Please treat your phone, and any file you export, accordingly.</p>`],
  ['not-collected', 'Information Reset does not collect', `<p>Reset does not ask for your name, email address or phone number. It does not access your location, contacts, camera, microphone, photo library or Apple Health data. It contains no third-party software libraries, advertising identifiers or tracking.</p>`],
  ['use', 'How information is used', '<p>Your entries are processed on your devices to show your plan, progress, history, charts and savings estimates, and to run the features you open. They are not used for advertising or profiling.</p>'],
  ['storage', 'Local storage and processing', `<p>Records are kept in the app’s private storage on your iPhone, shared with Reset’s own widgets and controls. The app requests iOS file protection for them and excludes them from device backups.</p>
<p>Preferences such as appearance, reminder time and app lock, and a short neutral widget status message, are stored in iOS preferences.</p>
<p><strong>Apple Watch.</strong> If you use the watch app, your iPhone and your paired Apple Watch exchange product names and units, today’s counts and limits, the time shown on the clock, and the entries and craving timers you make on the watch. Notes, reasons and money are not sent. The watch keeps this on the watch, excluded from backup. Entries made while the two are apart wait there until the iPhone confirms them.</p>
<p><strong>Lock Screen.</strong> A timed craving session can show a countdown on your Lock Screen without mentioning nicotine. Widgets do not show product names, counts or history.</p>`],
  ['purchases', 'Purchases and payment processing', `<p>Downloads and any in-app purchase are handled by Apple under <a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple’s privacy policy</a>. Reset uses Apple’s StoreKit to load the price, make or restore a purchase and check whether it is active. The developer does not receive your payment card details.</p>`],
  ['sharing', 'Sharing and third-party services', `<p>We do not sell your records, and do not receive them to share. Information leaves your devices only through actions you take:</p>
<ul><li><strong>Export.</strong> You can send a copy using the iOS share sheet. The destination you pick then handles it.</li>
<li><strong>Progress card and craving message.</strong> You can share an image with a day or check-in count and no product name, or a short message saying you are having a craving. Each goes only where you send it.</li>
<li><strong>Success stories.</strong> These links open communities on Reddit, only when you tap them. Reset adds none of your records. Reddit’s own privacy policy applies.</li>
<li><strong>Support links.</strong> Tapping a call, message or website link opens Phone, Messages or your browser. Reset adds none of your records. The provider you contact applies its own practices.</li>
<li><strong>Copy.</strong> If you copy a number or address, it goes to the iOS clipboard.</li></ul>`],
  ['permissions', 'Notifications and permissions', '<p>Reset can send one daily check-in reminder. It is off unless you turn it on, and iOS then asks you to allow notifications. It is scheduled on your iPhone and reads “Time for your daily check-in.”</p><p>An optional app lock uses Face ID, Touch ID or your passcode. Apple performs the check and Reset receives only whether it succeeded. Widgets, Control Center and the watch can still record while the app is locked.</p>'],
  ['security', 'Data security', '<p>Reset relies on the protections built into iOS and watchOS, including file protection tied to your device passcode. No method of storage is completely secure. Use a passcode, and take care with exported files, which are readable by anyone who has them.</p>'],
  ['retention', 'Data retention and deletion', `<p>Records stay on your devices until you delete them. Deleting the app removes its records from that device, and because they are not in device backups, they cannot be recovered unless you exported a copy. Restoring from an export replaces the records on the iPhone.</p>
<p>The app’s privacy and data screen can erase all records after you confirm. This also turns off the reminder and app lock. It does not remove copies you exported, your appearance setting or your Apple purchase history. Open the watch app near your iPhone afterwards so it updates, or delete the watch app.</p>
<p>Because we do not hold your records, we cannot retrieve, correct or delete them for you.</p>`],
  ['website', 'This website', `<p>This website sets no cookies and uses no analytics, advertising or third-party scripts. If you choose a Light or Dark appearance, that preference is saved in your browser’s local storage; choosing System removes it.</p>
<p>The site is hosted on GitHub Pages. GitHub logs visitors’ IP addresses for security purposes; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub’s privacy statement</a>.</p>`],
  ['children', 'Children’s privacy', '<p>Reset is for adults aged 18 or older and is not directed to children. If someone says in the app that they are under 18, no plan is created and nothing about them is saved.</p>'],
  ['changes', 'Changes to this policy', '<p>If how Reset handles information changes, we will update this page and the date above.</p>'],
  ['contact', 'Contact', contact],
];

export default {
  path: '/privacy-policy/',
  title: 'Privacy Policy — Reset Nicotine',
  description: 'How the Reset iPhone app, Apple Watch app and website handle information: records stay on your devices, with no account, ads or analytics.',
  noindex: !config.legalApproved,
  body: `
${pageHero('Legal', 'Privacy Policy', 'Plain language about what stays on your devices and what does not.')}
<ul class="wrap facts">${[['account', 'No account'], ['phone', 'Records stay on your devices'], ['tracking', 'No ads, analytics or tracking']].map(([i, t]) => `<li><span class="chip-icon">${icon(i)}</span>${t}</li>`).join('')}</ul>
<div class="wrap legal">
<aside class="toc"><nav aria-label="Policy sections"><h2>Contents</h2><ol>${SECTIONS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav></aside>
<article class="prose">
${draftNotice('policy')}
<p class="dates">${config.effectiveDate ? `Effective date: ${config.effectiveDate}<br>` : ''}Last updated: ${config.lastUpdated}</p>
${SECTIONS.map(([id, t, html], i) => `<section id="${id}"><h2>${i + 1}. ${t}</h2>${html}</section>`).join('')}
</article>
</div>
`,
};
