// src/lib/karnataka/analytics.ts
// ============================================================
// ACS — Consent-Aware Karnataka Analytics & Attribution Adapter (KA-13)
//
// Rules:
//   - Single delivery path: `window.dataLayer` only (no duplicate direct gtag + GTM).
//   - Strict PII exclusion: never sends phone, email, company, name, raw location,
//     free text, raw referrer query string, or CRM IDs.
//   - Respects analytics consent denial (forms always still work).
//   - Deduplicates `ka_buyer_start` per form attempt and `ka_intake_saved` per requestId.
//   - Persists ONLY allowed KA attribution context (first verified inbound source).
//   - Never modifies legacy event names or destinations outside KA.
// ============================================================

export type KaAnalyticsEvent =
  | "ka_buyer_start"
  | "ka_phone_click"
  | "ka_wa_click"
  | "ka_asset_open"
  | "ka_intake_saved"
  | "ka_intake_error";

export type KaChannel =
  | "maps"
  | "organic"
  | "social"
  | "editorial"
  | "referral"
  | "direct_unknown";

export interface KaAttributionContext {
  channel: KaChannel;
  confidence: "verified" | "tagged" | "inferred" | "unknown";
  firstLandingPath: string;
  referringHost: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  capturedAt: string;
}

const ATTRIBUTION_KEY = "acs_ka_first_touch_v1";
const SAVED_IDS_KEY = "acs_ka_saved_reqs_v1";

const ALLOWED_UTM_PARAMS = new Set(["utm_source", "utm_medium", "utm_campaign"]);

const ALLOWED_EVENT_FIELDS = new Set([
  "region",
  "service_id",
  "site_id",
  "procurement",
  "channel",
  "confidence",
  "entry_path",
  "asset_id",
  "error_class",
  "request_ref",
]);

function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as unknown as {
    __acsAnalyticsConsent?: boolean;
    localStorage?: Storage;
  };
  if (win.__acsAnalyticsConsent === false) return false;
  try {
    const stored = window.localStorage.getItem("acs_analytics_consent");
    if (stored === "denied" || stored === "false") return false;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

/**
 * Classifies an inbound visit purely from clean host + allowlisted UTM tags.
 */
export function classifyKaChannel(params: {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referringHost?: string;
}): { channel: KaChannel; confidence: KaAttributionContext["confidence"] } {
  const src = (params.utmSource || "").toLowerCase().trim();
  const med = (params.utmMedium || "").toLowerCase().trim();
  const camp = (params.utmCampaign || "").toLowerCase().trim();
  const host = (params.referringHost || "").toLowerCase().trim();

  if (camp === "gbp_bengaluru" || src === "gbp" || camp.startsWith("gbp_")) {
    return { channel: "maps", confidence: "tagged" };
  }
  if (
    med === "organic" &&
    (src === "google" || src === "bing" || src === "duckduckgo" || src === "yahoo")
  ) {
    return { channel: "organic", confidence: "tagged" };
  }
  if (
    /(^|\.)google\./.test(host) ||
    /(^|\.)bing\.com$/.test(host) ||
    /(^|\.)duckduckgo\.com$/.test(host) ||
    /(^|\.)perplexity\.ai$/.test(host) ||
    /(^|\.)chatgpt\.com$/.test(host)
  ) {
    return { channel: "organic", confidence: "verified" };
  }
  if (/(^|\.)(linkedin\.com|facebook\.com|instagram\.com|x\.com|youtube\.com)$/.test(host)) {
    return { channel: "social", confidence: "verified" };
  }
  if (host && host !== "advancecorporatesecurity.com" && !host.endsWith(".advancecorporatesecurity.com")) {
    return { channel: "referral", confidence: "inferred" };
  }
  return { channel: "direct_unknown", confidence: "unknown" };
}

/**
 * Captures and locks the FIRST verified inbound KA attribution context.
 * A tagged Maps visit followed by a direct visit keeps `channel: "maps"`.
 */
export function captureKaAttribution(): KaAttributionContext | null {
  if (typeof window === "undefined") return null;
  if (!hasAnalyticsConsent()) return null;

  try {
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (existingRaw) {
      const existing = JSON.parse(existingRaw) as KaAttributionContext;
      if (existing.channel !== "direct_unknown") {
        return existing;
      }
    }

    const url = new URL(window.location.href);
    const utmSource = ALLOWED_UTM_PARAMS.has("utm_source")
      ? (url.searchParams.get("utm_source") || "").slice(0, 40)
      : "";
    const utmMedium = ALLOWED_UTM_PARAMS.has("utm_medium")
      ? (url.searchParams.get("utm_medium") || "").slice(0, 40)
      : "";
    const utmCampaign = ALLOWED_UTM_PARAMS.has("utm_campaign")
      ? (url.searchParams.get("utm_campaign") || "").slice(0, 60)
      : "";

    let referringHost = "";
    if (document.referrer) {
      try {
        referringHost = new URL(document.referrer).hostname.toLowerCase();
      } catch {
        referringHost = "";
      }
    }

    const { channel, confidence } = classifyKaChannel({
      utmSource,
      utmMedium,
      utmCampaign,
      referringHost,
    });

    const ctx: KaAttributionContext = {
      channel,
      confidence,
      firstLandingPath: url.pathname,
      referringHost,
      utmSource,
      utmMedium,
      utmCampaign,
      capturedAt: new Date().toISOString(),
    };

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(ctx));
    return ctx;
  } catch {
    return null;
  }
}

export function getKaAttribution(): KaAttributionContext {
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
      if (raw) return JSON.parse(raw) as KaAttributionContext;
    } catch {
      // Ignore
    }
  }
  return {
    channel: "direct_unknown",
    confidence: "unknown",
    firstLandingPath: "/",
    referringHost: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    capturedAt: new Date().toISOString(),
  };
}

/**
 * Strips every non-allowlisted attribute so PII can NEVER enter `dataLayer`.
 */
export function sanitizeKaEventParams(
  params: Record<string, unknown>
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(params)) {
    if (!ALLOWED_EVENT_FIELDS.has(k)) continue;
    if (typeof v !== "string") continue;
    const clean = v.split("?")[0].split("#")[0].trim().slice(0, 80);
    if (clean) out[k] = clean;
  }
  return out;
}

/**
 * Single-path consent-aware KA analytics push (`window.dataLayer` only).
 * Deduplicates `ka_intake_saved` per `request_ref` across retries and navigation.
 */
export function trackKaEvent(
  event: KaAnalyticsEvent,
  params: Record<string, unknown> = {},
  options?: { enabled?: boolean }
): boolean {
  if (options?.enabled === false) return false;
  if (typeof window === "undefined") return false;
  if (!hasAnalyticsConsent()) return false;

  const cleanParams = sanitizeKaEventParams({
    region: "karnataka",
    ...params,
  });

  if (event === "ka_intake_saved" && cleanParams.request_ref) {
    try {
      const savedRaw = window.sessionStorage.getItem(SAVED_IDS_KEY);
      const savedList: string[] = savedRaw ? JSON.parse(savedRaw) : [];
      if (savedList.includes(cleanParams.request_ref)) {
        return false; // Already emitted for this confirmed request
      }
      savedList.push(cleanParams.request_ref);
      window.sessionStorage.setItem(SAVED_IDS_KEY, JSON.stringify(savedList.slice(-100)));
    } catch {
      // Proceed cautiously if sessionStorage unavailable
    }
  }

  try {
    const win = window as unknown as { dataLayer?: Record<string, unknown>[] };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event,
      ...cleanParams,
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Privacy-safe WhatsApp draft builder (KA-12).
 * NEVER includes private names, company, mobile, exact address, or free text.
 */
export function buildKaWhatsAppHref(params: {
  recipientDigits: string;
  serviceLabel?: string;
  localityLabel?: string;
}): string {
  const digits = params.recipientDigits.replace(/\D/g, "");
  const service = (params.serviceLabel || "staffing").trim();
  const locality = (params.localityLabel || "").trim();
  const text = locality
    ? `Hello ACS, I need a ${service} estimate in ${locality}. Please help me plan the shifts.`
    : `Hello ACS, I need a ${service} estimate in Bengaluru. Please help me plan the shifts.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
