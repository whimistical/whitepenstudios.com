import { allowIndexing, publicOrigin } from '../../site-settings.mjs';
import { games, posts } from '../content/catalogue';
import { legalNames } from '../config/studio';
export function GET() {
  const paths = [
    '/',
    '/games/',
    '/about/',
    '/contact/',
    '/faq/',
    '/docs/',
    '/support/',
    '/blog/',
    '/artwork/',
    ...games.map((g) => '/games/' + g.slug + '/'),
    ...posts.map((p) => '/blog/' + p.slug + '/'),
    ...Object.keys(legalNames).map((s) => '/legal/' + s + '/'),
  ];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      (allowIndexing
        ? paths
            .map((p) => '<url><loc>' + publicOrigin + p + '</loc></url>')
            .join('')
        : '') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
