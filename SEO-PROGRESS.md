# SEO audit progress (resume here, do not restart)

Last updated: 2026-12-20

## Done
- [x] Local crawl of all 102 pages: titles, meta descriptions, H1, canonical, JSON-LD validity, sitemap coverage, orphan pages, broken internal links, missing files, alt text.
  - Result: no broken links, no orphans, sitemap matches all 102 pages, no duplicate titles/descriptions, JSON-LD parses everywhere.
  - Meta descriptions exist on all pages (two were multi-line tags my first check missed; no change needed).
- [x] Google Ads: S3 drop campaign (Munnar location), 3 ad groups with page-matched landing pages.

- [x] Distance chart title shortened; llms.txt now lists route/jeep pages that were missing; robots.txt, breadcrumb and FAQ schema coverage checked (only privacy/terms lack them, correct).

- [x] Added width/height to 179 images (layout shift fix) plus `:where(img[width][height]){height:auto}` in css/reset.css; before/after screenshots on 5 pages match. 78 images left without dims (external, missing, or unreadable files).

- [x] `/one-way-taxi-from-munnar/` (drop ad landing page): 5 new FAQs with HTML and FAQPage schema, Aluva/Ernakulam route card.

- [x] `/kerala-tour-packages/`: new Fares section (₹2,500/day Kerala taxi package, 2/3/4 day plans from ₹4,300) + 5 FAQs with schema.

## Pending (in order)
- [ ] Live checks (needs escapetourisms.com reachable): robots.txt, sitemap resubmit in Search Console, Core Web Vitals, indexing status.
- [ ] Owner actions: GBP cover photo, reviews outreach, extra-bed charge, jeep fare confirmation.

## Deep audit (started 2026-12-21) — stages, resume at first unchecked
- [x] A. Schema: types per page, required fields, price/phone/address consistency
- [x] B. NAP and contact consistency across pages (phone, WhatsApp, address)
- [x] C. hreflang / language pages (ta, ml, hi)
- [x] D. vercel.json: redirects, headers, caching, trailing slash, security headers
- [x] E. Internal linking: depth, anchors, cannibalisation (similar titles/H1)
- [x] F. GEO/AI: crawler rules, llms-full.txt freshness, answer-first intros
- [ ] G. Fix everything found, commit, final report
Findings are saved in DEEP-AUDIT.md
