import config from '../../site.config.mjs';
import { pageHero, phone, finalCta } from '../components.mjs';

const pair = (a, b) => `<div class="pair">${phone(a)}${phone(b, { cls: 'phone-low' })}</div>`;
const pinList = (pins) => `<ol class="pin-list">${pins.map(([, , t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol>`;

const PLAN_PINS = [[50, 19, 'Your plan', 'Cut Down or Quit Completely, with what to stay under today.'], [77, 47, 'Edit daily limits', 'Change a limit whenever you need to. Earlier records are kept.'], [50, 60, 'Limits by product', 'Each product against its own daily limit.']];
const WELCOME_PINS = [[50, 69, 'What you get', 'One-tap logging, craving help from Home, and your records kept on your iPhone.'], [50, 84, 'Get started', 'Confirm you are 18 or older. Reset is for adults.']];
const SOS_PINS = [[50, 53, 'Two-minute timer', 'Breathe or play a short game while the urge fades.'], [50, 61, 'Log this craving', 'Note how strong it was and what set it off.']];

const STEPS = [
  { short: 'Set up', shot: 'welcome', title: 'Set up your goal', tag: 'About two minutes', text: 'Confirm you are 18 or older. Pick your country and what you use, then quit completely or cut down.', media: phone('welcome', { pins: WELCOME_PINS }), pins: WELCOME_PINS },
  { short: 'Plan', shot: 'plan', title: 'Shape your plan', tag: 'Change it any time', text: 'Enter your usual amount and choose a quit date or daily limits. Prices and reminders are optional.', media: phone('plan', { pins: PLAN_PINS }), pins: PLAN_PINS },
  { short: 'Log', shot: 'log', title: 'Log and check in', tag: 'One tap, once a day', text: 'Record each use in a tap, from the button in the middle of the tab bar, and check in once a day. Today shows each product against its own limit.', media: pair('today', 'log'), pins: [] },
  { short: 'Craving', shot: 'sos', title: 'Get through cravings', tag: 'Free, always', text: 'Open craving help whenever you need a moment: a two-minute timer, slow breathing or a short game. It needs no account or connection.', media: phone('sos', { pins: SOS_PINS }), pins: SOS_PINS },
  { short: 'Progress', shot: 'progress', title: 'See your progress', tag: 'Your own numbers', text: 'Milestones, the Savings Jar and, with Pro, the 90-day program and Insights. Over a limit? It is marked in History and you carry on.', media: pair('progress', 'savings'), pins: [] },
];

const flow = `<nav class="wrap flow" aria-label="The five steps"><ol>${STEPS.map((s, i) => `<li><a href="#step-${i + 1}">
<span class="flow-phone">${phone(s.shot, { cls: 'phone-mini', sizes: '90px' })}</span>
<span class="flow-n">${i + 1}</span><span class="flow-t">${s.short}</span></a></li>`).join('')}</ol></nav>`;

export default {
  path: '/how-it-works/',
  title: 'How It Works — Reset Nicotine',
  description: 'The quit journey in Reset: set a goal, shape a plan, log each day, get through cravings and see your progress.',
  body: `
${pageHero('How it works', 'Your journey, step by step', 'Set up once, then use as much or as little as helps. Here is the real app, screen by screen.')}
${flow}
<ol class="journey wrap">
${STEPS.map((s, i) => `<li class="journey-step" id="step-${i + 1}">
<div class="journey-copy reveal"><p class="journey-number">${i + 1}</p><p class="tags"><span class="tag">${s.tag}</span></p><h2>${s.title}</h2><p class="lede">${s.text}</p>${s.pins.length ? pinList(s.pins) : ''}</div>
<div class="journey-media reveal">${s.media}</div>
</li>`).join('')}
</ol>
${finalCta()}
`,
};
