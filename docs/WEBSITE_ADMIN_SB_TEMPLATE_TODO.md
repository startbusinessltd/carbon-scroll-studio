# Carbon Scroll Studio ↔ sb-template-service ↔ Website Admin

Phased work to mirror **Gastronomic / visionary** behaviour: all **sb-template-service** public reads, **operation-service** document URLs (`…/document/public/document/by/document-upload-id/get/{id}`), and **live preview** from **startbusinessltd-ui** Website Admin without full page refresh.

## Phase A — Foundation (verify first)

- [x] **A1. API path audit** — Map every `URLConstants` public `GET /{websiteId}` controller to `src/lib/api.ts` (`templateApi.*`). All 12 bundles present; `TemplatePingController` optional (`/api/template/public/ping`).
- [x] **A2. Runtime API base + auth** — Parent posts `SET_API_BASE` (same as gastronomic preview). Template persists base in `sessionStorage`, builds absolute `…/api/template/public/…` URLs when embedded cross-origin; `GET` sends `Authorization: Bearer` when token exists (same token as Website Admin). **Also:** `?apiBase=` on the preview URL (Website Admin appends it for Carbon and Gastronomic) is read in `getTemplateServiceApiBase()` before the localhost default. **Files:** `carbon-scroll-studio/src/lib/api.ts`.
- [x] **A3. Live refetch from admin** — Template listens for `REFRESH_TEMPLATE_DATA` (Website Admin) and `REFRESH_DATA` (legacy); both clear fetch cache and reload all 12 groups. Website Admin calls the same notify path for **Carbon** preview as refresh-after-save (plus `SET_API_BASE`). **Implemented:** `startbusinessltd-ui` `website-admin.ts` (`isCarbonScrollStudioPreview*`, `notifyTemplatePreviewRefresh`, `pushGastronomicPreviewToIframe`, `appendWebsitePreviewQuery`); `gastronomic-static-defaults.ts` (`isCarbonScrollStudioPreviewUrl`); `use-template-data.ts` (`SET_API_BASE`, `wa_preview` + `websiteId` URL bootstrap); landing route mounts `useCarbonLandingView()` → `useTemplateData()` for postMessage + fetches.

## Phase B — UI data binding (next 3 after you verify A)

- [x] **B1. Wire `useTemplateData()` into the landing route** — `useCarbonLandingView()` + `map-template-to-carbon-landing.ts` drive `index.tsx` (nav, hero, models/portfolio, stats, gallery, about/milestones/values, contact, footer). Falls back to VEYRION static copy when bundles are empty.
- [x] **B2. Document URLs in template** — `documentPublicUrl()` in `src/lib/api.ts` resolves `…/document/public/document/by/document-upload-id/get/{id}`; mapper uses it for hero, gallery, logos, about image, portfolio thumbs.
- [x] **B3. Live refresh path** — Rely on `REFRESH_TEMPLATE_DATA` after save (`notifyTemplatePreviewRefresh`); no separate `APPLY_PREVIEW_PATCH` for Carbon.

## Phase C — Parity & polish

- [x] **C1. Website Admin initial forms from template static defaults** — `carbon-static-defaults.ts` + `CARBON_DEFAULT_BAG`; `applyGastronomicStaticDefaultsIfNeeded` uses `GASTRONOMIC_DEFAULT_BAG` / `CARBON_DEFAULT_BAG` by template context; preview URL init includes Carbon (`appendWebsitePreviewQuery` + `applyPreviewUrl`).
- [ ] **C2. Section coverage matrix** — Table: sb bundle g1…g12 ↔ React section ↔ admin left-nav.
- [ ] **C3. E2E smoke** — Preview open → edit hero → save → iframe updates without manual refresh.

---

**sb-template-service public GET segments** (prefix `/api/template/public`):

| # | Controller segment | `templateApi` method |
|---|----------------------|----------------------|
| 1 | `top-header-navigation/{id}` | `topHeaderNav` |
| 2 | `hero-carousel/{id}` | `heroCarousel` |
| 3 | `trusted-brand-logos/{id}` | `trustedBrandLogos` |
| 4 | `stats-and-partners/{id}` | `statsPartners` |
| 5 | `about-team-milestones/{id}` | `aboutTeamMilestones` |
| 6 | `reviews-portfolio-gallery/{id}` | `reviewsPortfolioGallery` |
| 7 | `services-features-pricing/{id}` | `servicesFeaturesPricing` |
| 8 | `content-faq-legal/{id}` | `contentFaqLegal` |
| 9 | `contact-cta-newsletter/{id}` | `contactCtaNewsletter` |
| 10 | `footer/{id}` | `footer` |
| 11 | `site-overlays/{id}` | `siteOverlays` |
| 12 | `branding-seo-pages/{id}` | `brandingSeoPages` |

Angular admin uses `WebsiteAdminUrlService` (`environment.apiUrl` + `template/public/...`) for the same resources.
