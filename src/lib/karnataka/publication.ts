// src/lib/karnataka/publication.ts
// ============================================================
// ACS — Karnataka Publication Gate for Legal, Wage, Rate & Proof Claims (KA-07)
//
// Single rule: Every Karnataka wage figure, licence statement, rate card download,
// and local proof claim requires matching entity, territory, role/skill, zone,
// source notice, effective dates, reviewer, and next review date.
//
// When missing, expired, disputed, or unverified → omit numeric amounts from HTML,
// JSON-LD, AI text, and direct promotional downloads. Render neutral scope guidance.
// ============================================================

export type KaPublicationStatus = "verified" | "disputed" | "expired" | "unverified";

export interface KaPublicationRecord {
  id: string;
  entity: string;
  territory: string;
  category: "wage_schedule" | "rate_card_pdf" | "office_proof" | "guarding_licence";
  sourceNotice: string;
  effectivePeriod: string;
  roleOrZoneScope: string;
  reviewer: string | null;
  reviewedAt: string | null;
  nextReviewDue: string | null;
  status: KaPublicationStatus;
  notes: string;
}

export const KA_PUBLICATION_REGISTRY: Readonly<Record<string, KaPublicationRecord>> = Object.freeze({
  wageSchedule2026: {
    id: "ka-wage-kae-411-lwa-2023",
    entity: "Advance Corporate Security",
    territory: "Karnataka",
    category: "wage_schedule",
    sourceNotice: "Notification No. KAE 411 LWA 2023 (dated 22 May 2026)",
    effectivePeriod: "22 May 2026 onwards (VDA annual April review)",
    roleOrZoneScope: "Zones 1, 2, 3 — Unskilled to Highly Skilled",
    reviewer: null,
    reviewedAt: null,
    nextReviewDue: "2027-01-31",
    status: "disputed",
    notes:
      "Audit p.6 notes three unresolved conflicts: bundled PDF shows Apr 2026–Mar 2027, live guide shows May 2026 notification, src/lib/compliance.ts shows KAE 28 LMW 2025 (Apr 2025–Mar 2026), and KEA circular dated 3 Dec 2026 reports a High Court challenge. Suppress numeric wage cards until compliance records final legal sign-off.",
  },
  rateCardPdf2026: {
    id: "ka-rate-card-pdf-2026",
    entity: "Advance Corporate Security",
    territory: "Karnataka",
    category: "rate_card_pdf",
    sourceNotice: "public/downloads/ACS-2026-Karnataka-Rate-Card.pdf",
    effectivePeriod: "Apr 2026 – Mar 2027 (labelled inside PDF)",
    roleOrZoneScope: "Promotional downloadable PDF",
    reviewer: null,
    reviewedAt: null,
    nextReviewDue: "2027-01-31",
    status: "expired",
    notes:
      "Conflicts with 22 May 2026 notification. Keep file untouched in public/downloads/ to avoid breaking external links, but suppress direct promotional download buttons in KA UI until owner replaces and approves.",
  },
  guardingLicenceKa: {
    id: "ka-psara-licence-status",
    entity: "Advance Corporate Security",
    territory: "Karnataka",
    category: "guarding_licence",
    sourceNotice: "Pending controlling authority confirmation (ADGP ISD Karnataka)",
    effectivePeriod: "Unconfirmed",
    roleOrZoneScope: "6 guarding service groups",
    reviewer: null,
    reviewedAt: null,
    nextReviewDue: "2027-01-31",
    status: "unverified",
    notes:
      "Only WB & Jharkhand credentials are documented in source. Keep proxy 410 policy active and exclude guarding offers from all Karnataka pages until verified.",
  },
  hsrOfficeProfile: {
    id: "ka-hsr-office-profile",
    entity: "Advance Corporate Security",
    territory: "Bengaluru (HSR Layout Sector 6)",
    category: "office_proof",
    sourceNotice: "siteConfig.bengaluruAddress + https://share.google/WPzVU7ayJqDkktpkx",
    effectivePeriod: "Pending owner dashboard & signage check",
    roleOrZoneScope: "Single Karnataka regional office identity",
    reviewer: null,
    reviewedAt: null,
    nextReviewDue: "2027-01-15",
    status: "unverified",
    notes:
      "Owner must confirm signage, staffed public access, categories, pin, hours, and phone routing on Google Business Profile before claiming walk-in access.",
  },
});

export const KA_STALE_ASSET_WARNINGS: readonly string[] = Object.freeze([
  "public/downloads/ACS-2026-Karnataka-Rate-Card.pdf — labels April 2026–March 2027; conflicts with KAE 411 LWA 2023 (22 May 2026). Flagged for owner replacement; NOT deleted.",
  "src/lib/compliance.ts — Karnataka entry still carries KAE 28 LMW 2025 (1 Apr 2025–31 Mar 2026) and PSARA 2005 in keyStatutoryActs. Flagged for owner/compliance update.",
]);

export function isKaRecordPublishable(record: KaPublicationRecord, now = new Date()): boolean {
  if (record.status !== "verified") return false;
  if (!record.reviewer || !record.reviewedAt || !record.nextReviewDue) return false;
  const due = Date.parse(record.nextReviewDue);
  if (Number.isNaN(due)) return false;
  return now.getTime() <= due;
}

export function canPublishKaWageNumbers(now = new Date()): boolean {
  return isKaRecordPublishable(KA_PUBLICATION_REGISTRY.wageSchedule2026, now);
}

export function canPublishKaRateCardDownload(now = new Date()): boolean {
  return isKaRecordPublishable(KA_PUBLICATION_REGISTRY.rateCardPdf2026, now);
}

export function canPublishKaGuardingClaims(now = new Date()): boolean {
  return isKaRecordPublishable(KA_PUBLICATION_REGISTRY.guardingLicenceKa, now);
}

export interface KaCostComparisonRow {
  component: string;
  whatToCheck: string;
}

/**
 * Safe neutral quote-comparison categories (no unverified rates or legal wage claims).
 * Used whenever KA wage figures are gated off.
 */
export const KA_NEUTRAL_QUOTE_CATEGORIES: readonly KaCostComparisonRow[] = Object.freeze([
  { component: "Base labour", whatToCheck: "Role-wise monthly/shift basis matching the exact Karnataka site zone" },
  { component: "Applicable contributions", whatToCheck: "EPF, ESIC or WC/GPA insurance, bonus, gratuity and KLWF where applicable" },
  { component: "Relief / replacement", whatToCheck: "Weekly off, leave relief and absence backup cover listed separately" },
  { component: "Transport", whatToCheck: "Night-shift pickup/drop or site shuttle responsibility confirmed in writing" },
  { component: "Equipment & consumables", whatToCheck: "Uniforms, PPE, scanners, cleaning machines and chemicals separated" },
  { component: "Supervision", whatToCheck: "Dedicated supervisor vs. visiting coordinator cadence specified" },
  { component: "Service fee", whatToCheck: "Agency management fee shown on its own line item" },
  { component: "Tax", whatToCheck: "Applicable GST stated separately from employee pay" },
  { component: "Exclusions", whatToCheck: "Major spares, specialist visits, overtime and holidays explicitly excluded/listed" },
]);

/**
 * Explicitly labelled hypothetical addition example from Audit p.31.
 * Never implies an ACS rate or statutory wage.
 */
export const KA_HYPOTHETICAL_ADDITION_EXAMPLE = Object.freeze({
  label: "Illustration only — arithmetic method (not an ACS quote or statutory wage)",
  lines: [
    { label: "Hypothetical combined monthly labour line", amount: 600000 },
    { label: "Relief / backup cover", amount: 30000 },
    { label: "Supervision", amount: 25000 },
    { label: "Service fee", amount: 35000 },
  ],
  subtotalBeforeTax: 690000,
  disclaimer:
    "This example illustrates addition only. No per-worker rate, legal entitlement, or ACS price is implied. Replace with verified, site-specific inputs during quotation.",
});
