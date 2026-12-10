// Product facts plus Apple's standard licence, which the app itself links to as its terms.
// No warranty, liability or governing-law wording of our own: that needs legal review.
import config from '../../site.config.mjs';
import { pageHero, draftNotice } from '../components.mjs';

const EULA = '<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">Apple’s Licensed Application End User License Agreement</a>';
const provider = config.legalName ? ` Reset is provided by ${config.legalName}.` : '';
const contact = config.supportEmail
  ? `<p>Questions about these terms: <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.</p>`
  : '<p>Reset has not been released yet. A contact address will be published here before the app is available.</p>';

const SECTIONS = [
  ['Acceptance of these terms', `<p>These terms cover the Reset Nicotine app (“Reset”), its widgets and Apple Watch app.${provider} By using Reset you agree to them and to ${EULA}, which is the licence for the app. If the two conflict, Apple’s agreement applies.</p>`],
  ['The service', '<p>Reset helps adults plan to quit or cut down on nicotine, record use, follow progress and get through cravings. Features may differ by iPhone, iOS version and country.</p>'],
  ['Eligibility', '<p>Reset is for adults aged 18 or older.</p>'],
  ['Using the app', '<p>Reset is for your own personal use. Use it lawfully and as Apple’s licence allows. Do not rely on it, or on a reminder, widget or watch, for anything where failure could cause harm.</p>'],
  ['Health and medical disclaimer', '<p>Reset gives no medical advice, diagnosis or treatment, does not replace a doctor, pharmacist or other qualified professional, and is not an emergency or live support service. If you are in immediate danger, contact your local emergency number. No outcome, including quitting, is guaranteed.</p>'],
  ['Your records', '<p>Your records are stored on your devices and excluded from device backups. Keeping an exported copy is your choice and responsibility. Progress, amounts left and savings are estimates built from what you enter.</p>'],
  ['Free features and the Reset Program', `<p>Core tools are free. The Reset Program is a one-time, non-consumable in-app purchase, not a subscription, that unlocks the guided program, trigger summaries and slip debrief. The planned US price is $${config.priceUSD}; the price shown in the app by the App Store applies.${config.programAvailable ? '' : ' It is not on sale yet.'}</p>`],
  ['Payments and refunds', '<p>Apple processes payment through your Apple Account under its own terms. Refund requests go to Apple at <a href="https://reportaproblem.apple.com/" rel="noopener">reportaproblem.apple.com</a>, and Apple decides them. If a purchase is refunded or revoked, paid features are removed and free features remain.</p>'],
  ['Third-party services', '<p>Links to support services and Reddit communities lead to services run by others, under their own terms. Posts there are personal experiences, not medical advice.</p>'],
  ['Intellectual property', '<p>Reset is licensed to you, not sold. The app and its content belong to its provider or licensors, and Apple’s licence sets what you may do with them.</p>'],
  ['Warranties and liability', `<p>The warranty and liability provisions of ${EULA} apply. Nothing here limits rights you have under law that cannot be limited.</p>`],
  ['Changes', '<p>The app and these terms may change. We will update this page and the date above.</p>'],
  ['Contact', contact],
];

export default {
  path: '/terms/',
  title: 'Terms and Conditions — Reset Nicotine',
  description: 'Terms for using the Reset iPhone app: eligibility, the one-time purchase, refunds through Apple, and the health disclaimer.',
  noindex: !config.legalApproved,
  body: `
${pageHero('Legal', 'Terms and Conditions', 'What Reset is, how purchases work and what it is not.')}
<div class="wrap narrow prose">
${draftNotice('document')}
<p class="dates">${config.effectiveDate ? `Effective date: ${config.effectiveDate}<br>` : ''}Last updated: ${config.lastUpdated}</p>
${SECTIONS.map(([t, html], i) => `<section><h2>${i + 1}. ${t}</h2>${html}</section>`).join('')}
</div>
`,
};
