import config from '../../site.config.mjs';
import { pageHero, phone, finalCta } from '../components.mjs';

const pair = (a, b) => `<div class="pair">${phone(a)}${phone(b, { cls: 'phone-low' })}</div>`;

const STEPS = [
  ['Set up your goal', 'Confirm you are 18 or older. Pick your country and what you use, then quit completely or cut down.', phone('welcome')],
  ['Shape your plan', 'Enter your usual amount and choose a quit date or daily limits. Prices and reminders are optional.', phone('plan')],
  ['Log and check in', 'Record each use in a tap and check in once a day.', pair('today', 'log')],
  ['Get through cravings', 'Open craving help whenever you need a moment: a two-minute timer, slow breathing or a short game.', phone('sos')],
  ['See your progress', 'Milestones, the Savings Jar and, with Pro, the 90-day program and Insights. Over a limit? It is marked in History and you carry on.', pair('progress', 'savings')],
];

export default {
  path: '/how-it-works/',
  title: 'How It Works — Reset Nicotine',
  description: 'The quit journey in Reset: set a goal, shape a plan, log each day, get through cravings and see your progress.',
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
