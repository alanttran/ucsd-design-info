// @ts-check
import { defineConfig } from 'astro/config';

// Deployed to GitHub Pages at https://alanttran.github.io/ucsd-design-info
// `base` must match the repo name, or every internal link 404s in production.
// Always build links with the `href()` helper in src/lib/url.ts, never a bare "/path".
export default defineConfig({
  site: 'https://alanttran.github.io',
  base: '/ucsd-design-info',
  trailingSlash: 'ignore',
});
