// src/lib/karnataka/intake.ts
// ============================================================
// ACS — Versioned Karnataka Buyer Intake Contract (`ka-v1`) & Routing (KA-05)
//
// Strictly separate from legacy `assignLeadOwner()` in `src/app/api/contact/route.ts`.
// - Never derives ownership from substring checks (no `"gem"` matching `"management"`!).
// - Never trusts client-supplied `owner`, `assignedOwner`, or `desk`.
// - Never derives a worksite from a multi-city hub label (e.g. "Whitefield, Hoskote & Malur").
// - Validates actual locality/siteId & approved non-guarding serviceId server-side.
// - Routes Kolkata visitor → Peenya site to Karnataka desk.
// - Recognizes Bengaluru visitor → non-KA site (e.g. Mumbai) for clean handoff to legacy flow.
// ============================================================

import { isKaBlockedGuardService } from "./scope";

export const KA_INTAKE_VERSION = "ka-v1" as const;

export type KaProcurementType = "private" | "gem" | "institutional" | "unsure";

export interface KaInquiryScope {
  count?: number;
  estimate?: boolean;
  description?: string;
  shifts?: number;
}

export interface KaInquirySource {
  entryPath: string;
  channel: string;
  confidence: "verified" | "tagged" | "inferred" | "unknown";
}

export interface KaInquiryV1 {
  version: typeof KA_INTAKE_VERSION;
  requestId: string;
  siteId: string;
  siteLocality?: string;
  organization: string;
  contactName?: string;
  phone: string;
  serviceId: string;
  procurement: KaProcurementType;
  scope: KaInquiryScope;
  timing: string;
  source: KaInquirySource;
  /** Optional raw email — CRM only, never analytics. */
  email?: string;
  /** Optional honeypot field — must stay empty. */
  fax_or_website?: string;
}

export interface ApprovedSiteRecord {
  siteId: string;
  label: string;
  stateSlug: string;
  citySlug: string;
  district: string;
}

/**
 * Authoritative server-side allowlist of confirmed deployment sites.
 * Single physical localities only — multi-city corridor labels are intentionally omitted.
 */
export const APPROVED_SITES: Readonly<Record<string, ApprovedSiteRecord>> = Object.freeze({
  // Karnataka (Bengaluru & Industrial Hubs)
  "ka-blr-peenya": { siteId: "ka-blr-peenya", label: "Peenya", stateSlug: "karnataka", citySlug: "peenya", district: "Bengaluru Urban" },
  "ka-blr-nelamangala": { siteId: "ka-blr-nelamangala", label: "Nelamangala", stateSlug: "karnataka", citySlug: "nelamangala", district: "Bengaluru Rural" },
  "ka-blr-dobbaspet": { siteId: "ka-blr-dobbaspet", label: "Dobbaspet / Dabaspete", stateSlug: "karnataka", citySlug: "dobbaspet", district: "Bengaluru Rural" },
  "ka-blr-hoskote": { siteId: "ka-blr-hoskote", label: "Hoskote", stateSlug: "karnataka", citySlug: "hoskote", district: "Bengaluru Rural" },
  "ka-blr-malur": { siteId: "ka-blr-malur", label: "Malur", stateSlug: "karnataka", citySlug: "malur", district: "Kolar" },
  "ka-blr-narasapura": { siteId: "ka-blr-narasapura", label: "Narasapura", stateSlug: "karnataka", citySlug: "narasapura", district: "Kolar" },
  "ka-blr-whitefield": { siteId: "ka-blr-whitefield", label: "Whitefield", stateSlug: "karnataka", citySlug: "whitefield", district: "Bengaluru Urban" },
  "ka-blr-hsr-layout": { siteId: "ka-blr-hsr-layout", label: "HSR Layout", stateSlug: "karnataka", citySlug: "hsr-layout", district: "Bengaluru Urban" },
  "ka-blr-bellandur": { siteId: "ka-blr-bellandur", label: "Bellandur", stateSlug: "karnataka", citySlug: "bellandur", district: "Bengaluru Urban" },
  "ka-blr-orr": { siteId: "ka-blr-orr", label: "Outer Ring Road (ORR)", stateSlug: "karnataka", citySlug: "bengaluru", district: "Bengaluru Urban" },
  "ka-blr-bommasandra": { siteId: "ka-blr-bommasandra", label: "Bommasandra", stateSlug: "karnataka", citySlug: "bommasandra", district: "Bengaluru Urban" },
  "ka-blr-jigani": { siteId: "ka-blr-jigani", label: "Jigani", stateSlug: "karnataka", citySlug: "jigani", district: "Bengaluru Urban" },
  "ka-blr-chandapura": { siteId: "ka-blr-chandapura", label: "Chandapura", stateSlug: "karnataka", citySlug: "bengaluru", district: "Bengaluru Urban" },
  "ka-blr-electronic-city": { siteId: "ka-blr-electronic-city", label: "Electronic City", stateSlug: "karnataka", citySlug: "electronic-city", district: "Bengaluru Urban" },
  "ka-blr-bommanahalli": { siteId: "ka-blr-bommanahalli", label: "Bommanahalli", stateSlug: "karnataka", citySlug: "bengaluru", district: "Bengaluru Urban" },
  "ka-blr-devanahalli": { siteId: "ka-blr-devanahalli", label: "Devanahalli", stateSlug: "karnataka", citySlug: "devanahalli", district: "Bengaluru Rural" },
  "ka-blr-bidadi": { siteId: "ka-blr-bidadi", label: "Bidadi", stateSlug: "karnataka", citySlug: "bidadi", district: "Ramanagara" },
  "ka-blr-harohalli": { siteId: "ka-blr-harohalli", label: "Harohalli", stateSlug: "karnataka", citySlug: "harohalli", district: "Ramanagara" },
  "ka-blr-general": { siteId: "ka-blr-general", label: "Bengaluru", stateSlug: "karnataka", citySlug: "bengaluru", district: "Bengaluru Urban" },
  "ka-tumakuru": { siteId: "ka-tumakuru", label: "Tumakuru", stateSlug: "karnataka", citySlug: "tumkur", district: "Tumakuru" },
  "ka-mysuru": { siteId: "ka-mysuru", label: "Mysuru", stateSlug: "karnataka", citySlug: "mysore", district: "Mysuru" },
  "ka-dharwad": { siteId: "ka-dharwad", label: "Hubballi-Dharwad", stateSlug: "karnataka", citySlug: "hubli-and-dharwad", district: "Dharwad" },
  "ka-belagavi": { siteId: "ka-belagavi", label: "Belagavi", stateSlug: "karnataka", citySlug: "belgaum", district: "Belagavi" },
  "ka-mangaluru": { siteId: "ka-mangaluru", label: "Mangaluru / Baikampady", stateSlug: "karnataka", citySlug: "mangalore", district: "Dakshina Kannada" },

  // Recognized non-KA handoff destinations (never routed into KA owner!)
  "mh-mumbai": { siteId: "mh-mumbai", label: "Mumbai", stateSlug: "maharashtra", citySlug: "mumbai", district: "Mumbai" },
  "mh-pune": { siteId: "mh-pune", label: "Pune", stateSlug: "maharashtra", citySlug: "pune", district: "Pune" },
  "wb-kolkata": { siteId: "wb-kolkata", label: "Kolkata", stateSlug: "west-bengal", citySlug: "kolkata", district: "Kolkata" },
  "dl-delhi": { siteId: "dl-delhi", label: "Delhi NCR", stateSlug: "delhi", citySlug: "delhi", district: "Delhi" },
  "tn-chennai": { siteId: "tn-chennai", label: "Chennai", stateSlug: "tamil-nadu", citySlug: "chennai", district: "Chennai" },
  "ts-hyderabad": { siteId: "ts-hyderabad", label: "Hyderabad", stateSlug: "telangana", citySlug: "hyderabad", district: "Hyderabad" },
});

export interface KaApprovedService {
  serviceId: string;
  label: string;
}

export const KA_APPROVED_SERVICES: Readonly<Record<string, KaApprovedService>> = Object.freeze({
  "warehouse-manpower": { serviceId: "warehouse-manpower", label: "Warehouse Staffing (Pickers & Packers)" },
  "factory-manpower": { serviceId: "factory-manpower", label: "Factory & Production-Line Staffing" },
  "loading-unloading-hamali": { serviceId: "loading-unloading-hamali", label: "Loading & Unloading (Hamali) Crews" },
  "housekeeping-services": { serviceId: "housekeeping-services", label: "Office & Industrial Housekeeping" },
  "facility-management": { serviceId: "facility-management", label: "Combined Facility Management (Soft IFM)" },
  "mep-technicians": { serviceId: "mep-technicians", label: "MEP Technicians & HVAC Maintenance" },
  "manpower-supply": { serviceId: "manpower-supply", label: "General Manpower Supply" },
  "contract-labour-supply": { serviceId: "contract-labour-supply", label: "Contract Labour & Payroll Scope" },
  "iti-technicians": { serviceId: "iti-technicians", label: "ITI Technical Staffing" },
});

export const KA_TIMING_OPTIONS: readonly string[] = Object.freeze([
  "Within 7 days",
  "Within 30 days",
  "Within 90 days (supplier review)",
  "Planning / exploratory",
]);

export interface KaOwnerAssignment {
  name: string;
  title: string;
  email: string;
  phone: string;
  desk: string;
  siteStateSlug: "karnataka";
  siteId: string;
  procurement: KaProcurementType;
  requiresClarification: boolean;
}

export const KA_DESK_OWNER = Object.freeze({
  name: "Raghavendra Kulkarni",
  title: "Regional Operations & Industrial Staffing Lead (Karnataka)",
  email: "karnataka.desk@advancecorporatesecurity.com",
  phone: "+91 93314 88999",
  desk: "Karnataka & KIADB Industrial Desk (HSR Layout Bengaluru Office)",
});

export const TENDER_DESK_OWNER = Object.freeze({
  name: "S. K. Mukherjee",
  title: "Senior Institutional Bids & GeM Procurement Officer",
  email: "tenders@advancecorporatesecurity.com",
  phone: "+91 93314 88999",
  desk: "Government & PSU Institutional Tender Desk",
});

export function isNewKaFlow(body: unknown): body is Record<string, unknown> {
  if (!body || typeof body !== "object") return false;
  return "version" in body && (body as Record<string, unknown>).version !== undefined;
}

export function lookupApprovedSite(siteId: string | undefined | null): ApprovedSiteRecord | null {
  if (!siteId || typeof siteId !== "string") return null;
  const key = siteId.toLowerCase().trim();
  return APPROVED_SITES[key] ?? null;
}

/**
 * Normalizes a valid Indian mobile number entered as 10 digits or `+91` / `91` / `0` prefix.
 * Returns `null` if invalid.
 */
export function normalizeIndianMobile(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const digits = raw.replace(/\D/g, "");
  let core = digits;
  if (digits.length === 12 && digits.startsWith("91")) {
    core = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith("0")) {
    core = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(core)) return null;
  return `+91${core}`;
}

export type KaValidationResult =
  | {
      kind: "valid_ka";
      inquiry: KaInquiryV1;
      site: ApprovedSiteRecord;
      service: KaApprovedService;
      owner: KaOwnerAssignment;
    }
  | {
      kind: "handoff_non_ka";
      site: ApprovedSiteRecord;
      legacyPayload: Record<string, unknown>;
    }
  | {
      kind: "invalid";
      code: string;
      message: string;
      fieldErrors: Record<string, string>;
    }
  | {
      kind: "honeypot";
    };

/**
 * Assigns explicit ownership for confirmed Karnataka sites.
 * - `gem` or `institutional` → Tender desk (RETAINING Karnataka site!)
 * - `private` or `unsure` → Karnataka desk (`unsure` sets `requiresClarification: true`)
 */
export function assignKaOwner(
  site: ApprovedSiteRecord,
  procurement: KaProcurementType
): KaOwnerAssignment {
  if (procurement === "gem" || procurement === "institutional") {
    return {
      ...TENDER_DESK_OWNER,
      siteStateSlug: "karnataka",
      siteId: site.siteId,
      procurement,
      requiresClarification: false,
    };
  }
  return {
    ...KA_DESK_OWNER,
    siteStateSlug: "karnataka",
    siteId: site.siteId,
    procurement,
    requiresClarification: procurement === "unsure",
  };
}

const VALID_REQUEST_ID = /^[A-Za-z0-9_-]{8,64}$/;
const VALID_PROCUREMENTS = new Set<KaProcurementType>(["private", "gem", "institutional", "unsure"]);
const VALID_CONFIDENCES = new Set(["verified", "tagged", "inferred", "unknown"]);

/**
 * Strictly validates a versioned `ka-v1` payload on the server.
 * Never trusts client-supplied `owner`, `assignedOwner`, `desk`, or `stateSlug` conflicts.
 */
export function validateKaInquiryV1(raw: unknown): KaValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      kind: "invalid",
      code: "INVALID_BODY",
      message: "Request body must be a JSON object.",
      fieldErrors: {},
    };
  }

  const b = raw as Record<string, unknown>;

  if (typeof b.fax_or_website === "string" && b.fax_or_website.trim().length > 0) {
    return { kind: "honeypot" };
  }

  if (b.version !== KA_INTAKE_VERSION) {
    return {
      kind: "invalid",
      code: "UNSUPPORTED_VERSION",
      message: "Unsupported Karnataka intake version.",
      fieldErrors: { version: "Expected version ka-v1." },
    };
  }

  const fieldErrors: Record<string, string> = {};

  const requestId = typeof b.requestId === "string" ? b.requestId.trim() : "";
  if (!VALID_REQUEST_ID.test(requestId)) {
    fieldErrors.requestId = "A valid opaque request ID (8–64 chars) is required.";
  }

  // Reject applicant/job-seeker submissions from entering buyer storage
  const intentRaw = typeof b.intent === "string" ? b.intent.toLowerCase().trim() : "";
  if (intentRaw === "job" || intentRaw === "applicant" || intentRaw === "career") {
    return {
      kind: "invalid",
      code: "APPLICANT_NOT_BUYER",
      message: "Job seekers should apply via /jobs or /careers, not the business enquiry form.",
      fieldErrors: { intent: "Please use /jobs or /careers for employment applications." },
    };
  }

  // Map `company` → `organization`; reject conflicting values!
  const rawOrg = typeof b.organization === "string" ? b.organization.trim() : "";
  const rawCompany = typeof b.company === "string" ? b.company.trim() : "";
  if (rawOrg && rawCompany && rawOrg.toLowerCase() !== rawCompany.toLowerCase()) {
    fieldErrors.organization = "Conflicting business name values (organization vs. company).";
  }
  const organization = (rawOrg || rawCompany).slice(0, 140);
  if (organization.length < 2) {
    fieldErrors.organization = "Please enter your business or site name.";
  }

  // Phone normalization
  const phone = normalizeIndianMobile(b.phone);
  if (!phone) {
    fieldErrors.phone = "Enter a valid 10-digit Indian mobile number (with or without +91).";
  }

  // Site validation (no guessing from multi-city corridor labels!)
  const siteId = typeof b.siteId === "string" ? b.siteId.trim() : "";
  const site = lookupApprovedSite(siteId);
  if (!site) {
    fieldErrors.siteId = "Please confirm the specific worksite locality before submitting.";
  }

  // Check optional client-supplied state conflict
  const declaredState =
    typeof b.declaredState === "string" ? b.declaredState.toLowerCase().trim() : "";
  if (site && declaredState && declaredState !== site.stateSlug) {
    fieldErrors.siteId = "Selected locality conflicts with the stated state. Please confirm the worksite.";
  }

  // Service validation (explicit allowlist; reject blocked guarding slugs on KA)
  const serviceId = typeof b.serviceId === "string" ? b.serviceId.toLowerCase().trim() : "";
  if (site?.stateSlug === "karnataka" && isKaBlockedGuardService(serviceId)) {
    fieldErrors.serviceId = "This service is not currently offered through the Karnataka buyer intake.";
  }
  const service = KA_APPROVED_SERVICES[serviceId];
  if (!service && site?.stateSlug === "karnataka") {
    fieldErrors.serviceId = "Please choose a supported Karnataka staffing or facility service.";
  }

  // Procurement explicit choice
  const procurementRaw = typeof b.procurement === "string" ? b.procurement.toLowerCase().trim() : "";
  if (!VALID_PROCUREMENTS.has(procurementRaw as KaProcurementType)) {
    fieldErrors.procurement = "Please select private business, GeM/institutional bid, or unsure.";
  }
  const procurement = procurementRaw as KaProcurementType;

  // Timing
  const timing = typeof b.timing === "string" ? b.timing.trim().slice(0, 80) : "";
  if (!timing) {
    fieldErrors.timing = "Please choose an intended start or review window.";
  }

  // Scope (optional blank headcount allowed; supports "Help me estimate")
  const rawScope = (b.scope && typeof b.scope === "object" ? b.scope : {}) as Record<string, unknown>;
  let count: number | undefined;
  if (rawScope.count !== undefined && rawScope.count !== null && rawScope.count !== "") {
    const parsedCount = Number(rawScope.count);
    if (!Number.isInteger(parsedCount) || parsedCount < 1 || parsedCount > 5000) {
      fieldErrors["scope.count"] = "Enter a valid headcount between 1 and 5,000, or choose Help me estimate.";
    } else {
      count = parsedCount;
    }
  }
  let shifts: number | undefined;
  if (rawScope.shifts !== undefined && rawScope.shifts !== null && rawScope.shifts !== "") {
    const parsedShifts = Number(rawScope.shifts);
    if (!Number.isInteger(parsedShifts) || parsedShifts < 1 || parsedShifts > 4) {
      fieldErrors["scope.shifts"] = "Shifts must be between 1 and 4.";
    } else {
      shifts = parsedShifts;
    }
  }
  const description =
    typeof rawScope.description === "string" ? rawScope.description.trim().slice(0, 600) : undefined;
  const estimate = rawScope.estimate === true;

  // Optional email
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase().slice(0, 140) : "";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Please enter a valid work email address.";
  }

  // Optional contact name
  const contactName =
    typeof b.contactName === "string" && b.contactName.trim()
      ? b.contactName.trim().slice(0, 100)
      : undefined;

  // Source (sanitised, query strings stripped)
  const rawSource = (b.source && typeof b.source === "object" ? b.source : {}) as Record<string, unknown>;
  const entryPath =
    typeof rawSource.entryPath === "string"
      ? rawSource.entryPath.split("?")[0].split("#")[0].slice(0, 180)
      : "/";
  const channel =
    typeof rawSource.channel === "string" && rawSource.channel.trim()
      ? rawSource.channel.trim().toLowerCase().slice(0, 40)
      : "direct_unknown";
  const confidenceRaw =
    typeof rawSource.confidence === "string" ? rawSource.confidence.trim().toLowerCase() : "unknown";
  const confidence = (
    VALID_CONFIDENCES.has(confidenceRaw) ? confidenceRaw : "unknown"
  ) as KaInquirySource["confidence"];

  if (Object.keys(fieldErrors).length > 0 || !site || !phone) {
    return {
      kind: "invalid",
      code: "VALIDATION_ERROR",
      message: "Please review the highlighted fields before submitting.",
      fieldErrors,
    };
  }

  // Clean non-KA handoff BEFORE any KA storage/owner logic (e.g. Bengaluru visitor → Mumbai site)
  if (site.stateSlug !== "karnataka") {
    return {
      kind: "handoff_non_ka",
      site,
      legacyPayload: {
        name: contactName || organization,
        organization,
        phone,
        email,
        city: site.label,
        service: service?.label || serviceId || "Manpower & Facility Enquiry",
        message:
          description ||
          `Business enquiry for ${site.label} (${site.stateSlug}), timing: ${timing}.`,
        formType: "enterprise_quotation",
        landingUrl: entryPath,
        source: `KA Form Non-KA Handoff (${entryPath})`,
      },
    };
  }

  const inquiry: KaInquiryV1 = {
    version: KA_INTAKE_VERSION,
    requestId,
    siteId: site.siteId,
    ...(typeof b.siteLocality === "string" && b.siteLocality.trim()
      ? { siteLocality: b.siteLocality.trim().slice(0, 120) }
      : {}),
    organization,
    ...(contactName ? { contactName } : {}),
    phone,
    serviceId: service.serviceId,
    procurement,
    scope: {
      ...(count !== undefined ? { count } : {}),
      ...(estimate ? { estimate: true } : {}),
      ...(description ? { description } : {}),
      ...(shifts !== undefined ? { shifts } : {}),
    },
    timing,
    source: { entryPath, channel, confidence },
    ...(email ? { email } : {}),
  };

  return {
    kind: "valid_ka",
    inquiry,
    site,
    service,
    owner: assignKaOwner(site, procurement),
  };
}
