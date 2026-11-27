# White Pen Studios

A static, 18-page studio demonstration built with Astro, strict TypeScript, Tailwind CSS and Astro’s Vite pipeline. The download includes editable source, the npm lockfile and the complete prebuilt site in `dist/`.

## Open the finished site

Extract the archive. With Node.js 22.23.4 or newer, run the following from the project directory. This serves the bundled build on your computer without downloading packages.

```sh
npm start
```

Open the local address printed in the terminal. The preview binds to loopback and serves the custom 404 for missing routes. Set `PORT` to use another port. Stop the preview with Ctrl+C.

## Edit and rebuild

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Use the development server for live editing. Run checks and rebuild after changing content. Publish the contents of `dist/` to a static host when authorized. Configure directory indexes and serve `404.html` with HTTP status 404 for unknown paths.

## Where to make changes

| Change | Source | Where it appears |
| --- | --- | --- |
| Game title, genre, premise, mechanics or accent | `src/content/games.json` | Home, catalogue, detail page and next-game navigation |
| Game photos, alternative text, dimensions and credits | `src/content/photos.json` and `public/media/games/` | Game cards, detail pages and copyright credits |
| Journal writing | `src/content/journal.json` | Journal index, generated article pages and home |
| Studio identity, header navigation, landscape artwork, tagline and motion | `src/config/studio.ts` | Shared layout, studio wall and home |
| Colours, type scale, spacing and responsive behaviour | `src/styles/` | Shared design system |
| Wordmark lockup, header, footer, image fallback and catalogue card | `src/components/` | All component instances |
| Page frame, metadata and article layout | `src/layouts/` | All pages using that layout |
| About, support, contact, FAQ, legal copy and reading guide | `src/pages/` | Individual informational routes |
| Contact simulation | `src/lib/contact.ts` | Local form preview |
| Canonicals and indexing | `site-settings.mjs` | Metadata, robots and sitemap |

### Add a game

1. Add an entry to `games.json` with a unique lowercase hyphenated slug. Keep `demo: true` for fictional concepts. Pick a dark accent that has sufficient contrast on paper.
2. Save a cover and a second reference photograph under `public/media/games/`. Use 16:9 crops, preferably WebP. Place the two media records in `photos.json` under that slug with the roles `cover` and `detail`. Record accurate dimensions, alternative text, photographer, source and license.
3. Build. The homepage, catalogue, game page, next-game link and production sitemap follow the collection automatically. The content schema rejects malformed or duplicate slugs, missing required roles and missing local image paths. The game layout lives in `src/pages/games/[slug].astro`.

Journal entries work the same way through their own collection. Keep established slugs stable when renaming a title. If an existing public slug changes, supply a redirect at the host.

### Feature games and manage downloads

Set a game's `featured` number above zero to place it in the homepage showcase. Higher values appear first. Set it to zero to remove the game from the showcase while keeping its catalogue page.

Each sample game has a small puzzle defined in its `prototype` record. Astro builds a standalone HTML file using those clues, fields and one-based answers. Players can open the file in a browser without an internet connection. Add a `download` object with a verified HTTPS `href`, a button `label` and a `platform` to show your official build or storefront link. Remove the `prototype` record when its offline file should also be retired. Review the concept and credits copy when replacing demo imagery with game screenshots.

The header defaults to the device theme. Light and Dark overrides are stored in the browser. Theme colors and corner radii live in `src/styles/storefront.css`. The gallery and home showcase render their content in document order when JavaScript is disabled.

### Replace studio graphics

The provisional quill sits in `public/branding/quill.svg`. The shared brand component renders it beside the editable wordmark. The mark doubles as the favicon. The ink and quill shapes have separate IDs. Replace the SVG or update the configured path. Update the share image path in the studio configuration when changing the identity. The SVG is available in the HTML metadata, but some social platforms require a separate raster preview.

The hero and artwork viewer share the art record in `studio.ts`. Supply an SVG, dimensions, alternative text and credit together. Change the crop in the daybreak styles if the new artwork has a different focal point. To turn decorative motion off globally, set `studio.motion` to `false`. Visitors’ reduced-motion preference takes precedence.

### Support and contact

Each support destination has a URL and an enabled flag. A verified URL and an enabled entry are both necessary for a live link. The demo keeps payment options closed. Before enabling links, review the support page’s availability copy. The footer points to the relevant support sections.

The service PNGs in `public/branding/services/` were rasterized at 144 × 144 pixels from the included Simple Icons v15 SVGs. See the [Ko-fi brand assets](https://more.ko-fi.com/brand-assets), [Patreon brand assets](https://www.patreon.com/brand) and [itch.io press kit](https://itch.io/press-kit) for the source branding.

Contact uses native form constraints and an in-memory preview. The button is enabled by JavaScript only after the submit handler is attached. There are no form field names, external submissions or analytics. Before implementing a real endpoint, define retention and consent, server-side validation, rate limits, spam controls and secret handling. Review legal copy against what the deployed service actually does.

### Deployment settings

The default build uses no canonical hostname, emits noindex metadata, disallows crawlers and leaves the sitemap empty. For a reviewed public site, supply an authorized absolute HTTP(S) origin as `SITE_ORIGIN`. Set `ENABLE_INDEXING=true` separately to populate and advertise the sitemap. Rebuild after either change. All internal routes assume deployment at the root of the origin.

### Design and media

The homepage uses an original, path-based SVG with coral blossoms, a warm sun, indigo ridges and jade water. The attached references informed the palette and composition. The SVG contains no embedded image. The three fictional game concepts use locally stored photographic references. Both typefaces are self-hosted, with their OFL notices in `public/licenses/`.

Each game photograph has its source URL, deterministic download URL and license record in `photos.json`. Runtime browsing uses local assets. The provisional logo, tagline, fictional game entries and sample journal articles should be reviewed or replaced before a public launch. The built site processes no payments or contact messages.

