// Static build with no dependencies: node build.mjs
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './site.config.mjs';
import { layout } from './src/layout.mjs';
import home from './src/pages/home.mjs';
import features from './src/pages/features.mjs';
import how from './src/pages/how-it-works.mjs';
import pricing from './src/pages/pricing.mjs';
import privacy from './src/pages/privacy.mjs';
import support from './src/pages/support.mjs';
import faq from './src/pages/faq.mjs';
import terms from './src/pages/terms.mjs';
import notFound from './src/pages/not-found.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const pages = [home, features, how, pricing, privacy, support, faq, terms, notFound];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(join(root, 'public'), dist, { recursive: true, filter: (src) => !src.endsWith('.DS_Store')
  && (config.showScreenshots || !/app-screenshots|brand[\\/]og\.png/.test(src)) });
for (const file of ['styles.css', 'main.js']) await cp(join(root, 'src/assets', file), join(dist, file));

// Links are written root-relative; prefix the folder when siteUrl has one (project Pages sites).
const base = config.siteUrl ? new URL(config.siteUrl).pathname.replace(/\/$/, '') : '';
const underBase = (html) => (!base ? html : html
  .replace(/(\s(?:href|src))="\/(?!\/)/g, `$1="${base}/`)
  .replace(/srcset="([^"]+)"/g, (_, set) => `srcset="${set.replace(/(^|,\s*)\//g, `$1${base}/`)}"`));

for (const page of pages) {
  const target = page.path.endsWith('.html') ? join(dist, page.path) : join(dist, page.path, 'index.html');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, underBase(layout(page)));
}

// A sitemap needs absolute URLs, so it waits for the real domain.
const origin = config.siteUrl?.replace(/\/$/, '');
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''}`);
if (origin) {
  const urls = pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${origin}${p.path}</loc></url>`).join('\n');
  await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
console.log(`Built ${pages.length} pages into dist/${origin ? '' : ' (no siteUrl: canonical URLs and sitemap skipped)'}`);
