import { defineConfig } from 'astro/config';

// User site: https://olehvoytovych.github.io (repo olehvoytovych.github.io)
export default defineConfig({
  site: 'https://olehvoytovych.github.io',
  output: 'static',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
