// ============================================================
// ACS — Global Contact & WhatsApp Policy (Single Source of Truth)
// ============================================================
// Rule 1 (GLOBAL — NO EXCEPTIONS):
//   ALL WhatsApp links, modals, CTAs, and backend alerts across
//   the entire platform MUST use +91 93314 88999 (919331488999).
//
// Rule 2 (STRICT CALL ROUTING):
//   - West Bengal ONLY  → +91 93399 88999 / +91 79801 47044 / +91 94770 06681
//   - Everywhere else   → +91 93314 88999 ONLY
//     (includes all other 27 states, UTs, neighboring East states such as
//      Odisha/Jharkhand/Bihar/Assam, Pan-India, unknown, failed IP, foreign IP)
// ============================================================

export const GLOBAL_WHATSAPP_PHONE = "+91 93314 88999" as const;
export const GLOBAL_WHATSAPP_DIGITS = "919331488999" as const;

export const NATIONAL_PRIMARY_PHONE = "+91 93314 88999" as const;
export const NATIONAL_PHONES = ["+91 93314 88999"] as const;
export const NATIONAL_PHONE_DISPLAY = "+91 93314 88999" as const;

export const WB_PRIMARY_PHONE = "+91 93399 88999" as const;
export const WB_PHONES = [
  "+91 93399 88999",
  "+91 79801 47044",
  "+91 94770 06681",
] as const;
export const WB_PHONE_DISPLAY =
  "+91 93399 88999 / +91 79801 47044 / +91 94770 06681" as const;

export interface ContactPolicy {
  isWestBengal: boolean;
  primaryPhone: string;
  primaryTel: string;
  phones: readonly string[];
  phoneDisplay: string;
  whatsappPhone: string;
  whatsappDigits: string;
  ownerDesk: string;
  assignedOwner: string;
  ownerEmail: string;
}

const WB_STATE_EXACT_VALUES = new Set([
  "west bengal",
  "west-bengal",
  "westbengal",
  "wb",
  "w.b.",
  "paschim banga",
  "paschimbanga",
  "pashchim banga",
  "west bengal (wb)",
]);

// Known West Bengal cities, municipalities, districts & industrial hubs
// Used ONLY as exact normalized matches (never loose substring matching
// so "Bengaluru" / "Bangalore" or non-WB places can NEVER false-match).
const WB_EXACT_CITY_SLUGS = new Set([
  "kolkata",
  "calcutta",
  "barrackpore",
  "barrackpur",
  "barakpur",
  "barrackpur-ii",
  "barackpur-ii",
  "barasat",
  "basirhat",
  "bangaon",
  "bongaon",
  "bhatpara",
  "kamarhati",
  "panihati",
  "baranagar",
  "titagarh",
  "khardah",
  "khardaha",
  "naihati",
  "halisahar",
  "kanchrapara",
  "dum-dum",
  "south-dumdum",
  "north-dumdum",
  "bidhannagar",
  "salt-lake",
  "salt-lake-sector-v",
  "sector-v",
  "new-town",
  "rajarhat",
  "madhyamgram",
  "habra",
  "ashoknagar",
  "north-24-parganas",
  "north-twenty-four-parganas",
  "south-24-parganas",
  "south-twenty-four-parganas",
  "howrah",
  "haora",
  "uluberia",
  "dhulagarh",
  "sankrail",
  "bally",
  "domjur",
  "hooghly",
  "hugli",
  "hugli-and-chinsurah",
  "chinsurah",
  "serampore",
  "shrirampur",
  "chandannagar",
  "dankuni",
  "singur",
  "uttarpara",
  "konnagar",
  "rishra",
  "bhadrakali",
  "bhadreswar",
  "bansberia",
  "tribeni",
  "champdani",
  "arambag",
  "tarakeswar",
  "kalyani",
  "nadia",
  "krishnanagar",
  "ranaghat",
  "santipur",
  "nabadwip",
  "chakdaha",
  "haldia",
  "tamluk",
  "contai",
  "kanthi",
  "egra",
  "purba-medinipur",
  "east-midnapore",
  "kharagpur",
  "medinipur",
  "midnapore",
  "paschim-medinipur",
  "west-midnapore",
  "jhargram",
  "bankura",
  "bishnupur",
  "purulia",
  "durgapur",
  "asansol",
  "raniganj",
  "andal",
  "panagarh",
  "jamuria",
  "kulti",
  "burnpur",
  "bardhaman",
  "burdwan",
  "purba-bardhaman",
  "paschim-bardhaman",
  "kalna",
  "katwa",
  "memari",
  "birbhum",
  "suri",
  "bolpur",
  "shantiniketan",
  "rampurhat",
  "sainthia",
  "murshidabad",
  "baharampur",
  "berhampore",
  "jangipur",
  "jiaganj",
  "malda",
  "english-bazar",
  "old-malda",
  "raiganj",
  "uttar-dinajpur",
  "balurghat",
  "dakshin-dinajpur",
  "siliguri",
  "darjeeling",
  "darjiling",
  "kalimpong",
  "kurseong",
  "mirik",
  "jalpaiguri",
  "alipurduar",
  "cooch-behar",
  "koch-bihar",
  "dinhata",
  "mathabhanga",
  "islampur",
  "falta",
  "bantala",
  "baruipur",
  "diamond-harbour",
  "kakdwip",
  "canning",
  "sonarpur",
  "rajpur-sonarpur",
  "maheshtala",
  "budge-budge",
  "pujali",
  "jaynagar",
  "basanti",
  "bhangar",
  "joka",
  "behala",
  "tollygunge",
  "jadavpur",
  "kasba",
  "ballygunge",
  "park-street",
  "esplanade",
  "alipore",
  "taratala",
  "garden-reach",
  "kiderpore",
  "khidirpur",
  "shyamnagar",
  "ichapur",
  "garulia",
  "jagaddal",
  "dakshineswar",
  "belgharia",
  "sodepur",
  "agarpara",
  "dunlop",
  "garia",
  "narendrapur",
  "barrackpore-cantonment",
]);

function normalizeToken(value?: string | null): string {
  if (!value || typeof value !== "string") return "";
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function toSlug(value?: string | null): string {
  if (!value || typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * STRICT West Bengal check.
 * Accepts a state string/slug OR a city string/slug.
 * NEVER uses loose substring matching like `.includes("bengal")`.
 * Returns `false` for all other 27 states, UTs, Odisha/Jharkhand/Bihar/Assam,
 * Karnataka/Bengaluru, Pan-India, null, undefined, or unknown values.
 */
export function isStrictlyWestBengal(
  stateOrCity?: string | null,
  cityFallback?: string | null
): boolean {
  const sNorm = normalizeToken(stateOrCity);
  const sSlug = toSlug(stateOrCity);

  if (sNorm) {
    if (WB_STATE_EXACT_VALUES.has(sNorm) || WB_STATE_EXACT_VALUES.has(sSlug)) {
      return true;
    }
    // If an explicit non-WB state name was provided as first argument,
    // check whether it matches a known WB city directly; otherwise return false.
    if (WB_EXACT_CITY_SLUGS.has(sSlug)) {
      return true;
    }
  }

  if (cityFallback) {
    const cNorm = normalizeToken(cityFallback);
    const cSlug = toSlug(cityFallback);
    // Only allow city fallback when the state argument was empty/generic ("india", "unknown")
    const isStateEmptyOrGeneric =
      !sNorm || sNorm === "india" || sNorm === "in" || sNorm === "unknown" || sNorm === "pan-india";
    if (isStateEmptyOrGeneric) {
      if (WB_STATE_EXACT_VALUES.has(cNorm) || WB_EXACT_CITY_SLUGS.has(cSlug)) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Resolve the complete contact & WhatsApp policy for a given state / city.
 * Defaults safely to non-WB (+91 93314 88999) whenever location is absent or unknown.
 */
export function getContactPolicy(
  stateOrCity?: string | null,
  cityFallback?: string | null
): ContactPolicy {
  const isWB = isStrictlyWestBengal(stateOrCity, cityFallback);
  if (isWB) {
    return {
      isWestBengal: true,
      primaryPhone: WB_PRIMARY_PHONE,
      primaryTel: WB_PRIMARY_PHONE.replace(/[^+\d]/g, ""),
      phones: WB_PHONES,
      phoneDisplay: WB_PHONE_DISPLAY,
      whatsappPhone: GLOBAL_WHATSAPP_PHONE,
      whatsappDigits: GLOBAL_WHATSAPP_DIGITS,
      ownerDesk: "West Bengal Registered HQ Desk (Barrackpore)",
      assignedOwner: "Debabrata Sen",
      ownerEmail: "enterprise.east@advancecorporatesecurity.com",
    };
  }

  return {
    isWestBengal: false,
    primaryPhone: NATIONAL_PRIMARY_PHONE,
    primaryTel: NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, ""),
    phones: NATIONAL_PHONES,
    phoneDisplay: NATIONAL_PHONE_DISPLAY,
    whatsappPhone: GLOBAL_WHATSAPP_PHONE,
    whatsappDigits: GLOBAL_WHATSAPP_DIGITS,
    ownerDesk: "National & South Operations Desk (+91 93314 88999)",
    assignedOwner: "National Operations Desk",
    ownerEmail: "admin@advancecorporatesecurity.com",
  };
}

/**
 * Single global WhatsApp URL builder — ALWAYS routes to +91 93314 88999.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function phoneToTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
