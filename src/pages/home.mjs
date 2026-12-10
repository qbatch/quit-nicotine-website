import config from '../../site.config.mjs';
import { storeCta, button, icon, phone, featureCards, cravingVisual, productStrip, sectionHead, pricingCards, finalCta, freeTag } from '../components.mjs';

const TRUST = [['offline', 'Works offline'], ['account', 'No account required'], ['ads', 'No ads'], ['tracking', 'No tracking']];

const TABS = [
  ['home', 'Home', 'Today’s counts against your limits, your daily check-in and the week at a glance.'],
  ['log', 'Log', 'One large button for each use. Add an amount or time, or undo the last entry.'],
  ['progress', 'Progress', 'Charts built only from what you record, with a table view.'],
  ['plan', 'Plan', 'Your quit day, your step-down path and a goal for each product.'],
];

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
<div class="hero-visual">
${phone('log', { cls: 'phone-back', eager: true })}
${phone('home', { cls: 'phone-front', eager: true })}
</div>
</div>
<div class="wrap">
<ul class="trust">${TRUST.map(([i, l]) => `<li><span class="chip-icon">${icon(i)}</span><span>${l}</span></li>`).join('')}</ul>
</div>
</section>

<section class="section" id="explore">
<div class="wrap">
${sectionHead('Explore the app', 'Small steps, kept simple', 'Four tabs, each with one clear job. Screens show made-up sample records.')}
<ul class="tabs">${TABS.map(([shot, title, text]) => `<li class="reveal"><h3>${title}</h3><p>${text}</p>${phone(shot, { sizes: '(max-width: 600px) 68vw, 240px' })}</li>`).join('')}</ul>
</div>
</section>

<section class="section tint">
<div class="wrap">
${sectionHead('Made for what you use', 'Choose one product or several', 'Reset keeps a separate count and goal for each.')}
${productStrip()}
</div>
</section>

<section class="band-wrap">
<div class="wrap">
<div class="band">
<div class="row-copy reveal">
<p class="eyebrow">Support when cravings arise</p>
<h2>Help for the next five minutes</h2>
<p class="tags">${freeTag()}</p>
<p class="lede">Open craving help from Home, a widget or a Home Screen quick action. Start a five-minute timer or a session without one, play a short game, or message someone you trust.</p>
<p>${config.guidedExercisesAvailable ? 'Breathing, grounding and distraction exercises are included.' : 'Guided breathing, grounding and distraction exercises are being prepared. They will be added after content review.'} No purchase screen appears in craving help.</p>
</div>
<div class="reveal">${cravingVisual()}</div>
</div>
</div>
</section>

<section class="section">
<div class="wrap">
${sectionHead('Beyond the four tabs', 'There when you need it')}
${featureCards([
  ['watch', 'Apple Watch', 'Log a use and run a craving timer from your wrist, with watchOS 10 or later.'],
  ['widget', 'Widgets and controls', 'Home and Lock Screen widgets, a Control Center control on iOS 18 or later, and an Action Button shortcut.'],
  ['check', 'Daily check-ins', 'Confirm a use-free day, with optional mood, urge and trigger notes.'],
  ['flag', 'Slips are information', 'Record a slip without losing your history. Your earlier confirmed days and best run are kept.'],
  ['lock', 'App lock', 'Optional Face ID, Touch ID or passcode lock.'],
  ['file', 'Export and restore', 'Save a readable copy of your records, and restore from it.'],
])}
</div>
</section>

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

<section class="section">
<div class="wrap row-grid">
<div class="row-copy reveal">
<p class="eyebrow">Privacy</p>
<h2>Your progress is personal. Your data should be too.</h2>
<p class="lede">Your records are stored on your iPhone. Reset has no account, no server of its own, no ads and no analytics.</p>
<ul class="leaf-list">
<li>Records are excluded from device backups, so keep your own export if you want a copy</li>
<li>Export your records, and restore them from that file</li>
<li>Erase everything from inside the app</li>
</ul>
<div class="actions">${button('/privacy-policy/', 'Read the privacy policy')}</div>
</div>
<div class="row-media reveal"><div class="stage">${phone('welcome')}</div></div>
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
