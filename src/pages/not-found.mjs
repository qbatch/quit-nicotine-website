import { pageHero, button } from '../components.mjs';

export default {
  path: '/404.html',
  title: 'Page not found — Reset Nicotine',
  description: 'This page could not be found.',
  noindex: true,
  body: `${pageHero('404', 'That page isn’t here', 'The link may be old or mistyped.')}<div class="wrap actions center section flush">${button('/', 'Back to Home')}</div>`,
};
