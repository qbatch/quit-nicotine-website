import config from '../../site.config.mjs';
import { pageHero, phone, finalCta } from '../components.mjs';

const STEPS = [
  ['Choose your goal', 'Confirm you are 18 or older and pick your country. Choose what you use, then decide whether to quit completely or cut down.', ['setup-products', 'setup-goal']],
  ['Create your plan', 'Setup asks five short questions: what you use, your goal, how much, what you spend and why. The last three are optional.', ['setup-typical-day', 'plan']],
  ['Track your progress', 'Log from Home in a tap, check in once a day and see your records come together in Progress.', ['today-cutdown', 'insights']],
  ['Get support', `The “Craving nicotine? Tap here” button is on every tab. Start a session or play a short game whenever you need a moment.${config.guidedExercisesAvailable ? '' : ' Guided exercises will follow content review.'}`, ['craving-help', 'craving-timer']],
  ['Reflect and continue', 'Look back through History. If you slip, record it, keep what you have built and carry on from there.', ['slip-record', 'history']],
];

export default {
  path: '/how-it-works/',
  title: 'How It Works — Reset for iPhone',
  description: 'From choosing a goal to recording a slip: how Reset works in five short steps.',
  body: `
${pageHero('How it works', 'Five short steps', 'Set up once, then use as much or as little as helps.')}
<ol class="journey wrap">
${STEPS.map(([title, text, images], i) => `<li class="journey-step">
<div class="journey-copy reveal"><p class="journey-number">Step ${i + 1}</p><h2>${title}</h2><p class="lede">${text}</p></div>
<div class="journey-media reveal"><div class="pair">${phone(images[0])}${phone(images[1], { cls: 'phone-low' })}</div></div>
</li>`).join('')}
</ol>
${finalCta()}
`,
};
