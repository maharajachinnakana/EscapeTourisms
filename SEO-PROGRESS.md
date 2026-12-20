# SEO audit progress (resume here, do not restart)

Last updated: 2026-12-20

## Done
- [x] Local crawl of all 102 pages: titles, meta descriptions, H1, canonical, JSON-LD validity, sitemap coverage, orphan pages, broken internal links, missing files, alt text.
  - Result: no broken links, no orphans, sitemap matches all 102 pages, no duplicate titles/descriptions, JSON-LD parses everywhere.
  - Meta descriptions exist on all pages (two were multi-line tags my first check missed; no change needed).
- [x] Google Ads: S3 drop campaign (Munnar location), 3 ad groups with page-matched landing pages.

- [x] Distance chart title shortened; llms.txt now lists route/jeep pages that were missing; robots.txt, breadcrumb and FAQ schema coverage checked (only privacy/terms lack them, correct).

## Pending (in order)
- [ ] Image width/height attributes missing on ~257 images (CLS). Needs a visual test first; some CSS has no `height:auto`.
- [ ] Live checks (needs escapetourisms.com reachable): robots.txt, sitemap resubmit in Search Console, Core Web Vitals, indexing status.
- [ ] GEO/AI: llms.txt review, FAQ schema coverage on newest pages.
- [ ] Owner actions: GBP cover photo, reviews outreach, extra-bed charge, jeep fare confirmation.
