# Bharsa.in — Full-Site SEO & Branding Overhaul Report

**Date:** 12 December 2026  
**Repository:** `bharsha-astro` (Astro static site, deployed at https://bharsa.in)  
**Scope:** Branding, on-page SEO, structured data, portal-link correctness, social/preview imagery, and end-to-end validation across all pages.  
**Status:** Changes applied to the working tree and verified with a production build. Nothing committed; `dist/` remains untracked.

---

## 1. Executive summary

The site now consistently uses **Bharsha (ভরসা)** as the official scheme name and **Bharsa.in** as the independent website brand. Every page has one clear title, one unique meta description, one H1, a canonical URL, valid JSON-LD, correct hreflang alternates and working internal links. All government-service schema was removed, every official-portal link now points to `https://bharsha.wb.gov.in/`, and the CMO portal is retained only for complaints. Three branded images were generated and wired in with descriptive alt text and explicit dimensions. A dismissible bilingual payment-grievance banner now appears above the header sitewide.

**Validation result:** 36 pages built (35 indexable + 404); **0 problems** in the sitewide audit.

---

## 2. What changed

### 2.1 Branding and naming
- `src/data.ts`: site name/short name set to **Bharsa.in**, added `schemeName: 'Bharsha (ভরসা)'`, refreshed the site description, and expanded bilingual keyword sets with the official spelling.
- `src/layouts/BaseLayout.astro`: default title, header brand mark (`ভরসা BHARSHA`), brand subtitle (`Bharsa.in · …`), footer heading and copyright now use the official scheme name and website brand consistently.
- Homepage titles, descriptions, H1s, hero copy and section headings updated in both languages.

### 2.2 Homepages (Bengali + English)
- Titles rewritten around **Bharsha (ভরসা) Scheme 2027** and kept within ~62 characters before the `| Bharsa.in` suffix.
- One H1 per page, aligned with the title intent.
- Added the single required line near the top of each homepage: the scheme is *also searched as Bharsa or Bharosa Scheme* (and Yuva Shakti context where useful).
- Bengali hero “সরকারি পোর্টাল ↗” button corrected from the CMO grievance portal to `site.officialUrl` (`https://bharsha.wb.gov.in/`).
- Added the generated hero illustration with `alt`, `width`, `height`, `loading="eager"` and `fetchpriority="high"`.

### 2.3 Structured data
- Removed **all** `GovernmentService` blocks from:
  - `src/pages/index.astro`
  - `src/pages/bharosa-scheme-verification-list.astro`
  - `src/pages/en/bharosa-scheme-verification-list.astro`
  - `src/pages/bharsha-scheme-grievance.astro`
  - `src/pages/bharosa-scheme-2027-complete-guide.astro`
- Removed the homepage `GovernmentOrganization` provider.
- Article `author`/`publisher`/`isPartOf` names normalised to **Bharsa.in** so structured data matches the visible brand and does not imply government authorship.
- Retained and validated `WebPage`, `Article`, `FAQPage`, `BreadcrumbList`, `WebSite` and `Organization` schema.

### 2.4 Official portal vs. complaint links
- All “official portal” anchors now resolve to `https://bharsha.wb.gov.in/`.
- `https://cmo.wb.gov.in/landing/raise-grievance` is used only for grievance/complaint actions (verification-list help, grievance guide, contact/help contexts).
- Automated audit confirms no CMO link carries an “official portal” label.

### 2.5 Payment grievance banner
- Added a dismissible, bilingual “Payment not received?” banner above the header on every page.
- English pages link to `/en/bharsha-scheme-grievance/`; Bengali pages link to `/bharsha-scheme-grievance/`.
- Dismissal is stored in `localStorage` (`bharsa-payment-banner-dismissed`) and applied before first paint to avoid a flash.
- The non-government disclaimer remains in the header notice bar and footer.

### 2.6 Content and metadata fixes
- Meta descriptions trimmed to 60–165 characters and made unique (homepages, About, both verification lists, grievance guide).
- `src/pages/en/about.astro`: brand-consistent title, description, H1 and lead, including the Bharsa/Bharosa search variants.
- `src/pages/en/benefits.astro`: title, description and H1 shortened and aligned with the official name.
- Verification-list pages: titles/H1s now lead with **Bharsha (ভরসা) Scheme**, keeping the Yuba Sathi alias in the description for search coverage.
- Grievance pages: descriptions shortened; official-portal guidance preserved.
- Removed a duplicated “also searched as” phrase from the English FAQ answer so the required phrase appears exactly once near the top.
- Duplicate/competing lower-value homepage sections removed earlier were kept removed; navigation, URLs, sitemap and visual design remain unchanged.

### 2.7 Images
Generated three branded, text-safe PNG assets (programmatic vector-style rendering):
| File | Size | Purpose |
|---|---|---|
| `public/og-image.png` | 1200×630 | Open Graph / Twitter card image (replaced old asset) |
| `public/bharsha-youth-hero.png` | 1200×675 | Homepage hero illustration (BN + EN) |
| `public/bharsha-documents.png` | 1200×900 | Documents-page checklist illustration (BN + EN) |

All are referenced with descriptive alt text and intrinsic `width`/`height` to prevent layout shift.

### 2.8 End-to-end SEO audit (automated)
Verified on the built HTML:
- Exactly one `<title>`, one meta description, one canonical, one H1 per page.
- Titles ≤ 66 characters including the `| Bharsa.in` suffix; descriptions 60–165 characters.
- No duplicate titles, descriptions or canonicals.
- All `application/ld+json` blocks parse as valid JSON.
- No `GovernmentService` / `GovernmentOrganization` remains.
- Every hreflang target exists; every internal link resolves to a built page.
- Every `<img>` has `alt` and explicit dimensions.
- `robots.txt` allows crawling and points to `https://bharsa.in/sitemap.xml`.
- Sitemap URL set exactly matches the 35 indexable built pages; URL set unchanged.

---

## 3. Changed files

| Status | File |
|---|---|
| M | `src/data.ts` |
| M | `src/layouts/BaseLayout.astro` |
| M | `src/pages/bharosa-scheme-2027-complete-guide.astro` |
| M | `src/pages/bharosa-scheme-verification-list.astro` |
| M | `src/pages/bharsha-scheme-grievance.astro` |
| M | `src/pages/documents.astro` |
| M | `src/pages/en/about.astro` |
| M | `src/pages/en/benefits.astro` |
| M | `src/pages/en/bharosa-scheme-verification-list.astro` |
| M | `src/pages/en/bharsha-scheme-grievance.astro` |
| M | `src/pages/en/documents.astro` |
| M | `src/pages/en/index.astro` |
| M | `src/pages/index.astro` |
| M | `src/styles/global.css` |
| M | `public/og-image.png` |
| ?? | `public/bharsha-documents.png` |
| ?? | `public/bharsha-youth-hero.png` |

---

## 4. Complete source code of changed text files


### `src/data.ts`

````ts
export const site = {
  name: 'Bharsa.in', shortName: 'Bharsa.in', bengaliName: 'ভরসা',
  schemeName: 'Bharsha (ভরসা)',
  description: 'ভরসা (Bharsha) প্রকল্প — পশ্চিমবঙ্গের যুব সহায়তা প্রকল্প সম্পর্কে যোগ্যতা, মাসিক ভাতা, নথি, আবেদন ও সরকারি আপডেটের স্বাধীন তথ্যগাইড। Bharsa.in সরকারি ওয়েবসাইট নয়।',
  url: 'https://bharsa.in', officialUrl: 'https://bharsha.wb.gov.in/',
  ogImage: '/og-image.png',
  notificationNumber: '1277/DYS/IS-03/2026', notificationDate: '25 November 2026',
  department: 'Department of Youth Services & Sports, Government of West Bengal',
  helpline: '6292248888', email: 'bharsha.yss@gmail.com',
  office: 'N.S. Building (6th floor), 1, K.S. Roy Road, Kolkata 700001'
};
export const keywords = {
  en: [
    'Bharsha Scheme',
    'Bharsha (ভরসা) Scheme',
    'Bharsa Scheme',
    'Bharsha Scheme West Bengal',
    'Bharsa Prakalpa',
    'Bharosa Scheme',
    'Varsha Scheme',
    'Vorsa Scheme',
    'Bhorsha Scheme',
    'BHARSHA Scheme 2027',
    'Bharsha WB Gov In',
    'bharsha.wb.gov.in',
    'Yuvashakti Scheme',
    'Yuva Shakti Scheme',
    'West Bengal youth scheme',
    'Bharsha Scheme eligibility',
    'Bharsha Scheme age limit',
    'Bharsha Scheme apply online',
    'Bharsha Scheme benefits',
    'Bharsha Scheme amount',
    'Bharsha Scheme documents required',
    'Bharsha Scheme application status',
    'Bharosa Scheme list',
    'Bharsha Scheme verification list',
  ],
  bn: [
    'ভরসা প্রকল্প',
    'ভরসা (Bharsha) প্রকল্প',
    'ভরসা প্রকল্প ২০২৭',
    'পশ্চিমবঙ্গ ভরসা প্রকল্প',
    'ভরসা স্কিম',
    'ভরসা - যুব শক্তি',
    'যুব শক্তি প্রকল্প',
    'যুবশক্তি ভরসা প্রকল্প',
    'Bharsha Scheme',
    'Bharsa Scheme',
    'Bharosa Scheme',
    'Bharsha WB Gov In',
    'ভরসা প্রকল্পের যোগ্যতা',
    'ভরসা প্রকল্পের সুবিধা',
    'ভরসা প্রকল্পে আবেদন',
    'ভরসা প্রকল্পের স্ট্যাটাস',
    'ভরসা প্রকল্পের নথি',
    'ভরসা প্রকল্প ভেরিফিকেশন তালিকা',
  ],
};
export const eligibility = [
 ['পশ্চিমবঙ্গের স্থায়ী বাসিন্দা','আপনাকে পশ্চিমবঙ্গের স্থায়ী বাসিন্দা হতে হবে।'],
 ['বয়স ২১ থেকে ৪৫ বছর','১ জানুয়ারি ২০২৭ অনুযায়ী বয়স ২১ থেকে ৪৫ বছরের মধ্যে হতে হবে।'],
 ['শিক্ষাগত যোগ্যতা','মাধ্যমিক বা সমতুল্য উত্তীর্ণ; অথবা গ্র্যাজুয়েট; অথবা সরকারি আইটিআই-এর নির্দিষ্ট ভোকেশনাল কোর্সে পাঠরত বা উত্তীর্ণ হতে হবে।'],
 ['চাকরি বা স্বনিযুক্তি নয়','সরকারি বা বেসরকারি চাকরি কিংবা স্বনিযুক্তির আওতায় থাকা যাবে না।'],
 ['পরিবারের আবেদনসীমা','একই পরিবার থেকে সর্বোচ্চ দু’জন আবেদন করতে পারবেন।'],
 ['অন্যান্য সামাজিক সুরক্ষা প্রকল্প','অন্নপূর্ণা বা রাজ্যের অন্য সামাজিক সুরক্ষা প্রকল্পের আওতায় থাকলে অযোগ্য হতে পারেন। মানবিকের মতো দিব্যাঙ্গ পেনশনের ক্ষেত্রে ব্যতিক্রমের কথা দেওয়া তথ্যে উল্লেখ আছে।'],
 ['ভোটার তালিকা সংক্রান্ত শর্ত','SIR ২০২৬-এর পর প্রকাশিত চূড়ান্ত ভোটার তালিকায় নাম থাকতে হবে, অথবা SIR অ্যাপেলেট ট্রাইব্যুনাল/CAA-র অধীনে বিষয়টি বিচারাধীন থাকতে হবে।']
];
export const benefits = [
 {title:'মাধ্যমিক / সমতুল্য',detail:'নন-গ্র্যাজুয়েট আবেদনকারীদের জন্য',amount:'₹১,৫০০'},
 {title:'গ্র্যাজুয়েট',detail:'স্নাতক ডিগ্রি সম্পূর্ণ করেছেন',amount:'₹২,০০০'},
 {title:'সরকারি আইটিআই',detail:'সরকারি আইটিআই-এর ভোকেশনাল সার্টিফিকেট কোর্স করছেন বা সম্পূর্ণ করেছেন',amount:'₹২,০০০'}
];
export const pages = [
 {href:'/', label:'হোম', en:'/en/'}, {href:'/about/',label:'প্রকল্প পরিচিতি',en:'/en/about/'},
 {href:'/eligibility/',label:'যোগ্যতা',en:'/en/eligibility/'}, {href:'/benefits/',label:'সুবিধা',en:'/en/benefits/'},
 {href:'/how-it-works/',label:'আবেদন পদ্ধতি',en:'/en/how-it-works/'}, {href:'/documents/',label:'প্রয়োজনীয় নথি',en:'/en/documents/'},
 {href:'/status-check/',label:'স্ট্যাটাস',en:'/en/status-check/'}, {href:'/faq/',label:'প্রশ্নোত্তর',en:'/en/faq/'}
];

export const eligibilityEn = [
 ['Permanent residence','You must be a permanent resident of West Bengal.'],
 ['Age 21 to 45','Your age must be between 21 and 45 years as on 1 January 2027.'],
 ['Educational qualification','You must meet the applicable Madhyamik, graduation or Government ITI vocational-course condition.'],
 ['Not employed or self-employed','You must not be employed in government or private work or be self-employed.'],
 ['Family applicant limit','A maximum of two applicants may be from the same family.'],
 ['Other social security schemes','The supplied information lists exclusions for Annapurna or other State social security schemes, with an exception mentioned for certain disability pensions. Verify the exact rule in the Gazette.'],
 ['Electoral-roll condition','Your name must appear in the final electoral roll published after SIR 2026, or the relevant SIR Appellate Tribunal/CAA matter must be pending.']
];
export const benefitsEn = [
 {title:'Madhyamik / equivalent',detail:'For non-graduate applicants',amount:'₹1,500'},
 {title:'Graduate',detail:'Applicants who have completed a graduation degree',amount:'₹2,000'},
 {title:'Government ITI',detail:'Applicants studying or completing a vocational certificate course at a Government ITI',amount:'₹2,000'}
];

````

### `src/layouts/BaseLayout.astro`

````astro
---
import '../styles/global.css';
import { site, pages, keywords } from '../data';
import SidebarAds from '../components/SidebarAds.astro';

interface Props {
  title?: string;
  description?: string;
  path?: string;
  lang?: 'bn' | 'en';
  noindex?: boolean;
  image?: string;
  imageAlt?: string;
  keywords?: string[];
  hasEnglish?: boolean;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}

const {
  title,
  description = site.description,
  path = Astro.url.pathname,
  lang = 'bn',
  noindex = false,
  image,
  imageAlt,
  keywords: customKeywords,
  hasEnglish = true,
  ogType = 'website',
  publishedTime,
  modifiedTime,
} = Astro.props;

// English translations for the nav menu
const EN_LABELS: Record<string, string> = {
  '/': 'Home',
  '/about/': 'About',
  '/eligibility/': 'Eligibility',
  '/benefits/': 'Benefits',
  '/how-it-works/': 'How to Apply',
  '/documents/': 'Documents',
  '/status-check/': 'Status',
  '/faq/': 'FAQs',
};

const normalizePath = (input: string): string => {
  let p = input.startsWith('/') ? input : `/${input}`;
  p = p.replace(/\/{2,}/g, '/');
  return p || '/';
};

const currentPath = normalizePath(path);
const isEn = lang === 'en' || /^\/en(?:\/|$)/.test(currentPath);

// Path logic for language switching
const isNotFound = /^\/(?:en\/)?404\/?$/.test(currentPath);
const bnPath = isNotFound ? '/' : currentPath.replace(/^\/en(?=\/|$)/, '') || '/';
const enPath = isNotFound
  ? '/en/'
  : currentPath === '/'
    ? '/en/'
    : /^\/en(?:\/|$)/.test(currentPath)
      ? currentPath
      : `/en${currentPath}`;

const absolute = (p: string) => new URL(p, site.url).toString();
const canonical = absolute(currentPath);

// Remove any brand suffix the page may already have so it is never duplicated.
const cleanTitle = title?.replace(/\s*\|\s*(?:Bharsa\.in|Bharsa|Bharsha|ভরসা)\s*$/i, '').trim();
const defaultTitle = isEn
  ? 'Bharsha (ভরসা) Scheme 2027: Eligibility & Status'
  : 'ভরসা (Bharsha) প্রকল্প ২০২৭: যোগ্যতা ও স্ট্যাটাস';
const baseTitle = cleanTitle || defaultTitle;
// Keep titles within a search-snippet-friendly length; drop the brand suffix
// when adding it would push the title past the comfortable limit.
const brandedTitle = `${baseTitle} | Bharsa.in`;
const pageTitle = brandedTitle.length > 62 ? baseTitle : brandedTitle;

// Generate the Nav Menu
const nav = pages.map((p) => ({
  href: isEn ? (p.en ?? p.href) : p.href,
  label: isEn ? (EN_LABELS[p.href] ?? p.label) : p.label,
}));

// Check if a link is the current active page
const isActive = (href: string) => {
  const a = normalizePath(href).replace(/\/$/, '') || '/';
  const b = currentPath.replace(/\/$/, '') || '/';
  return a === b;
};

// Text Labels
const skipLabel = isEn ? 'Skip to content' : 'মূল বিষয়ে যান';
const brandLabel = isEn ? 'Bharsa.in information home' : 'Bharsa.in তথ্য প্রধান পাতা';
const langLabel = isEn ? 'Language selection' : 'ভাষা নির্বাচন';
const navLabel = isEn ? 'Main navigation' : 'প্রধান নেভিগেশন';
const adsLabel = isEn ? 'Sponsored' : 'বিজ্ঞাপন';
const portalLabel = isEn ? 'Official Portal' : 'সরকারি পোর্টালে যান';

const ogImage: string | undefined = image ?? (site as { ogImage?: string }).ogImage;
const ogImageUrl = ogImage ? absolute(ogImage) : undefined;
const keywordList = (customKeywords?.length ? customKeywords : (isEn ? keywords.en : keywords.bn)).join(', ');

// Breadcrumb structured data for every indexable, non-home page.
const breadcrumb = currentPath !== '/' && currentPath !== '/en/' && !noindex
  ? {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: isEn ? 'Home' : 'হোম',
          item: absolute(isEn ? '/en/' : '/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: cleanTitle || defaultTitle,
          item: canonical,
        },
      ],
    }
  : null;

// JSON-LD Schema
const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${site.url}#org`,
      name: 'Bharsa.in',
      alternateName: ['Bharsa', 'Bharsha', 'ভরসা'],
      url: site.url,
      logo: {
        '@type': 'ImageObject',
        url: absolute('/favicon.svg'),
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}#website`,
      name: 'Bharsa.in',
      alternateName: ['Bharsa', 'Bharsha', 'ভরসা'],
      url: site.url,
      description: site.description,
      inLanguage: ['bn-IN', 'en-IN'],
      publisher: { '@id': `${site.url}#org` },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: pageTitle,
      description,
      url: canonical,
      inLanguage: isEn ? 'en-IN' : 'bn-IN',
      isPartOf: { '@id': `${site.url}#website` },
      ...(breadcrumb ? { breadcrumb: { '@id': breadcrumb['@id'] } } : {}),
      keywords: keywordList,
    },
    ...(breadcrumb ? [breadcrumb] : []),
  ],
};

const safeJson = (data: unknown) =>
  JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
---
<!doctype html>
<html lang={isEn ? 'en-IN' : 'bn-IN'}>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#D95300" />
    <meta name="color-scheme" content="light" />
    <meta name="monetag" content="fa2c7c5f6c7a5cd47ebfa5b332748d1d" />
    <!-- Full-screen vignette ad is turned off. Uncomment to turn it on again.
    <script is:inline>(function(s){s.dataset.zone='12460488',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))</script>
    -->
    <!-- Google Tag Manager -->
    <script is:inline>
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
      var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;
      j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-K5R73R2R');
    </script>
    <title>{pageTitle}</title>

    <script is:inline async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1872078023246662" crossorigin="anonymous"></script>
    <meta name="google-adsense-account" content="ca-pub-1872078023246662" />

    <meta name="description" content={description} />
    <meta name="keywords" content={keywordList} />

    <meta name="author" content="Bharsa.in" />
    <meta name="application-name" content="Bharsa.in" />
    <link rel="canonical" href={canonical} />
    {!noindex && hasEnglish && <link rel="alternate" hreflang="bn-IN" href={absolute(bnPath)} />}
    {!noindex && hasEnglish && <link rel="alternate" hreflang="en-IN" href={absolute(enPath)} />}
    {!noindex && hasEnglish && <link rel="alternate" hreflang="x-default" href={absolute(bnPath)} />}
    <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    <meta name="robots" content={noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'} />
    <meta name="googlebot" content={noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'} />
    <meta name="bingbot" content={noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'} />

    <!-- Social Media Meta -->
    <meta property="og:type" content={ogType} />
    <meta property="og:locale" content={isEn ? 'en_IN' : 'bn_IN'} />
    {hasEnglish && <meta property="og:locale:alternate" content={isEn ? 'bn_IN' : 'en_IN'} />}
    <meta property="og:site_name" content="Bharsa.in" />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    {ogImageUrl && <meta property="og:image" content={ogImageUrl} />}
    {ogImageUrl && <meta property="og:image:secure_url" content={ogImageUrl} />}
    {ogImageUrl && <meta property="og:image:type" content="image/png" />}
    {ogImageUrl && <meta property="og:image:width" content="1200" />}
    {ogImageUrl && <meta property="og:image:height" content="630" />}
    {ogImageUrl && <meta property="og:image:alt" content={imageAlt ?? pageTitle} />}
    {ogType === 'article' && publishedTime && <meta property="article:published_time" content={publishedTime} />}
    {ogType === 'article' && modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
    {ogType === 'article' && <meta property="article:author" content="Bharsa.in" />}

    <meta name="twitter:card" content={ogImageUrl ? 'summary_large_image' : 'summary'} />
    <meta name="twitter:title" content={pageTitle} />
    <meta name="twitter:description" content={description} />
    {ogImageUrl && <meta name="twitter:image" content={ogImageUrl} />}
    {ogImageUrl && <meta name="twitter:image:alt" content={imageAlt ?? pageTitle} />}

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+Bengali:wght@400;600;700;800&display=swap"
    />
    <script is:inline type="application/ld+json" set:html={safeJson(schema)} />

    <!-- Page-specific schemas (like FAQ) -->
    <slot name="head" />

    <!-- Hide the payment banner before first paint if it was dismissed. -->
    <script is:inline>
      try {
        if (localStorage.getItem('bharsa-payment-banner-dismissed') === '1') {
          document.documentElement.classList.add('payment-banner-dismissed');
        }
      } catch (e) {}
    </script>
  </head>

  <body>
    <a class="skip-link" href="#main">{skipLabel}</a>

    <div class="payment-banner" id="payment-banner" role="region" aria-label={isEn ? 'Payment grievance announcement' : 'পেমেন্ট অভিযোগ সংক্রান্ত ঘোষণা'}>
      <div class="container payment-banner-inner">
        <span class="payment-banner-icon" aria-hidden="true">🔔</span>
        <p>{isEn ? 'Payment not received? You can now submit a grievance online through the official CMO portal.' : 'টাকা পাননি? এখনই অফিসিয়াল CMO পোর্টালে অনলাইনে অভিযোগ জমা দিতে পারেন।'}</p>
        <a class="payment-banner-cta" href={isEn ? '/en/bharsha-scheme-grievance/' : '/bharsha-scheme-grievance/'}>{isEn ? 'View guide →' : 'গাইড দেখুন →'}</a>
        <button class="payment-banner-close" id="payment-banner-close" type="button" aria-label={isEn ? 'Dismiss announcement' : 'ঘোষণা বন্ধ করুন'}>&times;</button>
      </div>
    </div>

    <div class="notice-bar">{isEn ? 'Independent information website · Not an official Government of West Bengal website' : 'স্বাধীন তথ্যভিত্তিক ওয়েবসাইট · পশ্চিমবঙ্গ সরকারের সরকারি ওয়েবসাইট নয়'}</div>

    <!-- HEADER START -->
    <header class="site-header" id="site-header">

      <!-- 1. White Top Bar (Logo + Top Links) -->
      <div class="container nav-wrap">
        <a class="brand" href={isEn ? '/en/' : '/'} aria-label={brandLabel}>
          <span class="brand-mark" aria-hidden="true">ভ</span>
          <span>
            <strong>ভরসা <small class="brand-english">BHARSHA</small></strong>
            <small>{isEn ? 'Bharsa.in · Scheme information guide' : 'Bharsa.in · প্রকল্পের তথ্য ও নির্দেশিকা'}</small>
          </span>
        </a>

        <div class="header-actions">
          <div class="top-links">
            <a href={isEn ? '/en/about/' : '/about/'}>{isEn ? 'About Us' : 'আমাদের সম্পর্কে'}</a>
            <a href={isEn ? '/en/contact/' : '/contact/'}>{isEn ? 'Contact Us' : 'যোগাযোগ'}</a>
            <a href={isEn ? '/en/privacy-policy/' : '/privacy-policy/'}>{isEn ? 'Privacy Policy' : 'গোপনীয়তা নীতি'}</a>
          </div>

          <div class="language-switch" role="group" aria-label={langLabel}>
            <a href={bnPath} lang="bn" hreflang="bn-IN" aria-current={!isEn ? 'page' : undefined}>বাংলা</a>
            {hasEnglish && (
              <>
                <span aria-hidden="true">|</span>
                <a href={enPath} lang="en" hreflang="en-IN" aria-current={isEn ? 'page' : undefined}>English</a>
              </>
            )}
          </div>
        </div>
      </div>

      <!-- 2. Dark Brown Main Navigation Bar -->
      <div class="main-nav-bar">
        <div class="container nav-wrap">
          <button
            type="button"
            class="menu-toggle"
            aria-expanded="false"
            aria-controls="site-nav"
            aria-label={isEn ? 'Open navigation menu' : 'নেভিগেশন মেনু খুলুন'}
            data-label-open={isEn ? 'Open navigation menu' : 'নেভিগেশন মেনু খুলুন'}
            data-label-close={isEn ? 'Close navigation menu' : 'নেভিগেশন মেনু বন্ধ করুন'}
          >
            <span class="menu-toggle-icon" aria-hidden="true">
              <span></span><span></span><span></span>
            </span>
            <span class="menu-toggle-label">{isEn ? 'Menu' : 'মেনু'}</span>
          </button>

          <nav id="site-nav" class="site-nav" aria-label={navLabel}>
            {nav.map((item) => (
              <a href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</a>
            ))}
            {isEn && (
              <a href="/en/bharosa-scheme-verification-list/" aria-current={isActive('/en/bharosa-scheme-verification-list/') ? 'page' : undefined}>
                Verification list
              </a>
            )}
            {!isEn && (
              <a href="/bharosa-scheme-verification-list/" aria-current={isActive('/bharosa-scheme-verification-list/') ? 'page' : undefined}>
                ভেরিফিকেশন তালিকা
              </a>
            )}
            <a class="nav-apply" href={site.officialUrl} target="_blank" rel="noopener noreferrer">
              {portalLabel} ↗
            </a>
          </nav>
        </div>
      </div>

    </header>
    <!-- HEADER END -->

    <!-- MAIN CONTENT -->
    <main id="main" class="container page-shell" tabindex="-1">
      <div class="content-column">
        <slot />
      </div>
      <aside class="sidebar" aria-label={adsLabel}>
        <SidebarAds />
      </aside>
    </main>

    <!-- FOOTER -->
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <strong>{isEn ? 'Bharsha (ভরসা) Scheme · Bharsa.in' : 'ভরসা (Bharsha) প্রকল্প · Bharsa.in'}</strong>
          <p>{isEn ? 'This is an independent information guide, not affiliated with or endorsed by any government department.' : 'এটি একটি স্বাধীন তথ্যভিত্তিক ওয়েবসাইট। কোনও সরকারি দফতরের সঙ্গে এর সম্পর্ক বা অনুমোদন নেই।'}</p>
          <p><a href={site.officialUrl} target="_blank" rel="noopener noreferrer">{isEn ? 'Official government portal' : 'সরকারি পোর্টাল'} ↗</a></p>
        </div>
        <div>
          <strong>{isEn ? 'Explore' : 'আরও জানুন'}</strong>
          {nav.slice(1).map((item) => <a href={item.href}>{item.label}</a>)}
          <a href={isEn ? '/en/important-rules/' : '/important-rules/'}>{isEn ? 'Important rules' : 'গুরুত্বপূর্ণ নিয়ম'}</a>
          <a href={isEn ? '/en/bharosa-scheme-verification-list/' : '/bharosa-scheme-verification-list/'}>{isEn ? 'Verification list (PDF)' : 'ভেরিফিকেশন তালিকা'}</a>
          <a href={isEn ? '/en/bharsha-scheme-grievance/' : '/bharsha-scheme-grievance/'}>{isEn ? 'Payment grievance' : 'পেমেন্ট অভিযোগ'}</a>
          <a href="/bharosa-scheme-2027-complete-guide/">{isEn ? 'Complete guide 2027 (Bengali)' : 'সম্পূর্ণ নির্দেশিকা ২০২৭'}</a>
          <a href={isEn ? '/en/latest-updates/' : '/latest-updates/'}>{isEn ? 'Latest updates' : 'সর্বশেষ আপডেট'}</a>
          <a href={isEn ? '/en/disclaimer/' : '/disclaimer/'}>{isEn ? 'Disclaimer' : 'দাবিত্যাগ'}</a>
          <a href={isEn ? '/en/privacy-policy/' : '/privacy-policy/'}>{isEn ? 'Privacy policy' : 'গোপনীয়তা নীতি'}</a>
        </div>
        <div>
          <strong>{isEn ? 'Government contact details (verify before use)' : 'সরকারি যোগাযোগ (ব্যবহারের আগে যাচাই করুন)'}</strong>
          <p>{site.email}</p>
          <p>{site.helpline}</p>
          <p>{site.department}</p>
        </div>
      </div>
      <div class="container footer-bottom">
        © {new Date().getFullYear()} Bharsa.in — {isEn ? 'independent information website.' : 'স্বাধীন তথ্যভিত্তিক ওয়েবসাইট।'}
      </div>
    </footer>

    <!-- FLOATING WHATSAPP BUTTON -->
    <a href="https://whatsapp.com/channel/0029VbEPjqc9xVJiiSyr1n1z" class="floating-whatsapp" target="_blank" rel="noopener noreferrer" aria-label={isEn ? 'Get updates on WhatsApp' : 'হোয়াটসঅ্যাপে আপডেট পান'}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      {isEn ? 'Get Updates' : 'আপডেট পান'}
    </a>

    <!-- SCRIPTS (Mobile Menu + Sticky Header) -->
    <script>
      const headerEl = document.querySelector('#site-header');
      const toggle = document.querySelector('.menu-toggle');
      const navEl = document.querySelector('#site-nav');
      const labelOpen = toggle?.getAttribute('data-label-open') || 'Open navigation menu';
      const labelClose = toggle?.getAttribute('data-label-close') || 'Close navigation menu';

      const paymentBanner = document.querySelector('#payment-banner');
      const paymentBannerClose = document.querySelector('#payment-banner-close');
      paymentBannerClose?.addEventListener('click', () => {
        paymentBanner?.setAttribute('hidden', '');
        document.documentElement.classList.add('payment-banner-dismissed');
        try {
          localStorage.setItem('bharsa-payment-banner-dismissed', '1');
        } catch (e) {}
      });

      const setMenu = (open: boolean) => {
        toggle?.setAttribute('aria-expanded', String(open));
        toggle?.setAttribute('aria-label', open ? labelClose : labelOpen);
        navEl?.classList.toggle('is-open', open);
        document.body.classList.toggle('menu-open', open);
      };

      toggle?.addEventListener('click', (event) => {
        event.stopPropagation();
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
      });

      navEl?.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
      });

      document.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof Node)) return;
        if (!navEl?.contains(target) && !toggle?.contains(target)) setMenu(false);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        if (toggle?.getAttribute('aria-expanded') === 'true') {
          setMenu(false);
          (toggle as HTMLElement).focus();
        }
      });

      // Reset the mobile menu when the viewport grows back to desktop size.
      const desktopQuery = window.matchMedia('(min-width: 961px)');
      desktopQuery.addEventListener?.('change', (event) => {
        if (event.matches) setMenu(false);
      });

      let ticking = false;
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          headerEl?.classList.toggle('is-scrolled', window.scrollY > 8);
          ticking = false;
        });
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    </script>
  </body>
</html>
````

### `src/pages/bharosa-scheme-2027-complete-guide.astro`

````astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import { site } from '../data';

const pageTitle = 'ভরসা প্রকল্প ২০২৭: কারা পাবেন, কী কী নথি লাগবে?';
const pageHeading = 'ভরসা প্রকল্প ২০২৭: কারা পাবেন, কী কী নথি লাগবে? সম্পূর্ণ নির্দেশিকা';
const pageDescription =
  'ভরসা প্রকল্প ২০২৭-এ কারা পাবেন, স্নাতকদের ₹২,০০০ ও নন-গ্র্যাজুয়েটদের ₹১,৫০০ ভাতা, ১৫টি নথি, বাদ পড়ার শর্ত ও ভেরিফিকেশন প্রক্রিয়া জানুন।';

const pageKeywords = [
  'ভরসা প্রকল্প ২০২৭',
  'BHARSHA scheme eligibility',
  'ভরসা প্রকল্প কারা পাবেন',
  'ভরসা প্রকল্প নথি',
  'Bharosa Scheme documents',
  'yuvashakti bharosa scheme',
  'bharosa scheme 2000 1500',
  'bharosa scheme verification',
  'ভরসা প্রকল্প আবেদন',
  'Yuba Sathi scheme 2027',
  'Yuba Sathi bharosa scheme',
  'ভরসা প্রকল্প সম্পূর্ণ নির্দেশিকা',
];

const publishedIso = '2026-12-10T10:00:00+05:30';
const modifiedIso = '2026-12-10T10:00:00+05:30';
const publishedDate = '১০ ডিসেম্বর ২০২৬';

const canonicalUrl = `${site.url}/bharosa-scheme-2027-complete-guide/`;
const socialImage = `${site.url}${site.ogImage}`;

const documents = [
  { title: 'আধার কার্ড', detail: 'আবেদনকারী, বাবা-মা এবং প্রযোজ্য ক্ষেত্রে স্বামী/স্ত্রীর আধার।' },
  { title: 'ভোটার কার্ড (EPIC)', detail: 'আবেদনকারীর ভোটার পরিচয়পত্র ও EPIC নম্বর।' },
  { title: 'প্যান কার্ড', detail: 'আবেদনকারী এবং প্রযোজ্য ক্ষেত্রে বাবা-মা ও স্বামী/স্ত্রীর প্যান।' },
  { title: 'নাম ও ঠিকানা', detail: 'আবেদনকারীর নাম ও স্থায়ী বাসস্থানের ঠিকানা।' },
  { title: 'পারিবারিক তথ্য', detail: 'বাবা-মা এবং স্বামী/স্ত্রীর নাম।' },
  { title: 'সচল মোবাইল নম্বর', detail: 'সঠিক ও কার্যকর মোবাইল নম্বর।' },
  { title: 'জন্মতারিখের প্রমাণ', detail: 'জন্মতারিখ ও তার প্রমাণপত্র।' },
  { title: 'শিক্ষাগত শংসাপত্র', detail: 'মাধ্যমিক বা সমতুল্য সার্টিফিকেট; স্নাতক হলে ডিগ্রি সার্টিফিকেট।' },
  { title: 'ITI/ভোকেশনাল সার্টিফিকেট', detail: 'প্রযোজ্য ক্ষেত্রে আইটিআই বা বৃত্তিমূলক প্রশিক্ষণের শংসাপত্র।' },
  { title: 'ব্যাঙ্কের তথ্য', detail: 'অ্যাকাউন্ট নম্বর, ব্যাঙ্কের নাম, শাখা ও IFSC কোড।' },
  { title: 'অন্নপূর্ণা স্ট্যাটাস', detail: 'অন্নপূর্ণা যোজনার সুবিধা পাচ্ছেন কি না তার প্রমাণ।' },
  { title: 'অন্যান্য সুরক্ষা প্রকল্পের প্রমাণ', detail: 'অন্য কোনো সরকারি সামাজিক সুরক্ষা প্রকল্পের সুবিধা পেলে তার নথি।' },
  { title: 'জাতিগত সার্টিফিকেট', detail: 'প্রযোজ্য ক্ষেত্রে SC/ST/OBC সার্টিফিকেট।' },
  { title: 'ধর্ম সংক্রান্ত তথ্য', detail: 'প্রয়োজনীয় তথ্য।' },
  { title: 'পরিবারের আবেদন সংখ্যা', detail: 'একই পরিবার থেকে কতজন আবেদন করেছেন তার হিসাব।' },
];

const faqs = [
  {
    q: 'পশ্চিমবঙ্গের ভরসা প্রকল্পে কারা আবেদন করতে পারবেন?',
    a: 'পশ্চিমবঙ্গের স্থায়ী বাসিন্দা, শিক্ষিত অথচ কর্মহীন যুবক-যুবতীরা (২১–৪৫ বছর) আবেদন করতে পারবেন। স্নাতক ও অস্নাতক—উভয় শ্রেণির আবেদনকারীরাই যোগ্য।',
  },
  {
    q: 'ভরসা প্রকল্পে আবেদনের জন্য বয়স কত হতে হবে?',
    a: '২০২৭ সালের ১ জানুয়ারি তারিখ অনুযায়ী আবেদনকারীর বয়স ২১ থেকে ৪৫ বছরের মধ্যে হতে হবে।',
  },
  {
    q: 'কী কী নথি প্রয়োজন?',
    a: 'আধার, ভোটার কার্ড, প্যান কার্ড, স্থায়ী ঠিকানা, পারিবারিক তথ্য, সচল মোবাইল নম্বর, ব্যাঙ্ক অ্যাকাউন্টের বিবরণ, শিক্ষাগত শংসাপত্র এবং প্রযোজ্য ক্ষেত্রে SC/ST/OBC সার্টিফিকেট। মোট ১৫টি নথি যাচাই করা হবে।',
  },
  {
    q: 'অন্য সরকারি প্রকল্পের সুবিধা পেলে কি আবেদন করা যাবে?',
    a: 'অন্নপূর্ণা বা অন্য সামাজিক সুরক্ষা প্রকল্পের সুবিধাভোগীরা সাধারণভাবে ভরসা প্রকল্পের আর্থিক সাহায্য পাবেন না। তবে ‘মানবিক’ প্রকল্পের প্রতিবন্ধী পেনশনপ্রাপকদের ক্ষেত্রে ব্যতিক্রম রয়েছে।',
  },
  {
    q: 'সুবিধা কত বছর পর্যন্ত পাওয়া যাবে?',
    a: 'কর্মহীন হিসেবে সর্বাধিক পাঁচ বছর এই প্রকল্পের সুবিধা পাওয়া যাবে। তবে চাকরি পেলে যোগ্যতা পুনরায় যাচাই করা হবে।',
  },
  {
    q: 'চাকরি পেলে কি সাহায্য বন্ধ হয়ে যাবে?',
    a: 'হ্যাঁ। প্রকল্পের সুবিধা যাতে শুধুমাত্র যোগ্য বেকার যুবক-যুবতীরাই পান, তার জন্য নিয়মিত তথ্য যাচাইয়ের ব্যবস্থা রাখা হয়েছে। কেউ চাকরি পেলে সংশ্লিষ্ট দফতরের মাধ্যমে তথ্য যাচাই করে সুবিধা বন্ধ করা হবে।',
  },
];

const bnNumber = (value: number) =>
  String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl}#article`,
  headline: pageHeading,
  description: pageDescription,
  inLanguage: 'bn-IN',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': canonicalUrl,
  },
  image: socialImage,
  datePublished: publishedIso,
  dateModified: modifiedIso,
  author: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/favicon.svg`,
    },
  },
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${site.url}#website`,
    name: 'Bharsa.in',
    url: site.url,
  },
  keywords: pageKeywords.join(', '),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};
---

<BaseLayout
  lang="bn"
  title={pageTitle}
  description={pageDescription}
  keywords={pageKeywords}
  hasEnglish={false}
  ogType="article"
  publishedTime={publishedIso}
  modifiedTime={modifiedIso}
  imageAlt="ভরসা প্রকল্প ২০২৭ সম্পূর্ণ নির্দেশিকা"
>
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(articleSchema)} />
    <script type="application/ld+json" set:html={JSON.stringify(faqSchema)} />
  </Fragment>

  <p class="breadcrumb"><a href="/">হোম</a> / <a href="/latest-updates/">সর্বশেষ আপডেট</a> / সম্পূর্ণ নির্দেশিকা</p>

  <span class="eyebrow">সর্বশেষ আপডেট · {publishedDate}</span>
  <h1 class="page-title">{pageHeading}</h1>
  <p class="article-meta">
    প্রকাশিত: {publishedDate} · সর্বশেষ সম্পাদনা: {publishedDate} · bharsa.in
  </p>

  <p class="lead">
    রাজ্যের কর্মহীন যুবক-যুবতীদের জন্য ‘ভরসা’ (BHARSHA) প্রকল্প চালু করেছে রাজ্য সরকার।
    <strong>২০২৭ সালের ১ জানুয়ারি</strong> থেকে এই প্রকল্পের সুবিধা পাবেন আবেদনকারীরা।
    উপভোক্তাদের জন্য ইতিমধ্যেই স্ট্যান্ডার্ড অপারেটিং প্রসিডিওর (SOP) প্রকাশ করেছে রাজ্যের
    যুব কল্যাণ ও ক্রীড়া দপ্তর।
  </p>
  <p>
    স্নাতক এবং অস্নাতক—দুই শ্রেণির আবেদনকারীরাই এই প্রকল্পের আওতায় আসতে পারবেন। তবে ২০২৭ সালের
    ১ জানুয়ারি তারিখে আবেদনকারীর বয়স <strong>২১ থেকে ৪৫ বছরের</strong> মধ্যে হতে হবে। এই প্রকল্পের
    সুবিধা পেতে কী কী যোগ্যতা প্রয়োজন, কী নথি লাগবে এবং কারা বাদ পড়বেন—জেনে নিন বিস্তারিত।
  </p>

  <div class="callout">
    <strong>📌 অফিসিয়াল ওয়েবসাইট</strong>
    <p>
      <a href={site.officialUrl} target="_blank" rel="noopener noreferrer">bharsha.wb.gov.in</a><br />
      <strong>অ্যাপ:</strong> ‘BHARSHA’ নামে অ্যাপ ডাউনলোড করা যাবে।<br />
      <strong>আবেদন শুরু:</strong> প্রকাশের সময়ে অনলাইন বা অফলাইন আবেদন প্রক্রিয়া শুরু হয়নি।
    </p>
  </div>

  <div class="alert alert-warn" role="note">
    <span class="alert-icon" aria-hidden="true">⚠️</span>
    <div>
      <strong>তথ্য যাচাই করুন</strong>
      <p>
        এই গাইডের ভাতার মেয়াদ, পারিবারিক আয়ের সীমা এবং ভবিষ্যতে ভাতা বৃদ্ধি সংক্রান্ত কিছু তথ্য
        প্রাথমিক বা সংবাদভিত্তিক। সরকারি বিজ্ঞপ্তি, গেজেট বা পোর্টালে চূড়ান্ত তথ্য যাচাই করুন।
      </p>
    </div>
  </div>

  <nav class="toc" aria-label="এই পাতার বিষয়বস্তু">
    <div class="toc-title">এই পাতায় যা থাকছে</div>
    <ol>
      <li><a href="#amount">কত টাকা পাওয়া যাবে</a></li>
      <li><a href="#eligibility">কারা আবেদন করতে পারবেন</a></li>
      <li><a href="#exclusion">কারা সুবিধা পাবেন না</a></li>
      <li><a href="#documents">ভেরিফিকেশনের ১৫টি নথি</a></li>
      <li><a href="#verification">ভেরিফিকেশন প্রক্রিয়া</a></li>
      <li><a href="#faq">সাধারণ জিজ্ঞাসা</a></li>
    </ol>
  </nav>

  <section id="amount" class="section article-section">
    <h2>১. ভরসা প্রকল্পে কত টাকা পাওয়া যাবে?</h2>
    <p>
      সরকারি নির্দেশিকা অনুযায়ী, প্রথম ১৫ মাসের জন্য নিম্নলিখিত হারে মাসিক ভাতা প্রদান করা হবে।
      একটি পরিবার থেকে সর্বাধিক <strong>দু’জন</strong> এই সুবিধা পেতে পারবেন।
    </p>

    <div class="table-scroll" role="region" aria-label="ভরসা প্রকল্পের মাসিক ভাতার হার" tabindex="0">
      <table>
        <thead>
          <tr>
            <th scope="col">শ্রেণি</th>
            <th scope="col">মাসিক ভাতা (প্রথম ১৫ মাস)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="শ্রেণি">স্নাতক (Graduate) ও ভোকেশনাল/ITI প্রশিক্ষণপ্রাপ্ত</td>
            <td data-label="মাসিক ভাতা"><strong>২,০০০ টাকা</strong></td>
          </tr>
          <tr>
            <td data-label="শ্রেণি">নন-গ্র্যাজুয়েট (কমপক্ষে মাধ্যমিক উত্তীর্ণ)</td>
            <td data-label="মাসিক ভাতা"><strong>১,৫০০ টাকা</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      প্রথম কিস্তির টাকা <strong>ফেব্রুয়ারি ২০২৭</strong>-এর দ্বিতীয় সপ্তাহ নাগাদ অ্যাকাউন্টে ঢোকার
      সম্ভাবনা রয়েছে। এপ্রিল ২০২৮ থেকে স্নাতকদের ভাতা <strong>৩,০০০ টাকা</strong> পর্যন্ত বাড়ানোর
      ঘোষণা রয়েছে বলে প্রদত্ত তথ্যে উল্লেখ আছে।
    </p>
    <p><a href="/benefits/">ভাতা ও পেমেন্ট সম্পর্কে বিস্তারিত দেখুন →</a></p>
  </section>

  <section id="eligibility" class="section article-section">
    <h2>২. যোগ্যতা: কারা আবেদন করতে পারবেন?</h2>
    <ul class="checklist">
      <li><strong>বয়স:</strong> ১ জানুয়ারি ২০২৭ তারিখ অনুযায়ী ২১ থেকে ৪৫ বছরের মধ্যে হতে হবে।</li>
      <li><strong>শিক্ষাগত যোগ্যতা:</strong> কমপক্ষে মাধ্যমিক বা সমতুল্য উত্তীর্ণ হতে হবে। স্নাতক ডিগ্রিধারীদের অগ্রাধিকার।</li>
      <li><strong>বাসস্থান:</strong> পশ্চিমবঙ্গের স্থায়ী বাসিন্দা হতে হবে।</li>
      <li><strong>কর্মহীনতা:</strong> আবেদনকারী বর্তমানে বেকার থাকতে হবে; কোনো স্থায়ী চাকরি বা কর্মসংস্থানের সঙ্গে যুক্ত থাকা চলবে না।</li>
      <li><strong>পারিবারিক আয়:</strong> পরিবারের মাসিক আয় ১ লক্ষ টাকার মধ্যে হতে হবে বলে প্রদত্ত তথ্যে উল্লেখ আছে।</li>
      <li><strong>ভোটার তালিকা:</strong> ভোটার তালিকায় নাম থাকতে হবে।</li>
      <li><strong>পরিবার প্রতি সীমা:</strong> একই পরিবার থেকে সর্বাধিক দু’জন আবেদন করতে পারবেন।</li>
    </ul>
    <div class="callout">
      <strong>নোট</strong>
      <p>
        পারিবারিক আয়ের সীমা ও অন্যান্য শর্তের চূড়ান্ত ব্যাখ্যার জন্য সরকারি বিজ্ঞপ্তি দেখুন।
        আমাদের <a href="/eligibility/">যোগ্যতা পৃষ্ঠায়</a> শর্তগুলি বিস্তারিতভাবে সাজানো আছে;
        সেখানে পারিবারিক আয়ের সীমা সম্পর্কে প্রদত্ত তথ্য ভিন্ন হতে পারে।
      </p>
    </div>
  </section>

  <section id="exclusion" class="section article-section">
    <h2>৩. কারা ভরসা প্রকল্পের সুবিধা পাবেন না?</h2>
    <div class="alert alert-danger">
      <span class="alert-icon" aria-hidden="true">❌</span>
      <div>
        <strong>বাদ পড়ার শর্ত</strong>
        <ul class="checklist" style="margin-bottom: 0;">
          <li><strong>অন্নপূর্ণা যোজনার</strong> সুবিধাভোগীরা সাধারণভাবে ভরসা প্রকল্পের জন্য যোগ্য নন।</li>
          <li>রাজ্যের অন্য কোনো <strong>সামাজিক সুরক্ষা প্রকল্পের</strong> আর্থিক সহায়তা পেলে ভরসা প্রকল্পের টাকা পাওয়া যাবে না।</li>
          <li><strong>স্থায়ী চাকরি</strong> থাকলে যোগ্য নন।</li>
        </ul>
      </div>
    </div>
    <p>
      <strong>ব্যতিক্রম:</strong> ‘মানবিক’ প্রকল্পের মতো প্রতিবন্ধী পেনশনপ্রাপকদের ক্ষেত্রে শিথিলতা
      রাখা হয়েছে বলে প্রদত্ত তথ্যে উল্লেখ আছে।
    </p>
  </section>

  <section id="documents" class="section article-section">
    <h2>৪. ভেরিফিকেশনের জন্য ১৫টি নথি</h2>
    <p>
      সরকারি নির্দেশিকা অনুযায়ী, উপভোক্তা নির্বাচনে মোট <strong>১৫ ধরনের নথি ও তথ্য</strong> যাচাই
      করা হবে। বিস্তারিত তালিকা আমাদের <a href="/documents/">প্রয়োজনীয় নথিপত্র পৃষ্ঠায়</a>ও দেখুন।
    </p>

    <div class="document-grid">
      {documents.map((document, index) => (
        <article class="document-card">
          <h3><span class="doc-number">{bnNumber(index + 1)}.</span> {document.title}</h3>
          <p>{document.detail}</p>
        </article>
      ))}
    </div>

    <p>
      এছাড়াও <strong>স্বঘোষণাপত্র</strong> (পঞ্চায়েত/ওয়ার্ড থেকে দেওয়া হবে) এবং
      <strong>SIR ২০২৬-এ নাম থাকার প্রমাণ</strong> জমা দিতে হতে পারে।
    </p>
  </section>

  <section id="verification" class="section article-section">
    <h2>৫. ভেরিফিকেশন প্রক্রিয়া: কীভাবে যাচাই হবে?</h2>
    <p>
      পুরনো যুবসাথী প্রকল্পের আবেদনকারীদের তথ্য নতুন করে যাচাই করা হচ্ছে। যাচাই প্রক্রিয়াটি
      সম্পূর্ণ নির্দেশিকা অনুযায়ী পরিচালিত হবে। জেলা ও ব্লকভিত্তিক তালিকার লিঙ্ক
      <a href="/bharosa-scheme-verification-list/">ভেরিফিকেশন তালিকা পৃষ্ঠায়</a> দেখুন।
    </p>

    <h3>গ্রাম পঞ্চায়েত এলাকায়</h3>
    <ul class="checklist">
      <li>পঞ্চায়েত-ভিত্তিক উপভোক্তাদের তথ্য নির্দিষ্ট মোবাইল অ্যাপে দেওয়া হবে।</li>
      <li>ব্লক ডেভেলপমেন্ট অফিসার (BDO) নিশ্চিত করবেন যাতে প্রতিটি গ্রাম পঞ্চায়েত তাদের এলাকার তথ্য দেখতে পারে।</li>
      <li>প্রতিটি পঞ্চায়েত অফিসে যাচাইয়ের জন্য টেবিল থাকবে; প্রতিটি টেবিলে অন্তত দু’জন কর্মী থাকবেন (একজন অ্যাপ পরিচালনায়, অন্যজন সহায়ক)।</li>
    </ul>

    <h3>পুরসভা ও পুরনিগম এলাকায়</h3>
    <ul class="checklist">
      <li>ওয়ার্ড-ভিত্তিক তথ্য যাচাই করা হবে।</li>
      <li>প্রতিটি ওয়ার্ড অফিসে যাচাইয়ের ব্যবস্থা থাকবে; প্রতিটি টেবিলে অন্তত দু’জন আশা কর্মী বা উপযুক্ত কর্মী থাকবেন।</li>
      <li>পুর কমিশনার নিশ্চিত করবেন যাতে প্রতিটি ওয়ার্ড তাদের এলাকার উপভোক্তাদের তথ্য যাচাই করতে পারে।</li>
    </ul>

    <h3>আবেদনকারীর উপস্থিতি ও পরিকাঠামো</h3>
    <ul class="checklist">
      <li>যাচাইয়ের আগে আবেদনকারীকে ফোনে বা অন্য মাধ্যমে জানানো হবে।</li>
      <li><strong>যাচাই প্রক্রিয়া চলাকালীন আবেদনকারীর সশরীরে উপস্থিত থাকা বাধ্যতামূলক।</strong></li>
      <li>টেবিল, চেয়ার, ইন্টারনেট সংযোগ, মোবাইল চার্জিং, পানীয় জল ও শৌচাগারের ব্যবস্থা থাকবে।</li>
      <li>প্রতিটি যাচাই শিবিরকে প্রতিদিন <strong>বিকেল ৫টার মধ্যে</strong> রিপোর্ট জমা দিতে হবে।</li>
    </ul>

    <h3>কোথায় নাম যাচাই করবেন?</h3>
    <ul class="checklist">
      <li>নিজের এলাকার <strong>গ্রাম পঞ্চায়েত অফিস</strong>।</li>
      <li>সংশ্লিষ্ট <strong>ব্লক উন্নয়ন আধিকারিকের (BDO) অফিস</strong>।</li>
      <li><strong>পুরসভা বা ওয়ার্ড অফিস</strong>।</li>
      <li>নির্দিষ্ট <strong>ভেরিফিকেশন ক্যাম্প</strong>।</li>
    </ul>
  </section>

  <section id="faq" class="section article-section">
    <h2>৬. সাধারণ জিজ্ঞাসা (FAQ)</h2>
    {faqs.map((faq, index) => (
      <details class="faq-item">
        <summary>প্রশ্ন {bnNumber(index + 1)}: {faq.q}</summary>
        <p>{faq.a}</p>
      </details>
    ))}
  </section>

  <section class="section article-section">
    <h2>সম্পর্কিত ভরসা প্রকল্পের নির্দেশিকা</h2>
    <div class="guides-grid">
      <a href="/eligibility/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">✅</span>
        <div>
          <h3>যোগ্যতা ও বয়সসীমা</h3>
          <p>সাতটি শর্ত, বয়স গণনা ও ভোটার তালিকার নিয়ম জানুন।</p>
        </div>
      </a>
      <a href="/benefits/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">💰</span>
        <div>
          <h3>মাসিক ভাতা</h3>
          <p>স্নাতক ও নন-গ্র্যাজুয়েটদের ভাতার পরিমাণ দেখুন।</p>
        </div>
      </a>
      <a href="/documents/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">📄</span>
        <div>
          <h3>প্রয়োজনীয় নথিপত্র</h3>
          <p>আবেদনের আগে কোন কাগজপত্র প্রস্তুত রাখবেন তা জানুন।</p>
        </div>
      </a>
      <a href="/bharosa-scheme-verification-list/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">📑</span>
        <div>
          <h3>ভেরিফিকেশন তালিকা</h3>
          <p>জেলা ও ব্লকভিত্তিক তালিকার লিঙ্ক ও অবস্থা দেখুন।</p>
        </div>
      </a>
    </div>
  </section>

  <div class="disclaimer-box">
    <strong>⚠️ দাবিত্যাগ (Disclaimer):</strong>
    এই পোস্টে দেওয়া তথ্য সাধারণ জ্ঞানের জন্য এবং সরকারি নির্দেশিকা ও সংবাদ প্রতিবেদনের ভিত্তিতে
    তৈরি। প্রকল্পের চূড়ান্ত যোগ্যতা, নথির তালিকা, ভাতার পরিমাণ ও তারিখের জন্য অবশ্যই
    <a href={site.officialUrl} target="_blank" rel="noopener noreferrer">bharsha.wb.gov.in</a>
    বা সরকারি নোটিফিকেশন দেখুন। <strong>bharsa.in</strong> কোনো সরকারি ওয়েবসাইট নয়।
  </div>

  <div class="last-updated">
    <strong>তথ্য হালনাগাদ:</strong> {publishedDate}। কোনও তথ্য পরিবর্তিত হলে যাচাই করে এই পেজ
    আপডেট করুন।
    <br />
    <a class="back-top" href="#top">↑ পৃষ্ঠার উপরে ফিরে যান</a>
  </div>
</BaseLayout>

<style>
  .article-meta {
    color: var(--muted);
    font-size: 0.88rem;
    margin: -4px 0 20px;
  }

  .article-section h2 {
    scroll-margin-top: 120px;
  }

  .toc {
    margin: 24px 0;
    padding: 20px 22px;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(138, 43, 0, 0.04);
  }

  .toc-title {
    font-weight: 800;
    color: var(--deep);
    margin-bottom: 8px;
  }

  .toc ol {
    margin: 0;
    padding-left: 22px;
    columns: 2;
    column-gap: 36px;
  }

  .toc li {
    break-inside: avoid;
    padding: 3px 0;
  }

  .toc a {
    color: var(--muted);
    text-decoration: none;
  }

  .toc a:hover {
    color: var(--deep);
    text-decoration: underline;
  }

  .table-scroll {
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: 12px;
    margin: 20px 0;
    -webkit-overflow-scrolling: touch;
  }

  .table-scroll table {
    min-width: 560px;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .table-scroll:focus-visible {
    outline: 3px solid rgba(217, 83, 0, 0.35);
    outline-offset: 3px;
  }

  .document-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin: 18px 0;
  }

  .document-card {
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 16px 18px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(138, 43, 0, 0.03);
  }

  .document-card h3 {
    margin: 0 0 5px;
    font-size: 1rem;
  }

  .document-card p {
    margin: 0;
    font-size: 0.9rem;
  }

  .doc-number {
    color: var(--orange);
    font-weight: 800;
  }

  .disclaimer-box {
    margin-top: 30px;
    padding: 19px;
    background: #fff8e8;
    border-left: 4px solid #d99a22;
    border-radius: 8px;
    font-size: 0.92rem;
    color: var(--deep);
  }

  .last-updated {
    margin-top: 24px;
    padding-top: 16px;
    border-top: 1px solid var(--line);
    color: var(--muted);
    font-size: 0.86rem;
  }

  .back-top {
    display: inline-block;
    margin-top: 14px;
    font-weight: 700;
  }

  @media (max-width: 700px) {
    .toc ol {
      columns: 1;
    }

    .document-grid {
      grid-template-columns: 1fr;
    }
  }
</style>

````

### `src/pages/bharosa-scheme-verification-list.astro`

````astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import { site } from '../data';

const pageTitle = 'ভরসা (Bharsha) প্রকল্পের ভেরিফিকেশন তালিকা ২০২৬';
const pageDescription =
  'ভরসা (Bharsha) প্রকল্পের ভেরিফিকেশন তালিকা — যুবশক্তি (Yuba Sathi) নামেও পরিচিত। জেলা ও ব্লকভিত্তিক PDF লিঙ্ক, প্রয়োজনীয় নথি ও ক্যাম্পের তথ্য।';

const pageKeywords = [
  // Primary Bengali keywords
  'যুবশক্তি ভরসা প্রকল্প ভেরিফিকেশন তালিকা',
  'ভরসা প্রকল্প ভেরিফিকেশন তালিকা',
  'ভরসা প্রকল্প ভেরিফিকেশন লিস্ট',
  'যুবশক্তি ভেরিফিকেশন লিস্ট',
  'যুব শক্তি ভেরিফিকেশন তালিকা',
  'ভরসা প্রকল্প PDF তালিকা',
  'ভরসা প্রকল্প জেলা ভিত্তিক তালিকা',
  'ভরসা প্রকল্প ব্লক ভিত্তিক তালিকা',
  'ভরসা প্রকল্প গ্রাম পঞ্চায়েত তালিকা',
  'ভরসা প্রকল্প ভেরিফিকেশন নথিপত্র',
  'ভরসা প্রকল্প ক্যাম্পের তালিকা',
  'ভরসা প্রকল্প আবেদন যাচাই তালিকা',

  // English keywords
  'Bharosa scheme verification list',
  'Bharosa scheme list West Bengal',
  'Yuvashakti verification list West Bengal',
  'Yuva Shakti verification list',
  'Bharsha scheme verification list',
  'West Bengal verification list 2026',
  'Bharosa scheme PDF list',
  'District wise verification list West Bengal',
  'Block wise verification list West Bengal',
  'Gram Panchayat verification list',
  'Bharosa scheme document verification',
  'Bharosa scheme beneficiary list',

  // Roman Bengali and common search variations
  'bharsa prakalpa',
  'bharsa scheme',
  'bharsa verification list',
  'bharsa wb gov in',
  'bharosa scheme list',
  'bharasa scheme',
  'bhorsha scheme',
  'vorsa scheme list',
  'vorsa scheme',
  'varsha scheme',
  'varsha scheme status check',
  'jubo shakti',
  'yuva shakti',
  'jubo shakti verification list',
  'bharsa prakalpa verification list',
  'bharosa prakalpa list'
];
const publishedIso = '2026-12-10T10:00:00+05:30';
const modifiedIso = '2026-12-11T01:00:00+05:30';
const publishedDate = '১০ ডিসেম্বর ২০২৬';
const modifiedDate = '১১ ডিসেম্বর ২০২৬';

const canonicalUrl = `${site.url}/bharosa-scheme-verification-list/`;
const socialImage = `${site.url}${site.ogImage}`;

type PdfLink = { label: string; href: string };
type District = { name: string; links: PdfLink[]; note: string };


const districts: District[] = [
  {
    name: 'দার্জিলিং',
    links: [
      {
        label: 'PDF: ফাঁসিদেওয়া',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Beneficiary_List_DARJEELING_FANSIDEOA.pdf',
      },
    ],
    note: 'অন্যান্য ব্লকের জন্য স্থানীয় সরকারি অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'কালিম্পং',
    links: [],
    note: 'স্থানীয় পঞ্চায়েত বা BDO অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'জলপাইগুড়ি',
    links: [],
    note: 'স্থানীয় পঞ্চায়েত বা BDO অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'কোচবিহার',
    links: [
      {
        label: 'PDF: মাথাভাঙা-I, পাচাগড়',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Beneficiary_List_PACHAGARH.pdf',
      },
    ],
    note: 'অন্যান্য ব্লকের জন্য স্থানীয় সরকারি অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'আলিপুরদুয়ার',
    links: [
      {
        label: 'PDF: আলিপুরদুয়ার জেলার তালিকা',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Md360news-Alipurduar-compressed.pdf',
      },
    ],
    note: 'ডাউনলোডের আগে জেলা ও ব্লকের নাম মিলিয়ে নিন।',
  },
  {
    name: 'উত্তর দিনাজপুর',
    links: [],
    note: 'স্থানীয় পঞ্চায়েত বা BDO অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'দক্ষিণ দিনাজপুর',
    links: [
      {
        label: 'PDF: বালুরঘাট, ডাঙ্গা',
        href: 'https://drive.google.com/file/d/1F4MgYsrjFPjGaUWWuslkAZQUR52iAbm6/view',
      },
    ],
    note: 'Google Drive লিঙ্কটি তৃতীয় পক্ষের মাধ্যমে হোস্ট করা হয়েছে।',
  },
  {
    name: 'হাওড়া',
    links: [],
    note: 'স্থানীয় পুরসভা বা ওয়ার্ড অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'হুগলি',
    links: [],
    note: 'স্থানীয় পুরসভা বা পঞ্চায়েত অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'কলকাতা',
    links: [],
    note: 'নিকটস্থ কর্পোরেশন বা ওয়ার্ড অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'বীরভূম',
    links: [
      {
        label: 'PDF: নলহাটি-I, কৈথা-II',
        href: 'https://files.yubashakti.co.in/pdf/birbhum-yuvasathi-list.pdf',
      },
    ],
    note: 'তালিকায় আপনার ব্লকের নাম রয়েছে কি না যাচাই করুন।',
  },
  {
    name: 'উত্তর ২৪ পরগনা',
    links: [
      {
        label: 'PDF: বাগদা ব্লক, হেলেঞ্চা GP (১,২৬৭টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/uttar-24-parganas-list-2.pdf',
      },
    ],
    note: 'এই তালিকায় শুধুমাত্র উল্লেখিত ব্লক ও গ্রাম পঞ্চায়েত অন্তর্ভুক্ত রয়েছে।',
  },
  {
    name: 'দক্ষিণ ২৪ পরগনা',
    links: [],
    note: 'স্থানীয় পুরসভা বা পঞ্চায়েত অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'মুর্শিদাবাদ',
    links: [
      {
        label: 'PDF: মুর্শিদাবাদ জেলার তালিকা',
        href: 'https://files.yubashakti.co.in/pdf/murshidabad.pdf',
      },
      {
        label: 'PDF: মুর্শিদাবাদ তালিকা ১ (বিকল্প কপি)',
        href: 'https://drive.google.com/file/d/15hfDURvFXj1x_F7YFh5gWvpl2cBR1OLY/view',
      },
      {
        label: 'PDF: ফরাক্কা',
        href: 'https://files.yubashakti.co.in/pdf/murshidabad-farakka.pdf',
      },
      {
        label: 'PDF: ফরাক্কা (বিকল্প কপি)',
        href: 'https://drive.google.com/file/d/1zyip9EdShLL0ke44wPfrC0kr6Kdzww1v/view',
      },
      {
        label: 'PDF: বেণ্ডামঙ্গা',
        href: 'https://files.yubashakti.co.in/pdf/bendamga-yuvasathi-list.pdf',
      },
      {
        label: 'PDF: বেণ্ডামঙ্গা (বিকল্প কপি)',
        href: 'https://drive.google.com/file/d/1lldN2gWhUP34fBbxHoRKid86sVeggI6g/view',
      },
      {
        label: 'PDF: সুতি-I ব্লক, নূরপুর (১,৯৫২টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/murshidabad-suti-nurpur-list.pdf',
      },
    ],
    note: 'মোট ৭টি আলাদা লিঙ্ক রয়েছে। খোলার আগে নিজের ব্লকের নাম মিলিয়ে নিন।',
  },
  {
    name: 'নদিয়া',
    links: [
      {
        label: 'PDF: শান্তিপুর',
        href: 'https://files.yubashakti.co.in/pdf/nadia-shantipur.pdf',
      },
      {
        label: 'PDF: শান্তিপুর, আরবান্দি-I (বিকল্প কপি)',
        href: 'https://drive.google.com/file/d/1Bq-OieUiUuw6X_WVtcVVvwE0ITdbQKFM/view',
      },
    ],
    note: 'দুটি আলাদা লিঙ্ক রয়েছে। ব্লক ও গ্রাম পঞ্চায়েতের নাম মিলিয়ে নিন।',
  },
    {
    name: 'মালদা',
    links: [],
    note: 'স্থানীয় পঞ্চায়েত বা BDO অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'পশ্চিম বর্ধমান',
    links: [],
    note: 'স্থানীয় পুরসভা বা BDO অফিসে যোগাযোগ করুন।',
  },
  {
    name: 'পূর্ব বর্ধমান',
    links: [
      {
        label: 'PDF: মণ্ডলগ্রাম GP',
        href: 'https://drive.google.com/file/d/1UrWFWiTO1IQQLo-I0JYviRFr-cGXJqhr/view',
      },
      {
        label: 'PDF: পূর্ব বর্ধমান তালিকা ২',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Md360website-compressed.pdf',
      },
    ],
    note: 'খোলার আগে নিজের ব্লক ও গ্রাম পঞ্চায়েতের নাম মিলিয়ে নিন।',
  },
  {
    name: 'পশ্চিম মেদিনীপুর',
    links: [
      {
        label: 'PDF: মাকলি (১,১৭২টি এন্ট্রি) ও গড়বেতা-II',
        href: 'https://files.yubashakti.co.in/pdf/paschim-medinipur-list.pdf',
      },
    ],
    note: 'আপনার ব্লক বা গ্রাম পঞ্চায়েত এই তালিকায় অন্তর্ভুক্ত রয়েছে কি না যাচাই করুন।',
  },
  {
    name: 'পূর্ব মেদিনীপুর',
    links: [
      {
        label: 'PDF: এগরা-II ব্লক, বসুদেবপুর GP (১,২১৭টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/purba-medinipur-list.pdf',
      },
      {
        label: 'PDF: মহম্মদপুর-II',
        href: 'https://drive.google.com/file/d/1eKQoN7_bL5_IlZf2r1mS3QXF8xlNInD0/view',
      },
    ],
    note: 'দুটি আলাদা লিঙ্ক রয়েছে। ব্লক ও গ্রাম পঞ্চায়েতের নাম মিলিয়ে নিন।',
  },
  {
    name: 'পুরুলিয়া',
    links: [
      {
        label: 'PDF: মানবাজার-I ব্লক, বামনিমাঝিহিরা GP (৯২৫টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/purulia-list-1.pdf',
      },
      {
        label: 'PDF: মানবাজার-I ব্লক, চন্দ্র-পাইরাচালি GP (১,১৫০টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/purulia-list-2.pdf',
      },
      {
        label: 'PDF: পুরুলিয়া জেলার তালিকা',
        href: 'https://files.yubashakti.co.in/pdf/purulia-bharsha.pdf',
      },
      {
        label: 'PDF: পুরুলিয়ার অতিরিক্ত তালিকা (বিকল্প কপি)',
        href: 'https://drive.google.com/file/d/15RINvP6c2LQOLgbiTGy-RF5qNPBKpLDR/view',
      },
    ],
    note: 'মোট ৪টি লিঙ্ক রয়েছে। নিজের ব্লক ও গ্রাম পঞ্চায়েত অনুযায়ী সঠিক তালিকা খুলুন।',
  },
  {
    name: 'বাঁকুড়া',
    links: [
      {
        label: 'PDF: বাঁকুড়া-II ব্লক, পুরন্দরপুর GP (১,২৯২টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/bankura-list-7.pdf',
      },
      {
        label: 'PDF: গোপালপুর, মসিয়াড়া ও বাহারামুড়ি (সম্মিলিত তালিকা)',
        href: 'https://files.yubashakti.co.in/pdf/bankura.pdf',
      },
      {
        label: 'PDF: গোপালপুর',
        href: 'https://files.yubashakti.co.in/pdf/bankura-gopalpur-list.pdf',
      },
      {
        label: 'PDF: মসিয়াড়া',
        href: 'https://files.yubashakti.co.in/pdf/bankura-moshiara-list.pdf',
      },
      {
        label: 'PDF: বাহারামুড়ি',
        href: 'https://files.yubashakti.co.in/pdf/bankura-baharamuri-list.pdf',
      },
      {
        label: 'PDF: রাঙা ও মালিয়ান',
        href: 'https://files.yubashakti.co.in/pdf/bankura-ranga-maliyan-list.pdf',
      },
    ],
    note: 'মোট ৬টি লিঙ্ক রয়েছে। নিজের গ্রাম পঞ্চায়েত অনুযায়ী সঠিক PDF খুলুন।',
  },
  {
    name: 'ঝাড়গ্রাম',
    links: [
      {
        label: 'PDF: নয়াগ্রাম ব্লক, বালিগেড়িয়া (৯৬৩টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram-baligeria-list.pdf',
      },
      {
        label: 'PDF: বালিগেড়িয়া (বিকল্প কপি)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram.pdf',
      },
      {
        label: 'PDF: নয়াগ্রাম ব্লক, বারাখাকরি (৭১৫টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram-barakhakri-list.pdf',
      },
      {
        label: 'PDF: বিনপুর-I ব্লক, সিজুয়া (৮৬২টি এন্ট্রি)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram-sijua-list.pdf',
      },
    ],
    note: 'মোট ৪টি লিঙ্ক রয়েছে। ব্লক ও গ্রাম পঞ্চায়েতের নাম মিলিয়ে নিন।',
  },
];

const firstPdfLink = districts.find(
  (district) => district.links.length > 0
)?.links[0];

const documentGroups = [
  {
    title: 'আবেদনকারীর ব্যক্তিগত নথিপত্র',
    items: [
      'আধার কার্ড',
      'ভোটার কার্ড (EPIC)',
      'প্যান কার্ড',
      'সাম্প্রতিক পাসপোর্ট সাইজের ছবি',
      'শিক্ষাগত মার্কশিট ও শংসাপত্র',
      'জাতিগত শংসাপত্র (প্রযোজ্য ক্ষেত্রে)',
    ],
  },
  {
    title: 'বাবার প্রয়োজনীয় নথিপত্র',
    items: [
      'বাবার আধার কার্ড',
      'বাবার প্যান কার্ড',
      'বাবার ভোটার কার্ড',
    ],
  },
  {
    title: 'মায়ের প্রয়োজনীয় নথিপত্র',
    items: [
      'মায়ের আধার কার্ড',
      'মায়ের প্যান কার্ড',
      'মায়ের ভোটার কার্ড',
    ],
  },
  {
    title: 'বিবাহিত আবেদনকারীদের জন্য',
    items: [
      'স্বামী বা স্ত্রীর আধার কার্ড',
      'স্বামী বা স্ত্রীর প্যান কার্ড',
    ],
  },
  {
    title: 'অন্যান্য প্রয়োজনীয় নথিপত্র',
    items: [
      'স্ব-ঘোষণাপত্র (Self-Declaration Form)। প্রাপ্ত তথ্য অনুযায়ী, এটি পঞ্চায়েত বা ওয়ার্ড অফিস থেকে পাওয়া যেতে পারে। আগে থেকে এর প্রাপ্যতা নিশ্চিত করে নিন।',
    ],
  },
];


const faqs = [
  {
    q: 'ভেরিফিকেশন তালিকায় নাম থাকলেই কি ভাতা পাওয়া যাবে?',
    a: 'না। তালিকায় নাম থাকা চূড়ান্ত অনুমোদনের প্রমাণ নয়। যোগ্যতা, নথিপত্র এবং সরকারি যাচাইয়ের ফলের ভিত্তিতে সিদ্ধান্ত নেওয়া হবে।',
  },
  {
    q: 'ভেরিফিকেশন ক্যাম্পের তারিখ কোথায় জানব?',
    a: 'নিজের এলাকার গ্রাম পঞ্চায়েত, পুরসভা, ওয়ার্ড অফিস বা সংশ্লিষ্ট BDO অফিসে যোগাযোগ করুন।',
  },
  {
    q: 'কোন কোন নথি সঙ্গে রাখতে হবে?',
    a: 'এই পাতার নথির তালিকাটি প্রস্তুতির সহায়ক। আপনার ক্ষেত্রে কোন নথি বাধ্যতামূলক, তা সরকারি নির্দেশিকা বা ক্যাম্প কর্তৃপক্ষের কাছ থেকে নিশ্চিত করুন।',
  },
  {
    q: 'PDF-এ আমার নাম নেই। এখন কী করব?',
    a: 'সঠিক এলাকার তালিকা দেখেছেন কি না যাচাই করুন। তারপর স্থানীয় পঞ্চায়েত, পুরসভা বা BDO অফিসে আবেদন-সংক্রান্ত তথ্য নিয়ে যোগাযোগ করুন।',
  },
  {
    q: 'bharsa.in কি সরকারি ওয়েবসাইট?',
    a: 'না। bharsa.in একটি স্বতন্ত্র তথ্যভিত্তিক ওয়েবসাইট; এটি পশ্চিমবঙ্গ সরকারের সরকারি ওয়েবসাইট নয়। সরকারি তথ্যের জন্য bharsha.wb.gov.in পোর্টাল দেখুন।',
  },
  {
    q: 'PDF ডাউনলোড করতে সমস্যা হলে কী করব?',
    a: 'লিঙ্কটি নতুন ট্যাবে খুলে দেখুন। তবুও না খুললে সংশ্লিষ্ট এলাকার সরকারি অফিসে তালিকা সম্পর্কে খোঁজ নিন। কোনও বিজ্ঞাপন বা পপ-আপকে সরকারি নির্দেশ বলে ধরে নেবেন না।',
  },
];

const bnNumber = (value: number) =>
  String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl}#article`,
  headline: pageTitle,
  description: pageDescription,
  inLanguage: 'bn-IN',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': canonicalUrl,
  },
  image: socialImage,
  datePublished: publishedIso,
  dateModified: modifiedIso,
  author: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/favicon.svg`,
    },
  },
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${site.url}#website`,
    name: 'Bharsa.in',
    url: site.url,
  },
  keywords: pageKeywords.join(', '),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};
---

<BaseLayout
  lang="bn"
  title={pageTitle}
  description={pageDescription}
  keywords={pageKeywords}
  hasEnglish={true}
  ogType="article"
  publishedTime={publishedIso}
  modifiedTime={modifiedIso}
  imageAlt="যুবশক্তি ভরসা প্রকল্পের ভেরিফিকেশন তালিকা ২০২৬"
>
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(articleSchema)} />
    <script type="application/ld+json" set:html={JSON.stringify(faqSchema)} />
  </Fragment>

  <p class="breadcrumb"><a href="/">হোম</a> / <a href="/latest-updates/">সর্বশেষ আপডেট</a> / ভেরিফিকেশন তালিকা</p>

  <span class="eyebrow">সর্বশেষ তথ্য · {publishedDate}</span>
  <h1 class="page-title">ভরসা (Bharsha) প্রকল্পের ভেরিফিকেশন তালিকা ২০২৬</h1>
  <p class="article-meta">
    প্রকাশিত: {publishedDate} · সর্বশেষ সম্পাদনা: {modifiedDate} · bharsa.in
  </p>

  <p class="lead">
    <strong>যুবশক্তি ভরসা প্রকল্পের ভেরিফিকেশন তালিকা</strong> সম্পর্কে জানতে চাইলে এই পাতায় জেলা ও
    ব্লকভিত্তিক তালিকার লিঙ্কের অবস্থা, ভেরিফিকেশনের আগে যে নথিগুলি প্রস্তুত রাখতে পারেন এবং
    ক্যাম্পের তথ্য কোথায় জানতে হবে—সেগুলি এক জায়গায় সাজানো হয়েছে।
  </p>

  <div class="alert alert-warn" role="note">
    <span class="alert-icon" aria-hidden="true">⚠️</span>
    <div>
      <strong>গুরুত্বপূর্ণ তথ্য ও সতর্কতা</strong>
      <p>
        এই পেজটি সরকারি ওয়েবসাইট নয়। এখানে দেওয়া PDF লিঙ্কগুলির সবকটি সরকারি উৎস থেকে প্রকাশিত
        বা অনুমোদিত—এমন নিশ্চয়তা bharsa.in দিতে পারছে না। কোনও PDF-কে চূড়ান্ত সরকারি তালিকা ধরে
        নেওয়ার আগে সংশ্লিষ্ট গ্রাম পঞ্চায়েত, পুরসভা, BDO অফিস বা সরকারি পোর্টালে যাচাই করুন।
        তালিকায় নাম থাকলেই ভাতা পাওয়ার নিশ্চয়তা তৈরি হয় না।
      </p>
    </div>
  </div>

  <div class="callout">
    <strong>সরকারি তথ্য যাচাই করুন</strong>
    <p>
      প্রকল্পের সর্বশেষ নিয়ম, বিজ্ঞপ্তি, আবেদন বা স্ট্যাটাস সংক্রান্ত তথ্যের জন্য সরকারি পোর্টাল দেখুন।
    </p>
    <a class="button" href={site.officialUrl} target="_blank" rel="noopener noreferrer">
      সরকারি পোর্টাল bharsha.wb.gov.in ↗
    </a>
  </div>

  <section class="pdf-spotlight" aria-labelledby="pdf-spotlight-title">
    <div class="pdf-spotlight-icon" aria-hidden="true">
      <span class="pdf-file-corner">PDF</span>
      <span class="pdf-file-lines"></span>
    </div>
    <div class="pdf-spotlight-body">
      <h2 id="pdf-spotlight-title">ভেরিফিকেশন তালিকা PDF — দেখুন ও পড়ুন</h2>
      <p>
        জেলাভিত্তিক ভেরিফিকেশন তালিকা <strong>PDF ফাইল</strong> আকারে দেওয়া হয়েছে। এই PDFগুলি
        খুলে নাম খোঁজা বা পড়ার জন্য ব্যবহার করা হয়। এগুলি ওয়েবপেজ নয়—ব্রাউজার বা ফোনে PDF ভিউয়ার
        অথবা ডাউনলোডের অপশন দেখাতে পারে।
      </p>
      <div class="pdf-actions">
        <a class="button" href="#district-list">সব জেলার PDF তালিকা দেখুন ↓</a>
        {firstPdfLink && (
          <a
            class="button secondary pdf-open-button"
            href={firstPdfLink.href}
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label={`${firstPdfLink.label.replace(/^PDF:\s*/, '')} — PDF ভেরিফিকেশন তালিকা (নতুন ট্যাবে খুলবে)`}
          >
            <span class="pdf-chip" aria-hidden="true">PDF</span>
            {firstPdfLink.label.replace(/^PDF:\s*/, '')} খুলুন ↗
          </a>
        )}
      </div>
      <p class="small-note">
        PDF ফাইলগুলি নতুন ট্যাবে খুলবে এবং তৃতীয় পক্ষের ওয়েবসাইটে hosted থাকতে পারে। পড়ার আগে
        জেলা ও ব্লকের নাম মিলিয়ে নিন এবং তালিকা থেকে ব্যক্তিগত তথ্য শেয়ার করবেন না।
      </p>
    </div>
  </section>

  <nav class="toc" aria-label="এই পাতার বিষয়বস্তু">
    <div class="toc-title">এই পাতায় যা থাকছে</div>
    <ol>
      <li><a href="#verification">কারা ভেরিফিকেশনের আওতায় আসতে পারেন</a></li>
      <li><a href="#camp">ক্যাম্পের তারিখ ও স্থান জানবেন কীভাবে</a></li>
      <li><a href="#documents">প্রয়োজনীয় নথিপত্র</a></li>
      <li><a href="#district-list">জেলাভিত্তিক তালিকার লিঙ্ক</a></li>
      <li><a href="#check-name">তালিকায় নাম খুঁজবেন কীভাবে</a></li>
      <li><a href="#not-found">নাম না থাকলে কী করবেন</a></li>
      <li><a href="#faq">সাধারণ প্রশ্নোত্তর</a></li>
    </ol>
  </nav>

  <section id="verification" class="section article-section">
    <h2>১. কাদের ভেরিফিকেশন করা হতে পারে?</h2>
    <p>
      উপলব্ধ তথ্য অনুযায়ী, আগে যুবসাথী প্রকল্পে আবেদন করা কয়েক ধরনের আবেদনকারীর তথ্য
      যাচাইয়ের কথা বলা হয়েছে। তবে এই শ্রেণিগুলির ক্ষেত্রে বর্তমান সরকারি নির্দেশিকা ও স্থানীয়
      প্রশাসনের বিজ্ঞপ্তিই চূড়ান্ত বলে গণ্য হবে।
    </p>
    <ul class="checklist">
      <li>যাঁরা আগে অনলাইনে যুবসাথী প্রকল্পে আবেদন করেছিলেন এবং ভাতা পেয়েছিলেন।</li>
      <li>যাঁরা অনলাইনে আবেদন করেছিলেন, কিন্তু ভাতা পাননি।</li>
      <li>যাঁরা অফলাইনে ফর্ম জমা দিয়েছিলেন এবং পরে সেই তথ্য অনলাইনে নথিভুক্ত হয়েছিল।</li>
    </ul>
    <div class="callout">
      <strong>মনে রাখবেন</strong>
      <p>
        উপরের তালিকাটি এই আর্টিকেলের প্রাথমিক তথ্যের ভিত্তিতে সাজানো। আপনার ক্ষেত্রে ভেরিফিকেশন
        বাধ্যতামূলক কি না, তা স্থানীয় সরকারি অফিস বা প্রকাশিত বিজ্ঞপ্তি থেকে নিশ্চিত করুন।
      </p>
    </div>
  </section>

  <section id="camp" class="section article-section">
    <h2>২. ভেরিফিকেশন ক্যাম্প কবে ও কোথায় হবে?</h2>
    <p>
      আপনার এলাকার ক্যাম্পের তারিখ, সময় ও স্থান জানতে স্থানীয় গ্রাম পঞ্চায়েত অফিস, পুরসভা বা
      ওয়ার্ড অফিসে যোগাযোগ করুন। প্রয়োজন হলে সংশ্লিষ্ট ব্লক উন্নয়ন আধিকারিকের (BDO) অফিসেও
      খোঁজ নিতে পারেন।
    </p>
    <ul class="checklist">
      <li>ক্যাম্পের তারিখ ও সময় লিখে রাখুন।</li>
      <li>কোন কোন নথির মূল কপি ও ফটোকপি লাগবে, আগে জেনে নিন।</li>
      <li>কোনও ফি চাওয়া হলে তার সরকারি নির্দেশ বা রসিদ সম্পর্কে নিশ্চিত হন।</li>
      <li>অপরিচিত ব্যক্তি বা অননুমোদিত ওয়েবসাইটে OTP, ব্যাংক PIN বা পাসওয়ার্ড দেবেন না।</li>
    </ul>
    <div class="alert alert-warn" role="note">
      <span class="alert-icon" aria-hidden="true">📅</span>
      <div>
        <strong>ক্যাম্পের সময়সূচি সম্পর্কে</strong>
        <p>
          এই পেজে কোনও নির্দিষ্ট ক্যাম্পের তারিখ বা স্থান নিশ্চিত করে জানানো হচ্ছে না। স্থানীয়
          প্রশাসনের বিজ্ঞপ্তিই অনুসরণ করুন।
        </p>
      </div>
    </div>
  </section>

  <section id="documents" class="section article-section">
    <h2>৩. ভেরিফিকেশনের জন্য কী কী নথিপত্র লাগতে পারে?</h2>
    <p>
      প্রস্তুতির জন্য উল্লেখিত নথিগুলিকে নিচে বিভাগ অনুযায়ী সাজানো হয়েছে। এগুলি একটি
      প্রস্তুতিমূলক তালিকা—সব আবেদনকারীর ক্ষেত্রে সব নথি বাধ্যতামূলক, এমন দাবি করা হচ্ছে না।
      ক্যাম্পে যাওয়ার আগে সরকারি নির্দেশিকা বা সংশ্লিষ্ট অফিস থেকে চূড়ান্ত তালিকা জেনে নিন।
    </p>

    <div class="document-grid">
      {documentGroups.map((group) => (
        <article class="document-card">
          <h3>{group.title}</h3>
          <ul class="checklist">
            {group.items.map((item) => (
              <li>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>

    <p class="small-note">
      পরামর্শ: মূল নথির পাশাপাশি ফটোকপি সঙ্গে রাখুন। তবে জমা দেওয়ার আগে কোন নথির কত কপি
      প্রয়োজন এবং মূল কপি দেখাতে হবে কি না, তা ক্যাম্পের নির্দেশিকা থেকে নিশ্চিত করুন।
    </p>
  </section>

  <section id="district-list" class="section article-section">
    <h2>৪. জেলা অনুযায়ী ভেরিফিকেশন তালিকার লিঙ্ক</h2>
    <p>
      নিচে জেলা ও PDF লিঙ্কগুলি সাজিয়ে রাখা হয়েছে। প্রতিটি লিঙ্কে
      ক্লিক করার আগে মনে রাখবেন—এগুলি তৃতীয় পক্ষের ওয়েবসাইট বা Google Drive-এ থাকা ফাইল হতে
      পারে। লিঙ্ক থাকা মানেই সেটি সরকারি ভাবে যাচাইকৃত বা সর্বশেষ তালিকা, এমন নয়।
    </p>

    <div class="alert alert-warn" role="note">
      <span class="alert-icon" aria-hidden="true">🔒</span>
      <div>
        <strong>PDF ব্যবহারের আগে যাচাই করুন</strong>
        <p>
          PDF-এ ব্যক্তিগত তথ্য থাকতে পারে। তালিকাটি প্রকাশের অনুমতি, উৎস এবং সংশ্লিষ্ট এলাকার
          সঙ্গে মিল নিশ্চিত না করে ডাউনলোড করা তথ্য পুনরায় প্রকাশ বা শেয়ার করবেন না। কোনও লিঙ্ক
          কাজ না করলে বা সন্দেহজনক মনে হলে স্থানীয় সরকারি অফিসে যোগাযোগ করুন।
        </p>
      </div>
    </div>

    <div class="table-scroll" role="region" aria-label="জেলা অনুযায়ী ভেরিফিকেশন তালিকার লিঙ্ক" tabindex="0">
      <table>
        <caption class="sr-only">পশ্চিমবঙ্গের জেলা অনুযায়ী ভেরিফিকেশন তালিকার PDF লিঙ্ক ও অবস্থা</caption>
        <thead>
          <tr>
            <th scope="col">ক্রম</th>
            <th scope="col">জেলা</th>
            <th scope="col">এই পৃষ্ঠায় দেওয়া লিঙ্ক / অবস্থা</th>
          </tr>
        </thead>
        <tbody>
          {districts.map((district, index) => (
            <tr>
              <td data-label="ক্রম">{bnNumber(index + 1)}</td>
              <td data-label="জেলা"><strong>{district.name}</strong></td>
              <td data-label="লিঙ্ক / অবস্থা">
                {district.links.length > 0 ? (
                  <>
                    <span class="badge badge-ok">PDF লিঙ্ক আছে</span>
                    <div class="pdf-links">
                      {district.links.map((link) => (
                        <a
                          class="pdf-link"
                          href={link.href}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          title={`${link.label.replace(/^PDF:\s*/, '')} — PDF ভেরিফিকেশন তালিকা`}
                          aria-label={`${link.label.replace(/^PDF:\s*/, '')} — PDF ভেরিফিকেশন তালিকা (নতুন ট্যাবে খুলবে)`}
                        >
                          <span class="pdf-chip" aria-hidden="true">PDF</span>
                          <span>{link.label.replace(/^PDF:\s*/, '')}</span>
                          <span class="pdf-open-mark" aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                    <p class="district-note">{district.note}</p>
                  </>
                ) : (
                  <>
                    <span class="badge badge-neutral">এই পৃষ্ঠায় PDF লিঙ্ক দেওয়া নেই</span>
                    <p class="district-note">{district.note}</p>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p class="small-note">
      তালিকার লিঙ্কগুলি এই পৃষ্ঠায় সংকলিত হয়েছে। এই সংস্করণে লিঙ্কগুলির সরকারি অনুমোদন,
      ফাইলের বিষয়বস্তু বা বর্তমানে সচল থাকা স্বাধীনভাবে নিশ্চিত করা হয়নি। প্রকাশের আগে প্রতিটি
      PDF আলাদাভাবে পরীক্ষা করুন। বাহ্যিক লিঙ্কগুলি <strong>nofollow</strong> হিসাবে চিহ্নিত।
    </p>
  </section>

  <section id="check-name" class="section article-section">
    <h2>৫. PDF তালিকায় নিজের নাম কীভাবে খুঁজবেন?</h2>
    <ol class="checklist">
      <li>প্রথমে আপনার জেলা এবং সংশ্লিষ্ট ব্লক বা পঞ্চায়েতের নাম মিলিয়ে নিন।</li>
      <li>সঠিক এলাকার PDF খুলুন। অন্য এলাকার তালিকায় নাম না পাওয়া স্বাভাবিক।</li>
      <li>PDF-এ সার্চ করার সুবিধা থাকলে নিজের নাম বা আবেদন-সংক্রান্ত তথ্য দিয়ে খুঁজুন।</li>
      <li>নাম, বানান ও অন্যান্য বিবরণ মিলিয়ে দেখুন। একই বা কাছাকাছি নামের একাধিক ব্যক্তি থাকতে পারেন।</li>
      <li>তালিকায় নাম পেলেও স্থানীয় অফিসে যোগাযোগ করে পরবর্তী ধাপ নিশ্চিত করুন।</li>
    </ol>
    <div class="callout">
      <strong>গোপনীয়তার কথা</strong>
      <p>
        নিজের বা অন্য কারও আধার নম্বর, প্যান নম্বর, ফোন নম্বর বা সম্পূর্ণ ব্যক্তিগত নথি প্রকাশ্যে
        মন্তব্যে পোস্ট করবেন না।
      </p>
    </div>
  </section>

  <section id="not-found" class="section article-section">
    <h2>৬. তালিকায় নাম না থাকলে কী করবেন?</h2>
    <ul class="checklist">
      <li>আপনার এলাকার সঠিক ব্লক, গ্রাম পঞ্চায়েত বা ওয়ার্ডের তালিকা দেখেছেন কি না নিশ্চিত করুন।</li>
      <li>নিকটবর্তী গ্রাম পঞ্চায়েত, পুরসভা বা ওয়ার্ড অফিসে যোগাযোগ করুন।</li>
      <li>প্রয়োজনে সংশ্লিষ্ট BDO অফিসে গিয়ে আবেদন বা পুরনো জমা দেওয়া নথির তথ্য যাচাই করুন।</li>
      <li>আবেদনের রসিদ, রেজিস্ট্রেশন নম্বর বা পুরনো আবেদন-সংক্রান্ত কাগজ থাকলে সঙ্গে রাখুন।</li>
      <li>সরকারি পোর্টাল বা বিজ্ঞপ্তিতে দেওয়া নির্দেশ অনুসরণ করুন।</li>
    </ul>
    <p>
      শুধু অনলাইনে তালিকায় নাম না পাওয়ার কারণে আবেদন বাতিল হয়েছে—এমন সিদ্ধান্তে পৌঁছবেন না।
      সংশ্লিষ্ট সরকারি অফিস থেকে নিশ্চিত তথ্য নিন।
    </p>
  </section>

  <section id="faq" class="section article-section">
    <h2>৭. সাধারণ প্রশ্নোত্তর (FAQ)</h2>
    {faqs.map((faq, index) => (
      <details class="faq-item">
        <summary>প্রশ্ন {bnNumber(index + 1)}: {faq.q}</summary>
        <p>{faq.a}</p>
      </details>
    ))}
  </section>

  <section class="section article-section">
    <h2>সম্পর্কিত ভরসা প্রকল্পের নির্দেশিকা</h2>
    <div class="guides-grid">
      <a href="/eligibility/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">✅</span>
        <div>
          <h3>যোগ্যতার শর্ত</h3>
          <p>বয়সসীমা, শিক্ষাগত যোগ্যতা ও বাসিন্দার শর্ত যাচাই করুন।</p>
        </div>
      </a>
      <a href="/documents/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">📄</span>
        <div>
          <h3>প্রয়োজনীয় নথিপত্র</h3>
          <p>আবেদনের আগে কোন কাগজপত্র প্রস্তুত রাখবেন তা জানুন।</p>
        </div>
      </a>
      <a href="/status-check/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">🔍</span>
        <div>
          <h3>আবেদনের স্ট্যাটাস</h3>
          <p>অনলাইনে আবেদন ও পেমেন্টের অবস্থা কীভাবে দেখবেন জানুন।</p>
        </div>
      </a>
      <a href="/bharosa-scheme-2027-complete-guide/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">🧭</span>
        <div>
          <h3>সম্পূর্ণ নির্দেশিকা ২০২৭</h3>
          <p>ভাতা, যোগ্যতা, ১৫টি নথি ও ভেরিফিকেশন প্রক্রিয়া একসাথে দেখুন।</p>
        </div>
      </a>
      <a href="/en/bharosa-scheme-verification-list/" class="guide-card" lang="en" hreflang="en-IN">
        <span class="guide-icon" aria-hidden="true">🌐</span>
        <div>
          <h3>English version</h3>
          <p>Read this verification list page in English.</p>
        </div>
      </a>
    </div>
  </section>

  <div class="disclaimer-box">
    <strong>দাবিত্যাগ (Disclaimer):</strong>
    এই পেজটি শুধুমাত্র সাধারণ তথ্যের উদ্দেশ্যে তৈরি। এখানে দেওয়া তথ্য, নথির তালিকা, ক্যাম্প
    সংক্রান্ত বিবরণ এবং বাহ্যিক PDF লিঙ্কের সবকটি সরকারি ভাবে যাচাইকৃত—এমন নিশ্চয়তা দেওয়া হচ্ছে
    না। প্রকল্পের যোগ্যতা, আবেদন, ভেরিফিকেশন, তালিকা ও আর্থিক সুবিধা সংক্রান্ত চূড়ান্ত সিদ্ধান্ত
    পশ্চিমবঙ্গ সরকারের সংশ্লিষ্ট দপ্তরের। কোনও সিদ্ধান্ত নেওয়ার আগে সরকারি বিজ্ঞপ্তি বা সংশ্লিষ্ট
    অফিস থেকে তথ্য যাচাই করুন। bharsa.in কোনও সরকারি দপ্তর বা সরকারি পোর্টালের সঙ্গে যুক্ত নয়।
  </div>

  <div class="last-updated">
    <strong>তথ্য হালনাগাদ:</strong> {modifiedDate}। কোনও লিঙ্ক বা তথ্য পরিবর্তিত হলে যাচাই করে
    এই পেজ আপডেট করুন।
    <br />
    <a class="back-top" href="#top">↑ পৃষ্ঠার উপরে ফিরে যান</a>
  </div>
</BaseLayout>

<style>
  .article-meta {
    color: var(--muted);
    font-size: 0.88rem;
    margin: -4px 0 20px;
  }

  .article-section h2 {
    scroll-margin-top: 120px;
  }

  .toc {
    margin: 24px 0;
    padding: 20px 22px;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(138, 43, 0, 0.04);
  }

  .toc-title {
    font-weight: 800;
    color: var(--deep);
    margin-bottom: 8px;
  }

  .toc ol {
    margin: 0;
    padding-left: 22px;
    columns: 2;
    column-gap: 36px;
  }

  .toc li {
    break-inside: avoid;
    padding: 3px 0;
  }

  .toc a {
    color: var(--muted);
    text-decoration: none;
  }

  .toc a:hover {
    color: var(--deep);
    text-decoration: underline;
  }

  .document-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin: 18px 0;
  }

  .document-card {
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 18px 20px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(138, 43, 0, 0.03);
  }

  .document-card h3 {
    margin-top: 0;
  }

  .document-card .checklist {
    margin-bottom: 0;
  }

  .table-scroll {
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: 12px;
    margin: 20px 0;
    -webkit-overflow-scrolling: touch;
  }

  .table-scroll table {
    min-width: 720px;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .table-scroll:focus-visible {
    outline: 3px solid rgba(217, 83, 0, 0.35);
    outline-offset: 3px;
  }

  .pdf-spotlight {
    display: flex;
    gap: 20px;
    align-items: flex-start;
    margin: 26px 0;
    padding: 22px 24px;
    border: 1px solid #f0c7a8;
    border-radius: 16px;
    background: linear-gradient(180deg, #fff8f2 0%, #fff 100%);
    box-shadow: 0 6px 18px rgba(138, 43, 0, 0.06);
  }

  .pdf-spotlight h2 {
    margin: 0 0 8px;
    font-size: 1.3rem;
  }

  .pdf-spotlight p {
    margin: 0 0 12px;
  }

  .pdf-spotlight-icon {
    position: relative;
    flex: 0 0 74px;
    height: 92px;
    border: 2px solid #c93b2e;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 4px 10px rgba(201, 59, 46, 0.16);
  }

  .pdf-file-corner {
    position: absolute;
    top: -2px;
    left: -2px;
    padding: 4px 9px;
    border-radius: 6px 0 8px 0;
    background: #c93b2e;
    color: #fff;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .pdf-file-lines {
    position: absolute;
    right: 12px;
    bottom: 16px;
    left: 12px;
    height: 34px;
    border-top: 3px solid #e7b8b3;
    border-bottom: 3px solid #e7b8b3;
  }

  .pdf-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 4px 0 10px;
  }

  .pdf-chip {
    display: inline-block;
    padding: 1px 6px;
    border-radius: 4px;
    background: #c93b2e;
    color: #fff;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.5;
  }

  .pdf-open-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .pdf-open-mark {
    color: var(--muted);
    font-size: 0.85em;
  }

  .pdf-links {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  .pdf-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: fit-content;
    max-width: 100%;
    padding: 7px 11px;
    border: 1px solid #f0c7a8;
    border-radius: 8px;
    background: #fffaf6;
    color: #8a2b00;
    font-weight: 700;
    line-height: 1.45;
    text-decoration: none;
  }

  .pdf-link:hover {
    border-color: #d95300;
    background: #fff3e8;
    text-decoration: underline;
  }

  .district-note {
    margin: 8px 0 0;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .badge {
    margin-bottom: 2px;
  }

  .disclaimer-box {
    margin-top: 30px;
    padding: 19px;
    background: #fff8e8;
    border-left: 4px solid #d99a22;
    border-radius: 8px;
    font-size: 0.92rem;
    color: var(--deep);
  }

  .last-updated {
    margin-top: 24px;
    padding-top: 16px;
    border-top: 1px solid var(--line);
    color: var(--muted);
    font-size: 0.86rem;
  }

  .back-top {
    display: inline-block;
    margin-top: 14px;
    font-weight: 700;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 700px) {
    .toc ol {
      columns: 1;
    }

    .document-grid {
      grid-template-columns: 1fr;
    }

    .pdf-spotlight {
      flex-direction: column;
      padding: 18px;
    }

    .pdf-spotlight-icon {
      flex: 0 0 58px;
      width: 58px;
      height: 72px;
    }

    .pdf-link {
      width: 100%;
    }
  }
</style>

````

### `src/pages/bharsha-scheme-grievance.astro`

````astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import { site } from '../data';

const pageTitle = 'ভরসা প্রকল্প ২০২৭: টাকা না পেলে অনলাইনে অভিযোগ করুন';
const pageHeading =
  'ভরসা প্রকল্প ২০২৭: আগে অনলাইনে আবেদন করেও টাকা পাননি? এবার অভিযোগ জানান অনলাইনে';
const pageDescription =
  'ভরসা প্রকল্প ২০২৭-এ আগে অনলাইনে আবেদন করেও টাকা না পেলে CMO grievance portal-এ অভিযোগ জানানোর নিয়ম, প্রয়োজনীয় নথি, অফলাইন আবেদনকারীদের করণীয় ও সতর্কতা জানুন।';

const pageKeywords = [
  'ভরসা প্রকল্পে টাকা না পেলে',
  'ভরসা প্রকল্প পেমেন্ট সমস্যা',
  'ভরসা প্রকল্প অভিযোগ',
  'ভরসা প্রকল্প grievance',
  'ভরসা প্রকল্প টাকা আসেনি',
  'ভরসা প্রকল্প পেমেন্ট হয়নি',
  'ভরসা প্রকল্প অভিযোগ জমা',
  'CMO grievance portal',
  'cmo.wb.gov.in grievance',
  'Bharsha Scheme payment not received',
  'Bharsha Scheme grievance',
  'Bharsha Scheme complaint',
  'Bharosa Scheme payment problem',
  'Bharsa Scheme grievance portal',
];

const publishedIso = '2026-12-12T10:00:00+05:30';
const modifiedIso = '2026-12-12T10:00:00+05:30';
const publishedDate = '১২ ডিসেম্বর ২০২৬';
const modifiedDate = '১২ ডিসেম্বর ২০২৬';

const canonicalUrl = `${site.url}/bharsha-scheme-grievance/`;
const grievanceUrl = 'https://cmo.wb.gov.in/landing/raise-grievance';

const faqs = [
  {
    q: 'ভরসা প্রকল্পে আবেদনের পর টাকা না এলে কোথায় অভিযোগ করব?',
    a: 'প্রদত্ত তথ্য অনুযায়ী, পশ্চিমবঙ্গ মুখ্যমন্ত্রীর দপ্তরের (CMO) অভিযোগ পোর্টালে অনলাইনে অভিযোগ জমা দেওয়া যেতে পারে। পোর্টালে গিয়ে প্রয়োজনীয় তথ্য দিয়ে অভিযোগ জমা দিন এবং অভিযোগ নম্বর বা রেফারেন্স নম্বর সংরক্ষণ করুন।',
  },
  {
    q: 'অভিযোগ জমা দিলে টাকা পাওয়ার নিশ্চয়তা আছে?',
    a: 'না। অভিযোগ জমা দেওয়া মানে পেমেন্ট অনুমোদন নয়। আপনার আবেদন ও নথি সরকারিভাবে যাচাই হওয়ার পর সংশ্লিষ্ট কর্তৃপক্ষের সিদ্ধান্ত অনুযায়ী পরবর্তী পদক্ষেপ নেওয়া হবে।',
  },
  {
    q: 'আমি অফলাইনে আবেদন করেছি—আবার নতুন করে আবেদন করতে হবে?',
    a: 'প্রদত্ত তথ্য অনুযায়ী অফলাইন আবেদনকারীদের আতঙ্কিত হওয়ার বা অপ্রয়োজনে নতুন করে আবেদন করার দরকার নেই। অফলাইনে জমা দেওয়া আবেদনের তথ্য ধাপে ধাপে সরকারি প্রক্রিয়ায় পোর্টালে আপডেট হতে পারে, তবে এতে কিছুটা সময় লাগতে পারে।',
  },
  {
    q: 'অভিযোগ জমা দেওয়ার পর কী সংরক্ষণ করা উচিত?',
    a: 'অভিযোগ জমা দেওয়ার পর পাওয়া রেফারেন্স নম্বর বা স্বীকৃতি নম্বর (Acknowledgement Number) অবশ্যই সংরক্ষণ করুন। ভবিষ্যতে অবস্থা জানতে বা পুনরায় যোগাযোগ করতে এটি কাজে লাগতে পারে।',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl}#article`,
  headline: pageHeading,
  description: pageDescription,
  inLanguage: 'bn-IN',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': canonicalUrl,
  },
  image: `${site.url}${site.ogImage}`,
  datePublished: publishedIso,
  dateModified: modifiedIso,
  author: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/favicon.svg`,
    },
  },
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${site.url}#website`,
    name: 'Bharsa.in',
    url: site.url,
  },
  keywords: pageKeywords.join(', '),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};
---

<BaseLayout
  lang="bn"
  title={pageTitle}
  description={pageDescription}
  keywords={pageKeywords}
  hasEnglish={true}
  ogType="article"
  publishedTime={publishedIso}
  modifiedTime={modifiedIso}
  imageAlt="ভরসা প্রকল্পে টাকা না পেলে অভিযোগ জমা দেওয়ার নির্দেশিকা"
>
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(articleSchema)} />
    <script type="application/ld+json" set:html={JSON.stringify(faqSchema)} />
  </Fragment>

  <p class="breadcrumb"><a href="/">হোম</a> / <a href="/latest-updates/">সর্বশেষ আপডেট</a> / অভিযোগ জমা</p>

  <span class="eyebrow">গুরুত্বপূর্ণ আপডেট · {publishedDate}</span>
  <h1 class="page-title">{pageHeading}</h1>
  <p class="small-note">প্রকাশিত: {publishedDate} · সর্বশেষ সম্পাদনা: {modifiedDate} · bharsa.in</p>

  <p class="lead">
    যেসব আবেদনকারী আগে থেকেই <strong>ভরসা প্রকল্পে অনলাইনে আবেদন করেছিলেন</strong>, কিন্তু
    এখনও পর্যন্ত তাঁদের ব্যাঙ্ক অ্যাকাউন্টে আর্থিক সহায়তার টাকা জমা পড়েনি, তাঁদের জন্য
    গুরুত্বপূর্ণ আপডেট। এখন তাঁরা পশ্চিমবঙ্গ সরকারের মুখ্যমন্ত্রীর দপ্তরের (CMO)
    অফিসিয়াল পোর্টালে গিয়ে অনলাইনে অভিযোগ বা Grievance জমা দিতে পারবেন।
  </p>

  <div class="alert alert-warn" role="note">
    <span class="alert-icon" aria-hidden="true">⚠️</span>
    <div>
      <strong>জরুরি সতর্কতা</strong>
      <p>
        শুধুমাত্র সরকারি ওয়েবসাইট ব্যবহার করুন। কারও সঙ্গে OTP, আধার OTP বা ব্যাঙ্কের
        গোপন তথ্য শেয়ার করবেন না। অভিযোগ জমা দিলেই টাকা পাওয়ার নিশ্চয়তা নেই—আপনার
        আবেদন যাচাই ও সরকারি সিদ্ধান্তের অধীন।
      </p>
    </div>
  </div>

  <section class="section">
    <h2>কীভাবে অভিযোগ জানাবেন?</h2>
    <p>
      প্রথমে নিচের অফিসিয়াল পোর্টালে প্রবেশ করুন। এরপর পোর্টালে প্রয়োজনীয় তথ্য দিয়ে
      অভিযোগ জমা দিন। অভিযোগ জানানোর সময় নিজের আবেদন সংক্রান্ত তথ্য এবং
      <strong>Application ID</strong> সঙ্গে রাখুন।
    </p>

    <div class="callout">
      <strong>Grievance Portal</strong>
      <p>
        অফিসিয়াল CMO grievance portal-এ গিয়ে “Raise Grievance” অপশন ব্যবহার করে অভিযোগ জমা দিতে পারবেন।
      </p>
      <a class="button" href={grievanceUrl} target="_blank" rel="noopener noreferrer">
        Grievance Portal-এ যান ↗
      </a>
    </div>

    <section class="section steps">
      <article class="step-card">
        <h3>১. সরকারি পোর্টাল খুলুন</h3>
        <p>অফিসিয়াল CMO grievance পোর্টালে যান এবং অভিযোগ জমা দেওয়ার অপশন বেছে নিন।</p>
      </article>
      <article class="step-card">
        <h3>২. প্রয়োজনীয় তথ্য দিন</h3>
        <p>আবেদনকারীর নাম, যোগাযোগের তথ্য, Application ID ও সমস্যার বিবরণ সঠিকভাবে লিখুন।</p>
      </article>
      <article class="step-card">
        <h3>৩. অভিযোগ জমা দিন</h3>
        <p>পোর্টালে চাওয়া তথ্য দিয়ে অভিযোগ সাবমিট করুন। শুধুমাত্র পোর্টালে চাওয়া নথিই আপলোড করুন।</p>
      </article>
      <article class="step-card">
        <h3>৪. রেফারেন্স নম্বর সংরক্ষণ করুন</h3>
        <p>সাবমিট করার পর পাওয়া Reference Number বা Acknowledgement Number সংরক্ষণ করুন।</p>
      </article>
    </section>
  </section>

  <section class="section">
    <h2>কোন কোন নথি প্রস্তুত রাখবেন?</h2>
    <p>
      অভিযোগ জমা দেওয়ার সময় প্রয়োজন অনুসারে নিচের নথিগুলি প্রস্তুত রাখুন। পোর্টালে যে
      নথিগুলি চাওয়া হবে, শুধুমাত্র সেগুলিই আপলোড করবেন।
    </p>
    <ul class="checklist">
      <li>আধার কার্ড (Aadhaar Card)</li>
      <li>ভোটার কার্ড (Voter ID / EPIC)</li>
      <li>প্যান কার্ড (PAN Card)</li>
      <li>সাম্প্রতিক পাসপোর্ট সাইজের ছবি</li>
      <li>শিক্ষাগত যোগ্যতার মার্কশিট ও সার্টিফিকেট</li>
      <li>জাতিগত শংসাপত্র (Caste Certificate), যদি প্রযোজ্য হয়</li>
    </ul>
    <p class="small-note">
      <strong>বিশেষ নির্দেশ:</strong> পোর্টালে যে নথিগুলি চাওয়া হবে, শুধুমাত্র সেগুলিই
      আপলোড করবেন। নিজের Application ID এবং ব্যক্তিগত তথ্য সঠিকভাবে প্রদান করবেন।
    </p>
  </section>

  <section class="section">
    <h2>যাঁরা অফলাইনে আবেদন করেছিলেন, তাঁদের কী করতে হবে?</h2>
    <p>
      যেসব আবেদনকারী আগে অফলাইনে আবেদন জমা দিয়েছিলেন, তাঁদের আপাতত নতুন করে আবেদন
      করার বা অযথা চিন্তা করার প্রয়োজন নেই।
    </p>
    <p>
      প্রাপ্ত তথ্য অনুযায়ী, অফলাইনে জমা দেওয়া আবেদনগুলির তথ্যও পোর্টালে পর্যায়ক্রমে
      আপডেট হওয়ার কথা। তবে এই প্রক্রিয়ায় কিছুটা সময় লাগতে পারে। তাই অফলাইনে
      আবেদনকারীদের ধৈর্য ধরার পরামর্শ দেওয়া হচ্ছে।
    </p>
  </section>

  <section class="section">
    <h2>গুরুত্বপূর্ণ সতর্কতা</h2>
    <ul class="checklist">
      <li>শুধুমাত্র সরকারি ওয়েবসাইটে অভিযোগ জমা দেবেন।</li>
      <li>কাউকে OTP, Aadhaar OTP বা ব্যাঙ্কের গোপন তথ্য দেবেন না।</li>
      <li>অভিযোগ জমা দেওয়ার পর পাওয়া Reference Number বা Acknowledgement সংরক্ষণ করে রাখবেন।</li>
      <li>অভিযোগ জানানো মানেই টাকা পাওয়ার নিশ্চয়তা নয়। আবেদন যাচাইয়ের পর পরবর্তী সিদ্ধান্ত নেওয়া হবে।</li>
    </ul>
  </section>

  <p class="small-note">
    সর্বশেষ আপডেট পেতে <a href="/latest-updates/">Bharsa.in-এর সঙ্গে যুক্ত থাকুন</a>।
  </p>

  <section class="section">
    <h2>সাধারণ জিজ্ঞাসা (FAQ)</h2>
    {faqs.map((faq) => (
      <details class="faq-item">
        <summary>{faq.q}</summary>
        <p>{faq.a}</p>
      </details>
    ))}
  </section>

  <section class="section">
    <h2>সম্পর্কিত নির্দেশিকা</h2>
    <ul class="info-list">
      <li><a href="/status-check/">ভরসা প্রকল্পের আবেদন স্ট্যাটাস যাচাই</a></li>
      <li><a href="/documents/">প্রয়োজনীয় নথিপত্রের চেকলিস্ট</a></li>
      <li><a href="/bharosa-scheme-verification-list/">জেলা ও ব্লকভিত্তিক ভেরিফিকেশন তালিকা (PDF)</a></li>
      <li><a href="/bharosa-scheme-2027-complete-guide/">ভরসা প্রকল্প ২০২৭ সম্পূর্ণ নির্দেশিকা</a></li>
      <li><a href="/help/">হেল্পলাইন ও যোগাযোগের তথ্য</a></li>
    </ul>
  </section>

  <div class="callout">
    <strong>স্বাধীন তথ্যগাইড</strong>
    <p>
      bharsa.in পশ্চিমবঙ্গ সরকারের সরকারি ওয়েবসাইট নয় এবং কোনো অভিযোগ গ্রহণ বা নিষ্পত্তি
      করে না। অভিযোগ, পেমেন্ট ও আবেদনের সর্বশেষ অবস্থার জন্য সরকারি পোর্টাল ও সংশ্লিষ্ট
      দপ্তরের নির্দেশিকা অনুসরণ করুন।
    </p>
    <a class="button" href={site.officialUrl} target="_blank" rel="noopener noreferrer">
      সরকারি পোর্টাল bharsha.wb.gov.in ↗
    </a>
  </div>
</BaseLayout>

````

### `src/pages/documents.astro`

````astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import { site } from '../data';
---
<BaseLayout 
  lang="bn" 
  title="ভরসা প্রকল্পের নথিপত্র: চেকলিস্ট ২০২৭" 
  description="ভরসা (Bharsha/Bharosa) প্রকল্পে আবেদনের প্রয়োজনীয় নথির তালিকা — আধার, ব্যাঙ্ক পাসবই, শিক্ষাগত সার্টিফিকেট ও বাসস্থানের প্রমাণ কীভাবে প্রস্তুত করবেন।"
  keywords={['ভরসা প্রকল্পের নথি', 'ভরসা প্রকল্প নথিপত্র', 'Bharsha Scheme documents', 'Bharsa Scheme document list', 'যুবশক্তি ভরসা নথি', 'Bharosa Scheme required documents']}
>
  <p class="breadcrumb"><a href="/">হোম</a> / প্রয়োজনীয় নথি</p>
  
  <h1 class="page-title">ভরসা প্রকল্পে প্রয়োজনীয় নথিপত্র</h1>
  
  <p class="lead">
    ভরসা প্রকল্পে আবেদন করার আগে সঠিক নথি প্রস্তুত রাখা অত্যন্ত জরুরি। অসম্পূর্ণ বা ভুল নথির কারণে আবেদন বাতিল হতে পারে। নিচে প্রয়োজনীয় নথিগুলির সম্পূর্ণ তালিকা দেওয়া হলো।
  </p>

  <figure class="content-figure">
    <img
      src="/bharsha-documents.png"
      alt="ভরসা (Bharsha) প্রকল্পের জন্য আধার, ভোটার আইডি, প্যান, ছবি ও শিক্ষাগত সার্টিফিকেটের নথি চেকলিস্ট"
      width="1200"
      height="900"
      loading="eager"
    />
    <figcaption>আবেদনের আগে নথিগুলি প্রস্তুত রাখুন — শুধুমাত্র সরকারি পোর্টালে চাওয়া নথিই জমা দিন।</figcaption>
  </figure>

  <!-- Document Checklist -->
  
<!-- Verification Documents -->
<section class="section">
  <h2>যুবশক্তি ভরসা প্রকল্পের ভেরিফিকেশনের জন্য প্রয়োজনীয় নথিপত্র</h2>

  <p class="lead">
    আবেদন জমা দেওয়ার পর ভেরিফিকেশনের সময় নিচের নথিগুলি সঙ্গে নিয়ে যাওয়ার জন্য প্রস্তুত রাখুন।
    প্রযোজ্য ক্ষেত্রে আসল নথি ও ফটোকপি সঙ্গে রাখা ভালো।
  </p>

  <div class="cards">
    <article class="info-card">
      <h3>১. আবেদনকারীর পরিচয়পত্র</h3>
      <ul>
        <li>আবেদনকারীর আধার কার্ড</li>
        <li>আবেদনকারীর ভোটার কার্ড</li>
        <li>আবেদনকারীর প্যান কার্ড</li>
        <li>আবেদনকারীর ১ কপি পাসপোর্ট সাইজ ছবি</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>২. শিক্ষাগত যোগ্যতার প্রমাণ</h3>
      <ul>
        <li>আবেদনকারীর শিক্ষাগত যোগ্যতার মার্কশিট</li>
        <li>শিক্ষাগত যোগ্যতার সার্টিফিকেট</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>৩. জাতিগত শংসাপত্র</h3>
      <ul>
        <li>কাস্ট সার্টিফিকেট (যদি থাকে)</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>৪. বাবার পরিচয়পত্র</h3>
      <ul>
        <li>বাবার আধার কার্ড</li>
        <li>বাবার প্যান কার্ড</li>
        <li>বাবার ভোটার কার্ড</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>৫. মায়ের পরিচয়পত্র</h3>
      <ul>
        <li>মায়ের আধার কার্ড</li>
        <li>মায়ের প্যান কার্ড</li>
        <li>মায়ের ভোটার কার্ড</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>৬. বিবাহিত আবেদনকারীদের জন্য</h3>
      <ul>
        <li>স্বামী অথবা স্ত্রীর আধার কার্ড</li>
        <li>স্বামী অথবা স্ত্রীর প্যান কার্ড</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>৭. স্ব-ঘোষণাপত্র (Self Declaration)</h3>
      <ul>
        <li>স্ব-ঘোষণাপত্র, যা পঞ্চায়েত বা ওয়ার্ড অফিস থেকে দেওয়া হবে বলে উল্লেখ করা হয়েছে।</li>
      </ul>
    </article>
  </div>
</section>


  <!-- Formatting Advice -->
  <section class="section">
    <h2>নথি স্ক্যান করার সময় যা মনে রাখবেন</h2>
    <p>অনলাইনে আবেদন করার সময় নথি আপলোড করার জন্য কিছু নিয়ম মানতে হয়। নিচের টিপসগুলি মনে রাখুন:</p>
    <ul class="checklist">
      <li><strong>স্পষ্ট ছবি:</strong> নথিগুলি স্ক্যান করার সময় বা মোবাইলে ছবি তোলার সময় খেয়াল রাখুন যেন লেখাগুলি স্পষ্টভাবে পড়া যায়।</li>
      <li><strong>ফাইলের সাইজ:</strong> সরকারি পোর্টালে সাধারণত ফাইলের সাইজ ১০০ KB থেকে ২০০ KB-এর মধ্যে রাখতে বলা হয়। সাইজ কমাতে অনলাইন PDF কম্প্রেসার ব্যবহার করতে পারেন।</li>
      <li><strong>ফাইল ফরম্যাট:</strong> বেশিরভাগ সরকারি পোর্টালে ফাইল PDF বা JPG/JPEG ফরম্যাটে আপলোড করতে হয়।</li>
      <li><strong>স্ব-প্রত্যয়িত (Self-Attested):</strong> প্রয়োজনে নথির কপির নিচে নিজের সই করে নিন।</li>
    </ul>
  </section>

  <!-- Callout / Official Link -->
  <div class="callout">
    <strong>সরকারি তথ্য যাচাই করুন</strong>
    <p>অনলাইন আবেদনের সময় নথির সঠিক ফরম্যাট এবং ফাইলের নির্দিষ্ট সাইজ লিমিট কী হবে, তা জানতে অফিসিয়াল পোর্টালের নির্দেশিকা দেখে নিন।</p>
    <a class="button" href={site.officialUrl || "https://bharsha.wb.gov.in/"} target="_blank" rel="noopener noreferrer" style="margin-top: 10px;">সরকারি পোর্টালে যান ↗</a>
  </div>

  <!-- Internal Linking / Next Steps -->
  <section class="section">
    <h2>এরপর কী করবেন?</h2>
    <p>নথি প্রস্তুত হয়ে গেলে আবেদনের অন্যান্য ধাপগুলি জেনে নিন:</p>
    <div class="guides-grid">
      <a href="/how-it-works/" class="guide-card">
        <span class="guide-icon">📝</span>
        <div>
          <h3>অনলাইন আবেদন পদ্ধতি</h3>
          <p>ধাপে ধাপে ফর্ম ফিলাপ এবং গুরুত্বপূর্ণ নিরাপত্তা টিপস।</p>
        </div>
      </a>
      <a href="/eligibility/" class="guide-card">
        <span class="guide-icon">✅</span>
        <div>
          <h3>যোগ্যতা যাচাই করুন</h3>
          <p>আপনার বয়স, শিক্ষা এবং পারিবারিক নিয়মাবলী মিলছে কিনা দেখুন।</p>
        </div>
      </a>
      <a href="/bharosa-scheme-verification-list/" class="guide-card">
        <span class="guide-icon">📑</span>
        <div>
          <h3>ভেরিফিকেশন তালিকা</h3>
          <p>জেলা ও ব্লকভিত্তিক তালিকার লিঙ্ক এবং ক্যাম্পের তথ্য দেখুন।</p>
        </div>
      </a>
      <a href="/bharosa-scheme-2027-complete-guide/" class="guide-card">
        <span class="guide-icon">🧭</span>
        <div>
          <h3>সম্পূর্ণ নির্দেশিকা ২০২৭</h3>
          <p>ভাতা, যোগ্যতা, ১৫টি নথি ও ভেরিফিকেশন প্রক্রিয়া একসাথে দেখুন।</p>
        </div>
      </a>
    </div>
  </section>

</BaseLayout>
````

### `src/pages/en/about.astro`

````astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { site } from '../../data';
---
<BaseLayout
  lang="en"
  title="About Bharsha (ভরসা) Scheme 2027"
  description="About the Bharsha (ভরসা) Scheme 2027 in West Bengal: purpose, who it is for, the department in charge and monthly youth assistance. An independent Bharsa.in guide."
  keywords={['About Bharsha Scheme', 'Bharsha (ভরসা) Scheme', 'Bharsa Scheme West Bengal', 'Bharosa Scheme purpose', 'Yuvashakti Bharsha scheme', 'ভরসা প্রকল্প']}
>

  <p class="breadcrumb"><a href="/en/">Home</a> / About</p>

  <h1 class="page-title">About the Bharsha (ভরসা) Scheme 2027</h1>

  <p class="lead">
    The Bharsha (ভরসা) Scheme — also searched as Bharsa or Bharosa Scheme — is a Government of West Bengal initiative that provides monthly financial assistance to eligible, educated and unemployed youth.
  </p>

  <!-- Main Article Section -->
  <section class="section">
    <h2>What is the Bharsa Scheme?</h2>
    <p>
      "Bharsa" means "trust" or "reliance" in Bengali. The scheme is meant to support eligible young people in West Bengal who have passed Madhyamik (or its equivalent), graduation or a government ITI course and are not working.
    </p>
    <p>
      The support is paid monthly by <strong>Direct Benefit Transfer (DBT)</strong> to the beneficiary's bank account: ₹1,500 for eligible Madhyamik-pass applicants and ₹2,000 for eligible graduates and government ITI certificate holders.
    </p>

    <h2>How can the support help?</h2>
    <p>Looking for work has its own costs, and a monthly amount can help with:</p>
    <ul class="checklist">
      <li>Travel for job interviews and exams.</li>
      <li>Application fees for jobs.</li>
      <li>Printing study materials, resumes and documents.</li>
      <li>Coaching or training to learn new skills.</li>
    </ul>
  </section>

  <!-- Key Information Grid -->
  <section class="section">
    <h2>Key details at a glance</h2>
    <div class="cards">
      <article class="info-card">
        <h3>Implementing department</h3>
        <p>{site.department}</p>
      </article>

      <article class="info-card">
        <h3>Geographic coverage</h3>
        <p>All districts of West Bengal.</p>
      </article>

      <article class="info-card">
        <h3>Payment method</h3>
        <p>Direct bank transfer (DBT) to the applicant’s own Aadhaar-seeded account.</p>
      </article>

      <article class="info-card">
        <h3>Maximum support period</h3>
        <p>Up to 5 years, as long as the beneficiary continues to meet the eligibility conditions.</p>
      </article>
    </div>
  </section>

  <!-- Internal Linking Section -->
  <section class="section">
    <h2>Learn more about the scheme</h2>
    <p>Want to check whether you qualify? Read these guides:</p>
    <div class="guides-grid">
      <a href="/en/eligibility/" class="guide-card">
        <span class="guide-icon">✅</span>
        <div>
          <h3>Eligibility Criteria</h3>
          <p>Check the age limit, education, employment and residence conditions.</p>
        </div>
      </a>
      <a href="/en/benefits/" class="guide-card">
        <span class="guide-icon">💰</span>
        <div>
          <h3>Benefits & Amounts</h3>
          <p>See how much monthly assistance you can receive.</p>
        </div>
      </a>
    </div>
  </section>

  <!-- Disclaimer Callout -->
  <div class="callout">
    <strong>Independent Website Notice</strong>
    <p>
      Bharsa.in is an independent information website. It is not operated by, connected with, or endorsed by the Government of West Bengal. For official notices and applications, visit
      <a href={site.officialUrl} target="_blank" rel="noopener noreferrer">the official government portal</a>.
    </p>
  </div>

</BaseLayout>
````

### `src/pages/en/benefits.astro`

````astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { benefitsEn } from '../../data';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the BHARSHA Scheme 2027?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The BHARSHA Scheme is a West Bengal Government financial assistance programme for eligible educated unemployed youth. It provides ₹1,500 or ₹2,000 per month, depending on the applicant's category."
      }
    },
    {
      "@type": "Question",
      "name": "Who can apply for the BHARSHA Scheme?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Permanent residents of West Bengal aged 21–45 years on 1 January 2027 who satisfy the education, unemployment, family, social security and electoral roll conditions can apply."
      }
    },
    {
      "@type": "Question",
      "name": "How much money will graduates receive?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Eligible graduates will receive ₹2,000 per month under the published government notification."
      }
    },
    {
      "@type": "Question",
      "name": "How much money will non-graduates receive?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Eligible non-graduates and undergraduates who have passed Madhyamik or an equivalent examination will receive ₹1,500 per month."
      }
    },
    {
      "@type": "Question",
      "name": "What is the maximum age limit?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The maximum age is 45 years, calculated as of 1 January 2027. The minimum age is 21 years."
      }
    },
    {
      "@type": "Question",
      "name": "How many years will the assistance continue?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Eligible beneficiaries can receive financial assistance for a maximum of five years, subject to continued fulfilment of the eligibility conditions."
      }
    },
    {
      "@type": "Question",
      "name": "Will graduates receive ₹3,000 per month?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The published notification specifies ₹2,000 per month for eligible graduates. Reports of an increase to ₹3,000 have not been included in the official Gazette notification."
      }
    },
    {
      "@type": "Question",
      "name": "Where can I check official BHARSHA Scheme updates?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Visit https://bharsha.wb.gov.in/ for official scheme announcements and contact the Department of Youth Services & Sports for clarification."
      }
    }
  ]
};
---
<BaseLayout
  lang="en"
  title="Bharsha (ভরসা) Scheme Benefits 2027: ₹1,500–₹2,000"
  description="Bharsha (ভরসা) Scheme benefits in West Bengal: ₹1,500 for Madhyamik pass and ₹2,000 for graduates, paid monthly by DBT for up to 5 years. Bharsa.in guide."
  keywords={['Bharsha Scheme benefits', 'Bharsa Scheme amount', 'Bharosa Scheme 2000 1500', 'Bharsha Scheme monthly assistance', 'West Bengal youth allowance', 'ভরসা প্রকল্পের সুবিধা']}
>
  <p class="breadcrumb"><a href="/en/">Home</a> / BHARSHA Scheme 2027</p>

  <h1 class="page-title">Bharsha (ভরসা) Scheme Benefits 2027: ₹1,500–₹2,000 Monthly</h1>

  <p class="lead">
    The West Bengal Government has introduced the <strong>BHARSHA Scheme 2027</strong> to provide monthly financial assistance to educated unemployed youth across the state. The scheme will come into effect on <strong>1 January 2027</strong> and is intended to support eligible young people while they look for employment.
  </p>

  <p>
    Under the scheme, eligible non-graduates and undergraduates who have passed Madhyamik or an equivalent examination will receive <strong>₹1,500 per month</strong>. Eligible graduates and young people pursuing or having completed a vocational certificate course at a Government Industrial Training Institute (ITI) will receive <strong>₹2,000 per month</strong>.
  </p>

  <p>
    The scheme has an age limit of <strong>21 to 45 years</strong>, and beneficiaries can receive financial assistance for up to <strong>five years</strong>, subject to the eligibility conditions. The Department of Youth Services &amp; Sports, Government of West Bengal, published the official notification on <strong>25 November 2026</strong>.
  </p>

  <div class="callout">
    <strong>Quick answer</strong>
    <p>
      BHARSHA Scheme 2027 provides ₹1,500 per month to eligible Madhyamik-passed non-graduate/undergraduate applicants and ₹2,000 per month to eligible graduates and Government ITI trainees. The scheme starts on 1 January 2027, the age limit is 21–45 years as on 1 January 2027, and benefits can continue for up to five years through DBT.
    </p>
  </div>

  <section class="section">
    <h2>BHARSHA Scheme 2027 overview</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th>Scheme detail</th>
          <th>Information</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Scheme name</td>
          <td>BHARSHA Scheme (ভরসা প্রকল্প)</td>
        </tr>
        <tr>
          <td>State</td>
          <td>West Bengal</td>
        </tr>
        <tr>
          <td>Implementing department</td>
          <td>Department of Youth Services &amp; Sports</td>
        </tr>
        <tr>
          <td>Beneficiaries</td>
          <td>Educated unemployed youth</td>
        </tr>
        <tr>
          <td>Age limit</td>
          <td>21–45 years</td>
        </tr>
        <tr>
          <td>Monthly assistance</td>
          <td>₹1,500–₹2,000</td>
        </tr>
        <tr>
          <td>Scheme start date</td>
          <td>1 January 2027</td>
        </tr>
        <tr>
          <td>Maximum benefit period</td>
          <td>5 years</td>
        </tr>
        <tr>
          <td>Payment method</td>
          <td>Direct Bank Transfer (DBT)</td>
        </tr>
        <tr>
          <td>Bank account requirement</td>
          <td>Aadhaar-seeded account in the beneficiary’s sole name</td>
        </tr>
        <tr>
          <td>Maximum beneficiaries per family</td>
          <td>2</td>
        </tr>
        <tr>
          <td>Official website</td>
          <td><a href="https://bharsha.wb.gov.in/" rel="nofollow noopener">https://bharsha.wb.gov.in/</a></td>
        </tr>
        <tr>
          <td>Notification number</td>
          <td>1277/DYS/1S-03/2026</td>
        </tr>
        <tr>
          <td>Notification date</td>
          <td>25 November 2026</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section class="section">
    <h2>BHARSHA Scheme monthly assistance amounts</h2>
    <p>
      The monthly financial assistance depends on the applicant’s educational qualification and eligibility category. The official notification specifies the following amounts:
    </p>

    <div class="amount-grid">
      {benefitsEn.map((item) => (
        <article class="amount-card">
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          <span class="amount">{item.amount}</span>
          <small>Per month</small>
        </article>
      ))}
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th>Beneficiary category</th>
          <th>Educational qualification</th>
          <th>Monthly assistance</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Non-graduates</td>
          <td>Madhyamik or equivalent passed</td>
          <td>₹1,500</td>
        </tr>
        <tr>
          <td>Undergraduates</td>
          <td>Madhyamik or equivalent passed</td>
          <td>₹1,500</td>
        </tr>
        <tr>
          <td>Graduates</td>
          <td>Graduation completed</td>
          <td>₹2,000</td>
        </tr>
        <tr>
          <td>Government ITI trainees</td>
          <td>Pursuing or completed a vocational certificate course</td>
          <td>₹2,000</td>
        </tr>
      </tbody>
    </table>

    <p>
      The amount will be transferred directly to the beneficiary’s Aadhaar-seeded bank account held solely in their name.
    </p>

    <p>
      <strong>Important:</strong> Some media reports have mentioned that the monthly assistance may increase from April 2028, with graduates receiving ₹3,000 and non-graduates receiving ₹2,000. However, these revised amounts are not included in the published Gazette notification. The currently notified amounts are <strong>₹1,500 and ₹2,000</strong>.
    </p>
  </section>

  <section class="section">
    <h2>Who is eligible for the West Bengal BHARSHA Scheme?</h2>
    <p>
      Applicants must satisfy the eligibility conditions specified in the government notification to receive financial assistance. The main eligibility requirements are:
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Eligibility condition</th>
          <th>Requirement</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Permanent resident</td>
          <td>The applicant must be a permanent resident of West Bengal.</td>
        </tr>
        <tr>
          <td>Age limit</td>
          <td>The applicant must be between 21 and 45 years old as of 1 January 2027.</td>
        </tr>
        <tr>
          <td>Educational qualification</td>
          <td>Non-graduate applicants must have passed Madhyamik or an equivalent examination. Graduate applicants must have completed graduation.</td>
        </tr>
        <tr>
          <td>Employment status</td>
          <td>Applicants must not be employed in government or private-sector jobs and must not be self-employed.</td>
        </tr>
        <tr>
          <td>Family limit</td>
          <td>Not more than two applicants from the same family can receive benefits.</td>
        </tr>
        <tr>
          <td>Other government benefits</td>
          <td>Applicants covered under the Annapurna Yojana or another West Bengal Government social security scheme are not eligible. However, people receiving disability pensions, including the Manabik pension, can apply.</td>
        </tr>
        <tr>
          <td>Electoral roll requirement</td>
          <td>The applicant’s name must appear in the final electoral roll published after SIR 2026. Applicants whose cases are pending before the SIR Appellate Tribunal or whose Citizenship Amendment Act applications are pending are also covered under the notification.</td>
        </tr>
      </tbody>
    </table>

    <p>
      Applicants must satisfy the applicable conditions before receiving assistance. Final eligibility will be determined through the government’s verification process.
    </p>
  </section>

  <section class="section">
    <h2>BHARSHA Scheme age limit 2027</h2>
    <p>
      The minimum age for the BHARSHA Scheme is 21 years, and the maximum age is 45 years. Your age will be calculated on <strong>1 January 2027</strong>, not on the date you submit your application.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Age requirement</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Minimum age</td>
          <td>21 years</td>
        </tr>
        <tr>
          <td>Maximum age</td>
          <td>45 years</td>
        </tr>
        <tr>
          <td>Age calculation date</td>
          <td>1 January 2027</td>
        </tr>
      </tbody>
    </table>

    <p>
      For example, applicants who are 21 to 45 years old on the specified date satisfy the age requirement, subject to the other eligibility conditions.
    </p>
  </section>

  <section class="section">
    <h2>When will the BHARSHA Scheme start?</h2>
    <p>
      According to the official government notification, the BHARSHA Scheme will be implemented throughout West Bengal from <strong>1 January 2027</strong>.
    </p>
    <p>
      However, the scheme’s implementation date should not be confused with the application opening date. The notification does not specify when public applications will open or when the first instalment will be credited. Some media reports have mentioned February 2027 for the first payment, but an exact payment date has not been confirmed in the Gazette.
    </p>
  </section>

  <section class="section">
    <h2>How will beneficiaries receive the money?</h2>
    <p>
      The West Bengal Government will provide financial assistance through <strong>Direct Benefit Transfer (DBT)</strong>. The applicant must have an active bank account, an Aadhaar-seeded bank account, and a bank account held solely in the applicant’s name. Joint bank accounts do not satisfy the notification’s sole-account-holder requirement.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Payment requirement</th>
          <th>Details</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Payment system</td>
          <td>Direct Benefit Transfer (DBT)</td>
        </tr>
        <tr>
          <td>Bank account status</td>
          <td>Active bank account required</td>
        </tr>
        <tr>
          <td>Aadhaar seeding</td>
          <td>Bank account must be Aadhaar-seeded</td>
        </tr>
        <tr>
          <td>Account holder</td>
          <td>Account must be held solely in the applicant’s name</td>
        </tr>
        <tr>
          <td>Payment frequency</td>
          <td>Monthly or at regular intervals; exact schedule not yet specified in the notification</td>
        </tr>
        <tr>
          <td>Maximum duration</td>
          <td>Up to 5 years, subject to eligibility conditions</td>
        </tr>
      </tbody>
    </table>
  </section>

  <section class="section">
    <h2>Documents required for the BHARSHA Scheme</h2>
    <p>
      The official Gazette notification does not provide a final list of mandatory documents. However, applicants can prepare the following records in advance:
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Document</th>
          <th>Purpose / notes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Aadhaar Card</td>
          <td>Identity and Aadhaar seeding</td>
        </tr>
        <tr>
          <td>Madhyamik Admit Card or age proof</td>
          <td>Age verification</td>
        </tr>
        <tr>
          <td>Madhyamik marksheet and certificate</td>
          <td>Educational qualification</td>
        </tr>
        <tr>
          <td>Graduation certificate</td>
          <td>If applicable</td>
        </tr>
        <tr>
          <td>Government ITI course certificate or enrolment proof</td>
          <td>If applicable</td>
        </tr>
        <tr>
          <td>Voter ID or relevant electoral roll details</td>
          <td>Electoral roll verification</td>
        </tr>
        <tr>
          <td>Bank passbook showing the applicant’s sole account</td>
          <td>DBT and account verification</td>
        </tr>
        <tr>
          <td>Recent passport-size photograph</td>
          <td>Application record</td>
        </tr>
        <tr>
          <td>Active mobile number</td>
          <td>Communication and verification</td>
        </tr>
        <tr>
          <td>Previous Yuva Sathi application acknowledgement</td>
          <td>If applicable</td>
        </tr>
      </tbody>
    </table>

    <p>
      <strong>Note:</strong> This is a preparation checklist, not an officially confirmed mandatory document list. Wait for the department’s application instructions before submitting documents. Additional documents may be requested during verification.
    </p>
  </section>

  <section class="section">
    <h2>How to apply for the West Bengal BHARSHA Scheme 2027?</h2>
    <p>
      The government has not specified a complete public application procedure or application opening date in the Gazette notification. The notification states that applications received through the <strong>Apnar Sarkar Apnar Pashe</strong> public grievance redressal system will be examined by the Department of Youth Services &amp; Sports. Verified information will subsequently be integrated into the BHARSHA database.
    </p>

    <ol class="steps-list">
      <li><strong>Step 1:</strong> Visit the official BHARSHA website: <a href="https://bharsha.wb.gov.in/" rel="nofollow noopener">https://bharsha.wb.gov.in/</a></li>
      <li><strong>Step 2:</strong> Check the latest government announcements regarding registration and application dates.</li>
      <li><strong>Step 3:</strong> Read the eligibility conditions carefully and confirm that you satisfy them.</li>
      <li><strong>Step 4:</strong> Keep your Aadhaar Card, educational certificates, electoral roll details and bank account information ready.</li>
      <li><strong>Step 5:</strong> Contact your local government receiving centre or district administration office to confirm the application procedure.</li>
      <li><strong>Step 6:</strong> Follow the application instructions officially announced by the Department of Youth Services &amp; Sports.</li>
      <li><strong>Step 7:</strong> Submit the required information and documents through the officially designated application channel.</li>
      <li><strong>Step 8:</strong> Keep your application acknowledgement or reference number for future communication.</li>
      <li><strong>Step 9:</strong> Cooperate with officials if field verification or additional documents are required.</li>
    </ol>

    <p>
      Submitting an application does not guarantee approval. The government will verify the applicant’s information before recommending eligible beneficiaries.
    </p>
  </section>

  <section class="section">
    <h2>BHARSHA Scheme official website and contact details</h2>
    <table class="data-table">
      <thead>
        <tr>
          <th>Contact detail</th>
          <th>Information</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Official website</td>
          <td><a href="https://bharsha.wb.gov.in/" rel="nofollow noopener">https://bharsha.wb.gov.in/</a></td>
        </tr>
        <tr>
          <td>Department</td>
          <td>Department of Youth Services &amp; Sports, Government of West Bengal</td>
        </tr>
        <tr>
          <td>Helpline number</td>
          <td>6292248888</td>
        </tr>
        <tr>
          <td>Email address</td>
          <td>bharsha.yss@gmail.com</td>
        </tr>
      </tbody>
    </table>

    <p>
      These contact details are provided for complaints and grievances. They should not be treated as confirmation that applications are currently open. As of 5 December 2026, a confirmed public application opening date has not been specified in the Gazette notification.
    </p>
  </section>

  <section class="section">
    <h2>BHARSHA Scheme online apply status</h2>
    <p>
      The Gazette notification does not specify an online registration date, applicant login facility or application status-check procedure. Applicants should wait for official instructions rather than relying on unofficial websites claiming to provide immediate registration or guaranteed approval.
    </p>
  </section>

  <section class="section">
    <h2>BHARSHA, Bharosa, Bhorosha and Bhorsha: spelling variations</h2>
    <p>
      Many people search for the scheme using different spellings. These are commonly used spelling variations and search terms associated with the same West Bengal financial assistance programme.
    </p>

    <table class="data-table">
      <thead>
        <tr>
          <th>Common search term</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>BHARSHA Scheme</td>
          <td>Official name used in the Kolkata Gazette notification</td>
        </tr>
        <tr>
          <td>Bharosa Scheme</td>
          <td>Common spelling variation</td>
        </tr>
        <tr>
          <td>Bhorosha Scheme</td>
          <td>Common spelling variation</td>
        </tr>
        <tr>
          <td>Bhorsha Karmasuchi</td>
          <td>Common search variation</td>
        </tr>
        <tr>
          <td>Bharsa Scheme</td>
          <td>Common spelling variation</td>
        </tr>
        <tr>
          <td>ভরসা প্রকল্প</td>
          <td>Bengali name/search term</td>
        </tr>
      </tbody>
    </table>

    <p>
      However, the official name used in the Kolkata Gazette notification is <strong>BHARSHA</strong>. Applicants should use the official name and government portal when searching for authentic information.
    </p>
  </section>

  <section class="section">
    <h2>Important things to know before applying</h2>
    <ul class="checklist">
      <li>The scheme becomes effective on 1 January 2027.</li>
      <li>The notified monthly assistance is ₹1,500 or ₹2,000, depending on eligibility.</li>
      <li>The age requirement is 21–45 years on 1 January 2027.</li>
      <li>A maximum of two applicants from one family can receive assistance.</li>
      <li>The benefit can continue for up to five years, subject to eligibility.</li>
      <li>The bank account must be Aadhaar-seeded and held solely by the beneficiary.</li>
      <li>Field verification will be conducted.</li>
      <li>The Gazette does not specify an application opening date or last date.</li>
      <li>The Gazette does not prescribe a final document checklist.</li>
      <li>Do not pay agents or share OTPs in exchange for promised registration or approval.</li>
    </ul>
  </section>

  <section class="section">
    <h2>Frequently asked questions (FAQs)</h2>

    <h3>1. What is the BHARSHA Scheme 2027?</h3>
    <p>
      The BHARSHA Scheme is a West Bengal Government financial assistance programme for eligible educated unemployed youth. It provides ₹1,500 or ₹2,000 per month, depending on the applicant’s category.
    </p>

    <h3>2. Who can apply for the BHARSHA Scheme?</h3>
    <p>
      Permanent residents of West Bengal aged 21–45 years on 1 January 2027 who satisfy the education, unemployment, family, social security and electoral roll conditions can apply.
    </p>

    <h3>3. How much money will graduates receive?</h3>
    <p>
      Eligible graduates will receive ₹2,000 per month under the published government notification.
    </p>

    <h3>4. How much money will non-graduates receive?</h3>
    <p>
      Eligible non-graduates and undergraduates who have passed Madhyamik or an equivalent examination will receive ₹1,500 per month.
    </p>

    <h3>5. Can Government ITI students apply?</h3>
    <p>
      Yes. Eligible young people pursuing or having completed a vocational certificate course at a Government ITI can receive ₹2,000 per month.
    </p>

    <h3>6. What is the maximum age limit?</h3>
    <p>
      The maximum age is 45 years, calculated as of 1 January 2027. The minimum age is 21 years.
    </p>

    <h3>7. How many years will the assistance continue?</h3>
    <p>
      Eligible beneficiaries can receive financial assistance for a maximum of five years, subject to continued fulfilment of the eligibility conditions.
    </p>

    <h3>8. Is the BHARSHA Scheme application form available?</h3>
    <p>
      The Gazette notification does not specify a public application opening date. Applicants should check the official portal for the latest announcements.
    </p>

    <h3>9. Can two members of the same family apply?</h3>
    <p>
      Yes. However, not more than two applicants from the same family can receive the benefit.
    </p>

    <h3>10. Can employed people apply?</h3>
    <p>
      No. Applicants employed in government or private-sector jobs, as well as self-employed people, are not eligible under the notified conditions.
    </p>

    <h3>11. Can Manabik pension beneficiaries apply?</h3>
    <p>
      Yes. The notification specifically allows people receiving disability pensions, including the Manabik pension, to receive BHARSHA assistance if they satisfy the other eligibility conditions.
    </p>

    <h3>12. Is there an income limit for the BHARSHA Scheme?</h3>
    <p>
      The published Gazette notification does not specify an annual family income limit.
    </p>

    <h3>13. Will graduates receive ₹3,000 per month?</h3>
    <p>
      The published notification specifies ₹2,000 per month for eligible graduates. Reports of an increase to ₹3,000 have not been included in the official notification.
    </p>

    <h3>14. Where can I check the official BHARSHA Scheme updates?</h3>
    <p>
      Visit <a href="https://bharsha.wb.gov.in/" rel="nofollow noopener">https://bharsha.wb.gov.in/</a> for official scheme announcements and contact the Department of Youth Services &amp; Sports for clarification.
    </p>
  </section>

  <section class="section">
    <h2>Conclusion</h2>
    <p>
      The West Bengal BHARSHA Scheme 2027 is intended to provide financial support to educated unemployed youth while they search for employment opportunities. Eligible non-graduates and undergraduates will receive ₹1,500 per month, while graduates and eligible Government ITI vocational course students or holders will receive ₹2,000 per month.
    </p>
    <p>
      The scheme will become effective on 1 January 2027 and offers assistance for up to five years, subject to the prescribed conditions. Applicants should carefully check the eligibility requirements and follow official government announcements regarding the application process.
    </p>
    <p>
      <strong>Official website:</strong> <a href="https://bharsha.wb.gov.in/" rel="nofollow noopener">https://bharsha.wb.gov.in/</a><br />
      <strong>Official notification:</strong> Kolkata Gazette, Notification No. 1277/DYS/1S-03/2026, dated 25 November 2026.
    </p>
  </section>

  <div class="callout">
    <strong>Important verification notice</strong>
    <p>
      The amounts, eligibility rules and application process shown above are based on the published Gazette notification and scheme reporting. Future rates, payment schedules, document requirements and exclusions are subject to change. Always verify the latest payment schedules, amendments and exclusions on the official government portal before applying.
    </p>
  </div>

  <script type="application/ld+json" is:inline set:html={JSON.stringify(faqSchema)} />
</BaseLayout>
````

### `src/pages/en/bharosa-scheme-verification-list.astro`

````astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { site } from '../../data';

const pageTitle = 'Bharsha (ভরসা) Scheme Verification List 2026';
const pageHeading = 'Bharsha (ভরসা) Scheme Verification List 2026';
const pageDescription =
  'Bharsha (ভরসা) Scheme verification list — also searched as Bharsa, Bharosa or Yuba Sathi. District-wise PDF links, documents, camp details and official checks.';
const pageKeywords = [
  // Primary English keywords
  'Yuba Sathi Bharosa Scheme verification list',
  'Bharosa scheme verification list 2026',
  'Yuvashakti verification list',
  'Bharosa scheme PDF list',
  'district wise verification list West Bengal',
  'Bharsha verification list',
  'Bharosa scheme verification camp',
  'verification documents Bharosa scheme',
  'Yuvashakti beneficiary list PDF',

  // Bengali keywords
  'যুবশক্তি ভরসা প্রকল্প ভেরিফিকেশন তালিকা',
  'ভরসা প্রকল্প ভেরিফিকেশন লিস্ট',
  'যুব শক্তি ভেরিফিকেশন লিস্ট',
  'ভরসা প্রকল্প PDF তালিকা',
  'জেলা ভিত্তিক ভেরিফিকেশন তালিকা',
  'ভরসা প্রকল্প ভেরিফিকেশন নথিপত্র',

  // Roman Bengali and spelling variations
  'bharsa prakalpa',
  'jubo shakti',
  'yuva shakti',
  'bharosa scheme list',
  'bharasa scheme',
  'bhorsa scheme',
  'bhorsha scheme',
  'vorsa scheme list',
  'vorsa scheme',
  'varsha scheme',
  'varsha scheme status check',
  'bharsa',
  'bharsa wb gov in',
  'bharsa verification list',
  'bhasha scheme'
];

const publishedIso = '2026-12-10T10:00:00+05:30';
const modifiedIso = '2026-12-10T10:00:00+05:30';
const publishedDate = '10 December 2026';

const canonicalUrl = `${site.url}/en/bharosa-scheme-verification-list/`;
const socialImage = `${site.url}${site.ogImage}`;

type PdfLink = { label: string; href: string };
type District = { name: string; links: PdfLink[]; note: string };

const districts: District[] = [
  {
    name: 'Darjeeling',
    links: [
      {
        label: 'Phansidewa beneficiary list',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Beneficiary_List_DARJEELING_FANSIDEOA.pdf',
      },
    ],
    note: 'For other blocks, contact your local government office.',
  },
  { name: 'Kalimpong', links: [], note: 'Contact your local Panchayat or BDO office.' },
  { name: 'Jalpaiguri', links: [], note: 'Contact your local Panchayat or BDO office.' },
  {
    name: 'Cooch Behar',
    links: [
      {
        label: 'Mathabhanga-I, Pachagarh',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Beneficiary_List_PACHAGARH.pdf',
      },
    ],
    note: 'For other blocks, contact your local government office.',
  },
  {
    name: 'Alipurduar',
    links: [
      {
        label: 'Alipurduar district list',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Md360news-Alipurduar-compressed.pdf',
      },
    ],
    note: 'Check the district and block name before downloading.',
  },
  { name: 'Uttar Dinajpur', links: [], note: 'Contact your local Panchayat or BDO office.' },
  {
    name: 'Dakshin Dinajpur',
    links: [
      {
        label: 'Balurghat, Danga',
        href: 'https://drive.google.com/file/d/1F4MgYsrjFPjGaUWWuslkAZQUR52iAbm6/view',
      },
    ],
    note: 'The Google Drive link is hosted by a third party.',
  },
  { name: 'Howrah', links: [], note: 'Contact your local Municipality or Ward office.' },
  { name: 'Hooghly', links: [], note: 'Contact your local Municipality or Panchayat office.' },
  { name: 'Kolkata', links: [], note: 'Contact your nearest Corporation or Ward office.' },
  {
    name: 'Birbhum',
    links: [
      {
        label: 'Nalhati-I, Kaitha-II',
        href: 'https://files.yubashakti.co.in/pdf/birbhum-yuvasathi-list.pdf',
      },
    ],
    note: 'Confirm that the block name matches your area.',
  },
  {
    name: 'North 24 Parganas',
    links: [
      {
        label: 'Bagda Block, Helencha GP (1,267 entries)',
        href: 'https://files.yubashakti.co.in/pdf/uttar-24-parganas-list-2.pdf',
      },
    ],
    note: 'Only the listed block and Gram Panchayat are covered.',
  },
  {
    name: 'South 24 Parganas',
    links: [],
    note: 'Contact your local Municipality or Panchayat office.',
  },
  {
    name: 'Murshidabad',
    links: [
      {
        label: 'Murshidabad district list',
        href: 'https://files.yubashakti.co.in/pdf/murshidabad.pdf',
      },
      {
        label: 'Murshidabad list 1 (alternative copy)',
        href: 'https://drive.google.com/file/d/15hfDURvFXj1x_F7YFh5gWvpl2cBR1OLY/view',
      },
      {
        label: 'Farakka',
        href: 'https://files.yubashakti.co.in/pdf/murshidabad-farakka.pdf',
      },
      {
        label: 'Farakka (alternative copy)',
        href: 'https://drive.google.com/file/d/1zyip9EdShLL0ke44wPfrC0kr6Kdzww1v/view',
      },
      {
        label: 'Bendamga',
        href: 'https://files.yubashakti.co.in/pdf/bendamga-yuvasathi-list.pdf',
      },
      {
        label: 'Bendamanga (alternative copy)',
        href: 'https://drive.google.com/file/d/1lldN2gWhUP34fBbxHoRKid86sVeggI6g/view',
      },
      {
        label: 'Suti-I Block, Nurpur (1,952 entries)',
        href: 'https://files.yubashakti.co.in/pdf/murshidabad-suti-nurpur-list.pdf',
      },
    ],
    note: 'Seven separate links — check the block name before opening.',
  },
  {
    name: 'Nadia',
    links: [
      {
        label: 'Shantipur',
        href: 'https://files.yubashakti.co.in/pdf/nadia-shantipur.pdf',
      },
      {
        label: 'Shantipur, Arbandi-I (alternative copy)',
        href: 'https://drive.google.com/file/d/1Bq-OieUiUuw6X_WVtcVVvwE0ITdbQKFM/view',
      },
    ],
    note: 'Two separate links — check the block and Gram Panchayat name.',
  },
  { name: 'Malda', links: [], note: 'Contact your local Panchayat or BDO office.' },
  {
    name: 'Paschim Bardhaman',
    links: [],
    note: 'Contact your local Municipality or BDO office.',
  },
  {
    name: 'Purba Bardhaman',
    links: [
      {
        label: 'Mandalgram GP',
        href: 'https://drive.google.com/file/d/1UrWFWiTO1IQQLo-I0JYviRFr-cGXJqhr/view',
      },
      {
        label: 'Purba Bardhaman list 2',
        href: 'https://md360news.com/wp-content/uploads/2026/12/Md360website-compressed.pdf',
      },
    ],
    note: 'Confirm the block and Gram Panchayat before opening.',
  },
  {
    name: 'Paschim Medinipur',
    links: [
      {
        label: 'Makli (1,172 entries) and Garbeta-II',
        href: 'https://files.yubashakti.co.in/pdf/paschim-medinipur-list.pdf',
      },
    ],
    note: 'Check whether your block or Gram Panchayat is included.',
  },
  {
    name: 'Purba Medinipur',
    links: [
      {
        label: 'Egra-II Block, Basudebpur GP (1,217 entries)',
        href: 'https://files.yubashakti.co.in/pdf/purba-medinipur-list.pdf',
      },
      {
        label: 'Mahammadpur-II',
        href: 'https://drive.google.com/file/d/1eKQoN7_bL5_IlZf2r1mS3QXF8xlNInD0/view',
      },
    ],
    note: 'Two separate links — check the block and Gram Panchayat name.',
  },
  {
    name: 'Purulia',
    links: [
      {
        label: 'Manbazar-I Block, Bamnijhira GP (925 entries)',
        href: 'https://files.yubashakti.co.in/pdf/purulia-list-1.pdf',
      },
      {
        label: 'Manbazar-I Block, Chandra-Pairachali GP (1,150 entries)',
        href: 'https://files.yubashakti.co.in/pdf/purulia-list-2.pdf',
      },
      {
        label: 'Purulia district list',
        href: 'https://files.yubashakti.co.in/pdf/purulia-bharsha.pdf',
      },
      {
        label: 'Purulia additional list (alternative copy)',
        href: 'https://drive.google.com/file/d/15RINvP6c2LQOLgbiTGy-RF5qNPBKpLDR/view',
      },
    ],
    note: 'Several lists and alternative copies — match your block and GP.',
  },
  {
    name: 'Bankura',
    links: [
      {
        label: 'Bankura-II Block, Purandarpur GP (1,292 entries)',
        href: 'https://files.yubashakti.co.in/pdf/bankura-list-7.pdf',
      },
      {
        label: 'Gopalpur, Moshiara and Baharamuri (combined list)',
        href: 'https://files.yubashakti.co.in/pdf/bankura.pdf',
      },
      {
        label: 'Gopalpur',
        href: 'https://files.yubashakti.co.in/pdf/bankura-gopalpur-list.pdf',
      },
      {
        label: 'Moshiara',
        href: 'https://files.yubashakti.co.in/pdf/bankura-moshiara-list.pdf',
      },
      {
        label: 'Baharamuri',
        href: 'https://files.yubashakti.co.in/pdf/bankura-baharamuri-list.pdf',
      },
      {
        label: 'Ranga and Maliyan',
        href: 'https://files.yubashakti.co.in/pdf/bankura-ranga-maliyan-list.pdf',
      },
    ],
    note: 'Six separate links — open the one for your Gram Panchayat.',
  },
  {
    name: 'Jhargram',
    links: [
      {
        label: 'Nayagram Block, Baligeria (963 entries)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram-baligeria-list.pdf',
      },
      {
        label: 'Baligeria (alternative copy)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram.pdf',
      },
      {
        label: 'Nayagram Block, Barakhakri (715 entries)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram-barakhakri-list.pdf',
      },
      {
        label: 'Binpur-I Block, Sijua (862 entries)',
        href: 'https://files.yubashakti.co.in/pdf/jhargram-sijua-list.pdf',
      },
    ],
    note: 'Four separate links — check the block and Gram Panchayat name.',
  },
];

const firstPdfLink = districts.find((district) => district.links.length > 0)?.links[0];

const documentGroups = [
  {
    title: "Applicant's personal documents",
    items: [
      'Aadhaar card',
      'Voter ID card (EPIC)',
      'PAN card',
      'Recent passport-size photographs',
      'Educational mark sheets and certificates',
      'Caste certificate, if applicable',
    ],
  },
  {
    title: "Father's documents",
    items: ["Father's Aadhaar card", "Father's PAN card", "Father's Voter ID card"],
  },
  {
    title: "Mother's documents",
    items: ["Mother's Aadhaar card", "Mother's PAN card", "Mother's Voter ID card"],
  },
  {
    title: 'For married applicants',
    items: ["Husband's or wife's Aadhaar card", "Husband's or wife's PAN card"],
  },
  {
    title: 'Other documents',
    items: [
      'Self-declaration form. The original information says this may be provided by the Panchayat or Ward office. Confirm its availability in advance.',
    ],
  },
];

const faqs = [
  {
    q: 'Does having my name on the verification list guarantee financial assistance?',
    a: 'No. The presence of your name on a verification list does not guarantee final approval. The decision depends on eligibility, document verification and the outcome of the official verification process.',
  },
  {
    q: 'Where can I check the verification camp dates?',
    a: 'Contact your local Gram Panchayat, Municipality, Ward office or the concerned BDO office for information about verification camp dates and locations.',
  },
  {
    q: 'Which documents should I carry for verification?',
    a: 'The document list on this page is a preparation guide. Confirm the documents required in your particular case through the official guidelines or the verification camp authorities.',
  },
  {
    q: 'My name is missing from the PDF. What should I do?',
    a: 'First, confirm that you checked the correct area-wise list. Then contact your local Panchayat, Municipality or BDO office with your application details.',
  },
  {
    q: 'Is bharsa.in an official government website?',
    a: 'No. bharsa.in is an independent informational website and is not an official website of the Government of West Bengal. For official information, visit bharsha.wb.gov.in.',
  },
  {
    q: 'What should I do if a PDF download link is not working?',
    a: 'Try opening the link in a new browser tab. If it still does not work, contact the concerned local government office to ask about the list. Never treat advertisements or pop-ups as official government instructions.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl}#article`,
  headline: pageHeading,
  description: pageDescription,
  inLanguage: 'en-IN',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': canonicalUrl,
  },
  image: socialImage,
  datePublished: publishedIso,
  dateModified: modifiedIso,
  author: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/favicon.svg`,
    },
  },
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${site.url}#website`,
    name: 'Bharsa.in',
    url: site.url,
  },
  keywords: pageKeywords.join(', '),
  ...(firstPdfLink
    ? {
        associatedMedia: {
          '@type': 'MediaObject',
          name: `${firstPdfLink.label} — verification list PDF`,
          contentUrl: firstPdfLink.href,
          encodingFormat: 'application/pdf',
        },
      }
    : {}),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};
---

<BaseLayout
  lang="en"
  title={pageTitle}
  description={pageDescription}
  keywords={pageKeywords}
  ogType="article"
  publishedTime={publishedIso}
  modifiedTime={modifiedIso}
  imageAlt="Yuvashakti Bharosa Scheme verification list PDFs"
>
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(articleSchema)} />
    <script type="application/ld+json" set:html={JSON.stringify(faqSchema)} />
  </Fragment>

  <p class="breadcrumb">
    <a href="/en/">Home</a> / <a href="/en/latest-updates/">Latest Updates</a> / Verification list
  </p>

  <span class="eyebrow">Latest information · {publishedDate}</span>
  <h1 class="page-title">{pageHeading}</h1>
  <p class="article-meta">
    Published: {publishedDate} · Last updated: {publishedDate} · bharsa.in
  </p>

  <p class="lead">
    If you are looking for the <strong>Yuvashakti Bharosa Scheme Verification List</strong>, this page
    brings together available district and block-wise list links, the documents you may need before
    verification, and information about where to check verification camp details.
  </p>
  <div class="disclaimer-strip">
  <strong>Important Notice:</strong>
  If your name or application number is missing from the published list, please use the button below to report the issue and seek assistance.
  <a
    class="button"
    href="https://cmo.wb.gov.in/landing/raise-grievance"
    target="_blank"
    rel="noopener noreferrer"
  >
    Submit a Complaint →
  </a>
</div>
  <div class="alert alert-warn" role="note">
    <span class="alert-icon" aria-hidden="true">⚠️</span>
    <div>
      <strong>Important information and disclaimer</strong>
      <p>
        This is not an official government website. bharsa.in cannot guarantee that every PDF link
        on this page was published or authorised by an official government source. Before treating
        any PDF as a final government verification list, confirm its authenticity through your local
        Gram Panchayat, Municipality, BDO office or the official government portal. Having your name
        on a list does not guarantee approval or receipt of financial assistance.
      </p>
    </div>
  </div>

  <div class="callout">
    <strong>Verify information through the official portal</strong>
    <p>
      For the latest scheme rules, notifications, application updates and status information, use
      the official government portal.
    </p>
    <a class="button" href={site.officialUrl} target="_blank" rel="noopener noreferrer">
      Official portal: bharsha.wb.gov.in ↗
    </a>
  </div>

  <section class="pdf-spotlight" aria-labelledby="pdf-spotlight-title">
    <div class="pdf-spotlight-icon" aria-hidden="true">
      <span class="pdf-file-corner">PDF</span>
      <span class="pdf-file-lines"></span>
    </div>
    <div class="pdf-spotlight-body">
      <h2 id="pdf-spotlight-title">Verification list PDFs — view and read</h2>
      <p>
        The district-wise verification lists are provided as <strong>PDF files</strong>. These PDFs
        are documents you open and read (or download) to search for a name. They are not web pages,
        so your browser or phone may show a PDF viewer or a download prompt.
      </p>
      <div class="pdf-actions">
        <a class="button" href="#district-list">Browse all district PDF lists ↓</a>
        {firstPdfLink && (
          <a
            class="button secondary pdf-open-button"
            href={firstPdfLink.href}
            target="_blank"
            rel="nofollow noopener noreferrer"
            aria-label={`Open ${firstPdfLink.label} — PDF verification list (opens in a new tab)`}
          >
            <span class="pdf-chip" aria-hidden="true">PDF</span>
            Open {firstPdfLink.label} ↗
          </a>
        )}
      </div>
      <p class="small-note">
        PDF files open in a new tab and may be hosted by a third party. Confirm the district and
        block before reading, and do not share personal information from a list.
      </p>
    </div>
  </section>

  <nav class="toc" aria-label="Table of contents">
    <div class="toc-title">Table of contents</div>
    <ol>
      <li><a href="#verification">Who may be included in verification</a></li>
      <li><a href="#camp">How to check camp dates and locations</a></li>
      <li><a href="#documents">Required documents</a></li>
      <li><a href="#district-list">District-wise verification list PDFs</a></li>
      <li><a href="#check-name">How to find your name in the PDF</a></li>
      <li><a href="#not-found">What to do if your name is missing</a></li>
      <li><a href="#faq">Frequently asked questions</a></li>
    </ol>
  </nav>

  <section id="verification" class="section article-section">
    <h2>1. Who may be included in the verification process?</h2>
    <p>
      According to the preliminary information used for this article, verification may involve
      certain categories of applicants who previously applied under the Yuvasathi Scheme. The latest
      official government guidelines and notifications issued by the local administration will be
      considered final.
    </p>
    <ul class="checklist">
      <li>Applicants who previously applied online under the Yuvasathi Scheme and received financial assistance.</li>
      <li>Applicants who submitted an online application but did not receive financial assistance.</li>
      <li>Applicants who submitted offline application forms and whose details were later registered online.</li>
    </ul>
    <div class="callout">
      <strong>Please note</strong>
      <p>
        These categories are based on the preliminary information available for this article. To
        confirm whether verification is mandatory in your case, contact your local government office
        or check the officially published notification.
      </p>
    </div>
  </section>

  <section id="camp" class="section article-section">
    <h2>2. How to check verification camp dates and locations</h2>
    <p>
      To find the verification camp date, time and location for your area, contact your local Gram
      Panchayat office, Municipality or Ward office. You may also contact the concerned Block
      Development Officer (BDO) office if necessary.
    </p>
    <ul class="checklist">
      <li>Note down the verification camp date and time.</li>
      <li>Confirm in advance which original documents and photocopies you need to bring.</li>
      <li>If anyone asks you to pay a fee, verify whether it is officially authorised and request a valid receipt.</li>
      <li>Never share your OTP, bank PIN or password with unknown individuals or unauthorised websites.</li>
    </ul>
    <div class="alert alert-warn" role="note">
      <span class="alert-icon" aria-hidden="true">⚠️</span>
      <div>
        <strong>Important information about camp schedules</strong>
        <p>
          This page does not confirm any specific verification camp date or location. Always follow
          notifications issued by your local administration.
        </p>
      </div>
    </div>
  </section>

  <section id="documents" class="section article-section">
    <h2>3. What documents may be required for verification?</h2>
    <p>
      The documents mentioned in the original information are organised below into categories. This
      is a preparatory checklist only and does not mean that every document is compulsory for every
      applicant. Before attending a verification camp, confirm the final requirements through the
      official guidelines or the concerned government office. See also our
      <a href="/en/documents/">documents checklist page</a>.
    </p>
    <div class="document-grid">
      {documentGroups.map((group) => (
        <article class="document-card">
          <h3>{group.title}</h3>
          <ul class="checklist">
            {group.items.map((item) => <li>{item}</li>)}
          </ul>
        </article>
      ))}
    </div>
    <p class="small-note">
      Tip: carry photocopies along with your original documents. Before submitting anything, confirm
      how many copies are required and whether the originals must be shown for verification.
    </p>
  </section>

  <section id="district-list" class="section article-section">
    <h2>4. District-wise Yuvashakti Bharosa Scheme verification list PDFs</h2>
    <p>
      The table below lists the district-wise and area-wise <strong>PDF verification lists</strong>
      currently available to us. The lists cover selected blocks, Gram Panchayats and local areas;
      they do not represent every area in all 23 districts. More links may be added as information
      becomes available. Some links lead to third-party websites or Google Drive files, and the
      availability of a link does not mean the document is officially verified or represents the
      latest government list.
    </p>

    <div class="alert alert-danger" role="note">
      <span class="alert-icon" aria-hidden="true">🔒</span>
      <div>
        <strong>Verify before opening or sharing PDF files</strong>
        <p>
          PDF files may contain personal information. Do not republish or share information from
          these lists without confirming the source, publication authorisation and relevance to the
          concerned area. If a link does not work or appears suspicious, contact your local
          government office.
        </p>
      </div>
    </div>

    <div
      class="table-scroll"
      role="region"
      aria-label="District-wise verification list PDF links and status"
      tabindex="0"
    >
      <table>
        <caption class="sr-only">
          District-wise PDF verification lists for the Yuvashakti Bharosa Scheme in West Bengal
        </caption>
        <thead>
          <tr>
            <th scope="col">No.</th>
            <th scope="col">District</th>
            <th scope="col">PDF verification list links / status</th>
          </tr>
        </thead>
        <tbody>
          {districts.map((district, index) => (
            <tr>
              <td data-label="No.">{index + 1}</td>
              <td data-label="District"><strong>{district.name}</strong></td>
              <td data-label="PDF links / status">
                {district.links.length > 0 ? (
                  <>
                    <span class="badge badge-ok">PDF list available</span>
                    <div class="pdf-links">
                      {district.links.map((link) => (
                        <a
                          class="pdf-link"
                          href={link.href}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          title={`${link.label} — PDF verification list`}
                          aria-label={`${link.label} — PDF verification list (opens in a new tab)`}
                        >
                          <span class="pdf-chip" aria-hidden="true">PDF</span>
                          <span>{link.label}</span>
                          <span class="pdf-open-mark" aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                    <p class="district-note">{district.note}</p>
                  </>
                ) : (
                  <>
                    <span class="badge badge-neutral">No link in the original information</span>
                    <p class="district-note">{district.note}</p>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p class="small-note">
      The PDF links above were supplied as area-wise references. Their government authorisation,
      file contents, beneficiary counts and current availability have not been independently
      verified. Check each PDF individually and confirm its authenticity with the concerned Gram
      Panchayat, Municipality or BDO office before relying on or sharing its information. Counts
      shown beside some links are the figures supplied with the list and should not be treated as
      official totals unless confirmed by the authorities. External links are marked
      <strong>nofollow</strong>.
    </p>
  </section>

  <section id="check-name" class="section article-section">
    <h2>5. How to find your name in the verification PDF list</h2>
    <ol class="checklist">
      <li>First, identify your district and confirm the relevant block or Gram Panchayat.</li>
      <li>Open the PDF for the correct area. It is normal not to find your name in a list belonging to another area.</li>
      <li>If the PDF supports searching, use your name or relevant application details to find your entry.</li>
      <li>Carefully check your name, spelling and other details. More than one person may have the same or a similar name.</li>
      <li>Even if your name appears in the list, contact your local government office to confirm the next steps.</li>
    </ol>
    <div class="callout">
      <strong>Protect your personal information</strong>
      <p>
        Never publish your Aadhaar number, PAN number, phone number or complete personal documents
        in public comments or on social media.
      </p>
    </div>
  </section>

  <section id="not-found" class="section article-section">
    <h2>6. What should you do if your name is not on the list?</h2>
    <ul class="checklist">
      <li>Make sure you have checked the correct list for your block, Gram Panchayat or Ward.</li>
      <li>Contact your nearest Gram Panchayat, Municipality or Ward office.</li>
      <li>If necessary, visit the concerned BDO office to verify your application details or previously submitted documents.</li>
      <li>Carry your application receipt, registration number or any documents related to your previous application, if available.</li>
      <li>Follow the instructions published on the official government portal or in official notifications.</li>
    </ul>
    <p>
      Do not assume that your application has been rejected simply because your name is missing from
      an online list. Contact the concerned government office to obtain accurate information about
      your application status.
    </p>
  </section>

  <section id="faq" class="section article-section">
    <h2>7. Frequently asked questions (FAQ)</h2>
    {faqs.map((faq, index) => (
      <details class="faq-item">
        <summary>Question {index + 1}: {faq.q}</summary>
        <p>{faq.a}</p>
      </details>
    ))}
  </section>

  <section class="section article-section">
    <h2>Related Bharsha Scheme guides</h2>
    <div class="guides-grid">
      <a href="/en/eligibility/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">✅</span>
        <div>
          <h3>Eligibility criteria</h3>
          <p>Check the age limit, education and residence conditions.</p>
        </div>
      </a>
      <a href="/en/documents/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">📄</span>
        <div>
          <h3>Required documents</h3>
          <p>See which papers to prepare before verification or application.</p>
        </div>
      </a>
      <a href="/en/status-check/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">🔍</span>
        <div>
          <h3>Application status</h3>
          <p>Learn how to check your application and payment status online.</p>
        </div>
      </a>
      <a href="/en/latest-updates/" class="guide-card">
        <span class="guide-icon" aria-hidden="true">📰</span>
        <div>
          <h3>Latest updates</h3>
          <p>Read recent notices, deadlines and verification information.</p>
        </div>
      </a>
      <a href="/bharosa-scheme-verification-list/" class="guide-card" lang="bn" hreflang="bn-IN">
        <span class="guide-icon" aria-hidden="true">🇧🇩</span>
        <div>
          <h3>বাংলা সংস্করণ</h3>
          <p>এই পৃষ্ঠার বাংলা সংস্করণ দেখুন।</p>
        </div>
      </a>
      <a href="/bharosa-scheme-2027-complete-guide/" class="guide-card" lang="bn" hreflang="bn-IN">
        <span class="guide-icon" aria-hidden="true">🧭</span>
        <div>
          <h3>সম্পূর্ণ নির্দেশিকা ২০২৭</h3>
          <p>ভরসা প্রকল্পের সম্পূর্ণ বাংলা নির্দেশিকা পড়ুন।</p>
        </div>
      </a>
    </div>
  </section>

  <div class="disclaimer-box">
    <strong>Disclaimer:</strong>
    This page has been created for general informational purposes only. We do not guarantee that all
    the information, document requirements, verification camp details or external PDF links provided
    here have been officially verified by the Government of West Bengal. Final decisions regarding
    scheme eligibility, applications, verification, beneficiary lists and financial assistance are
    made by the relevant government departments. Always verify information through official
    government notifications or the concerned government office before making any decisions.
    bharsa.in is an independent informational website and is not affiliated with any government
    department or official government portal.
  </div>

  <div class="last-updated">
    <strong>Last updated:</strong> {publishedDate}. Please verify and update this page whenever any
    links or information change.
    <br />
    <a class="back-top" href="#top">↑ Back to top</a>
  </div>
</BaseLayout>

<style>
  .article-meta {
    color: var(--muted);
    font-size: 0.88rem;
    margin: -4px 0 20px;
  }

  .article-section h2 {
    scroll-margin-top: 120px;
  }

  .pdf-spotlight {
    display: flex;
    gap: 20px;
    align-items: flex-start;
    margin: 26px 0;
    padding: 22px 24px;
    border: 1px solid #f0c7a8;
    border-radius: 16px;
    background: linear-gradient(180deg, #fff8f2 0%, #fff 100%);
    box-shadow: 0 6px 18px rgba(138, 43, 0, 0.06);
  }

  .pdf-spotlight h2 {
    margin: 0 0 8px;
    font-size: 1.3rem;
  }

  .pdf-spotlight p {
    margin: 0 0 12px;
  }

  .pdf-spotlight-icon {
    position: relative;
    flex: 0 0 74px;
    height: 92px;
    border: 2px solid #c93b2e;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 4px 10px rgba(201, 59, 46, 0.16);
  }

  .pdf-file-corner {
    position: absolute;
    top: -2px;
    left: -2px;
    padding: 4px 9px;
    border-radius: 6px 0 8px 0;
    background: #c93b2e;
    color: #fff;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.04em;
  }

  .pdf-file-lines {
    position: absolute;
    right: 12px;
    bottom: 16px;
    left: 12px;
    height: 34px;
    border-top: 3px solid #e7b8b3;
    border-bottom: 3px solid #e7b8b3;
  }

  .pdf-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 4px 0 10px;
  }

  .pdf-chip {
    display: inline-block;
    padding: 1px 6px;
    border-radius: 4px;
    background: #c93b2e;
    color: #fff;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.5;
  }

  .pdf-open-button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .pdf-open-mark {
    color: var(--muted);
    font-size: 0.85em;
  }

  .toc {
    margin: 24px 0;
    padding: 20px 22px;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(138, 43, 0, 0.04);
  }

  .toc-title {
    font-weight: 800;
    color: var(--deep);
    margin-bottom: 8px;
  }

  .toc ol {
    margin: 0;
    padding-left: 22px;
    columns: 2;
    column-gap: 36px;
  }

  .toc li {
    break-inside: avoid;
    padding: 3px 0;
  }

  .toc a {
    color: var(--muted);
    text-decoration: none;
  }

  .toc a:hover {
    color: var(--deep);
    text-decoration: underline;
  }

  .document-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
    margin: 18px 0;
  }

  .document-card {
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 18px 20px;
    background: #fff;
    box-shadow: 0 4px 12px rgba(138, 43, 0, 0.03);
  }

  .document-card h3 {
    margin-top: 0;
  }

  .document-card .checklist {
    margin-bottom: 0;
  }

  .table-scroll {
    overflow-x: auto;
    border: 1px solid var(--line);
    border-radius: 12px;
    margin: 20px 0;
    -webkit-overflow-scrolling: touch;
  }

  .table-scroll table {
    min-width: 720px;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }

  .table-scroll:focus-visible {
    outline: 3px solid rgba(217, 83, 0, 0.35);
    outline-offset: 3px;
  }

  .pdf-links {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  .pdf-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: fit-content;
    max-width: 100%;
    padding: 7px 11px;
    border: 1px solid #f0c7a8;
    border-radius: 8px;
    background: #fffaf6;
    color: #8a2b00;
    font-weight: 700;
    line-height: 1.45;
    text-decoration: none;
  }

  .pdf-link:hover {
    border-color: #d95300;
    background: #fff3e8;
    text-decoration: underline;
  }

  .district-note {
    margin: 8px 0 0;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .badge {
    margin-bottom: 2px;
  }

  .disclaimer-box {
    margin-top: 30px;
    padding: 19px;
    background: #fff8e8;
    border-left: 4px solid #d99a22;
    border-radius: 8px;
    font-size: 0.92rem;
    color: var(--deep);
  }

  .last-updated {
    margin-top: 24px;
    padding-top: 16px;
    border-top: 1px solid var(--line);
    color: var(--muted);
    font-size: 0.86rem;
  }

  .back-top {
    display: inline-block;
    margin-top: 14px;
    font-weight: 700;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 700px) {
    .toc ol {
      columns: 1;
    }

    .document-grid {
      grid-template-columns: 1fr;
    }

    .pdf-spotlight {
      flex-direction: column;
      padding: 18px;
    }

    .pdf-spotlight-icon {
      flex: 0 0 58px;
      width: 58px;
      height: 72px;
    }

    .pdf-link {
      width: 100%;
    }
  }
</style>

````

### `src/pages/en/bharsha-scheme-grievance.astro`

````astro

---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { site } from '../../data';

const pageTitle = 'Bharsha Scheme Payment Not Received? File Grievance Online';

const pageHeading =
  'Bharsha Scheme Payment Not Received? Here Is How to Raise a Grievance';

const pageDescription =
  'Bharsha Scheme payment not received? How to raise a grievance on the West Bengal CMO portal, information to keep ready, and what offline applicants should know.';

const pageKeywords = [
  'Bharsha Scheme payment not received',
  'Bharsha Scheme grievance',
  'Bharsha Scheme complaint online',
  'Bharsha Scheme payment problem',
  'Bharsha Scheme Application ID',
  'Bharosa Scheme grievance',
  'Bharsa Scheme payment issue',
  'West Bengal CMO grievance portal',
  'cmo.wb.gov.in raise grievance',
  'ভরসা প্রকল্পে টাকা না পেলে',
  'ভরসা প্রকল্প অভিযোগ',
];

const publishedIso = '2026-12-12T10:00:00+05:30';
const modifiedIso = '2026-12-12T10:00:00+05:30';

const publishedDate = '12 December 2026';
const modifiedDate = '12 December 2026';

const canonicalUrl = `${site.url}/en/bharsha-scheme-grievance/`;
const grievanceUrl = 'https://cmo.wb.gov.in/landing/raise-grievance';

const faqs = [
  {
    q: 'I applied for the Bharsha Scheme online but have not received payment. What should I do?',
    a: 'You can visit the West Bengal Chief Minister’s Office grievance portal to check the available complaint options. If your issue can be submitted through the portal, provide the requested information and save your acknowledgement or reference number.',
  },
  {
    q: 'Is the CMO grievance portal specifically for Bharsha Scheme payment complaints?',
    a: 'The linked website is the West Bengal Chief Minister’s Office grievance portal. It is not presented here as a dedicated Bharsha Scheme payment portal. Check the available complaint categories and instructions before submitting your grievance.',
  },
  {
    q: 'Does submitting a grievance guarantee Bharsha Scheme payment?',
    a: 'No. Submitting a grievance does not guarantee payment or approval. Your application remains subject to verification and the decision of the concerned government authority.',
  },
  {
    q: 'I applied for the Bharsha Scheme offline. Should I apply again?',
    a: 'Do not submit a duplicate application unnecessarily. Keep your application receipt or acknowledgement safe and follow official instructions. The timing and process for updating offline applications should be confirmed through the concerned government department.',
  },
  {
    q: 'Which documents should I keep ready?',
    a: 'Keep your Application ID and relevant identity and application documents ready. The exact documents required will depend on the grievance form and the instructions displayed on the official portal.',
  },
  {
    q: 'What should I do after submitting a grievance?',
    a: 'Save your Reference Number or Acknowledgement Number. Keep a copy of your submitted complaint so that you can refer to it when contacting the concerned authority.',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl}#article`,
  headline: pageHeading,
  description: pageDescription,
  inLanguage: 'en-IN',
  articleSection: 'Bharsha Scheme Latest Updates',
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': canonicalUrl,
  },
  image: `${site.url}${site.ogImage}`,
  datePublished: publishedIso,
  dateModified: modifiedIso,
  author: {
    '@type': 'Organization',
    name: 'Bharsa.in Editorial Team',
    url: site.url,
  },
  publisher: {
    '@type': 'Organization',
    name: 'Bharsa.in',
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/favicon.svg`,
    },
  },
  about: {
    '@type': 'Thing',
    name: 'Bharsha Scheme (ভরসা প্রকল্প)',
  },
  keywords: pageKeywords.join(', '),
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${canonicalUrl}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${site.url}/en/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Latest Updates',
      item: `${site.url}/en/latest-updates/`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Bharsha Scheme Grievance',
      item: canonicalUrl,
    },
  ],
};
---

<BaseLayout
  lang="en"
  title={pageTitle}
  description={pageDescription}
  keywords={pageKeywords}
  hasEnglish={true}
  ogType="article"
  publishedTime={publishedIso}
  modifiedTime={modifiedIso}
  imageAlt="Bharsha Scheme payment grievance guide"
>
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(articleSchema)} />
    <script type="application/ld+json" set:html={JSON.stringify(faqSchema)} />
    <script type="application/ld+json" set:html={JSON.stringify(breadcrumbSchema)} />
  </Fragment>

  <p class="breadcrumb">
    <a href="/en/">Home</a> /
    <a href="/en/latest-updates/">Latest Updates</a> /
    Bharsha Scheme Grievance
  </p>

  <span class="eyebrow">Important Update · {publishedDate}</span>

  <h1 class="page-title">{pageHeading}</h1>

  <p class="small-note">
    Published: {publishedDate} · Last updated: {modifiedDate} · Bharsa.in
  </p>

  <p class="lead">
    Have you already applied for the <strong>Bharsha Scheme</strong>
    online but have not yet received financial assistance in your
    bank account?

    Applicants facing payment-related issues can visit the West Bengal
    Chief Minister's Office (CMO) grievance portal and check the
    available options for submitting a complaint.
  </p>

  <div class="alert alert-warn" role="note">
    <span class="alert-icon" aria-hidden="true">⚠️</span>
    <div>
      <strong>Important information</strong>
      <p>
        The CMO link below is a government grievance portal, not a
        dedicated Bharsha Scheme payment portal. Check the available
        complaint categories before submitting your grievance.
        Submission does not guarantee payment or approval.
      </p>
    </div>
  </div>

  <section class="section">
    <h2>How to submit a grievance online</h2>

    <p>
      If your Bharsha Scheme payment has not been received, you can
      visit the official CMO grievance portal and check whether
      your issue can be registered there.

      Keep your <strong>Application ID</strong>, contact details
      and relevant application information ready.
    </p>

    <div class="callout">
      <strong>West Bengal CMO Grievance Portal</strong>
      <p>
        Visit the official government website to check the available
        grievance submission options and instructions.
      </p>

      <a
        class="button"
        href={grievanceUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open the official West Bengal CMO grievance portal in a new tab"
      >
        Visit CMO Grievance Portal ↗
      </a>
    </div>

    <div class="section steps">
      <article class="step-card">
        <h3>1. Visit the official portal</h3>
        <p>
          Open the West Bengal CMO grievance portal and check the
          available options for raising a complaint.
        </p>
      </article>

      <article class="step-card">
        <h3>2. Provide your details</h3>
        <p>
          If the portal accepts your complaint, enter the requested
          personal and contact information. Keep your Bharsha
          Scheme Application ID ready.
        </p>
      </article>

      <article class="step-card">
        <h3>3. Explain your issue</h3>
        <p>
          Clearly explain that you previously applied for the
          Bharsha Scheme but have not received the expected
          financial assistance.
        </p>
      </article>

      <article class="step-card">
        <h3>4. Submit and save the reference number</h3>
        <p>
          Submit your complaint and save the Reference Number
          or Acknowledgement Number, if provided.
        </p>
      </article>
    </div>
  </section>

  <section class="section">
    <h2>Documents to keep ready</h2>

    <p>
      Before starting the grievance process, keep the following
      documents available. These are suggested supporting documents,
      not a confirmed mandatory upload list. Follow the actual
      requirements displayed on the government portal.
    </p>

    <ul class="checklist">
      <li>Aadhaar Card</li>
      <li>Voter ID Card (EPIC)</li>
      <li>PAN Card</li>
      <li>Recent passport-size photographs</li>
      <li>Educational mark sheets and certificates</li>
      <li>Caste Certificate (if applicable)</li>
      <li>Bharsha Scheme Application ID or application acknowledgement</li>
    </ul>

    <p class="small-note">
      Upload only the documents specifically requested by the
      official portal. Never upload unnecessary personal documents
      to an unofficial website.
    </p>
  </section>

  <section class="section">
    <h2>Applied for the Bharsha Scheme offline? What should you do?</h2>

    <p>
      If you previously submitted your Bharsha Scheme application
      through the offline process, do not panic or submit another
      application unnecessarily.
    </p>

    <p>
      The process and timeline for updating offline applications
      should be confirmed through official government instructions.
      We cannot guarantee that every offline application will be
      automatically updated on the online portal.
    </p>

    <p>
      Keep your offline application receipt or acknowledgement safe.
      If your application details are not available online, contact
      the concerned department or follow the instructions provided
      by the relevant government authority.
    </p>
  </section>

  <section class="section">
    <h2>Important safety guidelines</h2>

    <ul class="checklist">
      <li>
        Always use the official West Bengal government website
        to submit a grievance.
      </li>
      <li>
        Never share your OTP, Aadhaar OTP, bank PIN or other
        confidential banking information.
      </li>
      <li>
        Never pay an unauthorised agent to guarantee payment
        or speed up your grievance.
      </li>
      <li>
        Save your Reference Number or Acknowledgement Number
        after submitting a complaint.
      </li>
      <li>
        Check your application information carefully before
        submitting the grievance.
      </li>
      <li>
        Remember that a grievance does not guarantee approval
        or financial assistance.
      </li>
    </ul>
  </section>

  <section class="section">
    <h2>Frequently Asked Questions (FAQs)</h2>

    {faqs.map((faq) => (
      <details class="faq-item">
        <summary>{faq.q}</summary>
        <p>{faq.a}</p>
      </details>
    ))}
  </section>

  <section class="section">
    <h2>Related Bharsha Scheme Guides</h2>

    <ul class="info-list">
      <li>
        <a href="/en/status-check/">
          How to Check Bharsha Scheme Application Status
        </a>
      </li>
      <li>
        <a href="/en/documents/">
          Bharsha Scheme Required Documents Checklist
        </a>
      </li>
      <li>
        <a href="/en/bharosa-scheme-verification-list/">
          District-wise Bharsha Scheme Verification Lists
        </a>
      </li>
      <li>
        <a href="/en/important-rules/">
          Bharsha Scheme Important Rules and Guidelines
        </a>
      </li>
      <li>
        <a href="/en/help/">
          Bharsha Scheme Help Desk and Contact Information
        </a>
      </li>
    </ul>
  </section>

  <div class="callout">
    <strong>About Bharsa.in</strong>

    <p>
      Bharsa.in is an independent informational website. It is
      not affiliated with or operated by the Government of West
      Bengal. We do not process applications, accept grievances
      or issue financial assistance.

      For official announcements, application information and
      government instructions, always refer to the official portal.
    </p>

    <a
      class="button"
      href={site.officialUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit Official Bharsha Scheme Website ↗
    </a>
  </div>
</BaseLayout>

````

### `src/pages/en/documents.astro`

````astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { site } from '../../data';
---
<BaseLayout 
  lang="en" 
  title="Bharsha Scheme Documents Checklist 2027" 
  description="Documents needed for the West Bengal Bharsha (Bharsa/Bharosa) Scheme: Aadhaar card, bank account details, Madhyamik or graduate certificate and domicile proof."
  keywords={['Bharsha Scheme documents', 'Bharsa Scheme document list', 'Bharosa Scheme required documents', 'Bharsha Scheme Aadhaar bank', 'West Bengal youth scheme documents', 'ভরসা প্রকল্পের নথি']}
>
  <p class="breadcrumb"><a href="/en/">Home</a> / Required Documents</p>
  
  <h1 class="page-title">Required Documents – Bharsha Scheme</h1>
  
  <p class="lead">
    Before applying for the Bharsha Scheme, ensure you have all the necessary documents ready. Having these prepared will make the application process smooth and help avoid rejections.
  </p>

  <figure class="content-figure">
    <img
      src="/bharsha-documents.png"
      alt="Bharsha (ভরসা) Scheme document checklist: Aadhaar, voter ID, PAN, photographs and educational certificates"
      width="1200"
      height="900"
      loading="eager"
    />
    <figcaption>Prepare your documents in advance and upload only what the official portal asks for.</figcaption>
  </figure>

  <!-- Document Checklist -->
  
<!-- Verification Documents -->
 <div class="disclaimer-strip">
  <strong>Important Notice:</strong>
  If your name or application number is missing from the published list, please use the button below to report the issue and seek assistance.
  <a
    class="button"
    href="https://cmo.wb.gov.in/landing/raise-grievance"
    target="_blank"
    rel="noopener noreferrer"
  >
    Submit a Complaint →
  </a>
</div>
<section class="section">
  <h2>Documents Required for Yubashakti Bharosa Scheme Verification</h2>

  <p class="lead">
    Before attending the verification process, keep the following documents ready.
    It is advisable to carry original documents along with photocopies, wherever applicable.
  </p>

  <div class="cards">
    <article class="info-card">
      <h3>1. Applicant's Identity Documents</h3>
      <ul>
        <li>Applicant's Aadhaar Card</li>
        <li>Applicant's Voter ID Card</li>
        <li>Applicant's PAN Card</li>
        <li>One recent passport-size photograph</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>2. Educational Qualification Documents</h3>
      <ul>
        <li>Applicant's educational marksheets</li>
        <li>Educational qualification certificates</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>3. Caste Certificate</h3>
      <ul>
        <li>Caste Certificate (if applicable)</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>4. Father's Identity Documents</h3>
      <ul>
        <li>Father's Aadhaar Card</li>
        <li>Father's PAN Card</li>
        <li>Father's Voter ID Card</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>5. Mother's Identity Documents</h3>
      <ul>
        <li>Mother's Aadhaar Card</li>
        <li>Mother's PAN Card</li>
        <li>Mother's Voter ID Card</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>6. For Married Applicants</h3>
      <ul>
        <li>Husband's or Wife's Aadhaar Card</li>
        <li>Husband's or Wife's PAN Card</li>
      </ul>
    </article>

    <article class="info-card">
      <h3>7. Self-Declaration Form</h3>
      <ul>
        <li>Self-Declaration Form, which is stated to be available from the Gram Panchayat or Ward Office.</li>
      </ul>
    </article>
  </div>
</section>


  <!-- Formatting Advice -->
  <section class="section">
    <h2>Document formatting tips</h2>
    <p>When uploading or submitting copies of these documents, keep the following tips in mind:</p>
    <ul class="checklist">
      <li><strong>Scan Quality:</strong> Ensure all documents are scanned clearly. Photos taken from a mobile phone should be well-lit and readable.</li>
      <li><strong>File Size:</strong> Keep file sizes within the limits specified on the official portal (usually under 100KB or 200KB per file).</li>
      <li><strong>File Format:</strong> Most portals require files in PDF or JPG/JPEG format.</li>
      <li><strong>Self-Attestation:</strong> If required, ensure copies are self-attested before uploading.</li>
    </ul>
  </section>

  <!-- Callout / Next Steps -->
  <div class="callout">
    <strong>Official Government Portal</strong>
    <p>Always check the official portal for the latest instructions, exact file size limits, and specific document formats required during the live application window.</p>
    <a class="button" href={site.officialUrl || "https://bharsha.wb.gov.in/"} target="_blank" rel="noopener noreferrer" style="margin-top: 10px;">Visit official portal ↗</a>
  </div>

  <!-- Internal Linking -->
  <section class="section">
    <h2>Ready to apply?</h2>
    <div class="guides-grid">
      <a href="/en/how-it-works/" class="guide-card">
        <span class="guide-icon">📝</span>
        <div>
          <h3>How to Apply Online</h3>
          <p>Read the step-by-step application process and safety tips.</p>
        </div>
      </a>
      <a href="/en/eligibility/" class="guide-card">
        <span class="guide-icon">✅</span>
        <div>
          <h3>Check Eligibility</h3>
          <p>Verify your age, education, and family income requirements.</p>
        </div>
      </a>
      <a href="/en/bharosa-scheme-verification-list/" class="guide-card">
        <span class="guide-icon">📑</span>
        <div>
          <h3>Verification list PDFs</h3>
          <p>Find district and block-wise verification list PDFs and camp information.</p>
        </div>
      </a>
    </div>
  </section>

</BaseLayout>
````

### `src/pages/en/index.astro`

````astro
---
import BaseLayout from '../../layouts/BaseLayout.astro';
import { site, benefitsEn } from '../../data';

// SEO
const pageTitle = 'Bharsha (ভরসা) 2027: Eligibility, Benefits & Apply';
const pageDescription =
  'Bharsha (ভরসা) Scheme 2027, West Bengal: eligibility, ₹1,500–₹2,000 monthly assistance, documents, verification list and how to apply. Independent Bharsa.in guide.';

const pageKeywords = [
  'Bharsha (ভরসা) Scheme',
  'Bharsha Scheme',
  'Bharsa Scheme',
  'Bharsa Prakalpa',
  'Bharsa Scheme West Bengal',
  'Bharosa Scheme',
  'Vorsa Scheme',
  'Varsha Scheme',
  'Bharsha WB Gov In',
  'Yuva Shakti Scheme',
  'Bharsa Scheme eligibility',
];

const guides = [
  { href: '/en/about/', icon: 'ℹ️', title: 'About the scheme', desc: 'Understand the purpose of the West Bengal youth scheme.' },
  { href: '/en/eligibility/', icon: '✅', title: 'Eligibility criteria', desc: 'Check the age limit (21–45 years), education and residence conditions.' },
  { href: '/en/benefits/', icon: '💰', title: 'Benefits & payment', desc: 'Learn about the monthly DBT (Direct Benefit Transfer) amounts.' },
  { href: '/en/how-it-works/', icon: '📝', title: 'How to apply', desc: 'Step-by-step application process and important safety tips.' },
  { href: '/en/documents/', icon: '📄', title: 'Required documents', desc: 'Aadhaar, bank details, educational certificates and other papers.' },
  { href: '/en/bharosa-scheme-verification-list/', icon: '📑', title: 'Verification list PDFs', desc: 'District and block-wise verification list PDFs and camp information.' },
  { href: '/en/bharsha-scheme-grievance/', icon: '🛡️', title: 'Payment grievance', desc: 'How to submit a payment grievance through the official CMO portal.' },
  { href: '/en/status-check/', icon: '🔍', title: 'Status check', desc: 'How to check your Bharsha Scheme application and payment status.' },
  { href: '/en/gazette/', icon: '📰', title: 'Gazette notification', desc: 'The official source and an explanation of the state gazette.' },
  { href: '/en/help/', icon: '📞', title: 'Helpline & contact', desc: 'Contact numbers, email address and grievance information.' },
  { href: '/en/faq/', icon: '❓', title: 'FAQs', desc: 'Answers to common questions about the Bharsha (ভরসা) Scheme.' },
];

const faqs = [
  { q: 'What is the Bharsha (ভরসা) Scheme 2027?', a: 'The Bharsha (ভরসা) Scheme is a West Bengal government initiative providing monthly financial assistance to eligible educated and unemployed youth aged 21–45 years.' },
  { q: 'How much money does the Bharsa Scheme provide per month?', a: 'Eligible applicants receive ₹1,500 per month (Madhyamik or equivalent) or ₹2,000 per month (graduate or Government ITI certificate holders), paid by DBT to an Aadhaar-seeded bank account.' },
  { q: 'What is the age limit for the Bharsa Scheme?', a: 'Applicants must be between 21 and 45 years of age as on 1 January 2027.' },
  { q: 'How long can I receive the Bharsa Scheme benefits?', a: 'For up to five years, as long as you continue to meet all eligibility conditions.' },
  { q: 'Who is eligible for the Bharsa Scheme?', a: 'Permanent residents of West Bengal aged 21–45 as on 1 January 2027 who have passed Madhyamik or completed graduation, are not employed or self-employed, and are not receiving another State social security scheme (Divyangjan pension such as Manabik is allowed). An electoral roll condition also applies.' },
  { q: 'What documents are required for the Bharsa Scheme?', a: 'Typically an Aadhaar card, Aadhaar-seeded bank account details, educational certificates, proof of residence in West Bengal and electoral roll / SIR 2026 proof.' },
  { q: 'How many people from one family can apply?', a: 'Not more than two applicants from the same family can apply.' },
  { q: 'How do I apply for the Bharsa Scheme?', a: 'The Department of Youth Services & Sports announces the application window on the official portal. As of December 2026, the new application window has not been announced; re-verification of existing Yuva Sathi beneficiaries is in progress.' },
  { q: 'What is the official Bharsha Scheme website?', a: 'The official government portal is https://bharsha.wb.gov.in/. Bharsa.in is an independent information guide, not the government portal.' },
  { q: 'How do I check my Bharsa Scheme application status?', a: 'Check your application and payment status on the official portal using the login details and reference number from your application.' },
  { q: 'What is the Bharsa Scheme helpline number?', a: 'Call 6292248888 or email bharsha.yss@gmail.com. The Department office is at N.S. Building (6th floor), 1, K.S. Roy Road, Kolkata 700001.' },
];

const jsonLdFAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};
---

<BaseLayout
  lang="en"
  title={pageTitle}
  description={pageDescription}
  keywords={pageKeywords}
  imageAlt="Bharsha (ভরসা) Scheme 2027: West Bengal youth scheme overview"
>
  <Fragment slot="head">
    <script is:inline type="application/ld+json" set:html={JSON.stringify(jsonLdFAQ)} />
  </Fragment>

  <section class="hero">
    <span class="eyebrow">West Bengal Youth Scheme · ভরসা · Yuvashakti</span>
    <h1>Bharsha (ভরসা) Scheme 2027: Eligibility, Benefits & How to Apply <span class="highlight">| West Bengal</span></h1>
    <p>
      Monthly financial assistance of <strong>₹1,500 to ₹2,000</strong> for eligible educated and
      unemployed youth of West Bengal, aged <strong>21 to 45 years</strong> as on 1 January 2027.
    </p>
    <p>
      The scheme is officially named <strong>Bharsha (ভরসা)</strong> and is also searched as
      <strong>Bharsa</strong> or <strong>Bharosa Scheme</strong>; some people know it as Yuva Shakti.
      This guide explains eligibility, benefits, documents and how to apply.
    </p>

    <div class="hero-actions">
      <a class="button" href="/en/bharosa-scheme-verification-list/">Verification list PDF →</a>
      <a class="button" href="/en/eligibility/">Check eligibility criteria →</a>
      <a class="button secondary" href="/en/how-it-works/">How to apply</a>
      <a class="button secondary" href={site.officialUrl} target="_blank" rel="noopener noreferrer">
        Official portal ↗
      </a>
    </div>

    <img
      class="hero-image"
      src="/bharsha-youth-hero.png"
      alt="Young Bharsha (ভরসা) Scheme applicants checking their bank transfer and documents"
      width="1200"
      height="675"
      loading="eager"
      fetchpriority="high"
    />
  </section>

  <div class="disclaimer-strip" role="note">
    <strong>Important:</strong> This is an independent information website, not a government
    website. Verify the current application status on the official portal.
  </div>

  <div class="disclaimer-strip">
    <strong>Missing from the list?</strong>
    If your name or application number is not in the published list, you can report it on the CMO
    grievance portal.
    <a class="button" href="https://cmo.wb.gov.in/landing/raise-grievance" target="_blank" rel="noopener noreferrer">
      Submit a complaint →
    </a>
  </div>

  <section class="section">
    <h2>What is the Bharsha (ভরসা) Scheme?</h2>
    <p>
      The <strong>Bharsha (ভরসা) Scheme</strong> is an initiative of the Department of Youth
      Services &amp; Sports, Government of West Bengal. It supports educated and unemployed young
      people across the state while they look for work or learn new skills.
    </p>
    <p>
      The money is paid by Direct Benefit Transfer (DBT): <strong>₹1,500 per month</strong> for
      Madhyamik pass candidates and <strong>₹2,000 per month</strong> for graduates and Government
      ITI certificate holders, for up to <strong>five years</strong> while eligibility conditions
      are met.
    </p>
    <p>
      Applications are verified before payment. Applications received through
      <em>Apnar Sarkar Apnar Pase</em> are also checked and added to the main scheme records.
    </p>
  </section>

  <section class="section">
    <h2>Bharsha (ভরসা) Scheme at a glance</h2>
    <div class="stats-grid">
      <article class="info-card"><strong>₹1,500–₹2,000</strong><p>Monthly assistance via DBT</p></article>
      <article class="info-card"><strong>21–45 years</strong><p>Age as on 1 January 2027*</p></article>
      <article class="info-card"><strong>Up to 5 years</strong><p>Maximum period of support</p></article>
      <article class="info-card"><strong>All districts</strong><p>Across West Bengal</p></article>
    </div>
    <p class="small-note">
      *According to scheme notification No. 1277/DYS/IS-03/2026, dated 25.11.2026. The scheme
      takes effect on 1 January 2027.
    </p>
  </section>

  <section class="section">
    <h2>How much financial assistance is provided?</h2>
    <p>The monthly amount depends on your highest educational qualification.</p>
    <div class="amount-grid">
      {benefitsEn.map((item) => (
        <article class="amount-card">
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
          <span class="amount">{item.amount}</span>
          <small>Per month (DBT)</small>
        </article>
      ))}
    </div>
    <p><a href="/en/benefits/">Read detailed information on benefits and payment →</a></p>
  </section>

  <section class="section">
    <h2>Who is eligible for the Bharsha (ভরসা) Scheme?</h2>
    <p>You must meet <strong>every</strong> condition below.</p>
    <div class="cards">
      <article class="info-card"><h3>1. West Bengal resident</h3><p>You must be a permanent resident of West Bengal.</p></article>
      <article class="info-card"><h3>2. Age 21 to 45 years</h3><p>As on 1 January 2027.</p></article>
      <article class="info-card"><h3>3. Education</h3><p>Madhyamik or equivalent, graduation, or a Government ITI certificate.</p></article>
      <article class="info-card"><h3>4. Not employed</h3><p>Not self-employed, and not working in the government or private sector.</p></article>
      <article class="info-card"><h3>5. Family limit</h3><p>Not more than two applicants from the same family.</p></article>
      <article class="info-card">
        <h3>6. No other social security scheme</h3>
        <p>Not under Annapurna Yojana or another State social security scheme. <em>Divyangjan pension (like Manabik) is allowed.</em></p>
      </article>
      <article class="info-card">
        <h3>7. Electoral roll requirement</h3>
        <p>Any <strong>one</strong> of these:</p>
        <ul>
          <li>Name in the final electoral roll published after SIR 2026, <strong>or</strong></li>
          <li>Case pending before the SIR Appellate Tribunal, <strong>or</strong></li>
          <li>Application under CAA pending.</li>
        </ul>
      </article>
    </div>
    <p><a href="/en/eligibility/">Read all eligibility conditions →</a></p>
  </section>

  <section class="section">
    <h2>How it works: application to monthly payment</h2>
    <div class="cards">
      <article class="info-card">
        <h3>Step 1: Apply</h3>
        <p>The application window is announced by the Department of Youth Services &amp; Sports.</p>
        <p class="small-note">As of December 2026, the new application window has not been announced.</p>
      </article>
      <article class="info-card"><h3>Step 2: Verification</h3><p>The Department checks your application against the eligibility conditions.</p></article>
      <article class="info-card"><h3>Step 3: Recommendation</h3><p>The designated officer recommends eligible applicants.</p></article>
      <article class="info-card"><h3>Step 4: Payment</h3><p>Money is credited to your Aadhaar-seeded bank account by DBT.</p></article>
    </div>
  </section>

  <section class="section">
    <h2>When support can be stopped</h2>
    <p>After giving you a chance to be heard, the Government may stop or hold your payment if:</p>
    <ul>
      <li>the amount was sanctioned by mistake, or</li>
      <li>you no longer meet the eligibility conditions.</li>
    </ul>
  </section>

  <section class="section">
    <h2>Bharsha (ভরসা) Scheme helpline</h2>
    <p>These are government contacts, not Bharsa.in contacts.</p>
    <div class="cards">
      <article class="info-card">
        <h3>📞 Call the help desk</h3>
        <a class="button" href="tel:+916292248888">6292248888</a>
      </article>
      <article class="info-card">
        <h3>✉️ Email</h3>
        <a class="button" href="mailto:bharsha.yss@gmail.com">bharsha.yss@gmail.com</a>
      </article>
      <article class="info-card">
        <h3>📍 Department office</h3>
        <p>N.S. Building (6th floor), 1, K.S. Roy Road, Kolkata 700001</p>
      </article>
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Bharsha (ভরসা) Scheme FAQs</h2>
    </div>
    <div class="faq-list">
      {faqs.map((faq) => (
        <details class="faq-item">
          <summary><strong>{faq.q}</strong></summary>
          <p>{faq.a}</p>
        </details>
      ))}
    </div>
  </section>

  <section class="section">
    <div class="section-head">
      <h2>Explore Bharsha (ভরসা) Scheme guides</h2>
    </div>
    <div class="guides-grid">
      {guides.map((guide) => (
        <a href={guide.href} class="guide-card">
          <span class="guide-icon">{guide.icon}</span>
          <div>
            <h3>{guide.title}</h3>
            <p>{guide.desc}</p>
          </div>
        </a>
      ))}
    </div>
  </section>
</BaseLayout>
````

### `src/pages/index.astro`

````astro

---
import BaseLayout from '../layouts/BaseLayout.astro';
import { site } from '../data';

const pageTitle =
  'ভরসা (Bharsha) প্রকল্প ২০২৭: যোগ্যতা, ভাতা ও আবেদন';

const pageDescription =
  'ভরসা (Bharsha/Bharsa/Bharosa) প্রকল্প, পশ্চিমবঙ্গ — যোগ্যতা, ২১–৪৫ বয়সসীমা, মাসিক ₹১,৫০০–₹২,০০০ ভাতা, নথি, আবেদন ও ভেরিফিকেশন তালিকা। Bharsa.in স্বাধীন গাইড।';

const pageKeywords = [
  'ভরসা প্রকল্প',
  'ভরসা প্রকল্প ২০২৭',
  'Bharsha Scheme',
  'Bharsa Scheme',
  'Bharosa Scheme',
  'Bharsha WB Gov In',
  'ভরসা স্কিম',
  'যুবশক্তি ভরসা প্রকল্প',
  'পশ্চিমবঙ্গ ভরসা প্রকল্প',
  'ভরসা প্রকল্পের যোগ্যতা',
  'ভরসা প্রকল্পের আবেদন',
];

const guides = [
  {
    href: '/about/',
    icon: 'ℹ️',
    title: 'প্রকল্প সম্পর্কে',
    desc: 'পশ্চিমবঙ্গের এই যুব প্রকল্পের উদ্দেশ্য ও লক্ষ্য সম্পর্কে জানুন।',
  },
  {
    href: '/eligibility/',
    icon: '✅',
    title: 'যোগ্যতার শর্ত',
    desc: 'বয়সসীমা, শিক্ষাগত যোগ্যতা এবং বাসিন্দা হওয়ার শর্ত যাচাই করুন।',
  },
  {
    href: '/benefits/',
    icon: '💰',
    title: 'ভাতা ও পেমেন্ট',
    desc: 'মাসিক আর্থিক সহায়তার পরিমাণ ও পেমেন্ট পদ্ধতি সম্পর্কে জানুন।',
  },
  {
    href: '/how-it-works/',
    icon: '📝',
    title: 'কীভাবে আবেদন করবেন',
    desc: 'আবেদনের ধাপ এবং গুরুত্বপূর্ণ সতর্কতা সম্পর্কে জানুন।',
  },
  {
    href: '/documents/',
    icon: '📄',
    title: 'প্রয়োজনীয় নথিপত্র',
    desc: 'আবেদনের জন্য প্রয়োজনীয় নথির তালিকা দেখুন।',
  },
  {
    href: '/bharosa-scheme-verification-list/',
    icon: '📑',
    title: 'ভেরিফিকেশন তালিকা',
    desc: 'জেলা ও ব্লকভিত্তিক তালিকার লিঙ্ক, নথি ও ক্যাম্পের তথ্য দেখুন।',
  },
  {
    href: '/bharsha-scheme-grievance/',
    icon: '🛡️',
    title: 'টাকা না পেলে অভিযোগ',
    desc: 'পেমেন্ট না এলে CMO grievance portal-এ অভিযোগ জমা দেওয়ার নিয়ম ও নথি জানুন।',
  },
  {
    href: '/bharosa-scheme-2027-complete-guide/',
    icon: '🧭',
    title: 'সম্পূর্ণ নির্দেশিকা ২০২৭',
    desc: 'ভাতা, যোগ্যতা, ১৫টি নথি, বাদ পড়ার শর্ত ও ভেরিফিকেশন প্রক্রিয়া।',
  },
  {
    href: '/status-check/',
    icon: '🔍',
    title: 'আবেদনের স্ট্যাটাস',
    desc: 'অনলাইনে আবেদন ও পেমেন্টের অবস্থা কীভাবে দেখবেন জানুন।',
  },
  {
    href: '/gazette/',
    icon: '📰',
    title: 'গেজেট বিজ্ঞপ্তি',
    desc: 'সরকারি বিজ্ঞপ্তি ও গেজেটের বিস্তারিত তথ্য পড়ুন।',
  },
  {
    href: '/help/',
    icon: '📞',
    title: 'হেল্পলাইন ও যোগাযোগ',
    desc: 'যোগাযোগের তথ্য এবং অভিযোগ জানানোর পদ্ধতি দেখুন।',
  },
  {
    href: '/faq/',
    icon: '❓',
    title: 'সাধারণ প্রশ্নোত্তর',
    desc: 'ভরসা প্রকল্প সংক্রান্ত সাধারণ প্রশ্নের উত্তর পড়ুন।',
  },
];

const faqs = [
  {
    q: 'ভরসা প্রকল্প ২০২৭ কী?',
    a: 'ভরসা প্রকল্প পশ্চিমবঙ্গ সরকারের একটি যুব সহায়তা উদ্যোগ। এই প্রকল্পের মাধ্যমে রাজ্যের শিক্ষিত অথচ কর্মহীন ২১ থেকে ৪৫ বছর বয়সী যোগ্য যুবক-যুবতীদের মাসিক আর্থিক সহায়তা দেওয়ার কথা বলা হয়েছে।',
  },
  {
    q: 'ভরসা প্রকল্পে প্রতি মাসে কত টাকা পাওয়া যাবে?',
    a: 'মাধ্যমিক বা সমতুল্য উত্তীর্ণ যোগ্য আবেদনকারীরা মাসে ₹১,৫০০ এবং স্নাতক বা সরকারি ITI যোগ্যতাসম্পন্ন আবেদনকারীরা মাসে ₹২,০০০ পেতে পারেন।',
  },
  {
    q: 'ভরসা প্রকল্পের বয়সসীমা কত?',
    a: '১ জানুয়ারি ২০২৭ তারিখে আবেদনকারীর বয়স ২১ থেকে ৪৫ বছরের মধ্যে হতে হবে।',
  },
  {
    q: 'কত বছর পর্যন্ত এই প্রকল্পের সুবিধা পাওয়া যাবে?',
    a: 'যোগ্যতার সব শর্ত বজায় থাকলে সর্বোচ্চ পাঁচ বছর পর্যন্ত সহায়তা পাওয়া যেতে পারে।',
  },
  {
    q: 'কারা ভরসা প্রকল্পের জন্য যোগ্য?',
    a: 'পশ্চিমবঙ্গের স্থায়ী বাসিন্দা, নির্ধারিত বয়সসীমার মধ্যে থাকা, প্রয়োজনীয় শিক্ষাগত যোগ্যতাসম্পন্ন এবং বর্তমানে সরকারি বা বেসরকারি চাকরিতে নিযুক্ত নন—এমন যোগ্য ব্যক্তিরা আবেদন করতে পারেন।',
  },
  {
    q: 'আবেদনের জন্য কী কী নথি প্রয়োজন?',
    a: 'সাধারণত আধার কার্ড, আধার-সংযুক্ত ব্যাঙ্ক অ্যাকাউন্টের তথ্য, শিক্ষাগত শংসাপত্র, পশ্চিমবঙ্গের বাসিন্দা হওয়ার প্রমাণ এবং ভোটার তালিকা সংক্রান্ত প্রমাণ প্রয়োজন হতে পারে।',
  },
  {
    q: 'একটি পরিবার থেকে কতজন আবেদন করতে পারবেন?',
    a: 'একই পরিবার থেকে সর্বাধিক দু’জন আবেদন করতে পারবেন বলে দেওয়া তথ্যতে উল্লেখ রয়েছে।',
  },
  {
    q: 'ভরসা প্রকল্পে কীভাবে আবেদন করবেন?',
    a: 'যুব পরিষেবা ও ক্রীড়া দপ্তর সরকারি পোর্টালে আবেদনের সময়সীমা ও অনলাইন ফর্ম প্রকাশ করে। আবেদন জমা দেওয়ার পর তা যাচাই করা হয়।',
  },
  {
    q: 'ভরসা প্রকল্পের অফিসিয়াল ওয়েবসাইট কোনটি?',
    a: 'সরকারি পোর্টালের ঠিকানা https://bharsha.wb.gov.in/ (Bharsha WB Gov In)। আবেদন, বিজ্ঞপ্তি ও আপডেটের জন্য শুধুমাত্র এই সরকারি ওয়েবসাইট ব্যবহার করুন। bharsa.in একটি স্বাধীন তথ্যগাইড, সরকারি পোর্টাল নয়।',
  },
  {
    q: 'আবেদনের স্ট্যাটাস কীভাবে দেখব?',
    a: 'আবেদনের সময় পাওয়া লগইন তথ্য ও রেফারেন্স নম্বর ব্যবহার করে সরকারি ভরসা পোর্টালে আবেদন ও পেমেন্টের অবস্থা দেখা যেতে পারে।',
  },
  {
    q: 'ভরসা প্রকল্পের হেল্পলাইন নম্বর কত?',
    a: 'ফোন করুন 6292248888 নম্বরে অথবা ইমেল করুন bharsha.yss@gmail.com ঠিকানায়।',
  },
];

const jsonLdFAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};
---

<BaseLayout lang="bn" title={pageTitle} description={pageDescription} keywords={pageKeywords}>
  <Fragment slot="head">
    <script type="application/ld+json" set:html={JSON.stringify(jsonLdFAQ)} />
  </Fragment>

  <!-- HERO -->
  <section class="hero">
    <span class="eyebrow">পশ্চিমবঙ্গ যুব প্রকল্প · ভরসা · যুবশক্তি</span>

    <h1>
      ভরসা (Bharsha) প্রকল্প ২০২৭: যোগ্যতা, ভাতা ও আবেদন
      <span class="highlight">| যুবশক্তি Yuvashakti</span>
    </h1>

    <p>
      পশ্চিমবঙ্গের শিক্ষিত অথচ কর্মহীন ২১ থেকে ৪৫ বছর বয়সী যোগ্য যুবক-যুবতীদের জন্য
      মাসিক <strong>₹১,৫০০ থেকে ₹২,০০০</strong> আর্থিক সহায়তা।
    </p>

    <p>
      সরকারি প্রকল্পের নাম <strong>ভরসা (Bharsha)</strong>; এটি <strong>Bharsa</strong> বা
      <strong>Bharosa Scheme</strong> নামেও খোঁজা হয়। এই গাইডে পাবেন যোগ্যতা, সুবিধা, নথি ও আবেদনের তথ্য।
    </p>

    <p>
      আধার-সংযুক্ত ব্যাঙ্ক অ্যাকাউন্টে সরাসরি অর্থ পাঠানোর ব্যবস্থা।
      যোগ্যতার শর্ত পূরণ হলে সর্বোচ্চ <strong>৫ বছর</strong> পর্যন্ত সহায়তা পাওয়া যেতে পারে।
    </p>

    <div class="hero-actions">
      <a class="button" href="/bharosa-scheme-verification-list/">ভেরিফিকেশন তালিকা PDF →</a>
      <a class="button" href="/eligibility/">যোগ্যতার শর্ত যাচাই করুন →</a>

      <a class="button secondary" href="/how-it-works/">
        কীভাবে আবেদন করবেন
      </a>

      <a
        class="button secondary"
        href={site.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        সরকারি পোর্টাল ↗
      </a>
    </div>

    <img
      class="hero-image"
      src="/bharsha-youth-hero.png"
      alt="ভরসা (Bharsha) প্রকল্পে আবেদন করা যুবক-যুবতী ব্যাঙ্কে মাসিক সহায়তা পাওয়ার দৃশ্য"
      width="1200"
      height="675"
      loading="eager"
      fetchpriority="high"
    />
  </section>

  <!-- DISCLAIMER -->
  <div class="disclaimer-strip">
  <strong>বিশেষ বিজ্ঞপ্তি:</strong>
  যাঁদের নাম বা আবেদন নম্বর প্রকাশিত তালিকায় নেই, তাঁরা নিচের লিঙ্কে অভিযোগ জানাতে পারেন।
  <a
    class="button"
    href="https://cmo.wb.gov.in/landing/raise-grievance"
    target="_blank"
    rel="noopener noreferrer"
  >
    অভিযোগ জানান →
  </a>
</div>
  <div class="disclaimer-strip">
    <strong>গুরুত্বপূর্ণ:</strong>
    এই ওয়েবসাইটটি একটি স্বতন্ত্র তথ্যভিত্তিক ওয়েবসাইট, এটি কোনও সরকারি ওয়েবসাইট নয়।
    আবেদনের সর্বশেষ অবস্থা সরাসরি সরকারি পোর্টাল থেকে যাচাই করুন।
  </div>

  <!-- ABOUT -->
  <section class="section">
    <h2>ভরসা প্রকল্প কী?</h2>

    <p>
      <strong>ভরসা প্রকল্প</strong> (Bharsha Scheme) পশ্চিমবঙ্গ সরকারের যুব পরিষেবা ও
      ক্রীড়া দপ্তরের একটি উদ্যোগ। এই প্রকল্পের লক্ষ্য রাজ্যের শিক্ষিত অথচ কর্মহীন
      যুবক-যুবতীদের আর্থিক সহায়তা প্রদান করা।
    </p>

    <p>
      স্থায়ী কাজের সন্ধান বা দক্ষতা উন্নয়নের সময় যুবসমাজের আর্থিক চাপ কমানো
      এই প্রকল্পের অন্যতম উদ্দেশ্য। পড়াশোনা শেষ করার পর স্থায়ী কাজ পেতে অনেকের
      কয়েক মাস সময় লাগে। চাকরির আবেদন, ইন্টারভিউতে যাতায়াত এবং প্রশিক্ষণের জন্য
      এই সময়ে বিভিন্ন খরচ হয়।
    </p>

    <p>
      দেওয়া তথ্য অনুযায়ী, যোগ্য আবেদনকারীদের আধার-সংযুক্ত ব্যাঙ্ক অ্যাকাউন্টে
      Direct Benefit Transfer (DBT) পদ্ধতিতে মাসিক আর্থিক সহায়তা পাঠানো হবে।
      মাধ্যমিক উত্তীর্ণদের জন্য মাসে <strong>₹১,৫০০</strong> এবং স্নাতক ও সরকারি
      ITI যোগ্যতাসম্পন্নদের জন্য <strong>₹২,০০০</strong> সহায়তার কথা উল্লেখ রয়েছে।
    </p>

    <p>
      অর্থ প্রদানের আগে আবেদন যাচাই করা হবে এবং নির্ধারিত আধিকারিক যোগ্য
      আবেদনকারীদের তালিকা সুপারিশ করবেন।
    </p>
  </section>

  <!-- SCHEME AT A GLANCE -->
  <section class="section">
    <h2>এক নজরে ভরসা প্রকল্প</h2>

    <div class="stats-grid">
      <article class="info-card">
        <strong>₹১,৫০০–₹২,০০০</strong>
        <p>মাসিক আর্থিক সহায়তা (DBT)</p>
      </article>

      <article class="info-card">
        <strong>২১–৪৫ বছর</strong>
        <p>১ জানুয়ারি ২০২৭ তারিখ অনুযায়ী বয়স*</p>
      </article>

      <article class="info-card">
        <strong>সর্বোচ্চ ৫ বছর</strong>
        <p>সহায়তার সর্বোচ্চ মেয়াদ</p>
      </article>

      <article class="info-card">
        <strong>সব জেলা</strong>
        <p>পশ্চিমবঙ্গ জুড়ে</p>
      </article>
    </div>

    <p class="small-note">
      *প্রদত্ত তথ্য অনুযায়ী, সরকারি বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026,
      তারিখ 25.11.2026।
    </p>
  </section>

  <!-- BENEFITS -->
  <section class="section">
    <h2>কত টাকা আর্থিক সহায়তা পাওয়া যাবে?</h2>

    <p>আপনার সর্বোচ্চ শিক্ষাগত যোগ্যতার ভিত্তিতে মাসিক সহায়তার পরিমাণ নির্ধারিত হয়।</p>

    <div class="amount-grid">
      <article class="amount-card">
        <h3>মাধ্যমিক উত্তীর্ণ</h3>
        <p>স্নাতক নন এমন যোগ্য আবেদনকারীদের জন্য</p>
        <span class="amount">₹১,৫০০</span>
        <small>প্রতি মাসে (DBT)</small>
      </article>

      <article class="amount-card">
        <h3>স্নাতক</h3>
        <p>স্নাতক ডিগ্রি সম্পূর্ণ করা যোগ্য আবেদনকারীদের জন্য</p>
        <span class="amount">₹২,০০০</span>
        <small>প্রতি মাসে (DBT)</small>
      </article>

      <article class="amount-card">
        <h3>সরকারি ITI</h3>
        <p>সরকারি ITI-এর যোগ্য শংসাপত্রধারীদের জন্য</p>
        <span class="amount">₹২,০০০</span>
        <small>প্রতি মাসে (DBT)</small>
      </article>
    </div>

    <h3>পেমেন্টের বিবরণ</h3>

    <ul>
      <li>
        <strong>₹১,৫০০ প্রতি মাসে</strong> — মাধ্যমিক বা সমতুল্য পরীক্ষায় উত্তীর্ণ
        স্নাতক নন এমন আবেদনকারীদের জন্য।
      </li>
      <li>
        <strong>₹২,০০০ প্রতি মাসে</strong> — স্নাতক ডিগ্রি সম্পূর্ণ করা আবেদনকারীদের জন্য।
      </li>
      <li>
        <strong>₹২,০০০ প্রতি মাসে</strong> — সরকারি ITI-এর যোগ্য শংসাপত্রধারীদের জন্য।
      </li>
      <li>
        আধার-সংযুক্ত নিজের ব্যাঙ্ক অ্যাকাউন্টে DBT-এর মাধ্যমে অর্থ পাঠানো হবে।
      </li>
      <li>
        যোগ্যতার সব শর্ত বজায় থাকলে সর্বোচ্চ পাঁচ বছর পর্যন্ত সহায়তা পাওয়া যেতে পারে।
      </li>
    </ul>

    <p>
      <a href="/benefits/">ভাতা ও পেমেন্ট সম্পর্কে বিস্তারিত পড়ুন →</a>
    </p>
  </section>

  <!-- ELIGIBILITY -->
  <section class="section">
    <h2>কারা ভরসা প্রকল্পের জন্য যোগ্য?</h2>

    <p>যোগ্য হতে হলে নিচের প্রতিটি শর্ত পূরণ করতে হবে।</p>

    <div class="cards">
      <article class="info-card">
        <h3>১. পশ্চিমবঙ্গের স্থায়ী বাসিন্দা</h3>
        <p>আপনাকে পশ্চিমবঙ্গের স্থায়ী বাসিন্দা হতে হবে।</p>
      </article>

      <article class="info-card">
        <h3>২. বয়স ২১ থেকে ৪৫ বছর</h3>
        <p>১ জানুয়ারি ২০২৭ তারিখে বয়স ২১ থেকে ৪৫ বছরের মধ্যে হতে হবে।</p>
      </article>

      <article class="info-card">
        <h3>৩. শিক্ষাগত যোগ্যতা</h3>
        <p>
          স্নাতক নন এমন আবেদনকারীর ক্ষেত্রে মাধ্যমিক বা সমতুল্য পরীক্ষায় উত্তীর্ণ
          হতে হবে। স্নাতকদের ক্ষেত্রে স্নাতক ডিগ্রি সম্পূর্ণ হতে হবে।
          সরকারি ITI শংসাপত্রধারীরাও ₹২,০০০ হারে যোগ্য হতে পারেন।
        </p>
      </article>

      <article class="info-card">
        <h3>৪. বর্তমানে কর্মরত নন</h3>
        <p>
          আবেদনকারী সরকারি বা বেসরকারি ক্ষেত্রে কর্মরত থাকতে পারবেন না
          এবং স্বনিযুক্তও হতে পারবেন না।
        </p>
      </article>

      <article class="info-card">
        <h3>৫. পরিবারভিত্তিক সীমা</h3>
        <p>একই পরিবার থেকে সর্বাধিক দু’জন আবেদন করতে পারবেন।</p>
      </article>

      <article class="info-card">
        <h3>৬. অন্য সামাজিক সুরক্ষা প্রকল্প</h3>
        <p>
          অন্নপূর্ণা যোজনা বা রাজ্যের অন্য সামাজিক সুরক্ষা প্রকল্পের সুবিধাভোগীদের
          ক্ষেত্রে বিধিনিষেধ রয়েছে বলে প্রদত্ত তথ্যে উল্লেখ আছে।
          মানবিকের মতো প্রতিবন্ধী পেনশনের ক্ষেত্রে ছাড়ের কথা উল্লেখ রয়েছে।
        </p>
      </article>

      <article class="info-card">
        <h3>৭. ভোটার তালিকা সংক্রান্ত শর্ত</h3>
        <p>নিচের যেকোনও একটি শর্ত আপনার ক্ষেত্রে প্রযোজ্য হতে হবে:</p>
        <ul>
          <li>SIR ২০২৬-এর পর প্রকাশিত চূড়ান্ত ভোটার তালিকায় নাম থাকতে হবে, অথবা</li>
          <li>SIR Appellate Tribunal-এ মামলা বিচারাধীন থাকতে হবে, অথবা</li>
          <li>CAA-এর অধীনে আবেদন বিচারাধীন থাকতে হবে।</li>
        </ul>
      </article>
    </div>

    <p>
      <a href="/eligibility/">যোগ্যতার সব শর্ত ও বয়সসীমা পড়ুন →</a>
    </p>
  </section>

  <!-- HOW IT WORKS -->
  <section class="section">
    <h2>ভরসা প্রকল্পের আবেদন থেকে পেমেন্ট—যেভাবে কাজ করে</h2>

    <p>প্রদত্ত তথ্য অনুযায়ী, পুরো প্রক্রিয়াটি চারটি ধাপে সম্পন্ন হবে।</p>

    <div class="cards">
      <article class="info-card">
        <h3>ধাপ ১ — আবেদন</h3>
        <p>
          সরকারি ভরসা পোর্টালে প্রয়োজনীয় তথ্য দিয়ে আবেদন জমা দিন।
          আবেদনের সময়সীমা যুব পরিষেবা ও ক্রীড়া দপ্তর ঘোষণা করে।
        </p>
      </article>

      <article class="info-card">
        <h3>ধাপ ২ — আবেদন যাচাই</h3>
        <p>
          দপ্তর যোগ্যতার শর্ত অনুযায়ী আপনার আবেদন যাচাই করবে।
          আধিকারিকরা সরকারি ভরসা মোবাইল যাচাইকরণ অ্যাপ ব্যবহার করতে পারেন।
        </p>
      </article>

      <article class="info-card">
        <h3>ধাপ ৩ — সুপারিশ</h3>
        <p>নির্ধারিত আধিকারিক যোগ্য আবেদনকারীদের তালিকা সুপারিশ করবেন।</p>
      </article>

      <article class="info-card">
        <h3>ধাপ ৪ — মাসিক পেমেন্ট</h3>
        <p>
          DBT-এর মাধ্যমে অর্থ আপনার আধার-সংযুক্ত ব্যাঙ্ক অ্যাকাউন্টে
          প্রতি মাসে বা নির্ধারিত বিরতিতে জমা হবে।
        </p>
      </article>
    </div>
  </section>

  <!-- RULES -->
  <section class="section">
    <h2>গুরুত্বপূর্ণ নিয়মাবলি</h2>

    <div class="cards">
      <article class="info-card">
        <h3>কখন সহায়তা বন্ধ হতে পারে?</h3>
        <p>
          আপনার বক্তব্য জানানোর সুযোগ দেওয়ার পর সরকার পেমেন্ট বন্ধ বা স্থগিত
          করতে পারে, যদি:
        </p>
        <ul>
          <li>ভুলবশত অর্থ মঞ্জুর হয়ে থাকে, অথবা</li>
          <li>আপনি আর যোগ্যতার শর্ত পূরণ না করেন।</li>
        </ul>
      </article>

      <article class="info-card">
        <h3>‘আপনার সরকার আপনার পাড়ায়’ ব্যবস্থার মাধ্যমে আবেদন?</h3>
        <p>
          এই ব্যবস্থার মাধ্যমে পাওয়া আবেদন দপ্তরের অনলাইন ব্যবস্থায় যাচাই করা হয়
          এবং পরে ভরসা প্রকল্পের মূল নথিতে যুক্ত করা হয় বলে প্রদত্ত তথ্যে উল্লেখ আছে।
        </p>
      </article>
    </div>
  </section>

  <!-- HELPDESK -->
  <section class="section">
    <h2>ভরসা প্রকল্পের হেল্পলাইন ও সহায়তা কেন্দ্র</h2>

    <p>
      সাহায্য প্রয়োজন বা অভিযোগ জানাতে চান?
      প্রদত্ত যোগাযোগের তথ্য অনুযায়ী নিচের মাধ্যমে যোগাযোগ করতে পারেন।
    </p>

    <div class="cards">
      <article class="info-card">
        <h3>📞 হেল্প ডেস্কে ফোন করুন</h3>
        <p>প্রকল্প বা আবেদন সংক্রান্ত প্রশ্নের জন্য।</p>
        <a class="button" href="tel:+916292248888">6292248888</a>
      </article>

      <article class="info-card">
        <h3>✉️ ইমেলে যোগাযোগ করুন</h3>
        <p>আপনার নাম, মোবাইল নম্বর ও সমস্যার বিবরণ লিখুন।</p>
        <a class="button" href="mailto:bharsha.yss@gmail.com">
          bharsha.yss@gmail.com
        </a>
      </article>

      <article class="info-card">
        <h3>📍 দপ্তরের ঠিকানা</h3>
        <p>
          N.S. Building (৬ষ্ঠ তলা), ১, কে. এস. রায় রোড,
          কলকাতা ৭০০০০১।
        </p>
      </article>
    </div>
  </section>

  <!-- APPLICATION STATUS -->
  <section class="section">
    <div class="status-cta">
      <div>
        <strong
          style="color: var(--deep); font-size: 1.1rem; display: block; margin-bottom: 4px;"
        >
          আবেদন ও ফর্ম সংক্রান্ত তথ্য
        </strong>

        <p class="small-note" style="margin: 0;">
          আবেদনের সর্বশেষ অবস্থা, ফর্ম প্রকাশ, সময়সীমা ও অন্যান্য তথ্য জানতে
          সরকারি পোর্টাল দেখুন। সরকারি গেজেট/বিজ্ঞপ্তি PDF-ও যাচাই করুন।
          বিজ্ঞপ্তি নং 1277/DYS/1S-03/2026, তারিখ 25.11.2026।
        </p>
      </div>

      <a
        class="button"
        href={site.officialUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        সরকারি পোর্টাল দেখুন ↗
      </a>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section">
    <div class="section-head">
      <h2>ভরসা প্রকল্প সম্পর্কে সাধারণ প্রশ্নোত্তর</h2>
      <p>
        পশ্চিমবঙ্গের এই যুব প্রকল্প সম্পর্কে সাধারণ প্রশ্নের সংক্ষিপ্ত উত্তর।
      </p>
    </div>

    <div class="faq-list">
      {faqs.map((faq) => (
        <details class="faq-item">
          <summary>
            <strong>{faq.q}</strong>
          </summary>
          <p>{faq.a}</p>
        </details>
      ))}
    </div>
  </section>

  <!-- GUIDES -->
  <section class="section">
    <div class="section-head">
      <h2>ভরসা প্রকল্পের বিস্তারিত নির্দেশিকা</h2>
      <p>
        প্রকল্প সম্পর্কে প্রয়োজনীয় তথ্য সহজ ভাষায় বিভিন্ন ভাগে সাজানো হয়েছে।
        বিস্তারিত জানতে নিচের বিভাগগুলি দেখুন।
      </p>
    </div>

    <div class="guides-grid">
      {guides.map((guide) => (
        <a href={guide.href} class="guide-card">
          <span class="guide-icon">{guide.icon}</span>
          <div>
            <h3>{guide.title}</h3>
            <p>{guide.desc}</p>
          </div>
        </a>
      ))}
    </div>
  </section>
</BaseLayout>

````

### `src/styles/global.css`

````css
/* Fonts are loaded from the layout head with preconnect + display=swap for faster rendering. */

:root {
  font-family: "Noto Sans Bengali", Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color: #382416;
  background: #FFF8F3;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  
  --orange: #D95300;
  --deep: #8A2B00;
  --gold: #FFB900;
  --cream: #FFF8F3;
  --line: #F0DFD3;
  --muted: #7A6352;
  --shadow: 0 18px 50px rgba(138, 43, 0, .08);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; line-height: 1.7; background: var(--cream); }
a { color: var(--orange); text-underline-offset: 3px; }
a:hover { color: var(--deep); }
.container { width: min(1160px, calc(100% - 40px)); margin-inline: auto; }

/* --- Skip Link & Notice Bar --- */
.skip-link { position: absolute; left: -9999px; top: 8px; background: #fff; padding: 10px; z-index: 99; }
.skip-link:focus { left: 12px; }
.notice-bar { text-align: center; background: #FFF3D4; color: var(--deep); font-size: .78rem; font-weight: 700; padding: 7px 12px; }

/* --- Payment Grievance Banner --- */
.payment-banner { background: linear-gradient(90deg, #8A2B00, #C2410C); color: #fff; font-size: .88rem; }
.payment-banner[hidden], .payment-banner-dismissed .payment-banner { display: none; }
.payment-banner-inner { position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 14px; padding: 10px 46px; text-align: center; }
.payment-banner-icon { font-size: 1rem; flex: none; }
.payment-banner p { margin: 0; line-height: 1.45; }
.payment-banner-cta { flex: none; background: #fff; color: #8A2B00; font-weight: 800; text-decoration: none; padding: 5px 14px; border-radius: 999px; white-space: nowrap; font-size: .82rem; }
.payment-banner-cta:hover { background: #FFE8CC; color: #6B2100; }
.payment-banner-close { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); background: transparent; border: 0; color: #fff; font-size: 1.5rem; line-height: 1; cursor: pointer; padding: 4px 10px; border-radius: 8px; opacity: .85; }
.payment-banner-close:hover { opacity: 1; background: rgba(255,255,255,.15); }
@media (max-width: 640px) {
  .payment-banner-inner { padding: 10px 42px 10px 14px; gap: 6px; }
  .payment-banner p { font-size: .8rem; }
  .payment-banner-cta { font-size: .78rem; padding: 4px 11px; }
}


/* --- Header & Navigation --- */
.site-header { background: #fff; border-bottom: 1px solid var(--line); position: sticky; top: 0; z-index: 20; transition: box-shadow .22s ease, border-color .22s ease; }
.site-header.is-scrolled { box-shadow: 0 8px 28px rgba(138, 43, 0, .10); border-bottom-color: transparent; }
.nav-wrap { min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }

.brand { display: flex; align-items: center; gap: 12px; text-decoration: none; color: var(--orange); }
.brand-mark { display: grid; place-items: center; width: 43px; height: 43px; border-radius: 13px; background: var(--orange); color: #fff; font-weight: 800; font-size: 1.5rem; box-shadow: 0 6px 16px rgba(217, 83, 0, .22); transition: transform .18s ease; }
.brand:hover .brand-mark { transform: rotate(-4deg) scale(1.04); }
.brand strong, .brand small { display: block; line-height: 1.25; }
.brand strong { letter-spacing: .12em; font-size: 1.05rem; color: var(--orange); }
.brand small { font-size: .72rem; color: var(--orange); }

.header-actions { display: flex; align-items: center; gap: 14px; }
.top-links { display: flex; gap: 1.5rem; font-weight: 600; font-size: .9rem; }
.top-links a { color: var(--orange); text-decoration: none; }
.top-links a:hover { color: var(--deep); }

.language-switch { display: flex; align-items: center; gap: 4px; font-size: .9rem; white-space: nowrap; background: var(--cream); border-radius: 10px; padding: 3px; }
.language-switch a { padding: 6px 8px; border-radius: 8px; text-decoration: none; color: var(--muted); transition: background .16s ease, color .16s ease; }
.language-switch a[aria-current="page"] { background: #fff; color: var(--orange); box-shadow: 0 2px 10px rgba(138, 43, 0, .12); font-weight: 700; }

/* Dark Brown Navigation Bar */
.main-nav-bar { background-color: var(--deep); width: 100%; color: white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); position: relative; } /* Added position: relative for mobile menu */
.main-nav-bar .nav-wrap { min-height: 50px; display: flex; align-items: center; justify-content: space-between; }
.site-nav { display: flex; gap: 5px; align-items: center; flex-wrap: wrap; }
.site-nav a { color: #fff; text-decoration: none; padding: 9px 11px; border-radius: 9px; font-size: .86rem; font-weight: 600; transition: color .16s ease, background .16s ease; }
.site-nav a:hover, .site-nav a[aria-current="page"] { color: var(--gold); background: rgba(255, 255, 255, 0.08); }

.nav-apply { background: var(--gold) !important; color: var(--deep) !important; border-radius: 9px; padding: 9px 12px; font-weight: 800; box-shadow: 0 6px 16px rgba(255, 185, 0, .25); transition: transform .16s ease; }
.nav-apply:hover { transform: translateY(-1px); }

.menu-toggle {
  display: none;
  align-items: center;
  gap: 9px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: transparent;
  border-radius: 10px;
  padding: 9px 13px;
  font: inherit;
  font-weight: 700;
  color: white;
  cursor: pointer;
  line-height: 1;
  transition: background .16s ease, border-color .16s ease;
}
.menu-toggle:hover { background: rgba(255, 255, 255, 0.1); border-color: rgba(255, 255, 255, 0.5); }
.menu-toggle:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.menu-toggle-icon { display: inline-flex; flex-direction: column; justify-content: center; gap: 4px; width: 18px; height: 16px; }
.menu-toggle-icon span { display: block; width: 100%; height: 2px; border-radius: 2px; background: currentColor; transition: transform .2s ease, opacity .2s ease; }
.menu-toggle[aria-expanded="true"] .menu-toggle-icon span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.menu-toggle[aria-expanded="true"] .menu-toggle-icon span:nth-child(2) { opacity: 0; }
.menu-toggle[aria-expanded="true"] .menu-toggle-icon span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
.menu-toggle-label { font-size: .88rem; }
body.menu-open { overflow: hidden; }
body.menu-open .floating-whatsapp { display: none; }

/* --- Page Layout --- */
.page-shell { display: grid; grid-template-columns: minmax(0, 1fr) 270px; gap: 36px; padding-top: 42px; padding-bottom: 70px; align-items: start; }
.content-column { min-width: 0; }
.sidebar { position: sticky; top: 110px; }

/* --- Hero Section --- */
.hero {
  border-radius: 25px;
  padding: clamp(30px, 6vw, 66px);
  background-color: var(--orange);
  background-image: radial-gradient(rgba(255, 255, 255, 0.15) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
  color: white;
  box-shadow: 0 24px 65px rgba(138, 43, 0, .15);
  margin-bottom: 28px;
  border: 1px solid rgba(255,255,255,.1);
}
.hero h1 { font-size: clamp(2.2rem, 5vw, 3.8rem); line-height: 1.08; letter-spacing: -.05em; margin: 20px 0; }
.hero h1 .highlight { color: var(--gold); }
.hero p { max-width: 690px; color: #FFE0CC; font-size: 1.08rem; }
.hero-meta { color: rgba(255,255,255,.8); font-size: .9rem; }

.eyebrow { display: inline-flex; padding: 6px 12px; border: 1px solid rgba(255,185,0,.4); border-radius: 99px; background: rgba(255,185,0,.2); color: var(--gold); font-size: .76rem; font-weight: 800; letter-spacing: .04em; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 27px; }
.hero-image { display: block; width: 100%; max-width: 820px; height: auto; margin-top: 28px; border-radius: 18px; border: 1px solid rgba(255,255,255,.28); box-shadow: 0 18px 42px rgba(0,0,0,.2); }
.content-figure { margin: 24px 0; }
.content-figure img { display: block; width: 100%; height: auto; border-radius: 16px; border: 1px solid var(--line); box-shadow: 0 12px 30px rgba(138,43,0,.1); }
.content-figure figcaption { margin-top: 8px; font-size: .82rem; color: var(--muted); }

/* Buttons */
.button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 12px 18px; border-radius: 11px; background: var(--gold); color: var(--deep); text-decoration: none; font-weight: 800; transition: transform .16s ease; }
.button:hover { transform: translateY(-1px); }
.button.secondary { background: transparent; border: 1px solid rgba(255,255,255,.6); color: white; }
.button.secondary:hover { background: rgba(255,255,255,.1); }

/* --- Other Sections & Cards --- */
.disclaimer-strip { padding: 14px 17px; border-radius: 12px; background: #FFF3D4; border: 1px solid #F5D78E; color: var(--deep); font-size: .88rem; margin: 20px 0; }

/* Performance: defer rendering work for below-the-fold content */
.section, .guides-grid, .site-footer, .sidebar { content-visibility: auto; contain-intrinsic-size: 1px 500px; }
.hero, .site-header { content-visibility: visible; }
.section { margin: 34px 0; }
.section h2 { font-size: clamp(1.55rem, 3vw, 2.1rem); line-height: 1.2; color: var(--deep); letter-spacing: -.035em; margin: 0 0 12px; }
.section h3 { color: var(--deep); margin: 0 0 7px; }
.section p { color: var(--muted); }
.section-head { margin-bottom: 20px; }
.section-head p { margin: 0; }

.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
.info-card, .amount-card, .step-card, .faq-item { border: 1px solid var(--line); border-radius: 16px; padding: 20px; background: white; box-shadow: 0 10px 28px rgba(138, 43, 0, .04); }
.info-card p, .amount-card p, .step-card p { margin: 5px 0 0; }
.info-card:hover { border-color: var(--gold); }
.info-card strong { font-size: 1.15rem; color: var(--orange); }

.amount-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.amount-card { background: var(--cream); }
.amount { display: block; font-size: 2rem; font-weight: 800; color: var(--orange); margin: 8px 0; }

.steps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; counter-reset: steps; }
.step-card { counter-increment: steps; }
.step-card:before { content: counter(steps); display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--gold); color: var(--deep); font-weight: 800; margin-bottom: 12px; }

.callout { padding: 18px 20px; background: #FFF8F3; border-left: 4px solid var(--orange); border-radius: 0 12px 12px 0; margin: 22px 0; }
.callout strong { display: block; color: var(--deep); margin-bottom: 4px; }
.callout p:last-child { margin-bottom: 0; }

.checklist { padding-left: 22px; }
.checklist li { padding: 6px 0; }
.breadcrumb { font-size: .8rem; color: var(--muted); margin-bottom: 18px; }
.breadcrumb a { color: var(--muted); }
.page-title { font-size: clamp(2rem, 4vw, 3rem); line-height: 1.12; letter-spacing: -.045em; color: var(--deep); margin: 0 0 13px; }
.lead { font-size: 1.08rem; color: var(--muted); max-width: 780px; }
.small-note { font-size: .82rem; color: var(--muted); }

/* --- Footer --- */
.site-footer { background: #3D1500; color: #FFE0CC; padding: 42px 0 20px; }
.footer-grid { display: grid; grid-template-columns: 1.2fr .8fr 1fr; gap: 30px; }
.footer-grid strong { display: block; color: #fff; font-size: .92rem; margin-bottom: 10px; }
.footer-grid p, .footer-grid a { font-size: .82rem; color: #FFE0CC; }
.footer-grid a { display: block; text-decoration: none; margin: 4px 0; }
.footer-grid a:hover { color: var(--gold); }
.footer-bottom { border-top: 1px solid rgba(255, 224, 204, .15); margin-top: 28px; padding-top: 16px; font-size: .75rem; color: #FFE0CC; }

/* --- Status Page & Badges --- */
.faq-item { margin: 12px 0; }
.faq-item summary { cursor: pointer; font-weight: 700; color: var(--deep); }
.faq-item p { margin-bottom: 0; padding: 8px 0 0; }
.contact-list { display: grid; gap: 10px; }
.contact-list a { font-weight: 700; }

.alert { padding: 16px 18px; border-radius: 14px; margin: 20px 0; border: 1px solid; display: flex; gap: 12px; align-items: flex-start; }
.alert strong { display: block; margin-bottom: 4px; }
.alert p { margin: 0; }
.alert p + p { margin-top: 6px; }
.alert-warn { background: #FFF3D4; border-color: #F5D78E; color: var(--deep); }
.alert-danger { background: #fff1f2; border-color: #fecdd3; color: #9f1239; }
.alert-info { background: var(--cream); border-color: var(--line); color: var(--deep); }
.alert-icon { font-size: 1.25rem; line-height: 1; flex-shrink: 0; }

.status-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin: 18px 0; }
.status-card { border: 1px solid var(--line); border-radius: 16px; padding: 18px; background: #fff; box-shadow: 0 10px 28px rgba(138, 43, 0, .04); display: flex; flex-direction: column; gap: 8px; }
.status-card h3 { margin: 6px 0 4px; color: var(--deep); }
.status-card p { margin: 0; font-size: .9rem; }

.badge { display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px; border-radius: 99px; font-size: .78rem; font-weight: 800; letter-spacing: .01em; }
.badge-ok { background: #E6F4EA; color: #1E8E3E; border: 1px solid #CEEAD6; }
.badge-pending { background: #FFF3D4; color: var(--deep); border: 1px solid #F5D78E; }
.badge-reject { background: #FCE8E6; color: #C5221F; border: 1px solid #FAD2CF; }
.badge-neutral { background: var(--cream); color: var(--deep); border: 1px solid var(--line); }
.status-card .badge { margin-bottom: 4px; }
.status-steps .step-card { background: linear-gradient(180deg, #fff, var(--cream)); }
.status-cta { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin: 22px 0; padding: 20px; border-radius: 16px; background: linear-gradient(135deg, #FFF8F3, #fff); border: 1px solid var(--line); }
.status-cta p { margin: 0; flex: 1; min-width: 220px; }
.info-list { display: grid; gap: 10px; list-style: none; padding: 0; }
.info-list li { padding: 10px 14px; border: 1px solid var(--line); border-radius: 12px; background: #fff; font-size: .92rem; }
.info-list li strong { color: var(--deep); }

/* --- Floating WhatsApp Button --- */
.floating-whatsapp { position: fixed; bottom: 1.5rem; right: 1.5rem; background-color: #25D366; color: white; padding: 0.75rem 1.25rem; border-radius: 50px; display: flex; align-items: center; gap: 0.5rem; font-weight: 800; text-decoration: none; box-shadow: 0 4px 10px rgba(0,0,0,0.2); z-index: 100; transition: transform 0.2s; }
.floating-whatsapp:hover { transform: scale(1.05); color: white; }

/* --- Premium Sidebar Ads --- */
.sidebar-ads { display: flex; flex-direction: column; gap: 16px; }
.ad-label { text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); font-size: 0.7rem; font-weight: 800; margin: 0 0 4px 0; }
.ad-card { display: flex; flex-direction: column; gap: 8px; text-decoration: none; border: 1px solid var(--line); border-radius: 16px; padding: 20px; background: #fff; box-shadow: 0 4px 12px rgba(138, 43, 0, 0.04); transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease; }
.ad-card:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(138, 43, 0, 0.1); border-color: var(--orange); }
.ad-pdf { background: linear-gradient(180deg, #FFF8F3, #ffffff); }
.ad-ome { background: linear-gradient(180deg, #F0F7FF, #ffffff); }
.ad-icon { display: grid; place-items: center; height: 42px; min-width: 42px; padding: 0 10px; width: max-content; border-radius: 10px; background: var(--orange); color: white; font-size: 0.8rem; font-weight: 800; letter-spacing: 0.05em; margin-bottom: 4px; }
.ad-ome .ad-icon { background: #2365ce; }
.ad-kicker { font-size: 0.65rem; letter-spacing: 0.08em; font-weight: 800; color: var(--muted); text-transform: uppercase; }
.ad-card strong { font-size: 1.05rem; color: var(--deep); line-height: 1.3; margin-top: 2px; }
.ad-card > span:not(.ad-icon):not(.ad-kicker):not(.ad-cta) { font-size: 0.85rem; color: var(--muted); line-height: 1.5; margin-bottom: 10px; }
.ad-cta { margin-top: auto; font-weight: 800; color: var(--orange); font-size: 0.9rem; display: flex; align-items: center; gap: 4px; }
.ad-ome .ad-cta { color: #2365ce; }

/* --- Explore Guides Grid --- */
.guides-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 24px; }
.guide-card { display: flex; align-items: flex-start; gap: 16px; padding: 20px; background: #ffffff; border: 1px solid var(--line); border-radius: 16px; text-decoration: none !important; color: inherit; box-shadow: 0 4px 12px rgba(138, 43, 0, 0.03); transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease; }
.guide-card:hover { transform: translateY(-2px); border-color: var(--gold); box-shadow: 0 10px 25px rgba(138, 43, 0, 0.08); }
.guide-icon { font-size: 1.5rem; line-height: 1; background: var(--cream); padding: 12px; border-radius: 12px; flex-shrink: 0; }
.guide-card h3 { margin: 0 0 4px 0; font-size: 1.1rem; color: var(--deep) !important; font-weight: 700; }
.guide-card p { margin: 0; font-size: 0.88rem; color: var(--muted) !important; line-height: 1.5; }

/* --- Generic Table Styling --- */
table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(138, 43, 0, 0.04); margin: 20px 0; }
th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid var(--line); }
th { background: var(--deep); color: #fff; font-weight: 600; }
tr:last-child td { border-bottom: none; }
tr:nth-child(even) { background: var(--cream); }

/* =========================================
   Responsive Adjustments
   ========================================= */
@media (max-width: 960px) {
  .page-shell { grid-template-columns: 1fr; }
  .sidebar { position: static; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .sidebar .ad-label { grid-row: 1; }
  .ad-card { margin-bottom: 0; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .stats-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .header-actions { margin-left: auto; }
  .status-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }

  /* Mobile navigation toggle */
  .menu-toggle { display: inline-flex; }
  .site-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--deep);
    padding: 12px 18px 18px;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    border-bottom: 1px solid var(--line);
    box-shadow: var(--shadow);
    border-radius: 0 0 12px 12px;
    z-index: 50;
  }
  .site-nav.is-open { display: flex; max-height: calc(100vh - 150px); overflow-y: auto; overscroll-behavior: contain; }
  .site-nav a { width: 100%; padding: 12px; }
  .nav-apply { margin-top: 10px; text-align: center; width: 100%; }
}

@media (max-width: 700px) {
  .container { width: min(100% - 28px, 1160px); }
  .nav-wrap { min-height: 68px; }

  .page-shell { padding-top: 22px; gap: 25px; }
  .hero { padding: 28px 22px; border-radius: 19px; }
  .cards, .amount-grid, .steps, .guides-grid { grid-template-columns: 1fr; }
  .sidebar { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr; }
  .notice-bar { font-size: .68rem; }
  .status-grid { grid-template-columns: 1fr; }
  .alert { flex-direction: column; }
  .status-cta { flex-direction: column; align-items: stretch; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
  .language-switch { font-size: .82rem; gap: 3px; }
  .top-links { display: none; } /* Hide top links on mobile */
  .menu-toggle-label { display: none; }
  .menu-toggle { padding: 10px 11px; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *:before, *:after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
````

---

## 5. Generated binary assets

The following files are images and therefore not embedded as source code:

- `public/og-image.png` — 1200×630, 8-bit RGB PNG
- `public/bharsha-youth-hero.png` — 1200×675, 8-bit RGB PNG
- `public/bharsha-documents.png` — 1200×900, 8-bit RGB PNG

The reproducible generator script lives outside the repo at `/tmp/opencode/make_images.py`.

---

## 6. Notes

- No URLs, navigation structure, sitemap entries or page design were changed in this pass.
- `public/sitemap.xml` and `public/robots.txt` remain unchanged.
- Changes are uncommitted. `dist/` is gitignored and was not committed.
- Search Console performance analysis (clicks/impressions/CTR/position) still requires a GSC export or API access.
