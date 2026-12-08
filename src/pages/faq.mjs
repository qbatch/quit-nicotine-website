import config from '../../site.config.mjs';
import { pageHero, faqList, button } from '../components.mjs';

const unsold = config.programAvailable ? '' : ' The paid program is not on sale yet.';

export const START_FAQ = [
  ['What is Reset?', '<p>Reset is an iPhone app that helps adults work towards quitting or cutting down on nicotine, with a personal plan, simple logging, progress tracking and craving support.</p>'],
  ['Who is Reset designed for?', '<p>Adults aged 18 or older who vape, use pods or nicotine pouches, or smoke cigarettes. Reset gives no medical advice, diagnosis or treatment.</p>'],
  ['Can I choose to cut down instead of quit?', '<p>Yes. Choose “Cut down” and set a daily target for each product, or choose “Quit completely” with a quit date. You can change this later; changes start the next day.</p>'],
  ['Do I have to enter my spending or usage amount?', '<p>No. Typical daily use and spending are optional. Savings estimates need a daily spend, so they stay unavailable without one.</p>'],
  ['Is Reset available now?', config.appStoreUrl ? `<p>Yes, on the <a href="${config.appStoreUrl}" rel="noopener">App Store</a>.</p>` : '<p>Not yet. The first release is planned for iPhone (iOS 17 or later) in the United States, in English. No date has been announced.</p>'],
];

export const USE_FAQ = [
  ['How do I log nicotine use?', '<p>Tap the plus button on Home, or use the Log tab. You can undo it or add a cost. For another amount or time, use the Log tab. There is also a widget and a “Quick log” shortcut.</p>'],
  ['What happens when I record a slip?', '<p>The entry is saved and marked as a slip. Your history stays, including earlier confirmed days and your best run. Only the affected time changes.</p>'],
  ['How does craving support work?', `<p>Tap “Craving nicotine? Tap here” on any tab. Start a five-minute timer or a session without one, then rate it if you like. There are also short games and a ready-made message to someone you trust. It is free.${config.guidedExercisesAvailable ? '' : ' Guided breathing, grounding and distraction exercises are not available yet; they are waiting for content review.'}</p>`],
  ['Can I use Reset offline?', '<p>Yes. Planning, logging, craving support, history and export work without a connection. Buying or restoring a purchase, and opening a website link, need one.</p>'],
  ['Where is my data stored?', '<p>On your iPhone. Records are excluded from device backups, so deleting the app or losing the phone loses them.</p>'],
];

export const PRIVACY_FAQ = [
  ['Does Reset require an account?', '<p>No. There is no sign-up or sign-in.</p>'],
  ['Does Reset upload my personal records?', '<p>No. The app has no server to send them to, and includes no analytics or advertising code. A copy leaves the app only if you export it and share it.</p>'],
  ['Can I export my data?', '<p>Yes. Tap the gear on Home, open “Privacy, export and erase” and choose “Export my records”. You get a readable JSON file. Reset cannot import it back.</p>'],
  ['How do I delete my data?', '<p>Tap the gear on Home, open “Privacy, export and erase”, choose “Erase all records” and confirm. This cannot be undone. Copies you exported are not affected.</p>'],
];

export const PRICING_FAQ = [
  ['Which features are free?', '<p>Your plan including step-down, logging, history, savings estimate and goal, milestones, daily check-ins, craving support, slip recording, support contacts, export and deletion.</p>'],
  ['What does the one-time purchase unlock?', `<p>Deeper insights (trigger summaries), the slip debrief and the guided daily program.${unsold}</p>`],
  ['Is Reset a subscription?', `<p>No. The paid features are a single purchase with a planned US price of $${config.priceUSD}. Nothing renews.</p>`],
  ['How do I restore a purchase?', `<p>Tap the gear on Home, then “About the program”, and tap “Restore purchases” while connected, signed in with the Apple Account that bought it. This restores the purchase, not your records.${unsold}</p>`],
  ['Is the purchase shared with my family?', '<p>Family Sharing is not planned for this purchase.</p>'],
];

const GROUPS = [['getting-started', 'Getting started', START_FAQ], ['using', 'Using Reset', USE_FAQ], ['privacy', 'Privacy', PRIVACY_FAQ], ['pricing', 'Pricing', PRICING_FAQ]];

export default {
  path: '/faq/',
  title: 'FAQ — Reset for iPhone',
  description: 'Answers about getting started with Reset, using it offline, privacy, export and deletion, and pricing.',
  body: `
${pageHero('FAQ', 'Questions, answered plainly', 'What Reset does today, what is still being prepared, and where your data lives.')}
<nav class="wrap chips" aria-label="Question categories"><ul>${GROUPS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
${GROUPS.map(([id, title, items]) => `<section class="section compact" id="${id}"><div class="wrap narrow"><h2>${title}</h2>${faqList(items)}</div></section>`).join('')}
<section class="section tint"><div class="wrap center-text"><h2>Need more help?</h2><p class="lede">The support page has step-by-step guidance.</p><div class="actions center">${button('/support/', 'Go to Support')}</div></div></section>
`,
};
