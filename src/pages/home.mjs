import config from '../../site.config.mjs';
import { storeCta, button, icon, phone, featureRow, sectionHead, pricingCards, finalCta, sprout, freeTag } from '../components.mjs';

const TRUST = [['offline', 'Works offline'], ['account', 'No account required'], ['ads', 'No ads'], ['tracking', 'No tracking']];

const GALLERY = [
  ['today-cutdown', 'Home'], ['plan', 'Plan'], ['insights', 'Progress'], ['craving-timer', 'Craving help'],
  ['check-in', 'Check-in'], ['history', 'History'], ['profile', 'Profile'],
];

export default {
  path: '/',
  title: 'Reset — A Fresh Start, at Your Own Pace',
  description: 'Reset helps you work towards changing your nicotine habits with personal goals, simple tracking and support when cravings arise.',
  body: `
<section class="hero">
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow">An iPhone app for adults changing nicotine habits</p>
<h1>A fresh start, <em>at your own pace.</em></h1>
<p class="lede">Reset helps you work towards changing your nicotine habits with simple daily tracking, personal goals and support when cravings arise.</p>
<div class="actions">${storeCta()}${button('#explore', 'Explore the app')}</div>
<p class="fine">For adults 18 and over · iOS 17 or later${config.appStoreUrl ? '' : ' · First release planned for the United States, in English'}</p>
</div>
<div class="hero-visual">
<div class="arch" aria-hidden="true">${sprout('sprout arch-sprout')}</div>
${phone('today-quit', { cls: 'phone-back' })}
${phone('today-cutdown', { cls: 'phone-front' })}
</div>
</div>
<div class="wrap">
<ul class="trust">${TRUST.map(([i, l]) => `<li>${icon(i)}<span>${l}</span></li>`).join('')}</ul>
</div>
</section>

<div id="explore">
<div class="wrap intro">${sectionHead('Explore the app', 'Small steps, kept simple', 'Four tabs: Home, Log, Progress and Plan. One button for the moments that feel harder.')}</div>
${featureRow({
  eyebrow: 'Your daily progress', title: 'See where today stands', shot: 'today-cutdown',
  text: 'Home shows a live timer, a quick log for each product and your daily check-in.',
  points: ['Log one in a single tap, with Undo', 'Check in with optional mood, urge and trigger notes', 'An optional daily reminder to check in'],
})}
${featureRow({
  flip: true, eyebrow: 'A plan that fits your goal', title: 'Quit completely, or cut down', shot: 'setup-goal',
  text: 'Choose a quit date or set a daily target for each product. You can change your goal later; earlier history is kept.',
  points: ['Setup is five short questions, one per screen', 'Typical daily use and spending are optional', 'Add a note about why it matters to you'],
})}
${featureRow({
  eyebrow: 'Understand your patterns', title: 'Your own records, made readable', shot: 'insights',
  text: 'Progress and History bring together what you log: a calendar, charts for each product and an estimate of savings.',
  points: ['Days you have not recorded stay unknown, not zero', 'Savings come from your own baseline and spending', 'Edit or add earlier entries from History'],
})}
</div>

<section class="band">
<div class="wrap row-grid">
<div class="row-copy reveal">
<p class="eyebrow">Support when cravings arise</p>
<h2>Craving help is always one tap away</h2>
<p class="tags">${freeTag()}</p>
<p class="lede">The “Craving nicotine? Tap here” button sits on every tab. Start a five-minute timer or a session with no timer, play a short game, or message someone you trust.</p>
${config.guidedExercisesAvailable
  ? '<p>Breathing, grounding and distraction exercises are included.</p>'
  : '<p>Guided breathing, grounding and distraction exercises are being prepared. They will be added after content review.</p>'}
<p>No purchase screen appears in craving help.</p>
</div>
<div class="row-media reveal"><div class="pair">${phone('craving-help')}${phone('craving-timer', { cls: 'phone-low' })}</div></div>
</div>
</section>

${featureRow({
  flip: true, eyebrow: 'Reflect and move forward', title: 'A slip is information, not a restart', shot: 'slip-saved',
  text: 'Record a slip without losing your history. Earlier confirmed days and your best run are kept, and you can review your plan straight away.',
  points: ['Recording a slip is free', 'No red warnings or reset-to-zero messages'],
})}

<section class="gallery-section" aria-labelledby="gallery-title">
<div class="wrap"><div class="section-head center"><p class="eyebrow">Inside Reset</p><h2 id="gallery-title">Real screens from the app</h2><p class="lede">Captured from an earlier design on an iPhone simulator with made-up sample records. The current app looks different.</p></div></div>
<div class="gallery" tabindex="0" role="region" aria-label="App screenshots, scrolls sideways">
<ul>${GALLERY.map(([s, l]) => `<li><figure>${phone(s, { sizes: '(max-width: 600px) 60vw, 250px' })}<figcaption>${l}</figcaption></figure></li>`).join('')}</ul>
</div>
</section>

<section class="section tint">
<div class="wrap">
${sectionHead('How it works', 'Three steps to begin')}
<ol class="steps">
<li class="reveal"><h3>Set up your goal</h3><p>Choose what you use and whether you want to quit or cut down.</p></li>
<li class="reveal"><h3>Track your progress</h3><p>Log in a tap, check in each day and look back whenever you like.</p></li>
<li class="reveal"><h3>Find support when you need it</h3><p>Tap “Craving nicotine?” on any tab and take it one moment at a time.</p></li>
</ol>
<div class="actions center">${button('/how-it-works/', 'See the full walkthrough')}</div>
</div>
</section>

<section class="section privacy">
<div class="wrap row-grid">
<div class="row-copy reveal">
<p class="eyebrow">Privacy</p>
<h2>Your progress is personal. Your data should be too.</h2>
<p class="lede">Your records are stored on your iPhone. Reset has no account, no server of its own, no ads and no analytics.</p>
<ul class="leaf-list">
<li>Records are excluded from device backups, so deleting the app removes them</li>
<li>Export a readable copy whenever you choose</li>
<li>Erase everything from inside the app</li>
<li>Purchases, when offered, are handled by Apple and need a connection</li>
</ul>
<div class="actions">${button('/privacy-policy/', 'Read the privacy policy')}</div>
</div>
<div class="row-media reveal"><div class="stage">${phone('privacy-data')}</div></div>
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
