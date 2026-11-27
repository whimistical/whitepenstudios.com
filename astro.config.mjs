import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { publicOrigin } from './site-settings.mjs';

export default defineConfig({
  site: publicOrigin,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
