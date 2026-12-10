import config from '../site.config.mjs';
import { NAV, FOOTER, sprout, icon, storeCta } from './components.mjs';

const abs = (path) => (config.siteUrl ? config.siteUrl.replace(/\/$/, '') + path : null);

// Runs before first paint so a saved choice never flashes the other theme.
export const THEME_BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('reset-theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t)}catch(e){}})()`;

const themeControl = () => `<div class="theme" role="group" aria-label="Appearance">
${[['system', 'System'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) =>
  `<button type="button" data-theme-choice="${v}" aria-pressed="${v === 'system'}" aria-label="${l} appearance" title="${l}">${icon(v)}</button>`).join('')}
</div>`;

const navLinks = (path) => NAV.map(([href, label]) =>
  `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');

const brand = () => `<a class="brand" href="/">${sprout()}<span>Reset</span></a>`;

export function layout(page) {
  const { path, title, description, body, noindex = false } = page;
  const url = abs(path);
  const image = abs('/images/brand/icon-512.png');
  const structured = path === '/' ? {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'Reset Nicotine',
    alternateName: 'Reset',
    description,
    operatingSystem: 'iOS 17 or later',
    applicationCategory: 'HealthApplication',
    ...(url ? { url } : {}),
    ...(config.appStoreUrl ? { installUrl: config.appStoreUrl } : {}),
  } : null;

  return `<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${url ? `<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">` : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Reset Nicotine">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image ?? '/images/brand/icon-512.png'}">
<meta property="og:image:width" content="512">
<meta property="og:image:height" content="512">
<meta name="twitter:card" content="summary">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#F7F6F0">
<link rel="icon" href="/images/brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/images/brand/icon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/images/brand/icon-180.png">
<script>${THEME_BOOT}</script>
<link rel="stylesheet" href="/styles.css">
<script src="/main.js" defer></script>
${structured ? `<script type="application/ld+json">${JSON.stringify(structured)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="header">
<div class="wrap header-inner">
${brand()}
<nav class="nav-desktop" aria-label="Main"><ul>${navLinks(path)}</ul></nav>
<div class="header-tools">
${themeControl()}
<div class="header-cta">${storeCta({ compact: true })}</div>
<details class="menu">
<summary aria-label="Menu">${icon('menu')}</summary>
<nav class="menu-panel" aria-label="Mobile">
<ul>${navLinks(path)}<li><a href="/faq/"${path === '/faq/' ? ' aria-current="page"' : ''}>FAQ</a></li><li><a href="/privacy-policy/"${path === '/privacy-policy/' ? ' aria-current="page"' : ''}>Privacy Policy</a></li><li><a href="/terms/"${path === '/terms/' ? ' aria-current="page"' : ''}>Terms and Conditions</a></li></ul>
${storeCta()}
</nav>
</details>
</div>
</div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="footer">
<div class="wrap footer-grid">
<div class="footer-about">
${brand()}
<p>An iPhone app for adults who want to quit or cut down on vaping, pods, nicotine pouches, cigarettes or shisha.</p>
${storeCta()}
</div>
${FOOTER.map(([heading, links]) => `<nav aria-label="${heading}"><h2>${heading}</h2><ul>${links.map(([h, l]) =>
  `<li><a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul></nav>`).join('')}
</div>
<div class="wrap footer-fine">
<p>Reset gives no medical advice, diagnosis or treatment, and is not an emergency or live support service. If you are in immediate danger, contact your local emergency number.</p>
<p>© 2026 ${config.legalName ?? 'Reset'}. Apple, iPhone and App Store are trademarks of Apple Inc.</p>
</div>
</footer>
</body>
</html>
`;
}
