import config from '../../site.config.mjs';
import { pageHero, phone, finalCta } from '../components.mjs';

const STEPS = [
  ['Set your goal', 'Confirm you are 18 or older and pick your country. Choose what you use, then decide whether to quit completely or cut down.', ['setup-products', 'setup-goal']],
  ['Shape your plan', 'Pick a quit date or daily targets. Typical daily use, spending and your reason are optional.', ['setup-typical-day', 'plan']],
  ['Track your progress', 'Record each use in a tap, check in once a day and watch your own records build up.', ['today-cutdown', 'insights']],
  ['Get through cravings', `Open craving help whenever you need a moment: a timer, a short game or a message to someone you trust.${config.guidedExercisesAvailable ? '' : ' Guided exercises will follow content review.'}`, ['craving-help', 'craving-timer']],
  ['Slip, learn and continue', 'If you slip, record it, keep what you have built and carry on from there. The optional paid program adds a short debrief and a saved action plan.', ['slip-record', 'history']],
];

export default {
  path: '/how-it-works/',
  title: 'How It Works — Reset Nicotine',
  description: 'The quit journey in Reset: set a goal, shape a plan, track progress, get through cravings and recover after a slip.',
  body: `
${pageHero('How it works', 'Five short steps', 'Set up once, then use as much or as little as helps.')}
<ol class="journey wrap">
${STEPS.map(([title, text, images], i) => `<li class="journey-step${config.showScreenshots ? '' : ' journey-solo'}">
<div class="journey-copy reveal"><p class="journey-number">Step ${i + 1}</p><h2>${title}</h2><p class="lede">${text}</p></div>
${config.showScreenshots ? `<div class="journey-media reveal"><div class="pair">${phone(images[0])}${phone(images[1], { cls: 'phone-low' })}</div></div>` : ''}
</li>`).join('')}
</ol>
${finalCta()}
`,
};
