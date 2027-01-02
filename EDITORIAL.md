# Editorial maintenance

ENSOLens answers recurring ENSO questions using dated official observations and probabilities. Monthly maintenance budget: 6–10 hours. Focus on the dashboard, lifecycle explanation and one regional use case before adding more pages.

## Brand boundary

Present ENSOLens as its own independent project. Do not add cross-site promotion, shared-operator statements or links to other operator-owned sites. Scientific hurricane context may remain with official NOAA/NHC citations; it is not a primary navigation item. Use the existing California and lifecycle guides for homepage routing. Keep this Worker's default workers.dev entry and preview URLs disabled without renaming the account-wide subdomain or affecting other Workers. Public repository history and third-party archives are not erased by a website release.

## Weekly review (target: 20 minutes)

1. Check `/api/status/` and the official weekly file. Distinguish the center week, source release and retrieval dates. An upstream failure is not unchanged conditions.
2. Compare the latest two observations in the same dataset and inspect recent revisions. Do not infer subsurface waves from surface values alone.
3. Review the lifecycle page and source health. Publish a separate briefing only when there is material new information; no obligation to generate weekly near-duplicates.

If a briefing is justified, use three sections:

- Headline move: observation date, anomaly, weekly change, baseline and cited source.
- Spatial nuance: regional differences supported by data. Do not invent regional observations from the Niño 3.4-only runtime feed.
- One reader question: explain one concept, separate observations from forecasts, cite the relevant source.

Freeze the issue's observations and check date in any archival article. Do not render an old issue using current live values. Do not inherit another publisher's issue numbers.

## Monthly review

The winter page now preserves CPC's December 31, 2026 updated monthly outlook for January 2027 (`public/images/outlooks/2027-01-rev/` and `public/references/january-update-2027-01-02.txt`) alongside the December 17, 2026 seasonal outlook for JFM 2027 (`public/images/outlooks/2027-01/` and `public/references/winter-update-2026-12-19.txt`) and the retained November 19 DJF and November 30 December maps for continuity; the forecast strength explainer preserves the December 2026 CPC strength issue, checked December 12, 2026 (`public/references/cpc-december-2026.txt`). The forecast page also preserves a November 2026 RONI percentile-range worked example, checked November 21, in `public/references/roni-ranges-november-2026.txt` with a December median cross-reference. These are explicitly manual dated references, separate from the live phase-probability feed. At monthly review, check both products separately and update their dates, targets, text and archived assets together. Do not relabel a rolling map as the saved issue. Allow about 20–30 minutes for this review within the monthly budget.

The December 1 update preserves the November 30 monthly December outlook separately from the November 19 DJF maps and initial December teaching example. Original monthly maps and extracts are recorded in `public/references/december-update-2026-12-01.txt`. At monthly review, verify the updated opening discussion separately from any retained mid-month text; update issue, target, maps, captions and regional links together. Do not turn this archival comparison into a daily feed or subtract category probabilities to derive January–February.

The November 30 winter-reading additions preserve the November 19 December/DJF comparison and conditional SSW/AO/NAO discussion in `public/references/winter-reading-2026-11-30.txt`. These are archival teaching examples. Keep their issue, target and forecast-versus-observation distinction when revising them; they create no daily monthly-outlook feed.

Review the latest CPC discussion and probabilities separately. The live lifecycle table follows the dashboard's validated CPC feed. Qualify the spring predictability barrier, distinguish peak/phase/impacts, and do not extend forecasts beyond their target horizon. If adding IRI, store it as a separate dated product with verified methodology and matching targets, not as a continuation of the CPC series.

The California guide’s DWR DLYSWEQ table is a frozen report-reading example (report headed November 13, 2026; checked November 27), not a daily conditions feed. Preserve report date, retrieval date, station coverage and unresolved reference fields together. A directory’s “Latest” label or archive selector is not proof of a new report. If replacing this example, verify the actual report header and reference definitions and update the saved extract and visible example together; no daily manual refresh is required.

California guidance remains evergreen unless a dated regional source supports a current claim. Snowfall, heating demand and hurricane attribution require their own evidence. No prewritten claim that ENSO must have suppressed a hurricane season.

## Cross-page synchronization checklist

Before a monthly update, record each product's actual publication/issue date, initialization date if relevant, target period, index/baseline and source URL. A scheduled release is a check trigger, not evidence of publication. Next planned checks from the currently preserved schedules: CPC ENSO January 14, 2027; next monthly outlook (February 2027) and next seasonal outlook January 21, 2027. Verify actual publication and the current schedule before changing content.

| Changed product | Pages or sections to check | Keep synchronized |
|---|---|---|
| CPC discussion and phase probabilities | Home; forecast current table/revisions; lifecycle first answer, synopsis and table; neutral guide's current-reading links | Each product's issue/observation dates, three-state probabilities, same target season/year and source-health notice. Do not overwrite a dated November commentary with live values. |
| Strength probabilities and RONI percentile outlook | Forecast strength table, thresholds, percentile worked example and November commentary; any FAQ reference naming the issue | Decide explicitly whether to retain an archival example or replace it. For replacement, update numbers, captions, source extract and associated diagram together. Phase, strength and percentile products are distinct. |
| Regional seasonal discussion/maps | Winter page; impacts seasonal summary; California and Northwest dated paragraphs/cards | Saved original maps, issue date, target season, legend/baseline, regional wording, alt text and captions. Compare the same winter across issues. ENSO live values do not refresh these manual products. |
| A cited experimental/model outlook | Lifecycle dated comparison; model-plume guide and its evidence mapping | Preserve publication, initialization and horizon; experimental versus operational scope and members versus models. A later article is not automatically a CPC revision. |
| Index revisions or methodology | Historical fixed-season examples; methodology; FAQ/index guide where applicable | Same series/version/baseline/window, observed revision versus forecast revision, preserved data vintage. Keep valid archival examples dated rather than silently replacing their numbers. |
| Source correction or broken official route | The affected explanation and its incoming references | Verify the original claim, repair only supported text/links, and record a material correction when warranted. |

After editing, check visible text, tables, teaching diagrams, original assets, reference extracts, links/anchors, structured data and known sitemap modification dates as applicable. Only changed pages receive substantive editorial dates. Run the existing release gate and production verifier; record Git, actual deployment IDs and local versus live validation separately in PROGRESS.md.

## Search evidence and update triggers

The forecast reliability section uses a hypothetical 70% example, not a measured CPC success rate. Its November 30, 2026 source record distinguishes regional temperature/precipitation verification from ENSO phase verification. Do not add an accuracy percentage without a matching dataset, target/lead, index definition, sample and reference. The question-based regional links and native long-page directories introduce no new manual feed or recurring publishing duty; review their destinations when the linked sections change.

Use the dated November 26 GSC baseline in PROGRESS.md; it is a historical measurement, not November 27 traffic. Retain the November 17 impacts/neutral title-description experiment until the planned December 1–15 review window supplies useful comparable evidence. Use the same property, search type, date windows and filters, then inspect page/query and country/device differences where available. Small samples and anonymized queries limit inference; missing metrics stay missing. No arbitrary impression threshold guarantees a useful conclusion.

Do not manufacture a weekly article when sources or interpretation have not materially changed. Keep source/health review in the existing weekly 20-minute allowance and product checks in the existing monthly review; use additional editing time only for supported changes. A routine read without substantive edits does not advance lastmod. Revisit evergreen methods when official definitions change, a source fails, a reproducible correction arrives or a recurring real reader question reveals a gap.

Google's documentation update log, checked November 26, 2026, states FAQ rich results stopped appearing May 7, 2026 (May 8 entry): https://developers.google.com/search/updates?hl=en . Maintain useful visible FAQs and matching markup; do not promise Google FAQ dropdown results or expand content to obtain them. Recheck current search documentation before future structured-data proposals.

## Search quality and anti-spam boundaries

Avoid practices targeted by Google Search spam policies (scaled content abuse, scraping without added value, doorway abuse, misleading functionality, and schema mismatches):

- **No scaled or template-swapped pages**: Do not generate city, state, or per-year archive URLs by swapping place names or dates into a shared template.
- **Consolidate before creating new URLs**: Fold recurring long-tail questions into existing hub pages unless a new topic requires distinct data views or tools.
- **Add utility beyond official source text**: Never publish pages that merely mirror NOAA/CPC prose or a bare table. Pair official numbers with comparison logic, interactive controls, CSV exports, or explicit methodology boundaries.
- **Match titles, tools, and schema to visible reality**: Titles, meta descriptions, and JSON-LD structured data must reflect actual visible content and working controls. Do not use hidden SEO text blocks or overclaim deterministic local weather predictions.
- **Prune or merge thin pages**: If GSC or review identifies thin or near-duplicate URLs, consolidate and remove them rather than rewriting titles repeatedly during algorithm updates.

## Release

When a page's main content changes meaningfully, update its known editorial date in `src/pages/sitemap.xml.ts`. Omit dates without a verified record. A deploy, review without changes or successful source check is not a content modification; do not reset every URL to today's date.

Use `npm run deploy` and then `ENSOLENS_EXPECT_INDEXING=true node scripts/verify-production.mjs`. Record Git and actual deployment IDs separately in PROGRESS.md. FAQ structured data must match visible answers. FAQ rich-result eligibility and actual search inclusion are not promised.

The Python site in the parent research folder is an independent prototype, not the production source. Do not deploy its `public/` over ENSOLens or copy its fixed historical rankings into the validated data feed.

## Image quality and search previews

Images must earn their place by helping the reader understand the answer. Start with the direct answer and key decision; place a diagram beside its explanation, not as a large obstacle before it. Prefer real screenshots of the actual operation, original explanatory diagrams or verified primary-source material. Reuse a relevant image when appropriate; there is no unique-image quota. Never use keyword posters, unrelated stock art, fabricated interfaces, game screenshots, test results or reward/payment screens. When a useful asset is unavailable, record the gap and replacement plan in the current image audit; publish useful text without an unrelated fallback.

Record each representative static asset in `src/content/images.json`: stable public URL, actual pixel width/height, concise factual alt, visible credit, source URL and specific rights basis. Government hosting alone is not proof that every third-party image is free to reuse: inspect the individual credit/restrictions. Original diagrams must retain editable source and distinguish hypothetical examples from observations; official maps must preserve issue, target period, baseline and legend. Preserve photo attribution and state when a location photo is not current conditions. No purchases are authorized by this workflow. The homepage map reuses the existing validated NOAA feed through `/images/ocean-map.gif?version=…`; derive its dimensions from the GIF bytes, retain its source/issue caption and existing last-valid-data behavior.

Use standard `img` with real width/height and meaningful alt describing the relevant visual, not a keyword list. Keep substantive facts in accessible text as well as in the image. Use `figure`/`figcaption` where appropriate for credit, explanation and limitations; a nearby visible source caption is acceptable for the dashboard. Decorative images use empty alt and are never representative images. Place below-fold images with lazy loading/async decoding where useful; keep above-fold representative images eager. Use compressed assets, responsive `picture`/`srcset` when beneficial, proportional mobile sizing and readable labels. Complex diagrams can use a keyboard-focusable local horizontal scroll frame with a clear hint and text equivalent; the page itself must not overflow. Default static representative-image review budget: 1 MiB per file (original diagrams should be much smaller). A larger essential source map requires an explicit documented exception and performance review, not a silent size-limit increase.

Use the same representative image in the body, OG/Twitter and applicable Article `image` or WebPage `primaryImageOfPage`, with absolute metadata URLs and honest dimensions. Only mark real articles as Article; do not add Article solely for image eligibility. Use the central page mapping; pages with no suitable image omit image metadata. Successful intentionally indexable production pages permit `max-image-preview:large`; preserve preview, API, redirect and error noindex restrictions. Images must return a real supported image MIME, be reachable without login, and not be disallowed by robots or noindex in production. Do not expose private assets. A 1200px width is not a universal ordinary-search-thumbnail requirement; do not upscale low-resolution images, invent dimensions or promise a thumbnail/CTR outcome. Google chooses previews automatically. Metadata/export/template-only work must not refresh article or sitemap dates.

Publication acceptance (about 5–10 minutes per edited page, within existing editorial review): manually inspect relevance, authenticity, source rights, chart scales/labels, visible credit and mobile readability; run `npm run verify` and the existing browser release gate. `test:images` checks files, dimensions, formats, size and provenance fields. Shared browser checks load all representative pages at **1440×1000, 390×1000 and 320×1000 CSS px**, decode body images, compare body/OG/Twitter/JSON-LD, verify indexing boundaries and page overflow. These automated checks cannot judge truthfulness, relevance, copyright or Google's selection. After deployment run the production verifier and image browser checks, inspect screenshots, and record actual viewport/results and any gaps in PROGRESS.md/current image audit. Add new mapped pages to the shared registry so they join browser checks automatically. Regenerate original PNGs with `node scripts/generate-explainer-images.mjs` only when their reviewed source diagram changes; inspect exports and retain the accessible text equivalents.

For original diagrams with dense labels, prefer a separately composed narrow-screen source rather than shrinking desktop lettering. Register each `mobile` source's actual dimensions in `src/content/images.json`; use `<picture><source media … width height>` with a standard canonical `img`. Metadata uses the canonical representative image, while mobile readers may receive an equivalent rearrangement. Preserve the same facts, numeric scales and limitations in both versions. Review the raster by itself as well as in context: conceptual/invented curves must not look like current observations when shared without the HTML caption. Keep the explanatory text/table available as an accessible equivalent.

Directory thumbnails must correspond to their destination, retain the full map/diagram rather than cropping legends, and preserve required per-use photo credits and dated-map context. Directory cards are navigation aids, not a reason to assign an unrelated page-level preferred image. Leave utility, legal and text-first pages without image metadata when no useful representative image exists. New evergreen artwork is checked when its scientific explanation changes; it adds no separate weekly publishing obligation. Rebuild the ten expanded diagram families and two numeric mobile versions with `node scripts/generate-content-images.mjs`; the original four and canonical numeric diagrams retain their existing generator. Re-run publication acceptance after any artwork regeneration.
