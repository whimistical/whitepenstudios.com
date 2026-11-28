import type { APIRoute } from 'astro';
import { GAMES, DOCS_TOPICS } from '../constants';

export const GET: APIRoute = ({ site }) => {
  const paths = [
    '/', '/about', '/games', '/docs', '/faq', '/contact',
    '/legal/privacy-policy', '/legal/terms-of-service', '/legal/copyright',
    ...GAMES.map(({ slug }) => `/games/${slug}`),
    ...DOCS_TOPICS.map(({ slug }) => `/docs/${slug}`),
  ];

  const entries = paths.map(path => `<url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
