import { z } from 'zod';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import gameEntries from './games.json';
import journalEntries from './journal.json';
import photos from './photos.json';
function photographs(gameSlug: string) {
  const find = (role: string) =>
    photos.find((photo) => photo.game === gameSlug && photo.role === role);
  return { cover: find('cover'), detail: find('detail') };
}
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const media = z.object({
  src: z
    .string()
    .regex(/^\/media\/[\w/-]+\.[\w]+$/)
    .refine(
      (src) => existsSync(resolve('public', '.' + src)),
      'Missing public media file',
    ),
  alt: z.string().min(5),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
const game = z.object({
  slug,
  title: z.string(),
  genre: z.string(),
  theme: z.string().regex(/^#[0-9a-f]{6}$/i),
  summary: z.string(),
  premise: z.string(),
  activities: z.array(z.string()).min(2),
  cover: media,
  detail: media,
  demo: z.boolean(),
  featured: z.number().int().nonnegative().default(0),
  download: z
    .object({
      label: z.string().min(1),
      href: z.url({ protocol: /^https$/ }),
      platform: z.string().min(1),
    })
    .optional(),
  prototype: z
    .object({
      instructions: z.string(),
      clues: z.array(z.string()).min(1),
      slots: z.array(z.string()).min(1),
      options: z.array(z.string()).min(2),
      target: z.array(z.number().int().positive()),
    })
    .refine(
      (p) =>
        p.target.length === p.slots.length &&
        p.target.every((n) => n <= p.options.length),
      'Invalid prototype answer key',
    )
    .optional(),
});
export type Game = z.infer<typeof game>;
const unique = <T extends { slug: string }>(items: T[]) =>
  new Set(items.map((i) => i.slug)).size === items.length;
export const games = z
  .array(game)
  .refine(unique, 'Duplicate game slug')
  .parse(gameEntries.map((item) => ({ ...item, ...photographs(item.slug) })));
const entry = z.object({
  slug,
  title: z.string(),
  category: z.string(),
  intro: z.string(),
  paragraphs: z.array(z.string()).min(2),
});
export const posts = z
  .array(entry)
  .refine(unique, 'Duplicate journal slug')
  .parse(journalEntries);
