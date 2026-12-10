import config from '../../site.config.mjs';
import { pageHero, featureRow, finalCta, freeTag, paidTag, artCard, cravingVisual } from '../components.mjs';

const FEATURES = [
  { id: 'plan', title: 'A personal quit or cut-down plan', short: 'Plan', shot: 'plan', tags: freeTag(),
    text: 'Choose what you use: vaping, pods, nicotine pouches, cigarettes or sheesha. Then set a quit date or a daily target for each.',
    points: ['A step-down plan with weekly targets that fall to zero over 2, 4, 8 or 12 weeks', 'Goal changes start the next day, and earlier goals are kept', 'Add products later', 'Finish a journey when you are ready, and resume it if you want to'] },
  { id: 'logging', title: 'Quick nicotine logging', short: 'Logging', shot: 'log', tags: freeTag(),
    text: 'Record a use in a tap, and undo or correct it.',
    points: ['Add or edit earlier entries with time, amount and cost', 'Optional brand, size, strength and price from your own package, with an estimate of what is left', 'Log from a widget, Control Center (iOS 18 or later), a shortcut or Apple Watch', 'Widgets never show product names, counts or history'] },
  { id: 'history', title: 'Progress and history', short: 'Progress', shot: 'progress', tags: freeTag(),
    text: 'Follow time since your quit date or your last logged use, and confirmed use-free days.',
    points: ['A day counts as use-free only when you confirm it', 'Calendar, time-of-day and daily charts, with table views', 'Milestones from your own check-ins, use-free days and craving sessions', 'Share a progress card if you choose; it names no product'] },
  { id: 'savings', title: 'Savings estimates', short: 'Savings', art: artCard('card', 'Savings', ['Your usual daily spend', 'What you record', 'An estimate of the difference']), tags: freeTag(),
    text: 'If you add your usual daily spend, Reset estimates the difference between it and what you record.',
    points: ['Counts completed days with confirmed spending', 'Set a savings goal', 'Projections from your own spending: estimates, not promises'] },
  { id: 'check-ins', title: 'Daily check-ins', short: 'Check-ins', shot: 'checkin', tags: freeTag(),
    text: 'A quick note on the day: whether you used, what you spent and how it went.',
    points: ['Mood, urge, trigger and note are optional', 'Confirm yesterday in one tap', 'An optional daily reminder with neutral wording'] },
  { id: 'cravings', title: 'Craving support', short: 'Cravings', art: cravingVisual(), tags: freeTag(),
    text: 'Start a five-minute timer or an untimed session, then rate it if you like.',
    points: [config.guidedExercisesAvailable ? 'Breathing, grounding and distraction exercises' : 'Guided breathing, grounding and distraction exercises: in content review, not yet available',
      'Short games, a calm screen and a ready-made message to someone you trust', 'The timer can show a countdown on your Lock Screen', 'A craving widget and an Apple Watch timer',
      'No account, connection or purchase needed', 'Reset does not provide live or clinical support'] },
  { id: 'slips', title: 'Slip recording and recovery', short: 'Slips', art: artCard('flag', 'After a slip', ['The entry is marked as a slip', 'Confirmed days are kept', 'Your best run is kept']), tags: freeTag(),
    text: 'Record a new entry as a slip, or mark one you already logged. Your history stays.',
    points: ['Earlier confirmed days and your best run are kept', 'Go back to your plan straight away'] },
  { id: 'data', title: 'Your records, your control', short: 'Your data', art: artCard('lock', 'Your records', ['Kept on your iPhone', 'Export and restore', 'Optional app lock', 'Erase everything']), tags: freeTag(),
    text: 'Records stay on your iPhone, with no account.',
    points: ['Export a readable file, and restore from it', 'Optional app lock with Face ID, Touch ID or passcode', 'Erase all records', 'Links to outside Reddit communities, opened only when you tap them'] },
];

const PAID = [
  { id: 'insights', title: 'Trigger summaries', short: 'Triggers', tags: paidTag(), art: artCard('chart', 'Trigger summaries', ['Tagged cravings', 'Tagged slips', 'The last 30 days']),
    text: 'A summary of the triggers you have tagged on cravings and slips over the last 30 days.',
    points: ['Appears once at least five items are tagged', 'May note when one product goes down while another goes up', 'Counts of your own tags, not a diagnosis or proof of cause'] },
  { id: 'debrief', title: 'Slip debrief', short: 'Debrief', tags: paidTag(), art: artCard('check', 'If … then I will …', ['The trigger', 'What was happening', 'What you will try next']),
    text: 'An optional reflection after a slip: the trigger, what was happening and what you will try next time.',
    points: ['Your saved action plans are kept in your plan', 'Recording the slip itself is always free'] },
  { id: 'program', title: '90-day guided program', short: 'Program', tags: paidTag(), art: artCard('flag', 'Day by day', ['90 days, one at a time', 'One free 30-day extension after a slip']),
    text: 'A program that opens one day at a time, with one free 30-day extension if you record a slip during the 90 days.',
    points: [config.programAvailable ? 'Included in the one-time purchase' : 'The program content is still waiting for review, so it cannot be bought or started yet'] },
];

export default {
  path: '/features/',
  title: 'Features — Reset Nicotine',
  description: 'Quit or cut-down plans, quick logging, progress, savings estimates, check-ins, craving support and slip recovery. See what is free and what is paid.',
  body: `
${pageHero('Features', 'Everything has a clear job', 'Free tools for planning, tracking and getting through a craving. Paid extras are labelled, and nothing is presented as ready before it is.')}
<nav class="wrap chips" aria-label="Features on this page"><ul>${[...FEATURES, ...PAID].map((f) => `<li><a href="#${f.id}">${f.short}</a></li>`).join('')}</ul></nav>
${FEATURES.map((f, i) => featureRow({ ...f, flip: i % 2 === 1 })).join('')}
<div class="wrap intro"><div class="section-head center"><p class="eyebrow">Reset Program</p><h2>One purchase, when it is ready</h2>
<p class="lede">US $${config.priceUSD}, once. No subscription.${config.programAvailable ? '' : ' These features are built into the app but are not on sale yet. The cards below are illustrations, not app screens.'}</p></div></div>
${PAID.map((f, i) => featureRow({ ...f, flip: i % 2 === 1, level: 3 })).join('')}
${finalCta()}
`,
};
