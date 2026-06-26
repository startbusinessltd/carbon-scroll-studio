# sb-template-service ↔ carbon-scroll-studio

Base path: `/api/template` (secured) and `/api/template/public` (read). Website Admin uses the gateway `environment.apiUrl` (e.g. `http://localhost:8013/api/`). The preview iframe receives `SET_API_BASE` so document URLs resolve as:

`{apiBase}document/public/document/by/document-upload-id/get/{documentUploadId}`

## Public GET bundles (by `websiteId`)

| # | Path segment | Angular / hook field | Secured save |
|---|----------------|----------------------|--------------|
| 1 | `GET /api/template/public/top-header-navigation/{websiteId}` | `topHeaderNav` | `POST …/template/top-header-navigation/save` |
| 2 | `GET …/public/hero-carousel/{websiteId}` | `heroCarousel` | `POST …/hero-carousel/save` |
| 3 | `GET …/public/trusted-brand-logos/{websiteId}` | `trustedBrandLogos` | `POST …/trusted-brand-logos/save` |
| 4 | `GET …/public/stats-and-partners/{websiteId}` | `statsPartners` | `POST …/stats-and-partners/save` |
| 5 | `GET …/public/about-team-milestones/{websiteId}` | `aboutTeamMilestones` | `POST …/about-team-milestones/save` |
| 6 | `GET …/public/reviews-portfolio-gallery/{websiteId}` | `reviewsPortfolioGallery` | `POST …/reviews-portfolio-gallery/save` |
| 7 | `GET …/public/services-features-pricing/{websiteId}` | `servicesFeaturesPricing` | `POST …/services-features-pricing/save` |
| 8 | `GET …/public/content-faq-legal/{websiteId}` | `contentFaqLegal` | `POST …/content-faq-legal/save` |
| 9 | `GET …/public/contact-cta-newsletter/{websiteId}` | `contactCtaNewsletter` | `POST …/contact-cta-newsletter/save` |
| 10 | `GET …/public/footer/{websiteId}` | `footer` | `POST …/footer/save` |
| 11 | `GET …/public/site-overlays/{websiteId}` | `siteOverlays` | `POST …/site-overlays/save` |
| 12 | `GET …/public/branding-seo-pages/{websiteId}` | `brandingSeoPages` | `POST …/branding-seo-pages/save` |

Each public response uses `ApiResponse<T>` (`responsePayload`).

## Website Admin live preview (`postMessage`)

| Action | Purpose |
|--------|---------|
| `SET_API_BASE` | Gateway root for template + document GETs |
| `SET_WEBSITE_ID` / `SET_USER_WEBSITE_ID` | Refetch all public bundles |
| `SET_TOKEN` | Optional JWT for gated environments |
| `REFRESH_TEMPLATE_DATA` / `REFRESH_DATA` | Re-fetch after save |
| `APPLY_PREVIEW_SNAPSHOT` | Same snapshot shape as gastronomic (`g1`…`g12`); merged over API data for instant UI |

## Ping

`GET /ping` — health.

## Carbon template mapping (high level)

- **g1** → nav, top bar strip, wordmark from `header.logoAlt`
- **g2** → hero copy, background (`bgImageDocId` / slide media / `_previewBgUrl`)
- **g3** → trusted brand strip (logos + titles)
- **g4** → performance stats, partner art for section background + perf panel image
- **g5** → about copy, portrait, milestones
- **g6** → portfolio “models” grid, gallery, **testimonials** (`#voices`)
- **g7** → “values” from feature items
- **g8** → **FAQ** (`#faq`), legal slugs for footer links (privacy / terms / refund when enabled)
- **g9**–**g10** → contact, newsletter, footer columns
- **g11** → **cookie bar**, **floating action buttons**, optional **lead popup** (delay from `triggerDelay`)
- **g12** → **document title** + meta description (homepage `seoSettings` or `branding`), **OG image**, **footer social links** (`showFooter`)

**Cozy Corner Motel** shares the same Website Admin preview bridge when the template classification matches (URL or name includes cozy-corner); behaviour matches Carbon for `SET_API_BASE`, `REFRESH_TEMPLATE_DATA`, and `APPLY_PREVIEW_SNAPSHOT`.
