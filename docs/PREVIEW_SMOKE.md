# Preview smoke checklist

1. Open Website Admin with Carbon (or Cozy scroll studio) template and a `websiteId`.
2. Confirm all 12 bundle GETs succeed (network tab → `/api/template/public/...`).
3. Edit hero, trusted brands, stats, testimonials, FAQ; confirm preview updates without full reload.
4. Save; confirm `REFRESH_TEMPLATE_DATA` and content matches persisted API.
5. Toggle cookie consent + floating buttons + popup in Overlays; confirm UI in preview.
6. Set branding meta title / description + footer social URLs; confirm `document.title` and footer icons update.
