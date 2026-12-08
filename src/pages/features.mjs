import config from '../../site.config.mjs';
import { pageHero, featureRow, finalCta, freeTag, paidTag, sprout } from '../components.mjs';

const FEATURES = [
  { id: 'plan', title: 'A personal quit or cut-down plan', short: 'Plan', shot: 'plan', tags: freeTag(),
    text: 'Choose what you use, then set a quit date or a daily target for each product.',
    points: ['A step-down plan with weekly targets that fall to zero over 2, 4, 8 or 12 weeks', 'Goal changes start the next day, and earlier goals are kept', 'Mark a plan as graduated, and resume it if you want to'] },
  { id: 'logging', title: 'Simple nicotine logging', short: 'Logging', shot: 'today-toast', tags: freeTag(),
    text: 'Log from Home or the Log tab in a tap. Undo it, or add what it cost.',
    points: ['Add or edit earlier entries with time, amount and cost', 'Optional brand, size, strength and price from your own package, with an estimate of what is left', 'A Home or Lock Screen widget and a “Quick log” shortcut', 'The widget never shows product names, counts or history'] },
  { id: 'history', title: 'Daily progress and history', short: 'History', shot: 'history', tags: freeTag(),
    text: 'Follow time since your quit date or your last logged use, and confirmed use-free days.',
    points: ['A day counts as use-free only when you confirm it', 'A four-week calendar, time-of-day chart and seven-day charts for each product', 'Milestones from your own check-ins and craving sessions', 'Share a progress card if you choose; it names no product'] },
  { id: 'savings', title: 'Savings estimates', short: 'Savings', shot: 'insights-money', tags: freeTag(),
    text: 'If you add your usual daily spend, Reset estimates the difference between it and what you record.',
    points: ['Counts completed days with confirmed spending', 'Choose the last 7 days, 30 days or all completed days', 'Set one savings goal and watch it fill', 'An estimate from your own numbers, not a promise'] },
  { id: 'check-ins', title: 'Daily check-ins', short: 'Check-ins', shot: 'check-in', tags: freeTag(),
    text: 'A quick note on today: whether you used, what you spent and how it went.',
    points: ['Mood, urge and trigger are optional', 'Confirm yesterday in one tap', 'An optional daily reminder, off until you turn it on'] },
  { id: 'cravings', title: 'Craving support', short: 'Cravings', shot: 'craving-timer', tags: freeTag(),
    text: 'Tap “Craving nicotine? Tap here” on any tab. Start a five-minute timer or an untimed session, then rate it if you like.',
    points: [config.guidedExercisesAvailable ? 'Breathing, grounding and distraction exercises' : 'Guided breathing, grounding and distraction exercises: in content review, not yet available',
      'Short games, a calm screen and a ready-made message to someone you trust', 'A widget that opens craving help',
      'No account, connection or purchase needed', 'Reset does not provide live or clinical support'] },
  { id: 'slips', title: 'Slip recording and recovery', short: 'Slips', shot: 'slip-record', tags: freeTag(),
    text: 'Record a new entry as a slip, or mark one you already logged. Your history stays.',
    points: ['Earlier confirmed days and your best run are kept', 'Go straight to your plan or back to Home'] },
];

const art = (title, lines) => `<div class="sketch" aria-hidden="true">${sprout('sprout sprout-lg')}<p>${title}</p>${lines.map((l) => `<span style="--w:${l}%"></span>`).join('')}</div>`;

const PAID = [
  { id: 'insights', title: 'Deeper insights', short: 'Insights', tags: paidTag(), art: art('Trigger summaries', [92, 70, 48, 30]),
    text: 'A summary of the triggers you have tagged on cravings and slips over the last 30 days.',
    points: ['Appears once at least five items are tagged', 'May note when one product goes down while another goes up', 'Counts of your own tags, not a diagnosis or proof of cause'] },
  { id: 'debrief', title: 'Slip debrief', short: 'Debrief', tags: paidTag(), art: art('If … then I will …', [88, 96, 60]),
    text: 'An optional reflection after a slip: the trigger, what was happening and what you will try next time.',
    points: ['Saved action plans appear in Plan', 'Recording the slip itself is always free'] },
  { id: 'program', title: 'Guided daily program', short: 'Program', tags: paidTag(), art: art('Day by day', [100, 100, 76, 76, 52]),
    text: 'A 90-day program that opens one day at a time, with a one-time 30-day extension if you record a slip during it.',
    points: [config.programAvailable ? 'Included in the one-time purchase' : 'The program content is still waiting for review, so it cannot be bought or started yet'] },
];

export default {
  path: '/features/',
  title: 'Features — Reset for iPhone',
  description: 'Plans, one-tap logging, history, savings estimates, daily check-ins, craving support and slip recovery. See what is free and what is paid in Reset.',
  body: `
${pageHero('Features', 'Everything has a clear job', 'Free tools for planning, tracking and getting through a craving. Paid extras are labelled, and nothing is presented as ready before it is.')}
<nav class="wrap chips" aria-label="Features on this page"><ul>${[...FEATURES, ...PAID].map((f) => `<li><a href="#${f.id}">${f.short}</a></li>`).join('')}</ul></nav>
${FEATURES.map((f, i) => featureRow({ ...f, flip: i % 2 === 1 })).join('')}
<div class="wrap intro"><div class="section-head center"><p class="eyebrow">Paid extras</p><h2>One purchase, when it is ready</h2>
<p class="lede">US $${config.priceUSD}, once. No subscription.${config.programAvailable ? '' : ' These features are built into the app but are not on sale yet. The illustrations below are not app screenshots.'}</p></div></div>
${PAID.map((f, i) => featureRow({ ...f, flip: i % 2 === 1, level: 3 })).join('')}
${finalCta()}
`,
};
