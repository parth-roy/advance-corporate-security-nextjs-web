// ============================================================
// ACS — Single Source of Truth Configuration
// All NAP (Name, Address, Phone), social, domain, and SEO data
// MUST flow from this file. Never hardcode elsewhere.
// services / cities are imported from dedicated data files.
// ============================================================

import { ACS_SERVICES } from "./services";
import { ACS_CITIES } from "./cities";
import {
  GLOBAL_WHATSAPP_PHONE,
  GLOBAL_WHATSAPP_DIGITS,
  NATIONAL_PRIMARY_PHONE,
  NATIONAL_PHONES,
  NATIONAL_PHONE_DISPLAY,
  WB_PRIMARY_PHONE,
  WB_PHONES,
  WB_PHONE_DISPLAY,
  isStrictlyWestBengal,
  getContactPolicy,
  buildWhatsAppUrl,
  phoneToTelHref,
} from "./contactPolicy";

export const siteConfig = {
  // --- Brand Identity ---
  name: "Advance Corporate Security",
  shortName: "ACS",
  tagline: "Eastern India's Trusted Manpower & Facility Management Since 2000",
  description:
    "Advance Corporate Security (ACS) is a professionally managed, PSARA-licensed and ISO 9001:2015 certified Integrated B2B Industrial Workforce, Facility Management & Security Partner headquartered in Barrackpore (West Bengal) with a Regional Office in HSR Layout, Bengaluru (Karnataka), serving 850+ cities nationwide since 2000. We provide PSARA Security Guards, Bulk Blue-Collar Manpower, Warehouse Hamali Labour, Corporate Housekeeping, Pest Control, MEP Maintenance, Fire Fighting, Payroll Management, and Horticulture services.",
  foundedYear: 2000,
  certification: "ISO 9001:2015",
  founder: "Jai Gopal Roy",
  gstin: "19AJKPR7582B1ZR",
  pan: "AJKPR7582B",
  entityType: "Sole Proprietorship",
  statutoryTimeline:
    "Founded in 2000 as a private security and facility management proprietary enterprise by Mr. Jai Gopal Roy; formally registered under GSTIN 19AJKPR7582B1ZR upon enactment of the Central GST Act in July 2017.",
  psaraJurisdictions: ["West Bengal", "Delhi NCR", "Jharkhand"] as const,
  operationalHeadcount: "5000+",

  // --- Domain & URLs ---
  url: "https://advancecorporatesecurity.com",
  apiUrl: "https://api.advancecorporatesecurity.com",
  legacyUrl: "https://advancecorporate.in",

  // --- NAP (Name, Address, Phone) — DO NOT change format, used in JSON-LD ---
  address: {
    streetAddress: "1st Floor, Port Plaza, Port Blair Lane, Shanti Bazar Lane",
    addressLocality: "Barrackpore",
    addressRegion: "West Bengal",
    postalCode: "700120",
    addressCountry: "IN",
  },
  bengaluruAddress: {
    streetAddress:
      "No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560102",
    addressCountry: "IN",
  },
  offices: [
    {
      id: "west-bengal-hq",
      label: "West Bengal Office (Registered Corporate HQ)",
      shortLabel: "West Bengal HQ",
      badge: "West Bengal • Registered HQ",
      streetAddress: "1st Floor, Port Plaza, Port Blair Lane, Shanti Bazar Lane",
      addressLocality: "Barrackpore",
      addressRegion: "West Bengal",
      postalCode: "700120",
      addressCountry: "IN",
      fullAddress:
        "1st Floor, Port Plaza, Port Blair Lane, Shanti Bazar Lane, Barrackpore, West Bengal — 700120",
      mapsUrl: "https://share.google/zcmdLHlxS8Ih6TA3l",
      gbpUrl: "https://share.google/zcmdLHlxS8Ih6TA3l",
      serviceCoverage: "Eastern & Northern Hub: West Bengal, Delhi NCR, Jharkhand",
      phone: "+91 93399 88999",
      geo: { lat: 22.7591, lng: 88.3655 },
    },
    {
      id: "karnataka-bengaluru",
      label: "Karnataka & Bengaluru Regional Office",
      shortLabel: "Karnataka / Bengaluru Office",
      badge: "Karnataka • Bengaluru Office",
      streetAddress:
        "No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560102",
      addressCountry: "IN",
      fullAddress:
        "No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka — 560102",
      mapsUrl: "https://share.google/WPzVU7ayJqDkktpkx",
      gbpUrl: "https://share.google/WPzVU7ayJqDkktpkx",
      serviceCoverage: "Southern Industrial Hub: Bengaluru, KIADB & All 31 Karnataka Districts",
      phone: "+91 93314 88999",
      geo: { lat: 12.9141, lng: 77.6387 },
    },
  ] as const,
  phone: WB_PRIMARY_PHONE,
  nationalPhone: NATIONAL_PRIMARY_PHONE,
  karnatakaPhone: NATIONAL_PRIMARY_PHONE,
  whatsapp: GLOBAL_WHATSAPP_PHONE,
  whatsappDigits: GLOBAL_WHATSAPP_DIGITS,
  phones: WB_PHONES,
  nationalPhones: NATIONAL_PHONES,
  phoneDisplay: WB_PHONE_DISPLAY,
  nationalPhoneDisplay: NATIONAL_PHONE_DISPLAY,
  karnatakaPhoneDisplay: NATIONAL_PHONE_DISPLAY,
  email: "admin@advancecorporatesecurity.com",
  adminEmail: "admin@advancecorporatesecurity.com",

  // --- Verified Google Business Profiles (GBP) ---
  gbp: {
    westBengal: "https://share.google/zcmdLHlxS8Ih6TA3l",
    karnataka: "https://share.google/WPzVU7ayJqDkktpkx",
  },

  // --- Social (Official profile URLs only, never raw phone numbers) ---
  social: {
    facebook: "",
    linkedin: "",
    twitter: "",
    instagram: "",
    youtube: "",
    whatsapp: "",
  },

  // --- Geographic Coordinates (for LocalBusiness schema) ---
  geo: {
    lat: 22.7591,
    lng: 88.3655, // Barrackpore, Kolkata
  },
  bengaluruGeo: {
    lat: 12.9141,
    lng: 77.6387, // HSR Layout 6th Sector, Outer Ring Road, Bengaluru
  },

  // --- JSON-LD Entity IDs ---
  entityId: "https://advancecorporatesecurity.com/#organization",
  websiteId: "https://advancecorporatesecurity.com/#website",

  // --- All 17 Services from ACS Brochure (imported from services.ts) ---
  services: ACS_SERVICES,

  // --- 580+ Pan-India Cities (imported from cities.ts) ---
  cities: ACS_CITIES,

  // --- Stats (for hero / about section) ---
  stats: [
    { label: "Years of Excellence", value: "25+" },
    { label: "Trained Professionals", value: "5000+" },
    { label: "Pan India Presence", value: "500+" },
    { label: "Government Clients", value: "50+" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export {
  GLOBAL_WHATSAPP_PHONE,
  GLOBAL_WHATSAPP_DIGITS,
  NATIONAL_PRIMARY_PHONE,
  NATIONAL_PHONES,
  NATIONAL_PHONE_DISPLAY,
  WB_PRIMARY_PHONE,
  WB_PHONES,
  WB_PHONE_DISPLAY,
  isStrictlyWestBengal,
  getContactPolicy,
  buildWhatsAppUrl,
  phoneToTelHref,
};

export function isKarnatakaRegion(stateOrCity?: string | null): boolean {
  if (!stateOrCity) return false;
  const s = stateOrCity.toLowerCase().trim();
  return s === "karnataka" || s.includes("karnataka") || s === "bengaluru" || s === "bangalore";
}

export function isWestBengalRegion(stateOrCity?: string | null): boolean {
  return isStrictlyWestBengal(stateOrCity);
}

/**
 * STRICT CALL NUMBER ROUTING:
 * - West Bengal ONLY → +91 93399 88999
 * - Everywhere else (all other states, UTs, Pan-India, unknown) → +91 93314 88999
 */
export function getRegionalPhone(stateOrCity?: string | null): string {
  return getContactPolicy(stateOrCity).primaryPhone;
}

export function getRegionalPhones(stateOrCity?: string | null): readonly string[] {
  return getContactPolicy(stateOrCity).phones;
}

export function getRegionalPhoneDisplay(stateOrCity?: string | null): string {
  return getContactPolicy(stateOrCity).phoneDisplay;
}

export function getRegionalGbpUrl(stateOrCity?: string | null): string {
  return isStrictlyWestBengal(stateOrCity)
    ? siteConfig.gbp.westBengal
    : siteConfig.gbp.karnataka;
}