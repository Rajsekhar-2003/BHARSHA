# Bharsha (ভরসা) – Astro Information Website

Domain: https://bharsa.in/  
Official government portal: https://bharsha.wb.gov.in/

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

The site is Bengali-first at `/` and English at `/en/`. The language selector links to equivalent routes where available. All application calls lead to the official government portal in a new tab.

## Before publishing

- Verify all scheme conditions, dates, amounts, notification number, helpline and email against the original official Gazette and government portal.
- Confirm whether the official portal is accepting applications; do not infer availability from this independent site.
- The referenced Gazette PDF was not present in the supplied source ZIP; no fabricated PDF download link is provided.
- Update the privacy policy to match the actual analytics, advertising and hosting services enabled.
- Add only real, authorized WhatsApp channel URLs and AdSense publisher IDs.
- Run Lighthouse, accessibility, structured-data and broken-link checks after deployment.

This is an independent information website and is not affiliated with or endorsed by the Government of West Bengal.
