// Written from the iOS source on 2026-12-10, updated 2026-12-17 (see docs/PRIVACY_VERIFICATION.md).
// Re-check whenever the app changes how it handles data.
import config from '../../site.config.mjs';
import { pageHero, draftNotice, icon } from '../components.mjs';

const provider = config.legalName ? ` Reset is provided by ${config.legalName}.` : '';
const retention = config.analyticsRetention ? `${config.analyticsRetention}` : 'a limited time';
const deletion = config.supportEmail ? ` To ask for deletion, contact <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.` : '';
const contact = config.supportEmail
  ? `<p>Questions about this policy or your privacy: <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.</p>`
  : '';

const SECTIONS = [
  ['introduction', 'Introduction', `<p>This policy explains how the Reset Nicotine app (“Reset”), its widgets and Apple Watch app, and this website handle information.${provider}</p>
<p>In short: what you record stays on your own devices. The app has no account, no server of its own, no advertising and no tracking across apps. If you agree, it shares app usage with Google Analytics; this is off until you agree.</p>`],
  ['collect', 'Information we collect', `<p>The developer of Reset does not receive the records you make in the app. If you agree to share usage data, Google processes it for the developer, as described below. Two other limited exceptions sit outside the app: Apple may give developers sales information and, depending on your iPhone’s settings, crash and usage diagnostics${config.supportEmail ? ', and if you email us we receive your address and message' : ''}.</p>`],
  ['usage', 'Usage data, only if you agree', `<p>When you tap Get started, Reset asks whether to share anonymous app usage. Nothing is collected unless you agree, and declining changes nothing else in the app. If you agree, Google Analytics for Firebase (Google) processes it for us.</p>
<ul><li><strong>Sent by Reset:</strong> the names of the screens you open; taps on the app’s main buttons and tabs; which setup step you reach, go back from or finish; when the paid plans are shown, which plan you select and where you opened them from; and the outcome of a purchase or restore (cancelled, pending, failed, restored or completed). For a completed purchase it sends the product identifier, the price and the currency of that transaction. It also sends the new value of a few settings (language, appearance, reminder on or off, app lock on or off) and that you opened the export or delete-my-data option, without the contents and not whether you went through with it. Finally it sends that an action happened, with nothing about it: a log was added or removed, craving help was opened or an exercise timer finished, a check-in was saved, a slip was recorded, or a programme day was started, completed or a programme card was shared or saved. Three fixed labels are also attached to your usage: your app language, whether Pro is on and whether setup is finished.</li>
<li><strong>Collected automatically by Google’s software:</strong> first open, sessions and time spent, app and system updates, App Store purchase and subscription events (product, price, currency), a random app-instance identifier, device model, system version, app version, language, and approximate location (such as country) derived from your IP address. Its installation component also records basic diagnostic information about the app and device.</li>
<li><strong>Never sent:</strong> which product you logged, how much, when or what it cost; nicotine figures, spending or savings; quit dates or streaks; craving intensity, triggers or mood; which exercise you used; check-in or programme answers; notes or reasons; the contents of an export; transaction or receipt identifiers; or any name, email or account identifier.</li>
<li><strong>Why:</strong> to understand which parts of the app are used and to improve it. Not for advertising, profiling or tracking across other apps. No advertising identifier is collected.</li>
<li><strong>Turning it off:</strong> turn off Share usage data in Settings, Privacy, at any time. Collection stops, data waiting to be sent is discarded and the identifier is reset. Deleting your data in the app does the same, and the app asks again.</li>
<li><strong>Retention and deletion:</strong> Google keeps event and user-level data for ${retention}, then deletes it. Turning sharing off does not delete what was already received.${deletion}</li>
<li><strong>Processing:</strong> Google may process this data outside your country. See <a href="https://firebase.google.com/support/privacy" rel="noopener">Privacy and security in Firebase</a>.</li></ul>
<p>The watch app and widgets send no usage data, and entries you make on the watch or with a widget are not counted.</p>`],
  ['stored', 'Information stored on your device', `<p>You choose what to enter. Depending on what you use, Reset stores:</p>
<ul><li>Setup details: confirmation that you are 18 or older, country, currency, language choice, time zone and an optional note about your reason.</li>
<li>Your plan: products and units, usual daily use, quit date or daily limits, and optional spending.</li>
<li>Log entries: product, time, amount and optional cost, including which entries went over a target.</li>
<li>Optional product details you type: brand, size, strength, price and how full it is.</li>
<li>Check-ins: whether a day was use-free, spending confirmation, and optional mood, urge, trigger and note.</li>
<li>Craving sessions, action plans, program answers, notes, progress and badges.</li>
<li>A savings goal and purchases you say you skipped.</li>
<li>Settings such as appearance, app lock, the quick log item and the reminder time.</li></ul>
<p>Much of this is sensitive information about nicotine use and may relate to your health. Please treat your phone, and any file you export, accordingly.</p>`],
  ['not-collected', 'Information Reset does not collect', `<p>Reset does not ask for your name, email address or phone number. It does not use your device’s location services or access your contacts, camera, microphone or Apple Health data, and cannot read your photo library. It uses no advertising identifier and does not track you across other apps. If you agree to share usage data, approximate location is derived from your IP address.</p>`],
  ['use', 'How information is used', '<p>Your entries are processed on your devices to show your plan, progress, history, charts and savings estimates, and to run the features you open. They are not used for advertising or profiling, and are not included in usage data.</p>'],
  ['storage', 'Local storage and processing', `<p>Records are kept in the app’s private storage on your iPhone, shared with Reset’s own widgets and controls. The app requests iOS file protection for them and excludes them from device backups.</p>
<p>Preferences such as appearance, reminder time and app lock, and a short neutral widget status message, are stored in iOS preferences.</p>
<p><strong>Apple Watch.</strong> If you use the watch app, your iPhone and your paired Apple Watch exchange product names and units, today’s counts and limits, the time shown on the clock, and the entries and craving timers you make on the watch. Notes, reasons and money are not sent. The watch keeps this on the watch, excluded from backup. Entries made while the two are apart wait there until the iPhone confirms them.</p>
<p><strong>Lock Screen.</strong> A timed craving session can show a countdown on your Lock Screen without mentioning nicotine. Widgets hide product names and counts unless you turn them on.</p>`],
  ['purchases', 'Purchases and payment processing', `<p>Downloads and any in-app purchase are handled by Apple under <a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple’s privacy policy</a>. Reset uses Apple’s StoreKit to load prices, make or restore a purchase or subscription and check whether it is active. The developer does not receive your payment card details.</p>`],
  ['sharing', 'Sharing and third-party services', `<p>We do not sell your records, and do not receive them to share. Information leaves your devices only through actions and choices you make:</p>
<ul><li><strong>Usage data.</strong> Sent to Google Analytics only if you agree. See “Usage data, only if you agree”.</li>
<li><strong>Export.</strong> You can send a copy using the iOS share sheet. The destination you pick then handles it.</li>
<li><strong>Cards and messages.</strong> You can share a progress or achievement card, or a short line about your Savings Jar. Each goes only where you send it. “Save Image” asks for permission to add to Photos only.</li>
<li><strong>Success stories.</strong> These links open communities on Reddit, only when you tap them. Reset adds none of your records. Reddit’s own privacy policy applies.</li>
</ul>`],
  ['permissions', 'Notifications and permissions', '<p>Reset can send a daily check-in reminder, and a reminder for the 90-day program. Each is off unless you turn it on, and iOS then asks you to allow notifications. They are scheduled on your iPhone.</p><p>An optional app lock uses Face ID, Touch ID or your passcode. Apple performs the check and Reset receives only whether it succeeded. Widgets, Control Center and the watch can still record while the app is locked.</p>'],
  ['security', 'Data security', '<p>Reset relies on the protections built into iOS and watchOS, including file protection tied to your device passcode. No method of storage is completely secure. Use a passcode, and take care with exported files, which are readable by anyone who has them.</p>'],
  ['retention', 'Data retention and deletion', `<p>Records stay on your devices until you delete them. Deleting the app removes its records from that device, and because they are not in device backups, they cannot be recovered unless you exported a copy. You can restore from an export when you set Reset up again.</p>
<p>You can delete all records in Settings after you confirm. This also turns off the reminder and app lock. It also forgets your usage-sharing choice and resets the analytics identifier. It does not remove usage data Google already received, copies you exported, your appearance setting or your Apple purchase history. Open the watch app near your iPhone afterwards so it updates, or delete the watch app.</p>
<p>Because we do not hold your records, we cannot retrieve, correct or delete them for you.</p>`],
  ['website', 'This website', `<p>This website sets no cookies and uses no analytics, advertising or third-party scripts. If you choose a Light or Dark appearance, that preference is saved in your browser’s local storage; choosing System removes it.</p>
<p>The site is hosted on GitHub Pages. GitHub logs visitors’ IP addresses for security purposes; see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub’s privacy statement</a>.</p>`],
  ['children', 'Children’s privacy', '<p>Reset is for adults aged 18 or older and is not directed to children. If someone says in the app that they are under 18, no plan is created and nothing about them is saved.</p>'],
  ['changes', 'Changes to this policy', '<p>If how Reset handles information changes, we will update this page and the date above.</p>'],
  ...(config.supportEmail ? [['contact', 'Contact', contact]] : []),
];

export default {
  path: '/privacy-policy/',
  title: 'Privacy Policy — Reset Nicotine',
  description: 'How the Reset iPhone app, Apple Watch app and website handle information: records stay on your devices, with no account or ads, and optional usage analytics.',
  noindex: !config.legalApproved,
  body: `
${pageHero('Legal', 'Privacy Policy', 'Plain language about what stays on your devices and what does not.')}
<ul class="wrap facts">${[['account', 'No account'], ['phone', 'Records stay on your devices'], ['tracking', 'No ads or cross-app tracking']].map(([i, t]) => `<li><span class="chip-icon">${icon(i)}</span>${t}</li>`).join('')}</ul>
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
