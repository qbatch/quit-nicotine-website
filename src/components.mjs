// Shared building blocks. Every function returns an HTML string.
import config from '../site.config.mjs';
import { shots } from './shots.mjs';

export const NAV = [
  ['/', 'Home'],
  ['/features/', 'Features'],
  ['/how-it-works/', 'How It Works'],
  ['/pricing/', 'Pricing'],
  ['/support/', 'Support'],
];

export const FOOTER = [
  ['Product', [['/', 'Home'], ['/features/', 'Features'], ['/how-it-works/', 'How It Works'], ['/pricing/', 'Pricing']]],
  ['Help', [['/support/', 'Support'], ['/faq/', 'FAQ']]],
  ['Legal', [['/privacy-policy/', 'Privacy Policy'], ['/terms/', 'Terms and Conditions']]],
];

/** The app's own mark; geometry matches scripts/make_app_icon.swift in the iOS repository. */
export const sprout = (cls = 'sprout') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
<path class="s-stem" d="M50 94Q46 72 50 52" fill="none" stroke-width="7.5" stroke-linecap="round"/>
<path class="s-right" d="M50 54C49.1 20.9 66.1 5.2 96 8C96.9 41.1 79.9 56.8 50 54Z"/>
<path class="s-left" d="M50 58C50.8 32.1 36 19.800 10 22C9.200 47.900 24 60.200 50 58Z"/></svg>`;

const ICONS = {
  offline: '<path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="m9 12 2 2 4-4"/>',
  account: '<circle cx="12" cy="9" r="3.5"/><path d="M5.500 19c1.2-3 3.600-4.500 6.500-4.500s5.300 1.500 6.500 4.500"/><path d="M4 4l16 16"/>',
  ads: '<rect x="3.500" y="6" width="17" height="12" rx="2"/><path d="M4 4l16 16"/>',
  tracking: '<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6Z"/><circle cx="12" cy="12" r="2.500"/><path d="M4 4l16 16"/>',
  system: '<rect x="3.500" y="5" width="17" height="11.500" rx="2"/><path d="M9 20h6M12 16.500V20"/>',
  light: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.4 1.4M17.300 17.300l1.4 1.4M18.700 5.300l-1.4 1.4M6.700 17.300l-1.4 1.4"/>',
  dark: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};

export const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

/** App Store call to action. Never links anywhere until a verified URL is configured. */
export function storeCta({ compact = false } = {}) {
  const cls = `btn btn-primary${compact ? ' btn-compact' : ''}`;
  if (config.appStoreUrl) {
    return `<a class="${cls}" href="${config.appStoreUrl}" rel="noopener">${compact ? 'Download' : 'Download on the App Store'}</a>`;
  }
  return `<span class="${cls} is-pending">${compact ? 'Coming soon' : 'Coming soon to the App Store'}</span>`;
}

export const button = (href, label) => `<a class="btn btn-secondary" href="${href}">${label}</a>`;

export const tag = (kind, label) => `<span class="tag tag-${kind}">${label}</span>`;
export const freeTag = () => tag('free', 'Free');
export const paidTag = () => tag('paid', config.programAvailable ? 'Paid' : 'Paid · not on sale yet');

/**
 * A genuine app capture in a plain device frame. Both appearances are in the page and
 * CSS shows the one that matches the site theme, so the manual theme choice applies too.
 */
export function phone(name, { eager = false, cls = '', sizes = '(max-width: 600px) 68vw, 300px' } = {}) {
  if (!config.showScreenshots) return '';
  const shot = shots[name];
  if (!shot) throw new Error(`Unknown screenshot: ${name}`);
  const img = (theme) => {
    const base = `/images/app-screenshots/${name}-${theme}`;
    return `<picture class="shot shot-${theme}">
<source type="image/avif" srcset="${base}-480.avif 480w, ${base}-900.avif 900w" sizes="${sizes}">
<img src="${base}-480.jpg" srcset="${base}-480.jpg 480w, ${base}-900.jpg 900w" sizes="${sizes}" width="900" height="1957" alt="${shot}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
</picture>`;
  };
  return `<div class="phone ${cls}">${img('light')}${img('dark')}</div>`;
}

export const sectionHead = (eyebrow, title, text = '', { level = 2, center = true } = {}) =>
  `<div class="section-head${center ? ' center' : ''}">
${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h${level}>${title}</h${level}>${text ? `<p class="lede">${text}</p>` : ''}
</div>`;

/** Alternating image and text row. */
export function featureRow({ id = '', eyebrow, title, text, points = [], shot = null, art = '', tags = '', flip = false, level = 2 }) {
  const media = (shot && phone(shot)) || art;
  return `<section class="row${flip ? ' row-flip' : ''}${media ? '' : ' row-text'}"${id ? ` id="${id}"` : ''}>
<div class="wrap row-grid">
<div class="row-copy reveal">
${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
<h${level}>${title}</h${level}>
${tags ? `<p class="tags">${tags}</p>` : ''}
<p class="lede">${text}</p>
${points.length ? `<ul class="leaf-list">${points.map((p) => `<li>${p}</li>`).join('')}</ul>` : ''}
</div>
${media ? `<div class="row-media reveal"><div class="stage">${media}</div></div>` : ''}
</div>
</section>`;
}

export const pageHero = (eyebrow, title, text) => `<section class="page-hero"><div class="wrap">
<p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lede">${text}</p>
</div></section>`;

export const faqList = (items) => `<div class="faq">${items.map(([q, a]) =>
  `<details><summary><span>${q}</span></summary><div class="faq-body">${a}</div></details>`).join('')}</div>`;

export const FREE_FEATURES = () => [
  'Personal quit, cut-down or step-down plan',
  'Nicotine logging, history and charts',
  'Savings estimate, savings goal and milestones',
  'Widgets and Apple Watch app',
  'Daily check-ins',
  `Craving support${config.guidedExercisesAvailable ? '' : ': timed or untimed session and short games'}`,
  'Slip recording',
  `Support contacts${config.supportResourcesAvailable ? '' : ' (list awaiting review)'}`,
  'Data export, restore and deletion',
];

export const PAID_FEATURES = [
  ['Trigger summaries', 'Summaries of the triggers you tag, and a note when one product goes down as another goes up.'],
  ['Slip debrief', 'A short reflection with a saved “if … then I will …” action plan.'],
  ['Guided daily program', 'A 90-day program, with one free 30-day extension if you record a slip during it.'],
];

export function pricingCards({ level = 3 } = {}) {
  const price = config.priceUSD;
  return `<div class="plans">
<div class="plan">
<h${level}>Free</h${level}>
<p class="price"><span>$0</span> to start and to keep using</p>
<ul class="leaf-list">${FREE_FEATURES().map((f) => `<li>${f}</li>`).join('')}</ul>
</div>
<div class="plan plan-paid">
<h${level}>Reset program</h${level}>
<p class="price"><span>$${price}</span> USD${config.programAvailable ? '' : ', planned US price'}</p>
<p class="plan-note"><strong>One-time purchase. No subscription.</strong></p>
${config.programAvailable ? '' : '<p class="notice">Not available to buy yet. The program is still waiting for content review.</p>'}
<p>Everything in Free, plus:</p>
<ul class="leaf-list">${PAID_FEATURES.map(([t, d]) => `<li><strong>${t}.</strong> ${d}</li>`).join('')}</ul>
<p class="fine">Bought inside the iPhone app through Apple. Nothing is sold on this website.</p>
</div>
</div>`;
}

export const finalCta = () => `<section class="cta"><div class="wrap cta-inner reveal">
${sprout('sprout sprout-lg')}
<h2>Start with one small step.</h2>
<p class="lede">${config.appStoreUrl ? 'Make a plan that fits your goal.' : 'Reset is being prepared for its first release, on iPhone in the United States.'}</p>
<div class="actions center">${storeCta()}${button('/how-it-works/', 'See how it works')}</div>
</div></section>`;

export const draftNotice = (what) => config.legalApproved ? '' :
  `<p class="notice notice-draft"><strong>Pre-release version.</strong> This ${what} has not yet had legal review and may change before Reset is released.</p>`;
