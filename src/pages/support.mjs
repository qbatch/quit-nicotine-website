import config from '../../site.config.mjs';
import { pageHero, faqList, button } from '../components.mjs';

const contact = config.supportEmail
  ? `<p class="lede">Email <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.</p><p>Please do not include health details you would rather keep private.</p>`
  : `<p class="notice"><strong>A support email has not been published yet.</strong> It will appear here before Reset is released. There is no contact form on this site.</p>`;

const TOPICS = [
  ['general', 'General app questions', [
    ['Which iPhones can run Reset?', '<p>iPhones with iOS 17 or later.</p>'],
    ['Can I change how Reset looks?', '<p>Yes. Tap the gear on Home, then set Appearance to System, Light or Dark.</p>'],
  ]],
  ['setup', 'Setup and plan', [
    ['How do I set up a plan?', '<p>Confirm you are 18 or older, then answer five short questions. The questions about amount, spending and your reason are optional. Your draft is kept if you close the app part-way.</p>'],
    ['How do I change my goal?', '<p>Open the Plan tab and choose “Edit goals”. Changes start tomorrow, and earlier goals are kept.</p>'],
    ['Can I add products after setup?', '<p>Yes. Choose “Add a product” on the Log tab. Tracking starts that day. Removing a product is not offered.</p>'],
  ]],
  ['logging', 'Logging and history', [
    ['I logged something by mistake', '<p>Tap “Undo” in the confirmation, or open History and edit or delete the entry.</p>'],
    ['How do I turn on a reminder?', '<p>Tap the gear on Home and switch on “Daily check-in reminder”. It is off until you do.</p>'],
    ['Why do my savings say “Unavailable”?', '<p>Savings need a daily spend baseline and at least one completed day with confirmed spending in the chosen period. Missing spending is not counted as zero.</p>'],
    ['Why is a day not counted as use-free?', '<p>A day counts only after you confirm it in a check-in and no use is logged that day.</p>'],
  ]],
  ['cravings', 'Craving support', [
    ['Where is craving help?', '<p>The “Craving nicotine? Tap here” button is on every tab. While a session is running it reads “Return to craving”.</p>'],
    ['Where are the guided exercises and support contacts?', config.guidedExercisesAvailable && config.supportResourcesAvailable
      ? '<p>Both are in craving help.</p>'
      : '<p>They appear only after content review. Until then the app offers timed and untimed sessions.</p>'],
  ]],
  ['purchases', 'Purchases and restore', [
    ['Can I buy the paid program now?', config.programAvailable ? '<p>Yes, inside the app.</p>' : '<p>No. It is not on sale yet.</p>'],
    ['How do I restore a purchase?', '<p>Tap the gear on Home, then “About the program”, and tap “Restore purchases” while connected to the internet.</p>'],
    ['What about refunds?', '<p>Purchases are processed by Apple, and refund requests go to Apple. A refunded purchase removes paid features only; free tools stay.</p>'],
  ]],
  ['data', 'Export and deletion', [
    ['How do I export my records?', '<p>Tap the gear on Home, then “Privacy, export and erase”, then “Export my records”.</p>'],
    ['How do I delete everything?', '<p>Tap the gear on Home, then “Privacy, export and erase”, then “Erase all records”. This cannot be undone.</p>'],
    ['Can I move my records to a new iPhone?', '<p>No. Records are excluded from backups and there is no import.</p>'],
  ]],
  ['trouble', 'Common problems', [
    ['The widget says to open Reset', '<p>Set up your plan first, then choose a “Quick log item” in Profile (the gear on Home).</p>'],
    ['The app says progress is unavailable', '<p>Check that your iPhone’s date and time are correct.</p>'],
    ['A price does not load', '<p>Check your connection and try again.</p>'],
    ['A call, message or website link will not open', '<p>Use the Copy button next to it.</p>'],
  ]],
];

export default {
  path: '/support/',
  title: 'Support — Reset for iPhone',
  description: 'Help with setting up Reset, logging, craving support, restoring purchases, exporting and deleting data, and common problems.',
  body: `
${pageHero('Support', 'We’re here to help.', 'Short answers for the most common tasks.')}
<div class="wrap narrow"><aside class="callout"><h2>In immediate danger?</h2><p>Reset is not an emergency or live support service. Contact your local emergency number.</p></aside></div>
<nav class="wrap chips" aria-label="Support topics"><ul>${TOPICS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}<li><a href="#contact">Contact</a></li></ul></nav>
${TOPICS.map(([id, title, items]) => `<section class="section compact" id="${id}"><div class="wrap narrow"><h2>${title}</h2>${faqList(items)}</div></section>`).join('')}
<section class="section tint" id="contact"><div class="wrap narrow center-text"><h2>Contact</h2>${contact}<div class="actions center">${button('/faq/', 'Read the FAQ')}</div></div></section>
`,
};
