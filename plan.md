# Page 04 — Industrial & Warehouse Cleaning Melbourne

## Implementation

Add one routed React service page at `/industrial-cleaning` using the supplied Page 04 PDF copy in natural Australian English without shortening the approved public content. Reuse the existing Nexus navy, blue and white design system, shared navigation, footer, enquiry flow and responsive section patterns. Use the supplied industrial floor-cleaning photograph as the hero asset, with an adjacent Nexus Facility Group logo treatment on the visible cleaning personnel; reuse existing Nexus imagery for supporting sections and use descriptive alt text.

Add the route to `App.tsx`, `manus-routes.json`, `sitemap.xml`, the Services dropdown, the Services Hub card and the homepage card. Add the specified cross-links from the Commercial Cleaning, Office Cleaning, Areas and Footer surfaces. Extend the existing commercial enquiry dialog and server mail payload with the brief's quote fields without changing the backend delivery path.

## SEO and accessibility

Use the exact supplied SEO title, meta description, primary/secondary/supporting keyword set and self-referencing canonical convention (`/industrial-cleaning`, matching current routes). Extend `PageMeta` with page JSON-LD for `WebPage`, `Service`, `BreadcrumbList` and `FAQPage`, referencing the existing LocalBusiness `@id`. Render all 12 FAQ answers in accessible native disclosure controls, keep one H1, H2 main sections and H3 service types/questions, and expose a visible breadcrumb.

## Review boundary

Do not publish automatically. The public page will retain the brief's conditional wording for optional industrial capabilities and will not add new insurer/licence claims. Before publication, owner approval is still required for current insurance and Labour Hire Authority credentials/logo permission, mechanical floor scrubbing, after-hours work, deep cleaning, pressure washing, site visits, the nine named suburb coverage claims, genuine photographs/reviews and any global footer consistency changes.

## Project structure

- `client/src/pages/IndustrialCleaningMelbournePage.tsx`: Page 04 copy, conversion sections, links, images and FAQ content.
- `client/src/components/PageMeta.tsx`: Route metadata and page JSON-LD injection.
- `client/src/components/EnquiryFormDialog.tsx` and `server/routers.ts`: Existing quote form fields and email payload.
- `client/src/App.tsx`, shared navigation/footer/pages and `client/public/*`: routing, internal linking, sitemap and route manifest.
