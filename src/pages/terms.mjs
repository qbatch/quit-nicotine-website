// No approved legal text exists in the product documentation. This draft states only
// product facts; business identity, law, warranty and liability terms are left open.
import config from '../../site.config.mjs';
import { pageHero, draftNotice } from '../components.mjs';

const open = (text) => `<p class="placeholder">[Needs legal review: ${text}]</p>`;

const SECTIONS = [
  ['The app', `<p>Reset is an iPhone app that helps adults work towards quitting or cutting down on nicotine through planning, logging, progress tracking and craving support.</p>${open('who provides the app, and acceptance of these terms')}`],
  ['Who may use it', '<p>Reset is for adults aged 18 or older.</p>'],
  ['Not medical or emergency help', '<p>Reset gives no medical advice, diagnosis or treatment, does not replace professional care, and is not an emergency or live support service. If you are in immediate danger, contact your local emergency number. No outcome is guaranteed.</p>'],
  ['Your records', '<p>Your records are stored on your iPhone and excluded from device backups. You are responsible for exporting any copy you want to keep. Progress and savings figures come from what you enter and are estimates.</p>'],
  ['Free and paid features', `<p>Core tools are free. A one-time, non-subscription purchase (planned US price $${config.priceUSD}) unlocks the guided program, trigger summaries and slip debrief.${config.programAvailable ? '' : ' It is not on sale yet.'} Payments and refund requests are handled by Apple.</p>`],
  ['Apple’s licence', `<p>Unless a separate licence is published, apps from the App Store are licensed under <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">Apple’s standard end user licence agreement</a>.</p>${open('whether to rely on Apple’s standard agreement or publish a custom one')}`],
  ['Other terms', `${open('intellectual property, warranties and limits of liability')}${open('governing law, disputes and contact details')}`],
];

export default {
  path: '/terms/',
  title: 'Terms of Use (draft) — Reset',
  description: 'Draft terms of use for the Reset iPhone app, awaiting legal review.',
  noindex: !config.legalApproved,
  body: `
${pageHero('Legal', 'Terms of Use', 'A working draft that records product facts and marks what still needs a legal decision.')}
<div class="wrap narrow prose">
${draftNotice('document')}
<p class="dates">Last updated: ${config.lastUpdated}</p>
${SECTIONS.map(([t, html], i) => `<section><h2>${i + 1}. ${t}</h2>${html}</section>`).join('')}
</div>
`,
};
