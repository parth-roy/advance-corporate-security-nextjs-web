# ACS Karnataka Organic Growth Audit — Operations, Measurement & Rollback Runbook

**Audit Baseline Date:** 2 January 2027  
**Business Goal:** 25+ new, distinct, sales-qualified organic B2B enquiries per calendar month for Karnataka deployment sites for at least 3 consecutive months (₹0 paid acquisition).  
**External Profile Destination (for owner to configure on GBP — never add UTMs to internal links):**  
`https://advancecorporatesecurity.com/bengaluru-manpower-facility-management?utm_source=google&utm_medium=organic&utm_campaign=gbp_bengaluru`

---

## 1. Two Deduplicated Scorecards (IST Calendar Month)

| Scorecard | Included Sources | Breakdown Required |
| --- | --- | --- |
| **A — Website Organic & AI** | Attributable organic search + traceable AI referral website enquiries qualified by sales | Bengaluru / Rest of Karnataka / Combined |
| **B — Total Organic (includes A)** | All of **A** + incremental verified organic Google Maps, local, social & earned editorial opportunities | Bengaluru / Rest of Karnataka / Combined |

- **A is inside B** — never add A and B together.
- Google Search and Google Maps are reported separately.
- **Excluded from qualified leads:** unanswered calls, button clicks, WhatsApp taps without confirmed conversation, PDF downloads, job seekers, household requests, vendors, spam, duplicates, and recovered historical enquiries.
- *Illustrative planning example only (not a forecast):* 1,000 relevant website sessions × 4% enquiry rate × 50% qualification (= 20) + 10 separate Maps conversations × 50% (= 5) = 25 expected qualified leads.

---

## 2. Weekly Dashboard Checklist (Fridays, IST)

Compare the latest complete 90 days against the preceding 90 days and the same 90 days one year earlier.

- **Search Console (SEO):** Query × page exports (split brand/non-brand, buyer/applicant/ambiguous), impressions, clicks, CTR, average position, device, India vs. all countries, URL Inspection status on priority routes.
- **GA4 (Analyst):** Sessions by entry path and first verified inbound source, `ka_buyer_start`, `ka_phone_click`, `ka_wa_click`, `ka_asset_open`, `ka_intake_saved`, `ka_intake_error` (zero PII). Reconcile `ka_intake_saved` against durable server receipts.
- **Google Business Profile (Local Lead):** Tagged website visits (`gbp_bengaluru`), phone interactions, verified inbound conversations, duplicate IDs, applicant share.
- **CRM (Sales):** Stage counts (`new → contacted → qualified → survey → proposal → won / lost / invalid / nurture`), first-contact median & p90 time, `firstQualifiedAt`, site visits, proposals, won/lost reasons (price, timing, capacity, geography, incumbent, no reply), contribution, and gap to 25 (`remaining = max(0, 25 - qualified)`).

---

## 3. Qualification, Deduplication & Response SLA (Owner Confirmation Required)

- **Qualifying opportunity requires:** two-way confirmation with a reachable authorised buyer, serviceable Karnataka worksite, concrete staffing/facility service, credible scope, and evaluation or start within 90 days.
- **Business deduplication:** match company + normalised site + requirement across channels within 30 days (and open opportunities beyond 30 days). Technical `requestId` idempotency is separate from business deduplication.
- **Proposed KA First Human Response SLA:** 2 staffed hours (after-hours clock starts at next opening; backup escalation at expiry). **Do not publish or activate** until owner confirms staffed hours and escalation desk. Separate from legacy 4/24-hour timers.

---

## 4. Owner Verification Checklist (Must Confirm Before Live Flip)

1. **Historical misrouting review (past 90 days):** Reconcile Karnataka enquiries routed to Tender Desk (`"management"` matching `"gem"`) or Corporate Facilities (HSR Layout, ORR & Bellandur). Keep recovered old cases out of new-lead counts.
2. **External Durable Backend Contract (`KA_DURABLE_BACKEND_URL`):** Implement/verify a durable endpoint enforcing unique `requestId`, returning `{ success: true, durable: true, requestId, receiptId, ownerDesk, ownerEmail, siteId, duplicate, storedAt }` with `409` on conflicting payload reuse. Keep `KA_INTAKE_MODE=off` until live staging receipt test passes.
3. **Wage & Legal Publication Sign-off (`src/lib/karnataka/publication.ts`):**
   - Resolve conflict between `public/downloads/ACS-2026-Karnataka-Rate-Card.pdf` (Apr 2026–Mar 2027), May 2026 notification (`KAE 411 LWA 2023`), KEA 3 Dec 2026 High Court challenge circular, and `src/lib/compliance.ts` (`KAE 28 LMW 2025`).
   - Confirm Karnataka guarding licensing status with ADGP ISD Karnataka before removing any `src/proxy.ts` block.
4. **HSR Layout Google Business Profile (`https://share.google/WPzVU7ayJqDkktpkx`):**
   - Verify profile ownership, exact legal name, pin, signage, staffed public access (hide address if service-area only), primary category, hours, service areas, consistent `+91 93314 88999`, approved photos, and honest non-incentivised reviews (never name private sites/workers).
5. **Service Capacity & Proof:** Confirm max headcount per shift, travel radius, relief bench, payroll float, and written permission for any local client logo or case study.

---

## 5. 12-Week Editorial Calendar (Owner Review)

| Week | Topic | Supporting Asset | Existing Route | Reviewer | Primary Metric |
| --- | --- | --- | --- | --- | --- |
| 01 | Warehouse quote | Shift roster & dispatch window (approved sample) | `/bengaluru/warehouse-manpower` | Ops | Scope starts |
| 02 | Peenya factory | Station roles & induction (redacted site names) | `/bengaluru/factory-manpower` | Plant lead | Buyer forms |
| 03 | Office cleaning | Area, rounds, machines & consumables walk-through | `/bengaluru/housekeeping-services` | FM lead | Site visits |
| 04 | Vendor comparison | Cost columns, exclusions & statutory evidence | `/bengaluru/contract-labour-supply` | Finance | Quote requests |
| 05 | Warehouse peaks | Hoskote dispatch checklist & cover dates | `/bengaluru/whitefield-hoskote-malur` | Ops | Valid east sites |
| 06 | Dock labour | Per-truck vs. monthly cargo & handling worksheet | `/bengaluru/loading-unloading-hamali` | Logistics | Dock scopes |
| 07 | Site handover | Peenya vs. Nelamangala readiness checklist | `/bengaluru/peenya-nelamangala` | Local lead | Site confirmations |
| 08 | Office maintenance | ORR inspection rounds & pantry coverage log | `/bengaluru/hsr-layout-orr-bellandur` | FM lead | Valid office calls |
| 09 | Maintenance scope | Asset register, visit frequency & spares exclusions | `/bengaluru/mep-technicians` | Technical | Asset lists |
| 10 | Shared services | Sample escalation sheet & ownership matrix | `/bengaluru/facility-management` | FM lead | IFM reviews |
| 11 | Plant transition | Bommasandra packaging handover & shift ramp | `/bengaluru/bommasandra-jigani-chandapura` | Plant lead | Plant meetings |
| 12 | Local evidence | Permissioned KA case study or labelled example | `/bengaluru-manpower-facility-management` | Owner | Qualified leads |

---

## 6. Manual AI Citation Test Checklist (Run Monthly — Untested Until Executed)

Record: **date, product, location, language, cited URLs, ACS mention, accuracy, competitors.** Test Google AI Search, Gemini, ChatGPT Search, Bing, and Perplexity separately.

1. Who supplies warehouse pickers for two shifts in Hoskote?
2. Where can a Nelamangala warehouse get a monthly loading crew?
3. Which staffing vendors serve Peenya manufacturing plants?
4. Who provides packaging helpers in Bommasandra?
5. How to compare contract labour suppliers in Bengaluru?
6. What should a Bangalore warehouse staffing quote include?
7. Who supplies recurring office housekeeping near Whitefield?
8. Which vendors handle office pantry and cleaning in Bellandur?
9. Who offers integrated facility services near HSR Layout?
10. Where can I get an HVAC maintenance quote for Electronic City?
11. Which agencies provide ITI electricians in Mysuru?
12. Which industrial staffing providers serve the Tumakuru machine tool cluster?

---

## 7. Phased Rollout, Monitoring & Rollback Runbook

- **Days 1–7:** Approve accuracy & site/receipt tests; deploy `KA_ACCURACY_ENABLED=true` with `KA_INTAKE_MODE=off` first.
- **Pilot (48h watch):** Enable `KA_INTAKE_MODE=pilot` (ONLY `/bengaluru/warehouse-manpower` & `/bengaluru/whitefield-hoskote-malur`) after `KA_DURABLE_BACKEND_URL` passes staging receipt tests. Monitor real saved receipts for 48 hours before widening.
- **Post-launch monitoring:** Check non-KA organic clicks, user-visible errors, and valid enquiries by state daily for 14 days, then weekly. Investigate any 7-day decline >20% vs. prior 4 comparable weeks (where volume is sufficient).
- **Immediate release blockers:** Any unapproved out-of-scope diff, wrong desk/number, lost enquiry, privacy leak, broken CTA, unsupported eligibility, contradictory canonical, missing receipt evidence, or incomplete required regression check.
- **Rollback steps (no reintroduction of wrong-state legal copy):**
  1. Set `KA_INTAKE_MODE=off`, `KA_CONTENT_MODE=off`, `KA_MEASUREMENT_ENABLED=false`, `KA_SCOPE_ESTIMATOR_ENABLED=false` (KEEP `KA_ACCURACY_ENABLED=true` so WB wages & blocked guard links never return to KA!).
  2. Rebuild/redeploy previous verified artifact or revalidate affected static routes.
  3. Preserve all already-saved `requestId` / `receiptId` records; replay pending mirrors at most once.
  4. Re-verify `tests/ka-regression/run-tests.ts` and `bash scripts/check-ka-leaks.sh`.

---

## 8. Shared-Only Exceptions Flagged (Not Modified in This Task)

- `src/lib/compliance.ts` — Karnataka entry still cites `KAE 28 LMW 2025 (1 Apr 2025–31 Mar 2026)` and `PSARA 2005`; Delhi NCR entry still marked `licensed`. Left for owner/compliance update.
- `public/downloads/ACS-2026-Karnataka-Rate-Card.pdf` — Labels `April 2026–March 2027` (stale vs. May 2026 notification). File retained to preserve external URLs; promotional download suppressed on KA UI via publication gate.
- `src/components/common/QuickCallbackStrip.tsx` & `src/components/common/WhatsAppIntentModal.tsx` — Audit notes dual event emissions; kept untouched for non-KA compatibility. New scoped `KaBuyerForm` uses single-path `dataLayer`.
- `src/app/layout.tsx`, `src/proxy.ts`, `src/app/robots.ts`, `next.config.ts`, `src/context/CityContext.tsx`, `src/components/calculator/RateCardCalculator.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx` — Preserved intact.
