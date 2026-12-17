// Checks the built site: internal links and anchors, image files, headings,
// metadata, third-party requests and colour contrast. Run: npm run check
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const files = (await readdir(dist, { recursive: true })).map((f) => '/' + f.split('\\').join('/'));
const html = files.filter((f) => f.endsWith('.html'));
const problems = [];
const pages = new Map();
for (const f of html) pages.set(f, await readFile(join(dist, f), 'utf8'));

const resolve = (path) => (path.endsWith('/') ? path + 'index.html' : path);
const titles = new Set();
let links = 0;

for (const [file, source] of pages) {
  const bad = (m) => problems.push(`${file}: ${m}`);
  const ids = [...source.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) bad('duplicate id');
  if ((source.match(/<h1[\s>]/g) ?? []).length !== 1) bad('needs exactly one h1');
  let level = 0;
  for (const m of source.slice(source.indexOf('<main'), source.indexOf('</main>')).matchAll(/<h([1-6])[\s>]/g)) {
    if (+m[1] > level + 1) bad(`heading jumps from h${level} to h${m[1]}`);
    level = +m[1];
  }
  const title = source.match(/<title>(.*?)<\/title>/)?.[1];
  if (!title || titles.has(title)) bad('missing or repeated title');
  titles.add(title);
  if (!/<meta name="description" content="[^"]{20,}"/.test(source)) bad('missing description');
  for (const m of source.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) bad('img without alt');

  const refs = [...source.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => m[1]);
  for (const m of source.matchAll(/srcset="([^"]+)"/g)) refs.push(...m[1].split(',').map((s) => s.trim().split(' ')[0]));
  for (const ref of refs) {
    links++;
    if (ref === '' || ref === '#') { bad('empty link'); continue; }
    if (/^(https:|mailto:)/.test(ref)) continue;
    const [path, hash] = ref.split('#');
    const target = path ? resolve(path) : file;
    if (path && !files.includes(target)) bad(`broken link ${ref}`);
    else if (hash && !pages.get(target)?.includes(`id="${hash}"`)) bad(`missing anchor ${ref}`);
  }
  // Anything the browser would fetch by itself must be same-origin.
  for (const m of source.matchAll(/<(?:script|img|source|iframe|link rel="stylesheet")[^>]*?\s(?:src|href|srcset)="(https?:|\/\/)/g)) bad(`third-party request: ${m[0]}`);
}
for (const f of ['/styles.css', '/main.js']) {
  if (/https?:\/\/|fetch\(|XMLHttpRequest|sendBeacon|document\.cookie/.test(await readFile(join(dist, f), 'utf8'))) problems.push(`${f}: network or cookie use`);
}

// Contrast of the palette pairs actually used, read from the stylesheet.
const css = await readFile(join(dist, 'styles.css'), 'utf8');
const block = (selector) => Object.fromEntries([...css.slice(css.indexOf(selector), css.indexOf('}', css.indexOf(selector)))
  .matchAll(/--([\w-]+): (#[0-9A-Fa-f]{6})/g)].map((m) => [m[1], m[2]]));
const lum = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
const TEXT = [['text', 'bg'], ['text', 'surface'], ['text', 'surface-2'], ['text', 'soft'], ['text', 'note-soft'],
  ['text-2', 'bg'], ['text-2', 'surface'], ['text-2', 'surface-2'], ['text-2', 'soft'],
  ['primary', 'bg'], ['primary', 'surface'], ['primary', 'surface-2'], ['primary', 'soft'], ['on-primary', 'primary'], ['on-accent', 'accent'], ['text-2', 'note-soft'], ['on-sos', 'sos'],
  ['on-primary', 'primary-hover'], ['band-text', 'band'], ['band-text-2', 'band']];
const UI = [['control', 'bg'], ['primary', 'bg'], ['note', 'bg']];
const lowest = [];
for (const [theme, selector] of [['light', ':root {'], ['dark', ':root[data-theme="dark"] {']]) {
  const t = block(selector);
  for (const [pairs, min] of [[TEXT, 4.5], [UI, 3]]) for (const [fg, bg] of pairs) {
    const r = ratio(t[fg], t[bg]);
    if (r < min) problems.push(`${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, needs ${min}`);
    if (min === 4.5) lowest.push([r, `${theme} ${fg} on ${bg}`]);
  }
}
lowest.sort((a, b) => a[0] - b[0]);

console.log(`${html.length} pages, ${links} references checked in ${relative(process.cwd(), dist) || 'dist'}`);
console.log(`Lowest text contrast: ${lowest[0][0].toFixed(2)}:1 (${lowest[0][1]})`);
const left = [...pages].filter(([, s]) => s.includes('class="placeholder"')).map(([f]) => f);
console.log(`Pages with launch placeholders: ${left.join(', ') || 'none'}`);
if (problems.length) {
  console.error([...new Set(problems)].join('\n'));
  process.exit(1);
}
console.log('All checks passed');
