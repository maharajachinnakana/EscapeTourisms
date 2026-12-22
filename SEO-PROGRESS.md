# SEO audit progress (resume here, do not restart)

Last updated: 2026-12-22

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


## Domain audit — 2026-12-22
- [x] Sitemap inventory: 103 URLs; repository contains 103 page `index.html` files; path-level sitemap/file mapping has no missing or extra page files.
- [x] Live crawler audit `b3d7026f-488e-4c15-8261-31ab9240b617`: 50 pages fetched, all HTTP 200; crawl stopped at the plan's 50-page cap with 54 candidate URLs not covered.
- [x] Crawler issue: `/pickup-drop-taxi/` title was 62 characters; shortened in this change set.
- [x] Search Console review: 495 query/page rows for 2026-09-19 through 2026-12-19. Priority pages include Door of Heaven, Munnar car rental, Kerala taxi package, Cochin Airport transfer and jeep safari. Some related page pairs share queries; no destructive redirects were made.
- [x] GA4 review: property `properties/478206339`, one connected web stream with measurement ID `G-2D2GY798CT`; removed an unverified second ID from `/pickup-drop-taxi/`.
- [ ] Remaining pages need a second live crawl pass; Lighthouse/Core Web Vitals could not be retrieved because audit credits were insufficient.
- [ ] Verify Search Console indexing and current Core Web Vitals after deployment; request sitemap reprocessing where needed.
- [ ] Validate real WhatsApp/call enquiries and conversion event setup against actual bookings.

- [x] Corrected the Kerala taxi package FAQ so the 5+ day rate card is not described as a single-day tariff; aligned hidden pricing data attributes to visible prices.
- [x] Added the missing Ertiga 5+ day offer to homepage structured data; updated the supplied Facebook Page URL in homepage schema, selected priority pages, shared footer and `llms.txt`.
- [x] Replaced an unverified "Neelakurinji is blooming right now" claim with evergreen seasonal guidance; distinguished the Thekkady sightseeing page from the direct transfer page.


- [x] Live homepage verification after the Dec 22 production deploy found the visible Kerala taxi package card still carried old prices and omitted the 5+ day restriction. Corrected all seven visible vehicle rates, separated Traveller and Urbania, and labelled the trip-duration scope.
- [x] Replaced the homepage's stale Neelakurinji "blooming right now" claim with evergreen seasonal guidance.
- [x] Updated `llms-full.txt` to align Kerala package prices, 5+ day eligibility and short-trip quote rules with the approved rate card.

- [x] Updated homepage FAQ and FAQ structured data to explicitly limit the 100 km/day and ₹18/km package rule to 5+ day trips; 1–4 day itineraries require a separate quote.

- [x] Shortened the Thekkady sightseeing route meta description from 194 to 141 characters across meta, Open Graph, Twitter and structured page description after the second live crawl flagged it.

- [x] Synced the Kerala taxi package page's four visible FAQs with FAQPage JSON-LD, removed three schema-only FAQs that were not shown on the page, and clarified 5+ day eligibility and 1–4 day quote rules.

- [x] Commercial intent pass: removed the out-of-season "Neelakurinji is blooming right now" banner from the Kerala taxi package page; made car-rental quick answer and FAQ explicitly distinguish 5+ day package rates from 1–4 day quotes; refocused Munnar Taxi Rates metadata on local per-day taxi fare intent; clarified Urbania local sightseeing fare vs multi-day package quotation on Tempo Traveller page.


## Commercial SEO quality pass — 2026-12-22
- [x] Reviewed all 72 URLs in the previous commercial-intent register at source level: title, meta description, H1, body text volume, visible FAQ count vs FAQPage schema count, JSON-LD parsing and stale seasonal promo claims.
- [x] Expanded the commercial register to 78 URLs after adding overlooked booking-intent pages: Munnar sightseeing adventures, Kochi direction, Coimbatore/Chinnar direction, early-morning package, Eravikulam–Tea Museum–Lakkam package, and Chinnakanal–Suryanelli sightseeing packages.
- [x] Search Console query/page mapping (2026-09-19 to 2026-12-19) and GA4 organic landing pages/key events (2026-11-24 to 2026-12-21) reviewed. Strongest commercial gaps remain Munnar car rental, Kerala taxi packages, Cochin Airport transfer, Munnar jeep safari and Kolukkumalai jeep booking.
- [x] Competitor booking/fare feature review: fixed route fares, seat/bag capacity, trip/date/flight fields, clear included/excluded charges, route-wise tariffs, booking steps and driver/pickup confirmation. Adopted the useful clarity patterns without copying competitor text, rates, reviews or unverified promises.
- [x] Removed expired Neelakurinji "blooming right now" banner from 12 commercial/service pages.
- [x] Corrected `/munnar-taxi-rates/` Kerala package table and quick answer to approved 5+ day rates: Etios ₹2,500; Ertiga ₹2,700; Jeep ₹2,700; Innova ₹2,800; Innova Crysta ₹3,000; Traveller ₹4,000; Urbania ₹5,000. Includes 100 km/day; extra ₹18/km; 1–4 day trips require a separate quote.
- [x] Replaced unsupported generic claims about "typical cab operators" on the taxi-rates page with a practical quote-comparison checklist covering trip type, vehicle/group, included kilometres, extra costs and pickup/itinerary details.
- [x] Added matching visible FAQ and FAQPage schema clarifying that published Kerala package rates do not apply to 1–4 day trips.
- [ ] Remaining work: page-by-page content gap upgrades on pages with material GSC query demand; complete mobile real-device QA; validate actual enquiry tracking against confirmed bookings; secure Core Web Vitals measurements.


## GSC refinement and second technical audit — 2026-12-22
- [x] Re-read Search Console query/page data for 2026-09-19 to 2026-12-19 and GA4 organic landing pages/conversions for 2026-11-24 to 2026-12-21.
- [x] Improved Door of Heaven title/description to cover Door of Heaven / Door to Heaven, entry details, timings, route and taxi intent without repeating an unverified entry price in the snippet.
- [x] Improved Munnar Car Rental title/description and intro to align with "car rental in Munnar", "car on rent in Munnar" and "rent a car in Munnar with driver"; made clear that all vehicles are chauffeur-driven and short-day vs multi-day pricing is separate.
- [x] Removed unverified "blooming right now in 2026" claims from the Neelakurinji page; changed it to a seasonal guide with current status/access confirmation required. Updated visible FAQ and FAQPage schema together.
- [x] Revalidated JSON-LD on all three pages; all blocks parse successfully.
- [ ] Latest 50-page technical audit crawled 50 pages; 54 URLs remained uncrawled due to the free audit page cap. Lighthouse sample (20) failed to return results, so performance scores are not verified.
- [ ] GA4 `ads_conversion_Contact_1` measurement needs manual test: report shows an unusually high 1,384 events on `/munnar-sightseeing/` in the selected period. Do not treat this as bookings until event firing and Ads import are validated.


## Final technical coverage update — 2026-12-22
- [x] Covered all 103 sitemap URLs: 50-page domain crawl plus focused subfolder/single-URL crawls for the remaining sitemap entries. Crawls completed without blocked/rate-limited responses in the audited pages.
- [x] Targeted page audits found metadata length notices only: title/description length on nine pages. Titles/descriptions were shortened; Tempo Traveller description received a final one-character-over-limit trim.
- [x] Munnar Sightseeing (6 pages) and Jeep Safari (3 pages) subfolder audits returned no SEO issue rows.
- [x] Fixed a malformed Kerala package rate table on `/munnar-taxi-rates/`: closed the caption correctly, restored the Vehicle/Seats/Per day header, and removed orphaned legacy rows. Confirmed seven package rows remain with the published 5+ day fares.
- [ ] Lighthouse did not return scores (0/20 completed in the root audit). Core Web Vitals are not verified.
- [ ] Android real-device booking and WhatsApp handoff tests remain pending; these cannot be completed from source inspection alone.
- [ ] GA4 key event `ads_conversion_Contact_1` exists as a key event and Admin reports no configuration issues. Latest 28 complete days of organic traffic: 39 sessions, 35 active users, 24 engaged sessions, 6 key events, 0 transactions. It is a contact event, not confirmed bookings. The separate all-channel report shows many events on the Munnar Sightseeing landing page; compare with real enquiries before using it as a business KPI.
