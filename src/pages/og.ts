import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';

export const GET: APIRoute = async () => new Response(
  new Uint8Array(await readFile('public/og.png')),
  { headers: { 'Content-Type': 'image/png' } },
);
