import config from '../../site.config.mjs';
import { pageHero, faqList, button, icon } from '../components.mjs';

const contact = config.supportEmail
  ? `<p class="lede">Email <a href="mailto:${config.supportEmail}">${config.supportEmail}</a> with your question, your iPhone model and your iOS version.</p><p>Please do not include health details you would rather keep private.</p>`
  : '';

const TOPICS = [
  ['general', 'Using the app', [
    ['What do I need to run Reset?', '<p>An iPhone with iOS 17 or later. The optional watch app needs watchOS 10 or later.</p>'],
    ['Can I change how Reset looks?', '<p>Yes. In Settings, choose the System, Light or Dark appearance.</p>'],
    ['Can I change the language?', '<p>Yes. In Settings, open Language, or follow your iPhone’s language.</p>'],
    ['How do I change my plan or limits?', '<p>Open My Plan from the plan label on Today. Changes apply from today and earlier records are kept.</p>'],
    ['Can I add products after setup?', '<p>Yes, in Settings under your products.</p>'],
    ['I logged something by mistake', '<p>Open History and edit or delete the entry.</p>'],
    ['How do I turn on a reminder?', '<p>In Settings, turn on the daily reminder. It is off until you do.</p>'],
  ]],
  ['purchases', 'Purchases and payments', [
    ['How do I get Reset Pro?', '<p>Inside the app, as a monthly or yearly subscription or a one-time lifetime purchase. The App Store shows the price before you buy.</p>'],
    ['How is payment handled?', '<p>Through your Apple Account, by Apple. This website sells nothing and the app’s developer does not receive your card details.</p>'],
    ['How do I cancel a subscription?', '<p>Open your Apple Account’s subscription settings, or choose “Manage subscription” in the app. Deleting the app does not cancel it.</p>'],
    ['How do I restore a purchase?', '<p>Choose “Restore purchases” in the app while connected and signed in with the Apple Account that bought it.</p>'],
    ['How do I ask for a refund?', '<p>Apple decides refunds. Sign in at <a href="https://reportaproblem.apple.com/" rel="noopener">reportaproblem.apple.com</a> and select the purchase. A refunded purchase removes Pro features only; free tools and your records stay.</p>'],
    ['My purchase says “waiting for approval”', '<p>It needs approval, for example through Ask to Buy. Pro turns on when it is approved.</p>'],
  ]],
  ['trouble', 'Troubleshooting', [
    ['A widget is locked', '<p>Widgets are part of Reset Pro. Craving help stays free.</p>'],
    ['A widget asks me to open Reset', '<p>Set up your plan first, then choose your quick log products in Settings.</p>'],
    ['A widget cannot record while my iPhone is locked', '<p>Unlock the iPhone and try again. Your records are protected while it is locked.</p>'],
    ['My Apple Watch shows old numbers or a waiting entry', '<p>Open Reset on both devices while they are near each other. Entries wait on the watch until the iPhone confirms them.</p>'],
    ['Why do my savings show no amount?', '<p>Savings need your prices and confirmed days. Missing spending is not counted as zero.</p>'],
    ['Why is a day not counted as nicotine-free?', '<p>A day counts only after you confirm it and no use is logged that day.</p>'],
    ['Reminders do not arrive', '<p>Check that notifications are allowed for Reset in the iPhone’s Settings.</p>'],
  ]],
  ['data', 'Privacy and your data', [
    ['How do I export my records?', '<p>In Settings, choose Export and save the file.</p>'],
    ['How do I move to a new iPhone?', '<p>Records are not part of device backups. Export them on the old iPhone, then restore from that file when you set Reset up on the new one. The file is readable, so keep it somewhere safe.</p>'],
    ['How do I stop sharing usage data?', '<p>Turn off Share usage data in Settings, Privacy.</p>'],
    ['How do I delete everything?', '<p>In Settings, choose to delete your data and confirm. This cannot be undone.</p>'],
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
<section class="section tint" id="contact"><div class="wrap narrow center-text"><h2>${config.supportEmail ? 'Contact' : 'More help'}</h2>${contact}<div class="actions center">${button('/faq/', 'Read the FAQ')}${button('/privacy-policy/', 'Privacy Policy')}${button('/terms/', 'Terms and Conditions')}</div></div></section>
`,
};
