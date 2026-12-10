import config from '../../site.config.mjs';
import { storeCta, button, icon, phone, featureRow, sectionHead, pricingCards, finalCta, sprout, freeTag } from '../components.mjs';

const TRUST = [['offline', 'Works offline'], ['account', 'No account required'], ['ads', 'No ads'], ['tracking', 'No tracking']];

const GALLERY = [
  ['today-cutdown', 'Home'], ['plan', 'Plan'], ['insights', 'Progress'], ['craving-timer', 'Craving help'],
  ['check-in', 'Check-in'], ['history', 'History'], ['profile', 'Settings'],
];

const heroVisual = config.showScreenshots
  ? `<div class="hero-visual">
<div class="arch" aria-hidden="true">${sprout('sprout arch-sprout')}</div>
${phone('today-quit', { cls: 'phone-back' })}
${phone('today-cutdown', { cls: 'phone-front' })}
</div>`
  : `<div class="hero-visual hero-mark" aria-hidden="true"><div class="arch"></div>${sprout('sprout hero-sprout')}</div>`;

const gallery = !config.showScreenshots ? '' : `<section class="gallery-section" aria-labelledby="gallery-title">
<div class="wrap"><div class="section-head center"><p class="eyebrow">Inside Reset</p><h2 id="gallery-title">Screens from the app</h2><p class="lede">Captured on an iPhone simulator with made-up sample records.</p></div></div>
<div class="gallery" tabindex="0" role="region" aria-label="App screenshots, scrolls sideways">
<ul>${GALLERY.map(([s, l]) => `<li><figure>${phone(s, { sizes: '(max-width: 600px) 60vw, 250px' })}<figcaption>${l}</figcaption></figure></li>`).join('')}</ul>
</div>
</section>`;

export default {
  path: '/',
  title: 'Reset Nicotine — Quit or Cut Down at Your Own Pace',
  description: 'Reset is a private iPhone app for adults who want to quit or cut down on nicotine: a personal plan, quick logging, progress, and help when cravings arise.',
  body: `
<section class="hero">
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow">Reset: an iPhone app for adults changing nicotine habits</p>
<h1>A fresh start, <em>at your own pace.</em></h1>
<p class="lede">Make a plan to quit or cut down, record your use in a tap, see your own progress, and get help through a craving. Your records stay on your iPhone.</p>
<div class="actions">${storeCta()}${button('#explore', 'Explore the app')}</div>
<p class="fine">For adults 18 and over · iOS 17 or later${config.appStoreUrl ? '' : ' · First release planned for the United States, in English'}</p>
</div>
${heroVisual}
</div>
<div class="wrap">
<ul class="trust">${TRUST.map(([i, l]) => `<li>${icon(i)}<span>${l}</span></li>`).join('')}</ul>
</div>
</section>

<div id="explore">
<div class="wrap intro">${sectionHead('Explore the app', 'Small steps, kept simple', 'For people who vape, use pods or nicotine pouches, or smoke cigarettes or shisha.')}</div>
${featureRow({
  eyebrow: 'Your daily record', title: 'See where today stands', shot: 'today-cutdown',
  text: 'Log each use in a tap and see how today compares with your plan.',
  points: ['Undo a mistake, or add an earlier entry', 'Check in with optional mood, urge and trigger notes', 'An optional daily reminder, off until you turn it on'],
})}
${featureRow({
  flip: true, eyebrow: 'A plan that fits your goal', title: 'Quit completely, or cut down', shot: 'setup-goal',
  text: 'Choose a quit date, set a daily target for each product, or step down week by week. You can change your goal later; earlier history is kept.',
  points: ['A few short setup questions', 'Typical daily use and spending are optional', 'Add a note about why it matters to you'],
})}
${featureRow({
  eyebrow: 'Understand your patterns', title: 'Your own records, made readable', shot: 'insights',
  text: 'A calendar, charts, milestones and an estimate of savings, built only from what you record.',
  points: ['Days you have not recorded stay unknown, not zero', 'Savings come from your own baseline and spending', 'No health predictions or success scores'],
})}
${featureRow({
  flip: true, eyebrow: 'Beyond the app', title: 'On your wrist and Lock Screen', shot: null,
  text: 'Record and reach craving help without hunting for the app.',
  points: ['Apple Watch app (watchOS 10 or later)', 'Home Screen and Lock Screen widgets', 'Control Center control on iOS 18 or later, and a shortcut for the Action Button'],
})}
</div>

<section class="band">
<div class="wrap row-grid${config.showScreenshots ? '' : ' row-solo'}">
<div class="row-copy reveal">
<p class="eyebrow">Support when cravings arise</p>
<h2>Help for the next five minutes</h2>
<p class="tags">${freeTag()}</p>
<p class="lede">Open craving help from the app, a widget or a Home Screen quick action. Start a five-minute timer or a session without one, play a short game, or message someone you trust.</p>
${config.guidedExercisesAvailable
  ? '<p>Breathing, grounding and distraction exercises are included.</p>'
  : '<p>Guided breathing, grounding and distraction exercises are being prepared. They will be added after content review.</p>'}
<p>No purchase screen appears in craving help.</p>
</div>
${config.showScreenshots ? `<div class="row-media reveal"><div class="pair">${phone('craving-help')}${phone('craving-timer', { cls: 'phone-low' })}</div></div>` : ''}
</div>
</section>

${featureRow({
  eyebrow: 'Reflect and move forward', title: 'A slip is information, not a restart', shot: 'slip-saved',
  text: 'Record a slip without losing your history. Earlier confirmed days and your best run are kept.',
  points: ['Recording a slip is free', 'Go straight back to your plan'],
})}

${gallery}

<section class="section tint">
<div class="wrap">
${sectionHead('How it works', 'Three steps to begin')}
<ol class="steps">
<li class="reveal"><h3>Set up your goal</h3><p>Choose what you use and whether you want to quit or cut down.</p></li>
<li class="reveal"><h3>Track your progress</h3><p>Log in a tap, check in each day and look back whenever you like.</p></li>
<li class="reveal"><h3>Find support when you need it</h3><p>Open craving help and take it one moment at a time.</p></li>
</ol>
<div class="actions center">${button('/how-it-works/', 'See the full walkthrough')}</div>
</div>
</section>

<section class="section privacy">
<div class="wrap row-grid${config.showScreenshots ? '' : ' row-solo'}">
<div class="row-copy reveal">
<p class="eyebrow">Privacy</p>
<h2>Your progress is personal. Your data should be too.</h2>
<p class="lede">Your records are stored on your iPhone. Reset has no account, no server of its own, no ads and no analytics.</p>
<ul class="leaf-list">
<li>Records are excluded from device backups, so keep your own export if you want a copy</li>
<li>Export your records, and restore them from that file</li>
<li>Lock the app with Face ID, Touch ID or your passcode if you wish</li>
<li>Erase everything from inside the app</li>
</ul>
<div class="actions">${button('/privacy-policy/', 'Read the privacy policy')}</div>
</div>
${config.showScreenshots ? `<div class="row-media reveal"><div class="stage">${phone('privacy-data')}</div></div>` : ''}
</div>
</section>

<section class="section tint">
<div class="wrap">
${sectionHead('Pricing', 'Free to use. One purchase for more.', 'Craving support stays free, and so do logging, history, export and deletion.')}
${pricingCards()}
<div class="actions center">${button('/pricing/', 'Compare free and paid')}</div>
</div>
</section>

${finalCta()}
`,
};
