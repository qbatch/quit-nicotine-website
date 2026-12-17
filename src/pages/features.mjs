import config from '../../site.config.mjs';
import { pageHero, featureRow, finalCta, freeTag, paidTag, artCard } from '../components.mjs';

const FEATURES = [
  { id: 'plan', title: 'Quit completely or cut down', short: 'Plan', shot: 'plan', tags: freeTag(),
    text: 'Choose what you use: vaping, nicotine pouches, cigarettes or sheesha. Then pick the plan that fits.',
    points: ['Quit Completely with a quit date, or Cut Down with daily limits', 'Step limits down week by week', 'Change your plan whenever you need to; your records are kept'] },
  { id: 'logging', title: 'Log in a tap', short: 'Logging', shot: 'log', tags: freeTag(),
    text: 'One button in the middle of the tab bar opens your products.',
    points: ['Edit or delete an entry later', 'Today shows each product against its own limit', 'Over a limit? History marks it, and nothing is erased', 'Optional brand, size, strength and price from your own package'] },
  { id: 'progress', title: 'Progress you can see', short: 'Progress', shot: 'progress', tags: freeTag(),
    text: 'Milestones, confirmed days and your recent activity in one place.',
    points: ['A day counts as nicotine-free only when you confirm it', 'History by day, with a summary for each', 'Daily check-ins with optional mood, urge and trigger notes', 'An optional daily reminder with neutral wording'] },
  { id: 'savings', title: 'Savings Jar', short: 'Savings', shot: 'savings', tags: freeTag(),
    text: 'Add your prices and Reset estimates what you have not spent.',
    points: ['Set a savings goal', 'Estimates come from your own entries, not promises'] },
  { id: 'cravings', title: 'Craving help', short: 'Cravings', shot: 'sos', tags: freeTag(),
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
  { id: 'insights', title: 'Insights', short: 'Insights', shot: 'insights', tags: paidTag(),
    text: 'Look back at what you have logged.',
    points: ['Use day by day', 'What sets it off, how your days felt and your hardest window', 'Counts of your own entries, not a diagnosis'] },
  { id: 'widgets', title: 'Widgets', short: 'Widgets', tags: paidTag(), art: artCard('widget', 'Without opening the app', ['Home Screen widgets', 'Lock Screen widgets', 'Counts stay hidden unless you turn them on']),
    text: 'Your day and quick logging from the Home Screen.',
    points: ['Craving help from the Lock Screen stays free'] },
  { id: 'watch', title: 'Apple Watch', short: 'Watch', tags: paidTag(), art: artCard('watch', 'On your wrist', ['Log a use', 'See today’s amounts', 'Craving help']),
    text: 'Reset on Apple Watch, with watchOS 10 or later.',
    points: ['Craving help on the watch stays free'] },
];

export default {
  path: '/features/',
  title: 'Features — Reset Nicotine',
  description: 'Quit or cut-down plans, quick logging, progress, a Savings Jar and craving help. Reset Pro adds a 90-day program, Insights, widgets and Apple Watch.',
  body: `
${pageHero('Features', 'Everything has a clear job', 'Free tools for planning, tracking and getting through a craving. Reset Pro features are labelled.')}
<nav class="wrap chips" aria-label="Features on this page"><ul>${[...FEATURES, ...PAID].map((f) => `<li><a href="#${f.id}">${f.short}</a></li>`).join('')}</ul></nav>
${FEATURES.map((f, i) => featureRow({ ...f, flip: i % 2 === 1 })).join('')}
<div class="wrap intro"><div class="section-head center"><p class="eyebrow">Reset Pro</p><h2>More tools for the same plan</h2>
<p class="lede">Monthly, yearly or lifetime.${config.proOnSale ? '' : ' Not on sale yet.'}</p></div></div>
${PAID.map((f, i) => featureRow({ ...f, flip: i % 2 === 1, level: 3 })).join('')}
${finalCta()}
`,
};
