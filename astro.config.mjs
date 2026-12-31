import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zane38775.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  compressHTML: true,
});
