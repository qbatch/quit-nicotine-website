import config from '../../site.config.mjs';
import { pageHero, faqList, button } from '../components.mjs';

const unsold = config.programAvailable ? '' : ' The paid program is not on sale yet.';

export const START_FAQ = [
  ['What is Reset?', '<p>Reset Nicotine, shown as “Reset” on your iPhone, helps adults work towards quitting or cutting down on nicotine, with a personal plan, quick logging, progress tracking and craving support.</p>'],
  ['Who is Reset designed for?', '<p>Adults aged 18 or older who vape, use pods or nicotine pouches, or smoke cigarettes or sheesha. Reset gives no medical advice, diagnosis or treatment.</p>'],
  ['Can I choose to cut down instead of quit?', '<p>Yes. Set a daily target for each product, or choose a quit date. You can change this later; changes start the next day.</p>'],
  ['Do I have to enter my spending or usage amount?', '<p>No. Typical daily use and spending are optional. Savings estimates need a daily spend, so they stay unavailable without one.</p>'],
  ['Is Reset available now?', config.appStoreUrl ? `<p>Yes, on the <a href="${config.appStoreUrl}" rel="noopener">App Store</a>.</p>` : '<p>Not yet. The first release is planned for iPhone (iOS 17 or later) in the United States, in English. No date has been announced.</p>'],
];

export const USE_FAQ = [
  ['How do I log nicotine use?', '<p>Tap the log button for the product you used. You can undo it, or add an earlier entry with its time, amount and cost. Widgets, a shortcut and the Apple Watch app can log too.</p>'],
  ['What happens when I record a slip?', '<p>The entry is saved and marked as a slip. Your history stays, including earlier confirmed days and your best run.</p>'],
  ['How does craving support work?', `<p>Open craving help and start a five-minute timer or a session without one, then rate it if you like. There are also short games and a ready-made message to someone you trust. It is free.${config.guidedExercisesAvailable ? '' : ' Guided breathing, grounding and distraction exercises are not available yet; they are waiting for content review.'}</p>`],
  ['Does Reset work with Apple Watch?', '<p>Yes, with watchOS 10 or later. You can log a use, run a five-minute craving timer, and see the time since your quit date or last use and today’s counts. Set up your plan on the iPhone first.</p>'],
  ['Can I use Reset offline?', '<p>Yes. Planning, logging, craving support, history and export work without a connection. Buying or restoring a purchase, and opening a website link, need one.</p>'],
];

export const PRIVACY_FAQ = [
  ['Does Reset require an account?', '<p>No. There is no sign-up or sign-in.</p>'],
  ['Does Reset upload my personal records?', '<p>No. The app has no server to send them to, and includes no analytics or advertising code. A copy leaves your devices only if you export or share it.</p>'],
  ['Where is my data stored?', '<p>On your iPhone. If you use the Apple Watch app, your own watch keeps a small copy of what it shows. Records are excluded from device backups.</p>'],
  ['Can I export and restore my data?', '<p>Yes. In the app’s Settings, open the privacy and data screen to export a readable JSON file. Restoring from that file replaces the records on the iPhone, after you confirm.</p>'],
  ['How do I delete my data?', '<p>On the same screen, choose to erase all records and confirm. This cannot be undone. Copies you exported are not affected.</p>'],
];

export const PRICING_FAQ = [
  ['Which features are free?', '<p>Your plan, logging, history, charts, savings estimates, check-ins, craving support, slip recording, widgets, the watch app, support information, export, restore and deletion.</p>'],
  ['What does the one-time purchase unlock?', `<p>The Reset Program: the 90-day guided program, trigger summaries, and the slip debrief with action plans.${unsold}</p>`],
  ['Is Reset a subscription?', `<p>No. The Reset Program is a single purchase with a planned US price of $${config.priceUSD}. Nothing renews.</p>`],
  ['How do I restore a purchase?', `<p>In the app’s Settings, choose “Restore purchases” while connected, signed in with the Apple Account that bought it. This restores the purchase, not your records.${unsold}</p>`],
  ['Is the purchase shared with my family?', '<p>Family Sharing is not planned for this purchase.</p>'],
];

const GROUPS = [['getting-started', 'Getting started', START_FAQ], ['using', 'Using Reset', USE_FAQ], ['privacy', 'Privacy', PRIVACY_FAQ], ['pricing', 'Pricing', PRICING_FAQ]];

export default {
  path: '/faq/',
  title: 'FAQ — Reset Nicotine',
  description: 'Answers about getting started with Reset, using it offline and with Apple Watch, privacy, export and deletion, and pricing.',
  body: `
${pageHero('FAQ', 'Questions, answered plainly', 'What Reset does, what is still being prepared, and where your data lives.')}
<nav class="wrap chips" aria-label="Question categories"><ul>${GROUPS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
${GROUPS.map(([id, title, items]) => `<section class="section compact" id="${id}"><div class="wrap narrow"><h2>${title}</h2>${faqList(items)}</div></section>`).join('')}
<section class="section tint"><div class="wrap center-text"><h2>Need more help?</h2><p class="lede">The support page has troubleshooting and purchase guidance.</p><div class="actions center">${button('/support/', 'Go to Support')}</div></div></section>
`,
};
