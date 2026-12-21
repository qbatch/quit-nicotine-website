import config from '../../site.config.mjs';
import { pageHero, faqList, button } from '../components.mjs';

export const START_FAQ = [
  ['What is Reset?', '<p>Reset Nicotine, shown as “Reset” on your iPhone, helps adults work towards quitting or cutting down on nicotine, with a personal plan, quick logging, progress tracking and craving help.</p>'],
  ['Who is Reset designed for?', '<p>Adults aged 18 or older who vape, use nicotine pouches, or smoke cigarettes or sheesha. Reset gives no medical advice, diagnosis or treatment.</p>'],
  ['Can I choose to cut down instead of quit?', '<p>Yes. Choose Cut Down with daily limits, or Quit Completely with a quit date. You can change your plan later; changes apply from today and your records are kept.</p>'],
  ['Do I have to enter how much I use?', '<p>Yes, your usual amount for each product is needed to set targets. Price, size and strength are optional.</p>'],
  ['Which languages does Reset support?', '<p>English, French, German, Spanish, Italian, Portuguese, Russian, Dutch, Chinese (Simplified and Traditional), Tagalog, Vietnamese, Arabic, Haitian Creole, Korean and Japanese. You can choose the language in Settings. Translations other than English were not reviewed by native speakers.</p>'],
  ['Where do I get Reset?', config.appStoreUrl ? `<p>On the <a href="${config.appStoreUrl}" rel="noopener">App Store</a>, for iPhone with iOS 17 or later.</p>` : '<p>Reset is an iPhone app for iOS 17 or later, from the App Store.</p>'],
];

export const USE_FAQ = [
  ['How do I log nicotine use?', '<p>Tap the log button and choose the product. You can edit or delete an entry later.</p>'],
  ['What happens if I go over my target?', '<p>The entry is saved and History marks it as over your daily target. Nothing is erased, and you carry on with your plan.</p>'],
  ['How does craving help work?', '<p>Open craving help from Today and start a two-minute timer. Breathe at a slow pace or play a short game while it runs, then log the craving if you like. It is free.</p>'],
  ['What is the 90-day program?', '<p>A Reset Pro feature: a short activity each day, weekly check-ins, a visual roadmap, badges and cards. It starts when you tap Start and is separate from your quit or cut-down plan. It is education, not medical treatment.</p>'],
  ['Does Reset work with Apple Watch?', '<p>Yes, with watchOS 10 or later. The watch app is part of Reset Pro; craving help on the watch stays free. Set up your plan on the iPhone first.</p>'],
  ['Can I use Reset offline?', '<p>Yes. Planning, logging, craving help, history and export work without a connection. Buying or restoring a purchase, and opening a website link, need one.</p>'],
];

export const PRIVACY_FAQ = [
  ['Does Reset require an account?', '<p>No. There is no sign-up or sign-in.</p>'],
  ['Does Reset upload my personal records?', '<p>No. Your records stay on your devices. A copy leaves them only if you export or share it. Optional usage data does not include your records.</p>'],
  ['Does Reset use analytics?', '<p>Only if you agree. It is off until you say yes when you tap Get started. When on, Google Analytics processes the screens you open, taps on the main buttons, how far you get through setup, whether you see the paid plans and what happens at a purchase or restore (a completed purchase includes its price and currency), a few settings choices, and simple facts that an action happened, such as a log being added or a check-in saved, with no details. Nothing you do on the watch or in a widget is counted. It also gets an app identifier, device and system details and your approximate country. Which product you logged, amounts, times, costs, nicotine figures, notes, cravings, triggers, moods and check-in answers are never sent. Turn it off in Settings, Privacy. There are no ads and no tracking across apps.</p>'],
  ['Where is my data stored?', '<p>On your iPhone. If you use the Apple Watch app, your own watch keeps a small copy of what it shows. Records are excluded from device backups.</p>'],
  ['Can I export and restore my data?', '<p>Yes. In the app’s Settings, export your records as a readable JSON file. You can restore from it when you set Reset up again.</p>'],
  ['How do I delete my data?', '<p>In Settings, choose to delete your data and confirm. This cannot be undone. Copies you exported are not affected.</p>'],
];

export const PRICING_FAQ = [
  ['Which features are free?', '<p>Your plan, logging, History, Progress, savings, check-ins, craving help, export, restore and deletion.</p>'],
  ['What does Reset Pro add?', `<p>The 90-day program, the Insights tab, widgets and the Apple Watch app.</p>`],
  ['How can I buy Reset Pro?', `<p>As a monthly or yearly subscription, or as a one-time lifetime purchase. The app shows the price and terms from the App Store before you buy.</p>`],
  ['How do I cancel a subscription?', '<p>In your Apple Account’s subscription settings, or with “Manage subscription” in the app. Cancel at least 24 hours before the period ends to avoid renewal. Deleting the app does not cancel it.</p>'],
  ['How do I restore a purchase?', `<p>Choose “Restore purchases” in the app while connected and signed in with the Apple Account that bought it. This restores the purchase, not your records.</p>`],
];

const GROUPS = [['getting-started', 'Getting started', START_FAQ], ['using', 'Using Reset', USE_FAQ], ['privacy', 'Privacy', PRIVACY_FAQ], ['pricing', 'Pricing', PRICING_FAQ]];

export default {
  path: '/faq/',
  title: 'FAQ — Reset Nicotine',
  description: 'Answers about getting started with Reset, using it offline and with Apple Watch, privacy, export and deletion, and pricing.',
  body: `
${pageHero('FAQ', 'Questions, answered plainly', 'What Reset does, what it costs and where your data lives.')}
<nav class="wrap chips" aria-label="Question categories"><ul>${GROUPS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ul></nav>
${GROUPS.map(([id, title, items]) => `<section class="section compact" id="${id}"><div class="wrap narrow"><h2>${title}</h2>${faqList(items)}</div></section>`).join('')}
<section class="section tint"><div class="wrap center-text"><h2>Need more help?</h2><p class="lede">The support page has troubleshooting and purchase guidance.</p><div class="actions center">${button('/support/', 'Go to Support')}</div></div></section>
`,
};
