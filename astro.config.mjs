// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Di-hosting di Cloudflare Workers (lihat wrangler.jsonc). Jika memakai domain
// sendiri, ganti `site` dengan domain tersebut.
export default defineConfig({
  site: 'https://cctv-banjar.novionics-tech.workers.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
