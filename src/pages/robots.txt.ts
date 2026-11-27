import { allowIndexing, publicOrigin } from '../../site-settings.mjs';
export function GET() {
  return new Response(
    allowIndexing
      ? 'User-agent: *\nAllow: /\nSitemap: ' + publicOrigin + '/sitemap.xml\n'
      : 'User-agent: *\nDisallow: /\n',
  );
}
