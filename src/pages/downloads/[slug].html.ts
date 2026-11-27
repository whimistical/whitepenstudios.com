import type { APIRoute } from 'astro';
import { games, type Game } from '../../content/catalogue';
import { renderPrototype } from '../../lib/prototype';
export function getStaticPaths() {
  return games
    .filter((game) => game.prototype)
    .map((game) => ({ params: { slug: game.slug }, props: { game } }));
}
export const GET: APIRoute = ({ props }) =>
  new Response(renderPrototype(props.game as Game), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
