# Website Visual Audit

Parent epic: `#64` · Phase tracker: `#65` · Ticket: `#75`

## 1. Purpose and Audit Methodology

This document records the baseline visual, architectural, route, and static-asset audit for the Pelquant website prior to implementing the visual experience upgrade (`#64`).

- **Baseline method and limits:** Automated headless Chrome inspection against a local production build with no network throttling. Lighthouse, axe, screen-reader testing, and real-device verification are tracked separately under `#77` and `#78`.
- **Post-planning homepage exception:** After the baseline audit was posted on `#65`, PR `#206` and PR `#207` updated the homepage hero on `/` to display a temporary AI technologies banner (`public/banners/hero/hero-ai-desktop.webp` and `public/banners/hero/hero-ai-mobile.webp`) with a screen-reader-only `<h1>`. Both the baseline findings from `#65` and the current asset state are recorded below.

## 2. Architecture Summary

| Area | Current Implementation | Notes |
|---|---|---|
| Framework & styling | React `19.2.0`, Vite `7.3.1`, `react-router-dom` `7.13.1`, plain JavaScript and co-located CSS | No UI, animation, or carousel library |
| Rendering & code splitting | Client-rendered SPA (`index.html` + `src/App.jsx`) | Home ships in the initial bundle; the 35 other routes are lazy-loaded via `React.lazy` and `Suspense` |
| Routes | 35 named routes plus 1 catch-all 404 route (`36` `<Route>` entries in `src/App.jsx`) | No blog, portfolio, or case-study routes exist |
| Hosting & deployment | Cloudflare Workers/Pages static assets via `wrangler.jsonc` (`./dist`, SPA fallback, `html_handling: "none"`) | Merges to `development` deploy to production; `netlify.toml`, `netlify/functions/send-email.js`, and `build/` are unused leftovers (`#82`) |
| Metadata & SEO | Runtime `<title>`, meta tags, canonicals, and JSON-LD managed by `src/components/SEO.jsx` | Static `index.html`, `public/sitemap.xml`, `public/robots.txt`, and Google Search Console verification; every URL initially serves the homepage HTML shell (`#85`, `#86`) |
| Analytics | Opt-in GA4 page-view tracking in `src/components/Analytics.jsx` | Loads only when `VITE_GA_MEASUREMENT_ID` is set at build time |
| Forms | Shared submission helper in `src/formEndpoint.js` | Posts JSON from the browser to `VITE_FORM_ENDPOINT` (FormSubmit fallback) |
| Fonts & design tokens | CSS custom properties in `src/index.css` (`#080810` dark canvas, `#FF6B2B` accent, `Inter`) | `index.html` loads `Audiowide`, `DM Mono`, `DM Sans`, and `Inter` from Google Fonts |
| Testing & CI | No automated unit, component, or E2E test runner and no CI workflows yet | Tracked in `#81` and `#83`; `npm run lint` currently fails on `netlify/functions/send-email.js` (`#82`) |

### Key Cross-Site Audit Findings

- **Layout shift on interior routes:** Desktop CLS of roughly `0.30` on most lazy-loaded interior pages (`#84`).
- **Text-only interior heroes:** All service, industry, overview, and About heroes currently render centred text over the global CSS/canvas backdrop without page-specific imagery.
- **Static HTML and 404 status:** Every URL initially receives the homepage HTML shell (`#85`) and unknown paths return HTTP `200` (`#86`).
- **Homepage hero:** In the baseline audit, the homepage used a 5-headline rotator with no pause control and six mobile controls under `24px`. PR `#207` temporarily replaced the rotator with a static AI technologies banner image before the full 6-slide carousel (`#105`).
- **Responsive overflow:** No horizontal overflow observed at `320px`, `390px`, `768px`, or `1440px`.

## 3. Sections That Must Remain Unchanged

| Scope | What Stays Unchanged | Tracking |
|---|---|---|
| Homepage sections | Trust bar, services list, industry grid, Who We Are (including How We Work and the Intelligence Layer panel), contact form, header, and footer | `#64`, `#69` |
| Service and industry body content | All body sections, copy, and internal links below the hero on every service and industry page | `#70`, `#71` |
| Banner-free internal pages | Contact (compact text hero keeps the form near the top), Team (already carried by 7 real portraits), Careers (tall form-first page), Privacy Policy, Terms of Service, Cookie Policy, and Not Found | `#160` |
| Omitted banner placements | No homepage services, industry, brand, or pre-contact CTA banners; no section-banner or conversion-banner components | `#76` |

## 4. Current Image and Static-Asset Inventory

Inventory of static assets currently committed under `public/`, `src/assets/`, and `build/`:

| Path / Group | Files | Format(s) | Where Used / Status |
|---|---|---|---|
| `public/banners/hero/hero-ai-desktop.webp`, `hero-ai-mobile.webp` | 2 | WebP | Active temporary homepage hero banner added in PR `#206` / `#207` (`src/components/Hero.jsx`, preloaded in `index.html`); to be replaced by final carousel artwork (`#105`, `#192`–`#197`) |
| `public/hero/pelhero-{828,1280,1682}.{jpg,webp}` | 6 | JPG, WebP | Legacy homepage hero artwork encoded via `scripts/encode-hero-banner.mjs`; currently unreferenced after PR `#207` |
| `public/og/og-*.png` | 35 | PNG | Open Graph social preview cards (`1200×630`) generated by `scripts/generate-og-images.mjs` and referenced by `src/components/SEO.jsx` |
| `public/team/{name}-{width}.{jpg,webp}` | 52 | JPG, WebP | Responsive team portraits for 7 team members (`faizan-memon`, `faizan-vhora`, `ilsha-shaikh`, `khushi-shaikh`, `naved-memon`, `rushda-saiyed`, `sayma-shaikh`) referenced in `src/pages/TeamPage.jsx` |
| `public/fonts/{dmsans,inter,syne}.woff2` | 3 | WOFF2 | Local font files in `public/fonts/`; currently unreferenced by `src/` or `index.html` (site fonts load via Google Fonts) |
| `public/favicon.svg`, `public/logo.svg` | 2 | SVG | Site favicon (`index.html`) and brand logo (`src/components/SEO.jsx`) |
| `public/vite.svg`, `src/assets/react.svg` | 2 | SVG | Unused Vite/React starter template leftovers |
| `public/robots.txt`, `public/sitemap.xml`, `public/google7bbd2476841eaa3e.html` | 3 | TXT, XML, HTML | Search crawler rules, static sitemap, and Google Search Console HTML verification file |
| `build/` (`logo.png`, `static/*`) | Stale CRA output | PNG, JS, CSS | Legacy Create React App build directory tracked for removal in `#82` |

## 5. Page-by-Page 24-Point Audit

Every `<Route>` in `src/App.jsx` (35 named routes plus the catch-all `*` route) appears once below with its 24-point audit from `#65`.

### Core Pages

#### Home

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/` |
| 2 | Name | Home |
| 3 | Purpose | Position the company and capture leads |
| 4 | Sections | hero, trust bar, services, industries, who we are (with How We Work and the Intelligence Layer panel), contact |
| 5 | Hierarchy | H1 “We Build the Software. We Grow the Business.” (temporarily changed in PR `#207` to sr-only H1 “Built on Leading AI Technologies. We Automate Your Business.”), then sections in the order above; about 676 words |
| 6 | Hero now | Baseline: 900px at 1440 wide, 922px at 390 wide, rotating headline over a responsive banner image (PR `#207` temporarily swapped in a static AI technologies picture banner) |
| 7 | Imagery | Responsive hero picture, SVG icons, canvas background |
| 8 | Responsive | Page height 5831px desktop, 9166px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | 6 controls under 24px on mobile; baseline 5-headline rotator had no pause button; one decorative image serves every message |
| 10 | Balance | Dense centred stack over a busy backdrop |
| 11–13 | Banner and placement | Banner: yes, six-slide carousel replacing the current hero. No other homepage banners |
| 14 | Aspect ratio | Desktop 2560×1440 (16:9) |
| 15–17 | Images | Desktop 2560×1440 (16:9), tablet 1600×1200 (4:3), mobile 1080×1440 (3:4) |
| 18 | CTA | Two per slide |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Carousel pattern, pause, inert slides, contrast |
| 22 | Complexity | High |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#105` |

#### About

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/about` |
| 2 | Name | About |
| 3 | Purpose | Company story and reasons to choose |
| 4 | Sections | about-hero, mission-section, why-section, partners-section, philosophy-banner, cta-strip |
| 5 | Hierarchy | H1 “We Don't Add AI. We Build With It.”, then sections in the order above; about 445 words |
| 6 | Hero now | 720px at 1440 wide, 846px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 4872px desktop, 9060px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3011; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static hero artwork |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#159` |

#### Services overview

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services` |
| 2 | Name | Services overview |
| 3 | Purpose | Browse all 13 services |
| 4 | Sections | services-hero, tech-services-section, marketing-services-section, process-section, services-cta |
| 5 | Hierarchy | H1 “Technology & Marketing. Built Together.”, then sections in the order above; about 518 words |
| 6 | Hero now | 721px at 1440 wide, 706px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 5149px desktop, 9861px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#129` |

#### Solutions overview

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions` |
| 2 | Name | Solutions overview |
| 3 | Purpose | Browse all 12 industries |
| 4 | Sections | solutions-hero, industries-section, ai-section, why-domain, solutions-cta |
| 5 | Hierarchy | H1 “Domain Expertise. Industry-Specific Solutions.”, then sections in the order above; about 396 words |
| 6 | Hero now | 611px at 1440 wide, 709px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 4518px desktop, 10312px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#144` |

#### Contact

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/contact` |
| 2 | Name | Contact |
| 3 | Purpose | Enquiry form and FAQ |
| 4 | Sections | contact-hero, contact-main, contact-faq |
| 5 | Hierarchy | H1 “Let’s Build Something Real.”, then sections in the order above; about 167 words |
| 6 | Hero now | 318px at 1440 wide, 438px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 2237px desktop, 4143px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.2418; heading level skip; 1 control under 24px on mobile |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No image banner: the compact text hero keeps the form near the top |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160` |

#### Team

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/team` |
| 2 | Name | Team |
| 3 | Purpose | Introduce the people |
| 4 | Sections | team-hero, management-section, team-section, principles-section, team-cta |
| 5 | Hierarchy | H1 “Small Team. Direct Line.”, then sections in the order above; about 526 words |
| 6 | Hero now | 721px at 1440 wide, 702px at 390 wide, centred text over a CSS background |
| 7 | Imagery | 7 responsive portraits, SVG icons, canvas background |
| 8 | Responsive | Page height 5635px desktop, 9422px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3016 |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No banner: real portraits already carry the page |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160` |

#### Careers

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/careers` |
| 2 | Name | Careers |
| 3 | Purpose | Recruit and collect applications |
| 4 | Sections | contact-form-section |
| 5 | Hierarchy | H1 “Careers at Pelquant”, then sections in the order above; about 115 words |
| 6 | Hero now | 1339px at 1440 wide, 2259px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 1785px desktop, 3550px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.1483 |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No banner: form-first page that is already tall |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160` |

#### Privacy Policy

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/privacy` |
| 2 | Name | Privacy Policy |
| 3 | Purpose | Legal |
| 4 | Sections | single content column |
| 5 | Hierarchy | H1 “Privacy Policy”, then sections in the order above; about 152 words |
| 6 | Hero now | 79px at 1440 wide, 48px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 1555px desktop, 2562px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.1007; heading level skip; 2 controls under 24px on mobile; "Last updated" shows the current date |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No banner |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160`, `#161` |

#### Terms of Service

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/terms` |
| 2 | Name | Terms of Service |
| 3 | Purpose | Legal |
| 4 | Sections | single content column |
| 5 | Hierarchy | H1 “Terms of Service”, then sections in the order above; about 180 words |
| 6 | Hero now | 79px at 1440 wide, 97px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 1619px desktop, 2753px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.1136; heading level skip; 1 control under 24px on mobile; "Last updated" shows the current date |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No banner |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160`, `#161` |

#### Cookie Policy

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/cookies` |
| 2 | Name | Cookie Policy |
| 3 | Purpose | Legal |
| 4 | Sections | single content column |
| 5 | Hierarchy | H1 “Cookie Policy”, then sections in the order above; about 108 words |
| 6 | Hero now | 79px at 1440 wide, 48px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 1330px desktop, 2286px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | heading level skip; 1 control under 24px on mobile; "Last updated" shows the current date |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No banner |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160`, `#161` |

#### Not found

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `*` (any unknown path, e.g. `/missing-page`) |
| 2 | Name | Not found |
| 3 | Purpose | Recover from a bad URL |
| 4 | Sections | single content column |
| 5 | Hierarchy | H1 “This page doesn’t exist.”, then sections in the order above; about 47 words |
| 6 | Hero now | 44px at 1440 wide, 31px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 1327px desktop, 2214px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | none found by the scripted check |
| 10 | Balance | Appropriate for its function |
| 11–13 | Banner and placement | No banner |
| 14 | Aspect ratio | n/a |
| 15–17 | Images | n/a |
| 18 | CTA | Unchanged |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | No added weight |
| 21 | Accessibility | No change |
| 22 | Complexity | None |
| 23 | Dependencies | Shared-component changes only |
| 24 | Ticket | `#160`, `#86` |

### Service Pages

#### AI & LLM Integration

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/ai-llm-integration` |
| 2 | Name | AI & LLM Integration |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-tech, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “AI & LLM Integration”, then sections in the order above; about 527 words |
| 6 | Hero now | 670px at 1440 wide, 734px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7045px desktop, 11515px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3; mobile CLS 0.2998; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#130` |

#### SIEM

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/siem` |
| 2 | Name | SIEM |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “SIEM Implementation”, then sections in the order above; about 705 words |
| 6 | Hero now | 670px at 1440 wide, 800px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7620px desktop, 13149px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#136` |

#### SOAR

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/soar` |
| 2 | Name | SOAR |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “SOAR Implementation”, then sections in the order above; about 766 words |
| 6 | Hero now | 639px at 1440 wide, 773px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7843px desktop, 13864px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#137` |

#### AI-Powered Automation

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/ai-automation` |
| 2 | Name | AI-Powered Automation |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-roi, service-tech, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “AI-Powered Automation”, then sections in the order above; about 550 words |
| 6 | Hero now | 639px at 1440 wide, 746px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7208px desktop, 12987px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#133` |

#### Security Operations

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/secops` |
| 2 | Name | Security Operations |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-mitre, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “SecOps with AI”, then sections in the order above; about 532 words |
| 6 | Hero now | 670px at 1440 wide, 734px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 6535px desktop, 11492px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#135` |

#### Custom Software Development

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/custom-software-development` |
| 2 | Name | Custom Software Development |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-tech, service-integration, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “Custom Software Development”, then sections in the order above; about 530 words |
| 6 | Hero now | 670px at 1440 wide, 773px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7523px desktop, 12355px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#131` |

#### Web & Mobile Development

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/web-mobile-development` |
| 2 | Name | Web & Mobile Development |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-tech, service-performance, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “Web & Mobile Development”, then sections in the order above; about 557 words |
| 6 | Hero now | 639px at 1440 wide, 719px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7318px desktop, 12797px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; mobile CLS 0.2998; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#132` |

#### DevOps & Cloud Infrastructure

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/devops-cloud` |
| 2 | Name | DevOps & Cloud Infrastructure |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-tech, service-maturity, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “DevOps & Cloud Infrastructure”, then sections in the order above; about 532 words |
| 6 | Hero now | 670px at 1440 wide, 773px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7296px desktop, 12727px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#134` |

#### Technical SEO

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/technical-seo` |
| 2 | Name | Technical SEO |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-vitals, service-tools, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “Technical SEO”, then sections in the order above; about 488 words |
| 6 | Hero now | 639px at 1440 wide, 679px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7464px desktop, 11483px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#138` |

#### Growth SEO

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/growth-seo` |
| 2 | Name | Growth SEO |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-eeat, service-linkbuilding, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “On-Page & Growth SEO”, then sections in the order above; about 555 words |
| 6 | Hero now | 609px at 1440 wide, 692px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7070px desktop, 12500px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#139` |

#### Social Media Marketing

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/social-media-marketing` |
| 2 | Name | Social Media Marketing |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-metrics, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “Social Media Marketing”, then sections in the order above; about 519 words |
| 6 | Hero now | 639px at 1440 wide, 719px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7789px desktop, 12619px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#140` |

#### Paid Advertising

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/paid-advertising` |
| 2 | Name | Paid Advertising |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-testing, service-ad-metrics, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “Meta & Google Ads”, then sections in the order above; about 570 words |
| 6 | Hero now | 639px at 1440 wide, 679px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7999px desktop, 13475px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#141` |

#### Performance Marketing

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/services/performance-marketing` |
| 2 | Name | Performance Marketing |
| 3 | Purpose | Describe the service and convert |
| 4 | Sections | service-hero, service-benefits, service-process, service-products, service-pm-metrics, service-framework, service-why, service-related, service-cta |
| 5 | Hierarchy | H1 “Performance Marketing”, then sections in the order above; about 581 words |
| 6 | Hero now | 670px at 1440 wide, 773px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 7561px desktop, 13144px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; heading level skip; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#142` |

### Industry Pages

#### FinTech

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/fintech` |
| 2 | Name | FinTech |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, compliance list, CTA |
| 5 | Hierarchy | H1 “Financial Technology Solutions”, then sections in the order above; about 203 words |
| 6 | Hero now | 619px at 1440 wide, 831px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 4376px desktop, 6346px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#145` |

#### HealthTech

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/healthtech` |
| 2 | Name | HealthTech |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, compliance list, CTA |
| 5 | Hierarchy | H1 “Healthcare Technology Solutions”, then sections in the order above; about 213 words |
| 6 | Hero now | 619px at 1440 wide, 831px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 4376px desktop, 6431px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#146` |

#### eCommerce

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/ecommerce` |
| 2 | Name | eCommerce |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “eCommerce & Retail Technology”, then sections in the order above; about 148 words |
| 6 | Hero now | 619px at 1440 wide, 732px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3534px desktop, 5377px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#147` |

#### Logistics

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/logistics` |
| 2 | Name | Logistics |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, compliance list, CTA |
| 5 | Hierarchy | H1 “Logistics & Supply Chain Solutions”, then sections in the order above; about 136 words |
| 6 | Hero now | 682px at 1440 wide, 705px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3514px desktop, 5057px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#149` |

#### EdTech

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/edtech` |
| 2 | Name | EdTech |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “Education Technology Solutions”, then sections in the order above; about 133 words |
| 6 | Hero now | 588px at 1440 wide, 749px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3336px desktop, 5118px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#150` |

#### LegalTech

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/legaltech` |
| 2 | Name | LegalTech |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “Legal Technology Solutions”, then sections in the order above; about 141 words |
| 6 | Hero now | 619px at 1440 wide, 732px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3450px desktop, 5160px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#151` |

#### PropTech

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/proptech` |
| 2 | Name | PropTech |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “Real Estate & Property Technology”, then sections in the order above; about 207 words |
| 6 | Hero now | 651px at 1440 wide, 749px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3976px desktop, 6021px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#148` |

#### HR Technology

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/hrtech` |
| 2 | Name | HR Technology |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “HR Technology & Workforce Management”, then sections in the order above; about 138 words |
| 6 | Hero now | 651px at 1440 wide, 749px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3483px desktop, 5276px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#152` |

#### GovTech

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/govtech` |
| 2 | Name | GovTech |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “Government & Public Sector Technology”, then sections in the order above; about 144 words |
| 6 | Hero now | 682px at 1440 wide, 776px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3514px desktop, 5129px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#153` |

#### SaaS

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/saas` |
| 2 | Name | SaaS |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “SaaS Product Development”, then sections in the order above; about 142 words |
| 6 | Hero now | 619px at 1440 wide, 732px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3450px desktop, 5035px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3005; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#154` |

#### Media & Entertainment

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/media` |
| 2 | Name | Media & Entertainment |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “Media & Entertainment Platforms”, then sections in the order above; about 130 words |
| 6 | Hero now | 588px at 1440 wide, 748px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3336px desktop, 5095px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#155` |

#### Manufacturing

| # | Audit Item | Finding |
|---|---|---|
| 1 | Route | `/solutions/manufacturing` |
| 2 | Name | Manufacturing |
| 3 | Purpose | Show industry fit and convert |
| 4 | Sections | hero, solutions list, AI capability cards, CTA |
| 5 | Hierarchy | H1 “Manufacturing & Industry 4.0”, then sections in the order above; about 132 words |
| 6 | Hero now | 588px at 1440 wide, 705px at 390 wide, centred text over a CSS background |
| 7 | Imagery | SVG icons and the global canvas background only |
| 8 | Responsive | Page height 3336px desktop, 5122px mobile; no horizontal overflow at 320, 390, 768, 1440 |
| 9 | UX issues | desktop CLS 0.3004; text-only hero with no page-specific visual |
| 10 | Balance | Large empty areas around a centred text hero |
| 11–13 | Banner and placement | Banner: yes, static page hero |
| 14 | Aspect ratio | Desktop 1920×800 (12:5) |
| 15–17 | Images | Desktop 1920×800 (12:5), tablet crops desktop via focal point, mobile 1080×1080 (1:1) |
| 18 | CTA | Keep existing hero and bottom CTAs |
| 19 | SEO | Keep H1, metadata and copy; static HTML currently carries only the homepage shell |
| 20 | Performance | This image is the likely LCP element; one high-priority request |
| 21 | Accessibility | Decorative alt, contrast over art |
| 22 | Complexity | Low once the shared hero exists |
| 23 | Dependencies | Schema, registry, image component, placeholders |
| 24 | Ticket | `#156` |
