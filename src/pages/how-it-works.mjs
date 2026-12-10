import config from '../../site.config.mjs';
import { pageHero, phone, finalCta, cravingVisual, artCard } from '../components.mjs';

const pair = (a, b) => `<div class="pair">${phone(a)}${phone(b, { cls: 'phone-low' })}</div>`;

const STEPS = [
  ['Set your goal', 'Confirm you are 18 or older and pick your country. Choose what you use, then decide whether to quit completely or cut down.', pair('welcome', 'setup')],
  ['Shape your plan', 'Pick a quit date or daily targets. Typical daily use, spending and your reason are optional.', phone('plan')],
  ['Track your progress', 'Record each use in a tap, check in once a day and watch your own records build up.', pair('checkin', 'progress')],
  ['Get through cravings', `Open craving help whenever you need a moment: a timer, a short game or a message to someone you trust.${config.guidedExercisesAvailable ? '' : ' Guided exercises will follow content review.'}`, cravingVisual()],
  ['Slip, learn and continue', 'If you slip, record it, keep what you have built and carry on from there. The optional paid program adds a short debrief and a saved action plan.',
    artCard('flag', 'After a slip', ['Record it', 'Keep your history', 'Go back to your plan'])],
];

export default {
  path: '/how-it-works/',
  title: 'How It Works — Reset Nicotine',
  description: 'The quit journey in Reset: set a goal, shape a plan, track progress, get through cravings and recover after a slip.',
  body: `
${pageHero('How it works', 'Five short steps', 'Set up once, then use as much or as little as helps.')}
<ol class="journey wrap">
${STEPS.map(([title, text, media], i) => `<li class="journey-step">
<div class="journey-copy reveal"><p class="journey-number">${i + 1}</p><h2>${title}</h2><p class="lede">${text}</p></div>
<div class="journey-media reveal">${media}</div>
</li>`).join('')}
</ol>
${finalCta()}
`,
};
