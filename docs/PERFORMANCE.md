# Performance Baseline Report

Parent epic: `#64` · Phase tracker: `#65` · Ticket: `#77` · Blocks: `#172`

## 1. Test Environment and Tool Versions

All Lighthouse metrics in this document are **lab results** collected under Lighthouse's simulated mobile and desktop throttling profiles against the live production site (`https://pelquant.com`), paired with local production bundle measurements from `vite build`.

| Property | Value |
|---|---|
| Capture date (UTC) | `2026-12-10` |
| Repository commit SHA | `3fcccb8603502f2207e2aeb42bd63e65a2142561` (`3fcccb86`) |
| Target origin | `https://pelquant.com` (Cloudflare edge, live production matching `development` post-PR `#207`) |
| Lighthouse version | `12.8.2` |
| Browser | Google Chrome `158.0.8127.108` (`--headless=new`) |
| Node / Vite | Node `v22.17.1` / Vite `7.3.1` |
| Methodology | 3 consecutive runs per route and form factor (`onlyCategories: ['performance']`), reporting the per-metric median |
| Throttling presets | Lighthouse default simulated mobile (Moto G Power emulation, slow 4G + 4× CPU slowdown) and Lighthouse desktop preset |

## 2. Field Data Status (CrUX and Search Console)

| Source | Status | Notes |
|---|---|---|
| Chrome User Experience Report (CrUX) | Not retrieved | Unauthenticated Google PageSpeed Insights API requests returned HTTP `429` (`Too Many Requests`), and no CrUX API key is configured in this environment. Field Core Web Vitals should be pulled by the site owner via PageSpeed Insights or the CrUX Dashboard before Phase 09 comparison (`#177`). |
| Google Search Console | Not retrieved | Search Console property verification is active (`public/google7bbd2476841eaa3e.html` and meta tag in `index.html`), but Search Console field reports require authenticated owner access. |

## 3. Lab Results: Mobile 3-Run Medians (Lab Results)

> **Note:** All values below are **lab results** measured with Lighthouse `12.8.2` mobile emulation.

| Route | Perf Score | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | Requests | Transfer Size | Median LCP Element |
|---|---|---|---|---|---|---|---|---|---|
| `/` | `60` | `2,161` | `3,254` | `7,577` | `0.0009` | `3,682` | `12` | `441.2 KB` (`451,751 B`) | `picture.hero-banner > img` (`hero-ai-mobile.webp`) |
| `/services` | `29` | `2,016` | `6,164` | `7,862` | `0.3001` | `4,025` | `17` | `494.9 KB` (`506,757 B`) | `p.footer-desc` (2 runs: `p.services-hero-subtext`) |
| `/services/ai-llm-integration` | `36` | `2,768` | `3,892` | `12,947` | `0.3001` | `4,946` | `14` | `449.4 KB` (`460,211 B`) | `p.footer-desc` |
| `/solutions` | `44` | `2,297` | `3,348` | `19,962` | `0.0000` | `3,735` | `17` | `486.4 KB` (`498,108 B`) | `p.footer-desc` (1 run: `h1.solutions-hero-headline`) |
| `/solutions/fintech` | `30` | `1,964` | `5,875` | `7,928` | `0.3001` | `3,620` | `17` | `486.5 KB` (`498,162 B`) | `p.solutions-hero-desc` |
| `/about` | `50` | `2,109` | `4,668` | `16,687` | `0.0398` | `3,437` | `18` | `499.8 KB` (`511,789 B`) | `p.hero-subtext` |
| `/contact` | `47` | `1,899` | `3,458` | `7,351` | `0.3001` | `2,862` | `15` | `454.9 KB` (`465,845 B`) | `p.footer-desc` |

## 4. Lab Results: Desktop 3-Run Medians (Lab Results)

> **Note:** All values below are **lab results** measured with Lighthouse `12.8.2` desktop preset.

| Route | Perf Score | FCP (ms) | LCP (ms) | TBT (ms) | CLS | Speed Index (ms) | Requests | Transfer Size | Median LCP Element |
|---|---|---|---|---|---|---|---|---|---|
| `/` | `85` | `817` | `1,081` | `134` | `0.0006` | `1,745` | `12` | `513.8 KB` (`526,114 B`) | `picture.hero-banner > img` (`hero-ai-desktop.webp`) |
| `/services` | `46` | `1,421` | `1,913` | `662` | `0.3004` | `3,252` | `18` | `567.3 KB` (`580,878 B`) | `h1.services-hero-headline` |
| `/services/ai-llm-integration` | `52` | `1,081` | `1,099` | `1,347` | `0.3004` | `1,886` | `15` | `521.8 KB` (`534,327 B`) | `p.footer-desc` |
| `/solutions` | `47` | `1,037` | `1,120` | `1,368` | `0.3004` | `1,930` | `17` | `558.8 KB` (`572,211 B`) | `p.footer-desc` |
| `/solutions/fintech` | `78` | `1,119` | `1,266` | `122` | `0.3015` | `1,354` | `17` | `558.8 KB` (`572,247 B`) | `p.footer-desc` |
| `/about` | `72` | `1,045` | `1,579` | `135` | `0.3004` | `1,478` | `18` | `572.1 KB` (`585,853 B`) | `p.hero-subtext` |
| `/contact` | `37` | `1,213` | `2,148` | `1,844` | `0.2656` | `2,628` | `16` | `527.3 KB` (`539,911 B`) | `p.footer-desc` |

## 5. Individual Run Dispersion (Lab Results)

Because TBT and lazy-route CLS vary with JavaScript execution timing across cold loads, all 3 individual lab runs per route are recorded below.

| Route | Mode | Run 1 (Score / LCP / TBT / CLS) | Run 2 (Score / LCP / TBT / CLS) | Run 3 (Score / LCP / TBT / CLS) |
|---|---|---|---|---|
| `/` | Mobile | `61` / `2,617ms` / `9,055ms` / `0.001` | `58` / `3,455ms` / `7,577ms` / `0.0009` | `60` / `3,254ms` / `6,150ms` / `0.0009` |
| `/` | Desktop | `77` / `1,077ms` / `411ms` / `0.0006` | `85` / `1,813ms` / `46ms` / `0.0005` | `94` / `1,081ms` / `134ms` / `0.0006` |
| `/services` | Mobile | `28` / `6,571ms` / `8,693ms` / `0.3001` | `39` / `4,053ms` / `7,040ms` / `0.3001` | `29` / `6,164ms` / `7,862ms` / `0.3001` |
| `/services` | Desktop | `65` / `1,784ms` / `238ms` / `0.3004` | `46` / `2,364ms` / `1,205ms` / `0` | `37` / `1,913ms` / `662ms` / `0.325` |
| `/services/ai-llm-integration` | Mobile | `38` / `3,385ms` / `12,947ms` / `0.3001` | `35` / `3,892ms` / `13,143ms` / `0.3001` | `36` / `4,235ms` / `10,492ms` / `0.3001` |
| `/services/ai-llm-integration` | Desktop | `52` / `1,994ms` / `1,347ms` / `0` | `48` / `1,099ms` / `1,562ms` / `0.3023` | `56` / `1,071ms` / `611ms` / `0.3004` |
| `/solutions` | Mobile | `44` / `3,348ms` / `19,962ms` / `0.3001` | `60` / `3,136ms` / `8,227ms` / `0` | `41` / `6,397ms` / `22,422ms` / `0` |
| `/solutions` | Desktop | `45` / `1,691ms` / `1,368ms` / `0.3004` | `49` / `1,062ms` / `1,280ms` / `0.3004` | `47` / `1,120ms` / `2,199ms` / `0.3004` |
| `/solutions/fintech` | Mobile | `30` / `5,875ms` / `7,928ms` / `0.3001` | `28` / `6,373ms` / `11,870ms` / `0.3001` | `41` / `3,798ms` / `7,470ms` / `0.3001` |
| `/solutions/fintech` | Desktop | `78` / `1,818ms` / `231ms` / `0` | `76` / `1,266ms` / `111ms` / `0.3261` | `78` / `1,165ms` / `122ms` / `0.3015` |
| `/about` | Mobile | `26` / `6,649ms` / `20,047ms` / `0.3356` | `50` / `4,668ms` / `8,406ms` / `0.0397` | `51` / `4,575ms` / `16,687ms` / `0.0398` |
| `/about` | Desktop | `74` / `1,579ms` / `135ms` / `0.3004` | `72` / `1,825ms` / `131ms` / `0.3004` | `56` / `1,183ms` / `471ms` / `0.3023` |
| `/contact` | Mobile | `47` / `5,632ms` / `6,694ms` / `0` | `47` / `3,119ms` / `13,078ms` / `0.3001` | `43` / `3,458ms` / `7,351ms` / `0.3001` |
| `/contact` | Desktop | `37` / `2,148ms` / `3,900ms` / `0.2656` | `53` / `1,053ms` / `902ms` / `0.2656` | `25` / `2,519ms` / `1,844ms` / `0.2778` |

## 6. Production Bundle Size Breakdown

Measured from `npm run build` (`vite build`) on commit `3fcccb8603502f2207e2aeb42bd63e65a2142561`:

| Bundle / Artifact | Raw Size | Gzip Size | Notes |
|---|---|---|---|
| `dist/index.html` | `2.33 kB` | `1.07 kB` | Shared SPA HTML shell |
| `dist/assets/index-*.js` | `253.27 kB` | `77.67 kB` | Initial app + homepage + shared layout chunk |
| `dist/assets/vendor-*.js` | `46.75 kB` | `16.54 kB` | `react`, `react-dom`, `react-router-dom` manual chunk |
| `dist/assets/index-*.css` | `43.36 kB` | `8.55 kB` | Global styles, header, footer, and homepage CSS |
| `dist/assets/ServicesPage-*.css` | `9.29 kB` | `2.16 kB` | `/services` route CSS |
| `dist/assets/ServicesPage-*.js` | `8.27 kB` | `3.00 kB` | `/services` route JS |
| `dist/assets/ServicePage-*.css` | `29.89 kB` | `3.68 kB` | Shared CSS for all 13 service pages |
| `dist/assets/AILLMPage-*.js` | `12.24 kB` | `3.30 kB` | `/services/ai-llm-integration` route JS (13 service pages range `11.83`–`13.82 kB` raw) |
| `dist/assets/SolutionsPage-*.css` | `10.85 kB` | `2.19 kB` | Shared CSS for `/solutions` and industry pages |
| `dist/assets/SolutionsPage-*.js` | `10.88 kB` | `3.06 kB` | `/solutions` route JS |
| `dist/assets/IndustryTemplate-*.js` | `5.26 kB` | `1.69 kB` | Shared template chunk for industry pages |
| `dist/assets/FinTechPage-*.js` | `1.94 kB` | `1.05 kB` | `/solutions/fintech` route JS (12 industry pages range `1.09`–`1.94 kB` raw) |
| `dist/assets/AboutPage-*.css` / `.js` | `8.06 kB` / `8.26 kB` | `1.82 kB` / `2.41 kB` | `/about` route assets |
| `dist/assets/ContactPage-*.css` / `.js` | `8.50 kB` / `6.81 kB` | `1.81 kB` / `2.23 kB` | `/contact` route assets |
| `dist/assets/Icons-*.js` | `9.05 kB` | `2.13 kB` | Shared SVG icon module |
| All `dist/assets/*` (`48` files) | `679,396 B` | — | `555,977 B` JS + `123,419 B` CSS across all routes |
| Total `dist/` output (`153` files) | `6,217,656 B` | — | Includes `public/` static assets (`og/`, `team/`, `hero/`, `banners/`, `fonts/`) |

## 7. Key Baseline Findings

1. **Lazy-route layout shift (`CLS ~0.30`):** Every tested interior route exhibits a `0.2656`–`0.3015` CLS on desktop (and `0.3001` on most mobile runs) because `RouteFallback` collapses above `<Footer />` before the lazy-loaded route chunk mounts (`#84`).
2. **Severe mobile TBT (`7,351 ms`–`19,962 ms` median):** Simulated mobile CPU throttling shows heavy main-thread blocking across all routes, including `/` (`7,577 ms` median) despite a fast desktop score (`85`). Likely contributors include continuous full-viewport `<canvas>` rendering in `src/components/AmbientBackground.jsx` and synchronous mount/observer work during load (`#175`).
3. **Footer paragraph winning LCP on interior routes:** Because `<Footer />` renders synchronously while the lazy route chunk loads (and hero `.fade-up` elements animate from hidden), `p.footer-desc` becomes the LCP element on several interior routes instead of the page hero (`#172`, `#84`).
4. **Homepage hero LCP baseline:** On `/`, the temporary PR `#207` banner (`hero-ai-mobile.webp` / `hero-ai-desktop.webp`) is the LCP element at `3,254 ms` on simulated mobile (above the `2.5 s` target) and `1,081 ms` on desktop, with `CLS 0.0009` / `0.0006`.
