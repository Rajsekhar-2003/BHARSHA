import { defineConfig } from 'astro/config';

// English-only site at clean root URLs (https://bharsa.in/).
// Permanent HTTP 301 redirects for legacy /en/, /bn/ and consolidated routes
// are handled at the hosting layer via public/_redirects (Netlify / Cloudflare Pages)
// and public/.htaccess (Apache), so old links keep their SEO value.
export default defineConfig({
  site: 'https://bharsa.in',
  output: 'static',
  trailingSlash: 'always',
  build: {
    redirects: false,
  },
});
