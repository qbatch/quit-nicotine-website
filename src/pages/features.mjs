import config from '../../site.config.mjs';
import { pageHero, featureRow, finalCta, freeTag, paidTag, artCard, watchShot, widgetShot } from '../components.mjs';

const FEATURES = [
  { id: 'today', title: 'Your day at a glance', short: 'Today', shot: 'today', tags: freeTag(),
    text: 'Open Reset and see where you are today, then act in one tap.',
    pins: [[50, 29.5, 'Today by product', 'Each product against its own limit, with the time since your last log.'], [50, 48, 'Use and spending', 'The numbers for today, kept simple.'], [50, 71, 'Check in and log', 'A one-minute daily check-in, a quick craving note and your History.'], [87, 83, 'Craving help', 'The SOS button is always on Today.']],
    points: [] },
  { id: 'plan', title: 'Quit completely or cut down', short: 'Plan', shot: 'plan', pins: [[50, 19, 'Your plan', 'Cut Down or Quit Completely, with what to stay under today.'], [77, 47, 'Edit daily limits', 'Change a limit whenever you need to. Earlier records are kept.'], [50, 60, 'Limits by product', 'Each product against its own daily limit.'], [50, 75, 'Timeline', 'Dates and weekly steps for your plan.']], tags: freeTag(),
    text: 'Choose what you use: vaping, nicotine pouches, cigarettes or sheesha. Then pick the plan that fits.',
    points: ['Quit Completely with a quit date, or Cut Down with daily limits', 'Step limits down week by week', 'Change your plan whenever you need to; your records are kept'] },
  { id: 'logging', title: 'Log in a tap', short: 'Logging', shot: 'log', pins: [[50, 71, 'Pick a product', 'Tap the product you used. Edit or delete the entry later.'], [50, 81, 'Add a product', 'Add another product without leaving the menu.'], [50, 90.6, 'The middle button', 'Always in the tab bar, one tap from any tab.']], tags: freeTag(),
    text: 'One button in the middle of the tab bar opens your products.',
    points: ['Edit or delete an entry later', 'Today shows each product against its own limit', 'Over a limit? History marks it, and nothing is erased', 'Optional brand, size, strength and price from your own package'] },
  { id: 'progress', title: 'Progress you can see', short: 'Progress', shot: 'progress', pins: [[50, 17, 'Your numbers', 'Program day, check-ins and days logged.'], [50, 42, 'Start the 90-day program', 'A Reset Pro feature with its own clock, separate from your plan.']], tags: freeTag(),
    text: 'Milestones, confirmed days and your recent activity in one place.',
    points: ['A day counts as nicotine-free only when you confirm it', 'History by day, with a summary for each', 'Daily check-ins with optional mood, urge and trigger notes', 'An optional daily reminder with neutral wording'] },
  { id: 'savings', title: 'Savings Jar', short: 'Savings', shot: 'savings', pins: [[50, 30, 'The Savings Jar', 'What you have not spent, worked out from your own entries and prices.'], [50, 58, 'Pick a period', '7 days, 14 days, 30 days or overall.'], [50, 70, 'Saved each week', 'A weekly chart of your estimated savings.']], tags: freeTag(),
    text: 'Add your prices and Reset estimates what you have not spent.',
    points: ['Set a savings goal', 'Estimates come from your own entries, not promises'] },
  { id: 'cravings', title: 'Craving help', short: 'Cravings', shot: 'sos', pins: [[50, 28, 'A calm start', '“This will pass”, with nothing else on screen.'], [50, 53, 'Two-minute timer', 'Breathe or play a short game while the urge fades.'], [50, 61, 'Log this craving', 'Note how strong it was and what set it off.']], tags: freeTag(),
    text: 'A two-minute timer with something calm to do while the urge passes.',
    points: ['Slow breathing and other short exercises', 'Short games and a calm screen', 'Log the craving afterwards if you like', 'No purchase screen, account or connection', 'Reset does not provide live or clinical support'] },
  { id: 'data', title: 'Your records, your control', short: 'Your data', art: artCard('lock', 'Your records', ['Kept on your iPhone', 'Export and restore', 'Optional app lock', 'Delete everything']), tags: freeTag(),
    text: 'Records stay on your iPhone, with no account.',
    points: ['Export a readable file, and restore from it', 'Optional app lock with Face ID, Touch ID or passcode', 'Light, Dark or System appearance', 'Links to outside Reddit communities, opened only when you tap them'] },
];

const PAID = [
  { id: 'program', title: '90-day program', short: 'Program', tags: paidTag(), art: artCard('flag', 'Day by day', ['A short activity each day', 'Weekly check-ins', 'Roadmap, badges and cards']),
    text: 'Daily support alongside your plan, starting on the day you tap Start.',
    points: ['Missed days stay open', 'Share an achievement card if you choose; it holds no nicotine figures', 'Education, not medical treatment'] },
  { id: 'insights', title: 'Insights', short: 'Insights', shot: 'insights', pins: [[50, 18.5, 'At a glance', 'Logs in 7 days, compared with last week, and cravings.'], [50, 44, 'Day by day', 'What you used, by product, over 7, 14, 30 days or overall.'], [50, 69, 'What sets it off', 'Tag a trigger when you log a craving or check in.']], tags: paidTag(),
    text: 'Look back at what you have logged.',
    points: ['Use day by day', 'What sets it off, how your days felt and your hardest window', 'Counts of your own entries, not a diagnosis'] },
  { id: 'widgets', title: 'Widgets', short: 'Widgets', tags: paidTag(),
    text: 'Your day, quick logging and craving help from the Home Screen and Lock Screen, without opening the app.',
    points: ['Counts stay hidden until you turn them on in Reset’s settings', 'Craving help from the Lock Screen stays free'] },
  { id: 'watch', title: 'Apple Watch', short: 'Watch', tags: paidTag(), art: watchShot('Reset on Apple Watch showing Vape, Cigarettes, Pouches and Sheesha against their daily limits'),
    text: 'Reset on Apple Watch, with watchOS 10 or later.',
    points: ['Each product against its daily limit, with over-limit use highlighted', 'Log a use from your wrist', 'Craving help on the watch stays free'] },
];


const WIDGETS = [
  { cls: 's', img: ['today-small', 'Reset Today widget, small, listing Vape, Cigarettes, Pouches and Sheesha against their daily limits', 492, 492], title: 'Today, small', text: 'Your plan and every product against its daily limit. Tap it to open Today.' },
  { cls: 's', img: ['quicklog-small', 'Reset Quick log widget, small, with Vape, Cigarettes and Pouches against their limits', 492, 492], title: 'Quick log, small', text: 'A short summary of your quick-log products. Tap it to open Today.' },
  { cls: 's', img: ['craving-small', 'Reset Craving help widget, small, with a lifebuoy and the words Craving help', 492, 492], title: 'Craving help', text: 'One tap to open craving help.' },
  { cls: 'm', img: ['today-medium', 'Reset Today widget, medium, with a count for today, the time since the last use and each product against its limit', 1046, 492], title: 'Today, medium', text: 'A count for today, the time since your last use, and each product’s amount against its limit.' },
  { cls: 'm', img: ['quicklog-medium', 'Reset Quick log widget, medium, with a round log button for each product and a craving help button', 1049, 493], title: 'Quick log, medium', text: 'A round button for each product records one unit. The red button opens craving help.' },
  { cls: 'l', img: ['quicklog-large', 'Reset Quick log widget, large, with a round log button, name, amount and bar for each product', 1046, 1094], title: 'Quick log, large', text: 'The same, with room to read: a button, the amount against the limit and a bar for each product.' },
];
const widgetGallery = () => `<section class="section wsec" aria-labelledby="wg-title"><div class="wrap">
<div class="section-head center"><h3 id="wg-title">The widgets, as they look on an iPhone</h3>
<p class="lede">Captured from the real app with its sample records. Each one follows your Light or Dark appearance.</p></div>
<ul class="wgrid">${WIDGETS.map((w) => `<li class="wcard w-${w.cls}"><div class="wpane">${widgetShot(...w.img)}</div><h4>${w.title}</h4><p>${w.text}</p></li>`).join('')}
<li class="wcard w-lock"><div class="wpane">${widgetShot('lock-strip', 'Reset Lock Screen widgets: Log one, a craving help button and a count of 3 today', 1126, 320)}</div>
<h4>On the Lock Screen</h4><p>“Log one” records one use, the lifebuoy opens craving help, and the number shows how many you have logged today.</p></li>
<li class="wcard w-how"><h4>Add them in a minute</h4><ol><li>Touch and hold an empty spot on the Home Screen, then tap Edit and Add Widget.</li><li>Search for Reset and pick a widget and size.</li><li>For the Lock Screen, touch and hold it, tap Customize, then Add Widgets.</li></ol></li></ul>
</div></section>`;

export default {
  path: '/features/',
  title: 'Features — Reset Nicotine',
  description: 'Quit or cut-down plans, quick logging, progress, a Savings Jar and craving help. Reset Pro adds a 90-day program, Insights, widgets and Apple Watch.',
  body: `
${pageHero('Features', 'Every feature, shown on the real screen', 'Numbered points on each screen explain what you are looking at. Free tools come first; Reset Pro features are labelled.')}
<nav class="wrap chips" aria-label="Features on this page"><ul>${[...FEATURES, ...PAID].map((f) => `<li><a href="#${f.id}">${f.short}</a></li>`).join('')}</ul></nav>
${FEATURES.map((f, i) => featureRow({ ...f, flip: i % 2 === 1 })).join('')}
<div class="wrap intro"><div class="section-head center"><p class="eyebrow">Reset Pro</p><h2>More tools for the same plan</h2>
<p class="lede">Monthly, yearly or lifetime.</p></div></div>
${PAID.map((f, i) => featureRow({ ...f, flip: i % 2 === 1, level: 3 }) + (f.id === 'widgets' ? widgetGallery() : '')).join('')}
${finalCta()}
`,
};
