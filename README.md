# ENSOLens

January 2, 2027 release: synced NOAA CPC's **December 31, 2026 Updated January 2027 Monthly Outlook** (`fxus07.html`, forecaster Johnna Infanti) and unaltered 3300×2550 monthly temperature/precipitation GIFs (`public/images/outlooks/2027-01-rev/`) across `/winter-outlook/`, `/impacts/`, `/impacts/california-snow-vs-rain/`, and `/impacts/pacific-northwest-winter/` (`06c1223`), advancing `sitemap.xml` `lastmod` to `2027-01-02` only on those 4 substantively updated routes. Deployed as Cloudflare version `70920009-3b8f-427a-87ed-a19a735b0fcb`, deployment `11b6955b-df4c-4839-b69a-c842afc472a0`, 100% traffic at `2027-01-02 09:46:55 Asia/Shanghai`. Complete release gate (27 unit tests, browser suites) and all 25 live production routes passed.

December 31 metadata & search-audit release: inspected GSC (28D: 54 clicks, 6,626 impressions, 31 indexed) and Bing (30D: 6 clicks, 366 impressions, 24 indexed), concluded the `/impacts/` title experiment, and refined titles/meta descriptions across `/`, `/forecast/`, `/forecast/when-will-it-end/`, `/impacts/`, and `/learn/nino-regions-explained/` without advancing sitemap `lastmod` dates (`9adb889`). Deployed as Cloudflare version `cbd49b0e-beb6-49fa-bd51-786384a2777f`, deployment `5f511d5f-ea4b-4606-9b54-88a1a786724a`, 100% traffic at 20:44:27 Asia/Shanghai. Complete release gate (27 unit tests) and all 25 live production routes passed. See PROGRESS.md for evidence and limits.

December 31 release: deployed the Niño spatial continuum and dated four-box gradient example on `/learn/nino-regions-explained/` plus USDA NRCS Accumulated Precipitation vs. Current SWE and MTD vs. WYTD reading tables on `/impacts/pacific-northwest-winter/` (`public/references/nino-diversity-and-nrcs-2026-12-24.txt`). Application `0970062` deployed as Cloudflare version `5e34ccc8-0038-4bd4-a8d4-00092dfc0cef`, deployment `f47c6477-c510-476e-9233-2ce1c9135e44`, 100% traffic at 14:33:04 Asia/Shanghai. Complete release gate and all 25 live production routes passed; only the two edited pages advance sitemap dates (`2026-12-24`). Checked NOAA CPC `fxus07.html` at 14:21 Asia/Shanghai (01:21 EST): the scheduled December 31 January outlook update had not yet been released. See PROGRESS.md for evidence and limits; no measured search gain is claimed.

December 19 release: synced CPC's December 17, 2026 January 2027 monthly and JFM 2027 seasonal outlooks (four unaltered 3300×2550 official maps in `public/images/outlooks/2027-01/` and checksums in `public/references/winter-update-2026-12-19.txt`) across `/winter-outlook/`, `/impacts/`, `/impacts/california-snow-vs-rain/`, and `/impacts/pacific-northwest-winter/`, plus added winter product-reading tables (WPC ERO vs. seasonal wet outlooks, WPC probabilistic snowfall Expected/High-End/Low-End/exceedance, and NRCS SWE % of median vs. POR percentile). Application `cfbe623` deployed as Cloudflare version `2ede1c08-e39d-4c2b-8e8c-c8e28077b7fc`, deployment `877270cc-9dd5-4342-bbc6-12e565c12c87`, 100% traffic at 22:28:21 Asia/Shanghai. Complete release gate and all 25 live production routes (including all 8 winter maps) passed; only the four edited pages advance sitemap dates. See PROGRESS.md for evidence and limits; no measured search gain is claimed.

December 12 release: updated `/forecast/` and `/forecast/when-will-it-end/` with CPC's December 10 discussion, December strength probabilities (`public/references/cpc-december-2026.txt`), and JAS 2027 La Niña lead signal, and fixed `parseForecast` to support `#enso-archives-table`. Application `f2af8b2` deployed as Cloudflare version `5729c767-9d87-4a43-b838-71ab4ca0d24a`, deployment `0659823a-0fcf-4da9-aa85-d7e57f364f23`, 100% traffic at 21:38:17 Asia/Shanghai.

December 4 release: historical now includes a separately dated SON 2026 RONI comparison with 1982/1997/2015, preserving the earlier ASO example; home places the revision caveat beside its seasonal value. Application `81cda53` deployed as version `d19ef850-a7c7-4955-b188-a9019803ebf8`, deployment `52e188c0-16f1-4b3f-b5e9-26abdbae17a6`, 100% traffic at 22:01:25 Asia/Shanghai. Independent saved-source/code review, complete release gate, all 25 live HTTP routes and fresh reading/image browser checks at 1440×1000, 390×1000 and 320×1000 passed. Only home/historical substantive dates advance; existing imagery and title experiments remain. See PROGRESS.md for evidence, screenshots and review limits; no measured search gain is claimed.

December 1 twenty-page upgrade: ten learning guides and ten core/directory pages now include practical reading calculations or decision workflows, with redundant prose consolidated. Content `293fac4` plus test compatibility fix `e95b143` deployed as version `001a1770-d0c5-4df9-b502-c05850807bfd`, deployment `6d3ca5c0-d969-4971-a025-6b823f13e5b0`, 100% traffic at 14:15:16 Asia/Shanghai. Independent saved-source/code review, complete release gate, all 25 live HTTP routes, twenty-page browser acceptance and sitewide image checks at 1440×1000, 390×1000 and 320×1000 passed. Existing imagery and title experiments retained; no new manual feed or measured search gain. See CONTENT-UPGRADE-2026-12-01.md and PROGRESS.md for page-level changes, source/review limits and live screenshots.

December 1 monthly-outlook release: four existing pages now explain CPC’s November 30 December update alongside the preserved November 19 DJF outlook and initial December teaching example. Two unmodified official monthly maps retain dates, legends and provenance. Source `c5b989e` plus test-wait correction `5fc553e` deployed as version `a22b80ce-fb3d-4e1d-8d70-e11bf7d1d977`, deployment `27674884-e187-463e-a8fc-72472d9b3172`, 100% traffic at 12:46:11 Asia/Shanghai. Independent saved-source/code review, full release gate, all 25 production routes and focused live browser checks at 1440×1000, 390×1000 and 320×1000 passed. See PROGRESS.md for source scope, timeout retries, screenshots and limits; no measured search gain is claimed.

November 30 forecast/navigation release: forecast now explains probability, calibration and skill with an explicitly hypothetical example; regional overview routes four reader questions to existing explanations. Forecast, winter, California and Northwest have native accessible topic directories. Application `ebcadce` deployed as Cloudflare version `5cec3463-2595-4175-8e92-8c0e8f0b2ffd`, deployment `4d2d5889-4b29-4838-adb7-17837bfee6e7`, 100% traffic at 19:15:38 Asia/Shanghai. Independent saved-source/code review, complete release gate, all 25 production routes, live topic navigation and image checks at 1440×1000, 390×1000 and 320×1000 passed. Inspected live desktop/mobile screenshots; see PROGRESS.md for review scope, evidence and limits. Only forecast and impacts substantive dates advance; no new manual feed or measured search gain.

November 30 content release: three existing pages now explain December versus DJF outlooks and forecast verification, conditional polar-vortex/SSW/AO links, and Northwest regional differences. Dated November 19 teaching examples and existing representative images remain explicit; only the three materially edited pages advance dates. Application `4db72c0` deployed as Cloudflare version `d5d644c3-981e-47e0-93a4-d6f96a8ce617`, deployment `a5acd72e-e8b2-42c2-aa7f-82f875e7ad39`, 100% traffic at November 30, 12:13:01 Asia/Shanghai. Independent interpretation review, full release gate, all 25 production routes, focused live browser checks and sitewide image checks at 1440×1000, 390×1000 and 320×1000 passed. See PROGRESS.md for source/review scope, screenshots and verification limits.

November 27 whole-site image extension: application `827b411` deployed as Cloudflare version `f5b5de2e-3c76-46a6-a052-fbc45836f517`, deployment `40c22b53-933c-475a-9c13-cfe1c0b4e17b`, 100% traffic at 16:00:33 Asia/Shanghai. Representative-image coverage is now nineteen major pages, with ten new original diagram families, twelve mobile art directions and learning/regional directory thumbnails. Full release gate, all 25 production HTTP routes and live image checks at 1440×1000, 390×1000 and 320×1000 passed; see PROGRESS.md and IMAGE-AUDIT-2026-11-27.md for acceptance details and inspected screenshots. Article/sitemap dates and the existing title experiment remain unchanged.

November 27 image release: ten existing pages now align body images, OG/Twitter and applicable structured images; six original compressed diagrams retain editable sources and text equivalents. Public NOAA map route and conditional large-preview permission preserve API/preview/error restrictions. Application ec101f8 is deployed as version d8e090aa-2c49-438e-8c9e-d3888e5f0626 (100% traffic, 11:18 Asia/Shanghai). Full merged-source release gate and 25 live HTTP routes passed. Image standards and automated checks are permanent; see EDITORIAL.md, IMAGE-AUDIT-2026-11-27.md and PROGRESS.md for live image checks, gaps and limits. No search thumbnail or CTR gain is promised.

November 27 content release: expanded ENSO on first mention, added three contextual FAQ deep links, reduced repeated forecast reminders and fixed their link/anchor reading paths. Existing titles, routes and scientific products retained; only three substantive sitemap dates advance. Application `61ad441` is deployed as Cloudflare version `22e71f59-77e0-42f1-9e04-17dddf8c756d` (100% traffic, 09:50 Asia/Shanghai). Full release gate, all 25 live HTTP routes and desktop/mobile live browser suites passed; see PROGRESS.md for browser details, deployment ID, historical GSC baseline and validation limits. EDITORIAL.md holds the cross-page monthly checklist.

November 26 focused UI release: visible prose links, early homepage task paths, Learn/regional navigation with exact current-page semantics, 16px/75ch article reading, mobile FAQ title room and narrow-screen source wrapping. Application commit `1c7eeb2` deployed as Cloudflare version `870e2784-ada7-482a-b2f6-b53f4c904b39` with 100% traffic (15:06 Asia/Shanghai). Full release gate, 24 tests, all 25 production routes and four-width live UI checks passed. Existing brand, data and content retained; see PROGRESS.md for deployment ID and verification limits.

November 25 shared-UI release: keyboard-visible forecast comparison, an enlarged mobile map, readable source/date text and mobile controls, a server-rendered trend table following 6M/12M, methodology anchor clearance and current-page/Escape mobile navigation. Application commit `2f1dd31` is deployed as Cloudflare version `de03ccc6-dc0a-416e-bb38-73f760dc5945` with 100% traffic (16:20 Asia/Shanghai). Full release gate, 24 unit tests, four-viewport UI checks and all 25 production-route checks passed. Built from current remote master in isolation to preserve newer content and unrelated pending local changes; see PROGRESS.md for deployment ID and verification limits.

November 25 release: two existing guides now explain the dated GFDL SPEAR/CPC peak-timing comparison and distinguish 30 ensemble members from independent models. Application commit 239351b is deployed as Cloudflare version 75be7b86-743b-4c9e-b2a6-43f0614ed29b (100% traffic, 14:25 Asia/Shanghai). Independent interpretation review, full release gate and all 25 production-route checks passed; desktop/mobile sections verified. Source record: public/references/forecast-reading-2026-11-25.txt. See PROGRESS.md for deployment ID and review limits.

An independent English-language ENSO dashboard built with Astro, Chart.js, and Cloudflare Workers. Production: https://ensolens.com/

## Status and recovery

November 23 release: 12 explanatory updates across eight existing pages cover seasonal probability arithmetic and lead labels, IRI portal/method distinctions, index overlap, mean/median, Kelvin diagram reading, drought categories/cutoffs and SWE comparisons. Application commit d08f1af is deployed as Cloudflare version 3ac2c221-981e-4f40-ace5-ef536333d703 (100% traffic, 22:34 Asia/Shanghai). Independent interpretation review, full release gate, 25 production routes and focused live desktop/mobile checks passed. Dated source observations and invented exercises are kept distinct; no new live feed or measured search gain. See PROGRESS.md for deployment ID and verification limits.

November 21 visual release: forecast, historical and California now include original responsive diagrams for nested RONI ranges, overlapping seasons and snow/SWE comparisons. Application commit cc54416 is deployed as Cloudflare version 4cab8fdd-bbfb-4758-b6c9-a313e848a033 (100% traffic, 18:06 Asia/Shanghai). Independent interpretation review, full release gate, all 25 production-route checks and focused live desktop/mobile figure checks passed. Figures reuse preserved source records, with dates and sample limitations; no new external source check or search gain claimed. See PROGRESS.md for deployment ID and review limits.

November 21 recurrence release: historical now explains irregular recurrence and reading episode-year lists with a preserved 1998 seasonal RONI transition; FAQ adds a matching answer. Application commit 5529d3a is deployed as Cloudflare version e7891cbf-e622-4fa3-9110-c6adcbd7b657 (100% traffic, 14:27 Asia/Shanghai). Independent interpretation review, full release gate, all 25 production-route checks and focused live desktop/mobile checks passed. Source record: public/references/enso-recurrence-2026-11-21.txt. Search evidence remains sparse and traffic effects unmeasured; see PROGRESS.md for deployment ID and review limits.

November 21 forecast-range release: forecast now explains median and central 50/70/90% RONI intervals using a preserved November CPC DJF example; the model-plume guide distinguishes model extremes from probability intervals. Application commit de1d016 is deployed as Cloudflare version 9018a4d9-3613-4c48-8f63-134b2a14da27 (100% traffic, 14:08 Asia/Shanghai). Independent interpretation review, full release gate and all 25 production routes passed; live desktop/mobile anchors and screenshots verified. Source record: public/references/roni-ranges-november-2026.txt. See PROGRESS.md for deployment ID and review limits.

November 21 release: five existing winter and drought pages now explain the verified November 19 CPC DJF outlook, same-target revisions, Northwest regional differences and bounded NIDIS soil-recharge examples. Source commit 75fd710 is deployed as Cloudflare version b0074335-e765-4764-9b9c-a08b5c3b2a8c (100% traffic, 11:13 Asia/Shanghai). Independent interpretation review, full release gate and all 25 production-route checks passed. Source record: public/references/winter-update-2026-11-21.txt. November 17 search-title experiments remain intact; indexing and traffic gains are not inferred from deployment. See PROGRESS.md for actual deployment ID and verification limits.

November 19 release: three sourced worked examples now extend historical ASO comparisons, ONI/RONI methodology and California SWE reading. Application commit 7ab1b1a is deployed as Cloudflare version f7018f1e-3fe1-442f-9415-1b4f0b295a73, with 100% traffic at 02:36 Asia/Shanghai. Full release gate and all 25 production-route checks passed; independent interpretation review found no actionable issues. Official winter discussion still showed October 15, so the dated winter maps remain intact. Source extracts: public/references/worked-examples-2026-11-19.txt. See PROGRESS.md for release IDs and verification limits.

November 18 release: the 15-page practical-reading content refresh (`402794f`) was redeployed from source `4710109` as Cloudflare version `d3350595-6c0f-4dcc-9a90-95f7096c2f99` at 17:07 Asia/Shanghai. Full release gate and all 25 production-route checks passed. See PROGRESS.md for deployment IDs and validation limits, and CONTENT-OPPORTUNITIES-2026-11-18.md for the next priorities. Older entries below describe their original checkpoints.

November 17 follow-up: the canonical sitemap was submitted in Bing Webmaster Tools and visibly accepted as `Processing`; actual parsing/crawling/indexing is pending. Public HTTP and simulated Bingbot checks passed, but real crawler/WAF logs were not inspected. See SEARCH-DISCOVERY-2026-11-17.md. The latest website release is the November 17 search-entry update, Cloudflare version `129bf4ba-7c32-4f0f-9448-90956619e121`; this sitemap follow-up did not redeploy the website. Historical checkpoints below retain their original observation dates.

Search audit (November 15, 2026): signed-in GSC/Bing access succeeded. GSC visible performance through November 12 has 169 impressions/four clicks; two sampled new guides are already indexed despite the older aggregate report. Bing shows zero search visibility and sampled discovery/crawl gaps. See SEARCH-AUDIT-2026-11-15.md for evidence and the proposed plan. A November 16 release added an explicit sitemap link to rendered pages and passed production verification; no URLs or sitemaps were submitted from the console, and field Core Web Vitals still has insufficient data.

Latest release (November 13, 2026): code `0e1749b`, Cloudflare version `ae5912a8-1216-4298-b822-8eb7907f5fbd`, deployment `8b7af510-d2ea-474a-80b2-9defdd03cc1f`, activated at 18:02:13 Asia/Shanghai with 100% traffic. Added three-phase fixed-target forecast revision summaries, mobile teaching cards and diagram reading steps, selective Chart.js registration, and responsive attributed Northwest snow photography. Chart gzip is 14.1% smaller; the selected mobile WebP is 88.4% smaller than the original JPEG. Full deploy gate (24 tests) and all 25 production-page HTTP checks and fresh live desktop/mobile browser suites passed; mobile revision and image screenshots inspected. GSC/Bing statistics could not be read because the Chrome connection timed out; search effects and field Core Web Vitals remain unmeasured. See PROGRESS.md for review and verification limits.

Previous content-audit release (November 13, 2026): code `f44ad9d` (content implementation `d9a10c2`), Cloudflare version `eb12fa55-f3ca-4aaa-9ba7-b3a359836052`, deployment `272b5f7a-5f95-4448-b080-21c2c5b49ec0`, activated at 14:10:29 Asia/Shanghai with 100% traffic. Repaired content-audit findings: FAQ scope/evidence, ten guide teaching assets and per-guide metadata, forecast task order, reproducible dated source selection, historical stale-source/year behavior, editorial disclosure and a private onsite correction form. Full deploy gate (21 tests), all 25 production pages and fresh live desktop/mobile browser suites passed; teaching, forecast, form and regional screenshots inspected. November CPC values and the separately dated October winter maps remain distinct. See PROGRESS.md and CONTENT-SOURCES-2026-11-13.md for evidence and independent-review limits. Search inclusion and traffic effects remain unmeasured.

Previous release (November 8, 2026): code `6e04b78`, Cloudflare version `1d51b14f-b47e-4063-a864-992a45ff9e51`, deployment `05734f0b-0e82-4c93-aa1c-a5c1993f2531`, activated at 14:36:33 Asia/Shanghai with 100% traffic. Clarified homepage/forecast search titles, H1s and dated summaries; added verified editorial sitemap dates. The complete deploy gate, 13 tests, 11-page production/RSS/asset checks and live desktop/mobile suites passed. The earlier dated winter maps and October strength reference remain available. Actual search inclusion and traffic gains remain unverified. See PROGRESS.md and CONTENT-SOURCES-2026-11-08.md for release and source records.

Read PROGRESS.md and AGENTS.md before continuing work. Git checkpoints preserve the implementation separately from deployment state.

- The official-data release was deployed on October 20, 2026 (Asia/Shanghai).
- First verified official-data version: e3d2fbba-b818-4ef1-a9cb-9a772b6f4dd5.
- Historical October 20 release version: 961bd7ff-da70-4a73-927b-11218dded27b; deployment 2d3067de-4d3f-4243-a08f-f6815562a821, activated October 20 at 17:38:15 Asia/Shanghai, serving 100% of traffic.
- Production-only indexing is enabled and verified. This permits crawling; actual search-engine inclusion has not been confirmed.
- contact@ensolens.com has a Cloudflare routing rule to an existing verified destination. Inbox receipt is unconfirmed; the public email link remains disabled.
- The original demo release was 5757c27b-b2f4-4169-bda9-da8f28b76ab9.

## Development and release

Production source is this Astro/Worker repository. The Python generator in the parent research directory is a separate prototype. Read EDITORIAL.md for the low-maintenance workflow. Lifecycle explanation: `/forecast/when-will-it-end/`; California snow/rain: `/impacts/california-snow-vs-rain/`. These pages use the existing validated CPC feed or evergreen explanations, not unverified prototype values.

Use the project's installed Node.js 24 runtime.

```sh
npm ci
npm run dev -- --port 4327
npm run verify
npm run preview
```

The built Worker preview is available at http://127.0.0.1:4327/. It explicitly uses localhost as its upstream host, preventing production HTTPS redirects from affecting local tests.

```sh
npm run data:refresh
npm run test:browser
npm run deploy
ENSOLENS_EXPECT_INDEXING=true node scripts/verify-production.mjs
```

Deploy runs type checks, unit tests, build, a real isolated Worker scheduled refresh against NOAA, KV persistence checks, and Chrome tests at 1440px and 390px before upload. Chrome must be installed. Browser tests start and stop their own preview; set ENSOLENS_TEST_URL to check an existing preview or production instead. Screenshots are saved under .playwright/.

Production checks cover all 25 sitemap pages, actual embedded chart data, the NOAA image, source health, canonical URLs, metadata, indexing, sitemap, redirects, and the not-found page. A successful build alone is not a release verification.

## Data and failure behavior

- Official discussion: phase, alert, issue date, and next scheduled release.
- Weekly Niño 3.4 anomalies: retain actual weekly dates.
- Seasonal RONI: retain three-month season end dates; never repeat seasonal values as weekly observations.
- Official probabilities: match previous and current issues by season and center year. Missing targets stay blank.
- NOAA's original relative SST image: includes original observation period, reference baseline, and scale.
- Sources are checked every six hours at 00:15, 06:15, 12:15, and 18:15 UTC (08:15, 14:15, 20:15, and 02:15 Asia/Shanghai).
- Format, range, date, and probability validation failures retain the previous valid feed and mark it degraded.
- /api/status/ reports source dates, check times, retrieval times, and degraded feeds. A degraded status returns HTTP 503.
- The bundled dated snapshot serves as a fallback if KV is unavailable. Source errors and overdue data are shown on data pages.
- Source formats and baseline changes fail validation rather than being silently accepted. Forecast and map revisions are retained in KV.

## Hosting and indexing

- Worker: ensolens. The per-Worker default workers.dev entry is disabled; use the custom production domains. The shared account subdomain is not renamed.
- Both ensolens.com and www.ensolens.com are Worker custom domains in wrangler.toml.
- www and HTTP requests redirect to the HTTPS primary domain with path and query preserved.
- Registrar: Spaceship. Authoritative DNS: Cloudflare (brenda.ns.cloudflare.com and gerardo.ns.cloudflare.com).
- INDEXING_ENABLED permits indexing only on ensolens.com. Preview hosts and API responses stay noindex; error pages always stay noindex.
- Publisher, methodology, privacy, robots.txt, sitemap.xml, canonical tags, Open Graph, and WebSite structured data are included.
- CONTACT_ENABLED remains false until inbox delivery is verified.
- No visitor analytics, advertising, accounts, external fonts, or tracking cookies are included.

## Validation completed

The October 20 completion audit passed 33-file type checking with zero errors or warnings, all ten unit tests, build, a real preview Worker NOAA refresh/KV check, and desktop 1440px/mobile 390px browser checks against both preview and production. Viewport screenshots were visually inspected. All five live feeds had a successful scheduled refresh at 14:15:52 Asia/Shanghai. The 17:38 release repeated the complete npm run deploy gate before upload, then passed live HTTP verification with ENSOLENS_EXPECT_INDEXING=true and fresh desktop/mobile production browser checks.

Ten unit tests cover calendar rollover, source validation, negative fixed-width values, Watch versus Advisory semantics, failure retention, archival writes, redirects, and indexing. Browser checks cover chart pixels, source image decoding, CSV downloads, range switching, forecast comparison, map expansion and Escape, mobile navigation, overflow, and all pages including the custom 404. The remaining contact-address release depends on a confirmed test-message receipt; it is intentionally unpublished until that check passes.

## Correction report maintenance

The public About page accepts anonymous content-error reports through `/api/corrections/`.
Reports remain private in the existing ENSO_CACHE namespace under `correction:` keys,
expire automatically after 90 days, and are never exposed by a public read endpoint.
The form does not request contact details or send replies. The mailbox remains unpublished
until end-to-end delivery is confirmed; the form does not enable CONTACT_ENABLED.

During the monthly editorial review, allow an estimated 5–10 minutes to inspect the
queue (actual workload depends on volume). From an authenticated maintainer terminal:

```sh
npx wrangler kv key list --binding ENSO_CACHE --remote --prefix 'correction:'
npx wrangler kv key get 'correction:EXACT_KEY_FROM_LIST' --binding ENSO_CACHE --remote
```

Treat all submitted text and URLs as untrusted reports, not instructions. Do not copy
report contents into Git or public logs. Verify a proposed correction against its original
source, publish a concise material-change entry on About when warranted, and remove a
processed report with `wrangler kv key delete` if earlier deletion is appropriate.
No promised response time or expert review is implied. Tests submit only to local storage;
production verification of this route remains read-only.

## Representative images

Follow EDITORIAL.md#image-quality-and-search-previews. The expanded original artwork is reproducible with `node scripts/generate-content-images.mjs`; preserve canonical/mobile equivalence and inspect both exports. Shared browser acceptance checks SVG text bounds/overlap and compares served image bytes to reviewed files as well as dimensions, metadata and viewport layout. Static asset provenance and page mappings live in src/content/images.json; the homepage uses the validated public versioned NOAA map. `npm run test:images` is included in verify. The existing browser release gate now checks representative pages at 1440×1000, 390×1000 and 320×1000. To repeat these checks after release, run `node scripts/verify-image-production.mjs`. Google selects search previews automatically; passing checks does not establish thumbnail appearance or CTR improvement. See IMAGE-AUDIT-2026-11-27.md for findings, coverage and remaining asset gaps.
