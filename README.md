# Bharosa Scheme (Bharsa.in) — Astro Information Website

Domain: https://bharsa.in/  
Official government portal: https://bharsha.wb.gov.in/

Bharsa.in is an **English-only**, independent information website about the West Bengal
Bharosa Scheme (also searched as Bharsa, Bharsha Scheme, Bhorsha Scheme, Vorsa Scheme,
Varsha Scheme, Bharsa Prakalpa West Bengal and Bharsa Prakalpa Verification List).
**Bharosa Scheme** is the primary keyword across titles, descriptions, headings and content.
All pages live at clean root URLs (`/`), with no `/en/` or `/bn/` prefixes, no Bengali
script content and no hreflang clusters.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## SEO structure

- **Single canonical English version per topic** at root URLs; `link rel="canonical"` points
  to the exact root URL on every indexable page.
- **301 redirects** from retired URLs are configured at the hosting layer in
  `public/_redirects` (Netlify / Cloudflare Pages) and `public/.htaccess` (Apache):
  - `/en/*` → `/*` (preserves backlinks from the old English prefix)
  - `/bn/*` → `/*` (safety net)
  - `/help/` → `/contact/`
  - `/important-rules/` → `/gazette/`
  - `/bharosa-scheme-2027-complete-guide/` → `/`
  - `/en/help/`, `/en/important-rules/` and `/en/bharosa-scheme-2027-complete-guide/`
    go directly to their final destinations to avoid redirect chains.
- `public/sitemap.xml` lists only the 16 canonical English URLs; `public/robots.txt`
  references `https://bharsa.in/sitemap.xml`.
- `/404/` is `noindex,follow` and has no canonical tag.
- One `<title>`, `<meta name="description">`, `<h1>` and JSON-LD graph per page;
  no duplicate `Article` or `BreadcrumbList` nodes. The organisation schema represents
  Bharsa.in as an independent publisher, never a government body.
- Keyword variations are covered organically in a single spelling-variations section on
  the home page, a spelling table on `/benefits/`, a glossary in `/about/`, an FAQ entry,
  and relevant metadata — not via duplicate pages.

## After deployment: Google Search Console

The Google Search Console submission could not be performed from this repository
(no credentials or verification tag are present). After deploying:

1. Verify the domain/property in Google Search Console if not already verified.
2. In **Removals → Temporary removals**, submit old Bengali and `/en/` URLs for removal;
   choose to remove only cached copies while keeping redirects active, or use permanent
   redirect validation under **Pages → Redirects** to confirm every old URL returns HTTP 301
   to its new English root URL.
3. Use **URL Inspection** on `/` and a few migrated pages, then click **Request Indexing**
   so Google recrawls the English content and sees the updated canonicals.
4. In **Sitemaps**, submit `https://bharsa.in/sitemap.xml` and confirm all 16 URLs are
   discovered, indexed and free of "Duplicate without user-selected canonical" or
   "Alternate page with proper canonical tag" errors.
5. Check **Pages** for any remaining indexed `/en/`, `/bn/`, `/help/`,
   `/important-rules/` or `/bharosa-scheme-2027-complete-guide/` URLs and request
   indexing/removal as needed.

## Before publishing

- Verify all scheme conditions, dates, amounts, notification number, helpline and email
  against the original official Gazette and government portal.
- Confirm whether the official portal is accepting applications; do not infer availability
  from this independent site.
- The referenced Gazette PDF was not present in the supplied source ZIP; no fabricated PDF
  download link is provided.
- Keep the privacy policy aligned with the actual analytics, advertising and hosting
  services enabled.
- `SEO-REPORT.md` and `README.md.save` are historical bilingual-era documents kept for
  reference; they are not part of the published site and do not describe the current
  English-only architecture.

This is an independent information website and is not affiliated with or endorsed by the
Government of West Bengal.
