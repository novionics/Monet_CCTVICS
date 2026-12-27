// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Di-hosting di Cloudflare Workers; domain diatur di wrangler.jsonc.
export default defineConfig({
  site: 'https://cctv.novionics.web.id',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
