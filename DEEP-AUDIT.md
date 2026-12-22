# Deep audit findings (2026-12-21)

| Stage | Result |
|---|---|
| A Schema | 100 FAQPage, 99 BreadcrumbList, 95 Service, LocalBusiness on home with phone, address, geo, image, url, price range. No missing required fields. |
| B NAP | One phone and one WhatsApp number on all pages. |
| C hreflang | ta, ml, hi pages reciprocal with x-default. |
| D Headers | Added X-Frame-Options SAMEORIGIN and 1 day caching for css and js. |
| E Cannibalisation | No duplicate titles or H1s. |
| F GEO/AI | llms.txt and llms-full.txt now include the stay and route pages. |


## Additional findings — 2026-12-22

| Area | Finding / action |
|---|---|
| Crawl coverage | Sitemap/repository match: 103 pages. New live audit covered 50 pages (all HTTP 200) and stopped at the 50-page cap with 54 candidate URLs not crawled. This is not a complete live crawl. |
| Search intent | GSC query/page data shows some overlap among Thekkady route vs direct transfer, airport guide vs nearest-airport guide, jeep hub vs Kolukkumalai detail, camping vs stays, and accommodation pages. These need intent separation and monitoring, not automatic redirects. |
| Booking page content | Kerala taxi package FAQ contradicted its 5+ day scope by saying the same rate applies to single-day trips. FAQ corrected to require a separate quote for 1–4 day trips. |
| Pricing data | Hidden data-rate values for Innova, Innova Crysta, Jeep and Traveller did not match the visible approved 5+ day package prices. Values aligned; calculator options already matched. |
| Structured data | Added the missing Ertiga ₹2,700/day 5+ day offer to homepage package structured data. |
| Analytics | `/pickup-drop-taxi/` configured an extra measurement ID `G-N1M0815SB3`, while connected GA4 reports one web stream `G-2D2GY798CT`; the unverified extra config was removed. |
| Social identity | Updated the supplied Facebook Page URL in homepage schema, selected key landing pages, footer master copy and `llms.txt`. A repository-wide sweep of every static page remains outstanding. |
| Seasonal content | Removed the unverified "Neelakurinji is blooming right now" claim from the Thekkady sightseeing route page. |
| Performance | Lighthouse/Core Web Vitals were not retrieved because OpenSEO audit credits were insufficient; this remains unverified. |


## Homepage/live content correction — 2026-12-22
- Production homepage's visible Kerala taxi package panel had outdated prices despite structured data being correct. Corrected to Etios ₹2,500; Ertiga ₹2,700; Jeep ₹2,700; Innova ₹2,800; Innova Crysta ₹3,000; Traveller ₹4,000; Urbania ₹5,000 per vehicle/day for 5+ day trips. Includes 100 km/day; extra distance ₹18/km. Traveller and Urbania are shown separately.
- Added 5+ day eligibility and separate quote language for 1–4 day trips to homepage and `llms-full.txt`.
- Removed homepage's unverified "Neelakurinji is blooming right now" message.

- Homepage quick-answer FAQ and its structured-data answer now explicitly state that the 100 km/day and ₹18/km terms apply to 5+ day trips only; shorter trips need a separate quote.

- Thekkady sightseeing route page meta/OG/Twitter/structured description shortened from 194 to 141 characters after the Dec 22 second crawler pass flagged it. The page remains separated by intent from the direct Thekkady taxi transfer page.

- Kerala taxi package: the HTML showed four FAQ questions while FAQPage JSON-LD contained seven (three were not visible). Removed the three schema-only entries and aligned all four JSON-LD answers with the visible FAQ text; clarified the 5+ day rate scope and the separate quote for shorter trips.


## Commercial-intent pass — 2026-12-22
- GSC query/page and GA4 landing-page/conversion data reviewed for 2026-09-19 to 2026-12-19 (GSC) and 2026-11-24 to 2026-12-21 (GA4). High-priority commercial pages: car rental (182 impressions, avg pos 56), Kerala taxi package (125, 71.4), airport transfer (37, 63.2), jeep safari hub (92, 46.4), Kolukkumalai detail (96, 44.9), Thekkady sightseeing route (125, 58.5). Munnar sightseeing has overlapping query matches across its hub and resort-pickup/rates pages; preserve separate intents and strengthen hub role.
- GA4 organic key event `ads_conversion_Contact_1` totalled 6 in the latest 28 complete days vs 46 in the prior 28-day period. Events were recorded on homepage (3), Top Station route (2) and Thekkady sightseeing route (1). Treat as contact events, not confirmed bookings; event count decline requires measurement validation.
- Competitor review: HurryUp Cabs exposes a step-by-step booking flow and multiple trip types; BCabs and Travel Talk publish vehicle-specific fixed fares, capacities, inclusions and luggage details; Kera Cabs provides date-sensitive fare lookup; Munnar Sightseeing Cabs lists route-wise sightseeing options and tariffs. Adopt transparent fare scope, passenger/luggage fit, route inclusions, booking steps and date-specific quote clarity; do not copy their copy, rates or unsupported claims.
- Updated Kerala package, car rental, taxi rates and Tempo Traveller commercial messaging to clarify distinct intents and pricing scope. No unverified price changes made.


## Commercial SEO and competitor quality pass — 2026-12-22

### First-party demand evidence
- Search Console period: 2026-09-19 to 2026-12-19. High-intent page/query gaps include `car rental in munnar` (49 impressions, avg position 68) and `car on rent in munnar` (42, avg position 68.8) on `/munnar-car-rental-with-driver/`; `kerala taxi packages` (85, avg position 73.7) on `/kerala-taxi-package/`; Cochin Airport-to-Munnar taxi/fare variants on `/kochi-airport-to-munnar-taxi/` (positions approx. 69.7–75.3); jeep safari queries (positions approx. 61–73) and Kolukkumalai booking queries (multiple rows with 10–19 impressions, positions approx. 32–58).
- GA4 period: 2026-11-24 to 2026-12-21. Organic Search: 39 sessions, 35 active users, 24 engaged sessions, 6 key events, 0 transactions. Key event `ads_conversion_Contact_1` recorded 6 times (homepage 3, Top Station route 2, Thekkady sightseeing route 1). It is a contact event, not verified bookings; do not treat it as booking revenue.

### Competitor feature comparison
- Travel Talk Cabs publishes a route fare before checkout, vehicle seat and bag fit, fare inclusions/exclusions, flight landing time and a three-step booking path with driver details before pickup. Useful adaptation: clearer quote details and passenger/luggage suitability; do not claim all-in pricing unless the business confirms the exact cost components.
- Kera Cabs offers trip type, pickup/drop, date/time, one-way/round-trip and add-stop inputs, then WhatsApp confirmation; its page also displays reviews and rewards. Useful adaptation: collect the details needed for a reliable route quote and state confirmation/payment steps; no rewards or tracking promises copied.
- BCabs publishes route-specific airport fare matrices, vehicle classes/seating and its point-to-point/return-distance billing conditions. Useful adaptation: visible route and vehicle fare rules, with no copied rates.
- HurryUp Cabs shows a multi-step booking sequence and trip-type choices. Useful adaptation: simplify the customer's booking journey, without copying offer-your-price or payment features not available to Escape Tourisms.
- Munnar Sightseeing Cabs publishes direction-wise itineraries, local time windows, vehicle fares, and clear notes that parking/tolls/entry are extra. Useful adaptation: route-specific fare and inclusion clarity; do not reproduce competitor wording or their prices.

### Actions implemented
- Removed the stale "Neelakurinji is blooming right now" promotion from 12 pages found by repository-wide exact phrase search.
- Corrected `/munnar-taxi-rates/` 5+ day package rates to the owner-approved rate card; made the 5+ day scope explicit in quick answers, the package table and FAQ schema; 1–4 day trips now point to a separate quote.
- Replaced the taxi-rates page's unsupported generic comparison with a checklist to compare trip type, vehicle/group, included distance, extra charges and pickup/route terms.
- Commercial register expanded from 72 to 78 URLs after identifying six missed transactional subpages/packages. The 78-page source-level check found that most pages already have a single H1, substantive body copy, visible FAQ entries and valid JSON-LD; blanket rewrites are not justified.

### Remaining verification
- Full real-device mobile booking tests and Lighthouse/Core Web Vitals remain outstanding.
- Validate GA4 contact event semantics and record actual WhatsApp/call bookings separately.
- Continue page-specific content improvements only where GSC demand, search intent or customer booking friction justifies them.


## GSC refinement and second technical audit — 2026-12-22

### GSC / GA4 evidence
- GSC 2026-09-19 to 2026-12-19: `/door-of-heaven-munnar/` received 1,988 page impressions, 9 clicks, CTR 0.45%, average position 9.9. Its page query rows include "door to heaven munnar" (210 impressions, position 10.4), "door of heaven" (130, position 10.8), and "door of heaven munnar timings" (32, position 7.1). Updated title/description to cover both name variants and intent without asserting an unverified exact entry fee in the snippet.
- `/munnar-car-rental-with-driver/` query rows include "car rental in munnar" (49 impressions, position 68), "car on rent in munnar" (42, position 68.8), and "rent a car in munnar with driver" (42, position 44.7). Updated title, description and opening copy; the page now explicitly says all vehicles are chauffeur-driven and day/local vs multi-day package fares are separate. Do not target self-drive intent as a service we don't provide.
- `/kerala-taxi-package/` query "kerala taxi packages": 85 impressions, avg position 73.7. Existing page metadata and rate correction remain in place.
- GA4 organic landing pages 2026-11-24 to 2026-12-21: 15 rows; no transactions or purchase revenue. `ads_conversion_Contact_1` showed an unusually high 1,384 events on `/munnar-sightseeing/` in the all-channel event report. This is a measurement anomaly requiring manual test; it must not be represented as bookings.

### Seasonal accuracy
- The Neelakurinji page previously asserted a bloom was happening "right now in 2026" and called one site the most active bloom site. Without verified current field evidence, those claims were removed. The page now says flowering is seasonal and current visibility/access should be confirmed before travel. Visible FAQ and FAQPage schema were updated together.

### Technical audit scope
- New domain audit `cde721fa-305c-494f-8fa4-83512be4bb19` completed with 50/50 pages crawled. It stopped at the free page cap; 54 URLs remained uncrawled. The only returned issue was the page-cap warning; no other issue types were reported in the crawled sample.
- Lighthouse requested for 20 samples but 0 completed / 20 failed; no Core Web Vitals or Lighthouse scores can be claimed from this run.
- 50-page sample: all listed pages returned HTTP 200; no missing title or H1 surfaced in the sampled page report; images missing alt were 0 in sampled rows. This is not a full-site pass because 54 URLs were not crawled.

### Remaining verification
- Test GA4 contact event firing in a real browser and confirm Ads import semantics before counting enquiries.
- Re-run technical audit in batches/subfolders to cover remaining 54 URLs; obtain Lighthouse data with a working renderer.
- Real Android device booking form and WhatsApp end-to-end QA remain outstanding.


## Final technical coverage update — 2026-12-22

- Sitemap contains 103 URLs. Completed the 50-page domain crawl, then audited the remaining sitemap URLs through focused single-page/subfolder crawls. All targeted crawl jobs completed. The `/munnar-sightseeing/` (6 pages) and `/jeep-safari/` (3 pages) subfolder audits returned no issue rows.
- Findings in the targeted pages were metadata length notices only (title/meta description too long). Shortened affected metadata, including the final Tempo Traveller description trim. The root crawl itself stopped at its 50-page provider cap, so coverage was completed with focused crawls rather than one large crawl.
- Live source inspection found malformed markup in the Kerala package table on `/munnar-taxi-rates/`: the caption was not closed, the header was missing, and old rows remained after the Urbania row. Fixed the caption, restored the Vehicle/Seats/Per day header, and removed legacy rows. The seven 5+ day package rows now match the confirmed rates: Etios ₹2,500; Ertiga ₹2,700; Jeep ₹2,700; Innova ₹2,800; Innova Crysta ₹3,000; Traveller ₹4,000; Urbania ₹5,000.
- Lighthouse was requested on the root audit but 0/20 samples completed. No Core Web Vitals or Lighthouse scores are available.
- GA4 Admin measurement health: one web stream, two key events (`purchase`, `ads_conversion_Contact_1`), zero reported configuration issues. Organic Search (2026-11-24 to 2026-12-21): 39 sessions, 35 active users, 24 engaged sessions, 6 key events, 0 transactions. Contact event counts are not booking counts. All-channel event report has many contact events attributed to the Munnar Sightseeing landing page; validate against real WhatsApp/call enquiries before treating this as a KPI.
- Android booking form and WhatsApp end-to-end testing remain outstanding. Source and crawler checks cannot verify the real handset interaction or whether an enquiry was received by the business.
