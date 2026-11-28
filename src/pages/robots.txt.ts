import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const robots = `User-agent: *
Allow: /

Sitemap: ${new URL('/sitemap.xml', site).href}`;

  return new Response(robots, {
    headers: { 'Content-Type': 'text/plain' },
  });
};