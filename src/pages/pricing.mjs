import config from '../../site.config.mjs';
import { pageHero, pricingCards, faqList, finalCta, FREE_FEATURES, PRO_FEATURES } from '../components.mjs';
import { PRICING_FAQ } from './faq.mjs';

const row = (name, free) => `<tr><th scope="row">${name}</th><td>${free ? 'Included' : '<span class="no">Not included</span>'}</td><td>Included</td></tr>`;

export default {
  path: '/pricing/',
  title: 'Pricing — Reset Nicotine',
  description: 'Reset is free to start. Reset Pro adds the 90-day program, Insights, widgets and the Apple Watch app, monthly, yearly or as a lifetime purchase.',
  body: `
${pageHero('Pricing', 'Start free. Add Pro when you’re ready.', 'You can keep using the free app without paying. Craving support is always free.')}
<section class="section flush"><div class="wrap"><h2 class="visually-hidden">Plans</h2>${pricingCards()}</div></section>
<section class="section tint"><div class="wrap narrow">
<div class="section-head center"><h2>Side by side</h2></div>
<div class="table-wrap" tabindex="0" role="region" aria-label="Feature comparison">
<table>
<thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Pro</th></tr></thead>
<tbody>${FREE_FEATURES.map((f) => row(f, true)).join('')}${PRO_FEATURES.map(([f]) => row(f, false)).join('')}</tbody>
</table>
</div>
<p class="fine center-text">The price shown in the app comes from the App Store for your account. Restoring a purchase does not restore your records.</p>
</div></section>
<section class="section"><div class="wrap narrow"><div class="section-head center"><h2>Pricing questions</h2></div>${faqList(PRICING_FAQ)}</div></section>
${finalCta()}
`,
};
