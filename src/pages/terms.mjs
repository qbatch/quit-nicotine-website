// Product facts plus Apple's standard licence, which the app itself links to as its terms.
// No warranty, liability or governing-law wording of our own: that needs legal review.
import config from '../../site.config.mjs';
import { pageHero, draftNotice } from '../components.mjs';

const EULA = '<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">Apple’s Licensed Application End User License Agreement</a>';
const provider = config.legalName ? ` Reset is provided by ${config.legalName}.` : '';
const contact = config.supportEmail
  ? `<p>Questions about these terms: <a href="mailto:${config.supportEmail}">${config.supportEmail}</a>.</p>`
  : '';

const SECTIONS = [
  ['Acceptance of these terms', `<p>These terms cover the Reset Nicotine app (“Reset”), its widgets and Apple Watch app.${provider} By using Reset you agree to them and to ${EULA}, which is the licence for the app. If the two conflict, Apple’s agreement applies.</p>`],
  ['The service', '<p>Reset helps adults plan to quit or cut down on nicotine, record use, follow progress and get through cravings. Its program and exercises are education, not treatment. Features may differ by iPhone, iOS version and country.</p>'],
  ['Eligibility', '<p>Reset is for adults aged 18 or older.</p>'],
  ['Using the app', '<p>Reset is for your own personal use. Use it lawfully and as Apple’s licence allows. Do not rely on it, or on a reminder, widget or watch, for anything where failure could cause harm.</p>'],
  ['Health and medical disclaimer', '<p>Reset gives no medical advice, diagnosis or treatment, does not replace a doctor, pharmacist or other qualified professional, and is not an emergency or live support service. If you are in immediate danger, contact your local emergency number. No outcome, including quitting, is guaranteed.</p>'],
  ['Your records', '<p>Your records are stored on your devices and excluded from device backups. Keeping an exported copy is your choice and responsibility. Progress, amounts left and savings are estimates built from what you enter.</p>'],
  ['Price', '<p>Reset is free. Every feature is included, and the app offers no subscriptions or in-app purchases.</p>'],
  ['Third-party services', '<p>Links to Reddit communities lead to a service run by others, under its own terms. Posts there are personal experiences, not medical advice. If you agree to share usage data, Google Analytics processes it, as the <a href="/privacy-policy/">Privacy Policy</a> describes.</p>'],
  ['Intellectual property', '<p>Reset is licensed to you, not sold. The app and its content belong to its provider or licensors, and Apple’s licence sets what you may do with them.</p>'],
  ['Warranties and liability', `<p>The warranty and liability provisions of ${EULA} apply. Nothing here limits rights you have under law that cannot be limited.</p>`],
  ['Changes', '<p>The app and these terms may change. We will update this page and the date above.</p>'],
  ...(config.supportEmail ? [['Contact', contact]] : []),
];

export default {
  path: '/terms/',
  title: 'Terms and Conditions — Reset Nicotine',
  description: 'Terms for using the Reset iPhone app: eligibility, price and the health disclaimer.',
  noindex: !config.legalApproved,
  body: `
${pageHero('Legal', 'Terms and Conditions', 'What Reset is and what it is not.')}
<div class="wrap narrow prose">
${draftNotice('document')}
<p class="dates">${config.effectiveDate ? `Effective date: ${config.effectiveDate}<br>` : ''}Last updated: ${config.lastUpdated}</p>
${SECTIONS.map(([t, html], i) => `<section><h2>${i + 1}. ${t}</h2>${html}</section>`).join('')}
</div>
`,
};
