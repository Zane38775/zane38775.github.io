import { defineConfig } from 'astro/config';
import { remarkWorkDiagrams } from './src/lib/remarkWorkDiagrams.mjs';

export default defineConfig({
  site: 'https://zane38775.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    remarkPlugins: [remarkWorkDiagrams],
  },
  compressHTML: true,
});
