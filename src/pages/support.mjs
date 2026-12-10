import config from '../../site.config.mjs';
import { pageHero, faqList, button, icon } from '../components.mjs';

const contact = config.supportEmail
  ? `<p class="lede">Email <a href="mailto:${config.supportEmail}">${config.supportEmail}</a> with your question, your iPhone model and your iOS version.</p><p>Please do not include health details you would rather keep private.</p>`
  : '<p class="lede">Reset has not been released yet. A support email address will be published here before the app is available.</p><p>There is no contact form on this site.</p>';

const TOPICS = [
  ['general', 'Using the app', [
    ['What do I need to run Reset?', '<p>An iPhone with iOS 17 or later. The optional watch app needs watchOS 10 or later.</p>'],
    ['Can I change how Reset looks?', '<p>Yes. In Settings, choose the System, Light or Dark appearance.</p>'],
    ['How do I change my goal?', '<p>Open your plan and edit your goals. Changes start the next day, and earlier goals are kept.</p>'],
    ['Can I add products after setup?', '<p>Yes. Tracking starts the day you add one. Removing a product is not offered.</p>'],
    ['I logged something by mistake', '<p>Undo your last entry, or open your history and edit or delete it.</p>'],
    ['How do I turn on a reminder?', '<p>In Settings, open reminders and switch on the daily check-in reminder. It is off until you do.</p>'],
  ]],
  ['purchases', 'Purchases and payments', [
    ['Can I buy the Reset Program now?', config.programAvailable ? '<p>Yes, inside the app.</p>' : '<p>No. It is not on sale yet.</p>'],
    ['How is payment handled?', '<p>Through your Apple Account, by Apple. This website sells nothing and the app’s developer does not receive your card details.</p>'],
    ['How do I restore a purchase?', '<p>In Settings, choose “Restore purchases” while connected, signed in with the Apple Account that bought it.</p>'],
    ['How do I ask for a refund?', '<p>Apple decides refunds. Sign in at <a href="https://reportaproblem.apple.com/" rel="noopener">reportaproblem.apple.com</a> and select the purchase. A refunded purchase removes paid features only; free tools and your records stay.</p>'],
    ['My purchase says “pending”', '<p>It is waiting for approval, for example through Ask to Buy. Nothing unlocks until it is approved.</p>'],
  ]],
  ['trouble', 'Troubleshooting', [
    ['A widget asks me to open Reset', '<p>Set up your plan first, then choose a quick log item in Settings.</p>'],
    ['A widget cannot record while my iPhone is locked', '<p>Unlock the iPhone and try again. Your records are protected while it is locked.</p>'],
    ['My Apple Watch shows old numbers or a waiting entry', '<p>Open Reset on both devices while they are near each other. Entries wait on the watch until the iPhone confirms them.</p>'],
    ['Why do my savings show no amount?', '<p>Savings need a daily spend and at least one completed day with confirmed spending. Missing spending is not counted as zero.</p>'],
    ['Why is a day not counted as use-free?', '<p>A day counts only after you confirm it and no use is logged that day.</p>'],
    ['The app says progress is unavailable', '<p>Check that your iPhone’s date and time are correct.</p>'],
    ['A price does not load', '<p>Check your connection and try again.</p>'],
    ['Reminders do not arrive', '<p>Check that notifications are allowed for Reset in the iPhone’s Settings.</p>'],
  ]],
  ['data', 'Privacy and your data', [
    ['How do I export my records?', '<p>In Settings, open the privacy and data screen and export your records.</p>'],
    ['How do I move to a new iPhone?', '<p>Records are not part of device backups. Export them on the old iPhone, then restore from that file on the new one. The file is readable, so keep it somewhere safe.</p>'],
    ['How do I delete everything?', '<p>In Settings, open the privacy and data screen and erase all records. This cannot be undone.</p>'],
  ]],
];

const CARDS = [
  ['general', 'phone', 'Using the app', 'Goals, products, entries and reminders'],
  ['purchases', 'card', 'Purchases', 'Payment, restore and refunds'],
  ['trouble', 'tool', 'Troubleshooting', 'Widgets, watch, savings and prices'],
  ['data', 'file', 'Your data', 'Export, move and delete'],
];

export default {
  path: '/support/',
  title: 'Support — Reset Nicotine',
  description: 'Help with Reset: using the app, purchases and refunds, widgets and Apple Watch, troubleshooting, and exporting or deleting your data.',
  body: `
${pageHero('Support', 'We’re here to help.', 'Answers for the most common tasks and problems.')}
<div class="wrap narrow"><aside class="callout"><h2>In immediate danger?</h2><p>Reset is not an emergency or live support service. Contact your local emergency number.</p></aside></div>
<nav class="wrap" aria-label="Support topics"><ul class="cards cards-4">${CARDS.map(([id, i, t, d]) => `<li><a class="card" href="#${id}"><span class="chip-icon">${icon(i)}</span><strong>${t}</strong><span>${d}</span></a></li>`).join('')}</ul></nav>
${TOPICS.map(([id, title, items]) => `<section class="section compact" id="${id}"><div class="wrap narrow"><h2>${title}</h2>${faqList(items)}</div></section>`).join('')}
<section class="section tint" id="contact"><div class="wrap narrow center-text"><h2>Contact</h2>${contact}<div class="actions center">${button('/faq/', 'Read the FAQ')}${button('/privacy-policy/', 'Privacy Policy')}${button('/terms/', 'Terms of Use')}</div></div></section>
`,
};
