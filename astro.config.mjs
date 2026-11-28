// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://whitepenstudios.com',
  trailingSlash: 'never',
  compressHTML: true,
  build: {
    format: 'file',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      minify: 'terser',
      terserOptions: {
        mangle: true,
        compress: true,
      },
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            console.log('BUILD ASSET:', assetInfo.name);
            if (assetInfo.name && assetInfo.name.endsWith('.css')) {
              return 'styles/main.css';
            }
            return 'assets/[name][extname]';
          },
          chunkFileNames: 'scripts/[name].js',
          entryFileNames: 'scripts/main.js',
        },
      },
    },
  },
});