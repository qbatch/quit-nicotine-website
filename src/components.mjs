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

/** The app's Fresh Loop mark; geometry matches SproutMark in the iOS DesignSystem. */
export const mark = (cls = 'mark') => `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path class="m-ring" d="M74.5 32.7A30 30 0 1 1 50 20" fill="none" stroke-width="14" stroke-linecap="round"/><circle class="m-dot" cx="70" cy="17" r="10"/></svg>`;

/** Simplified product drawings in the app's series colours. */
export const PRODUCTS = [
  ['vape', 'Vape', '<rect class="f2" x="17" y="4" width="14" height="9" rx="3"/><rect class="f1" x="13" y="13" width="22" height="31" rx="8"/><rect class="f2" x="21" y="21" width="6" height="14" rx="3"/>'],
  ['cigarette', 'Cigarettes', '<g transform="rotate(-38 24 24)"><rect class="f2" x="2" y="19" width="44" height="10" rx="3"/><rect class="f1" x="2" y="19" width="12" height="10" rx="3"/></g>'],
  ['pouch', 'Nicotine pouches', '<circle class="f1" cx="24" cy="24" r="21"/><circle class="s2" cx="24" cy="24" r="14" fill="none" stroke-width="3"/><rect class="f2" x="15" y="20" width="18" height="8" rx="4"/>'],
  ['pod', 'Pods', '<rect class="f2" x="15" y="4" width="18" height="14" rx="4"/><rect class="f1" x="11" y="18" width="26" height="27" rx="7"/><circle class="f2" cx="24" cy="31" r="4.5"/>'],
  ['sheesha', 'Sheesha', '<rect class="f1" x="16" y="3" width="16" height="6" rx="3"/><rect class="f1" x="21" y="7" width="6" height="22"/><circle class="f1" cx="24" cy="32" r="13"/><rect class="f1" x="15" y="43" width="18" height="4" rx="2"/>'],
];

export const productStrip = () => `<ul class="products">${PRODUCTS.map(([id, name, art]) =>
  `<li class="tint-${id}"><svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">${art}</svg><span>${name}</span></li>`).join('')}</ul>`;

const ICONS = {
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  help: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="m5.6 5.6 3.9 3.9M14.5 14.5l3.9 3.9M18.4 5.6l-3.9 3.9M9.500 14.500l-3.900 3.900"/>',
  chart: '<path d="M5 20v-7M12 20V4M19 20v-11"/>',
  flag: '<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>',
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3"/>',
  watch: '<rect x="6" y="6.500" width="12" height="11" rx="3.500"/><path d="M9 6.500 9.700 2.500h4.600l.7 4M9 17.500l.7 4h4.600l.7-4M12 9.500V12l1.800 1"/>',
  widget: '<rect x="3.500" y="3.500" width="7.500" height="7.500" rx="2"/><rect x="13" y="3.500" width="7.500" height="7.500" rx="2"/><rect x="3.500" y="13" width="17" height="7.500" rx="2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.500 2.700 2.700L16 9.500"/>',
  file: '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M12 11.500v6M9.500 15l2.500 2.500 2.500-2.500"/>',
  phone: '<rect x="6.500" y="2.500" width="11" height="19" rx="3"/><path d="M10.500 18.500h3"/>',
  card: '<rect x="3" y="5.500" width="18" height="13" rx="2.500"/><path d="M3 10h18M7 15h3"/>',
  tool: '<path d="M14.500 6a4 4 0 0 0 5 5l-8.700 8.700a2.100 2.100 0 0 1-3-3L16.500 8"/><path d="M14.500 6a4 4 0 0 1 4-2.500L16 6l2 2 2.500-2.500"/>',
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
  const shot = shots[name];
  if (!shot) throw new Error(`Unknown screenshot: ${name}`);
  const img = (theme) => {
    const base = `/images/screens/${name}-${theme}`;
    return `<picture class="shot shot-${theme}">
<img src="${base}-480.jpg" srcset="${base}-480.jpg 480w, ${base}-900.jpg 900w" sizes="${sizes}" width="900" height="1957" alt="${shot}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">
</picture>`;
  };
  return `<div class="phone ${cls}">${img('light')}${img('dark')}</div>`;
}

export const featureCards = (items, { level = 3, cls = '' } = {}) => `<ul class="cards ${cls}">${items.map(([name, title, text]) =>
  `<li class="card reveal"><span class="chip-icon">${icon(name)}</span><h${level}>${title}</h${level}><p>${text}</p></li>`).join('')}</ul>`;

/** A drawing of craving help, not a screen capture. Lists only what a release build offers. */
export const cravingVisual = () => `<figure class="craving">
<div class="craving-timer"><strong>5:00</strong><span>Five-minute timer</span></div>
<p class="craving-alt">or start without a timer</p>
<ul>${['Bubbles', 'Match pairs', 'Hold on', 'Calm screen'].map((g) => `<li>${g}</li>`).join('')}</ul>
<figcaption>Illustration of craving help</figcaption>
</figure>`;

/** A summary card for features that have no screen capture. */
export const artCard = (name, title, rows) => `<div class="art-card"><span class="chip-icon">${icon(name)}</span><p class="art-title">${title}</p><ul>${rows.map((r) => `<li>${r}</li>`).join('')}</ul></div>`;

export const sectionHead = (eyebrow, title, text = '', { level = 2, center = true } = {}) =>
  `<div class="section-head${center ? ' center' : ''}">
${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<h${level}>${title}</h${level}>${text ? `<p class="lede">${text}</p>` : ''}
</div>`;

/** Alternating image and text row. */
export function featureRow({ id = '', eyebrow, title, text, points = [], shot = null, art = '', tags = '', flip = false, level = 2 }) {
  const media = shot ? phone(shot) : art;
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
${mark('mark mark-lg')}
<h2>Start with one small step.</h2>
<p class="lede">${config.appStoreUrl ? 'Make a plan that fits your goal.' : 'Reset is being prepared for its first release, on iPhone in the United States.'}</p>
<div class="actions center">${storeCta()}${button('/how-it-works/', 'See how it works')}</div>
</div></section>`;

export const draftNotice = (what) => config.legalApproved ? '' :
  `<p class="notice notice-draft"><strong>Pre-release version.</strong> This ${what} has not yet had legal review and may change before Reset is released.</p>`;
