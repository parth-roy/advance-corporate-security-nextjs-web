// ============================================================
// ACS — Single Source of Truth Configuration
// All NAP (Name, Address, Phone), social, domain, and SEO data
// MUST flow from this file. Never hardcode elsewhere.
// services / cities are imported from dedicated data files.
// ============================================================

import { ACS_SERVICES } from "./services";
import { ACS_CITIES } from "./cities";

export const siteConfig = {
  // --- Brand Identity ---
  name: "Advance Corporate Security",
  shortName: "ACS",
  tagline: "Eastern India's Trusted Manpower & Facility Management Since 2000",
  description:
    "Advance Corporate Security (ACS) is a professionally managed, PSARA-licensed and ISO 9001:2015 certified Facility Management and Manpower Outsourcing company serving Eastern India, NCR & 500+ cities since 2000. We provide Security Guard Services, Corporate Housekeeping, Manpower Outsourcing, Pest Control, MEP Maintenance, Fire Fighting, Surveillance, Placement, Payroll Management, and Horticulture services.",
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
  phone: "+91 93399 88999",
  phones: [
    "+91 93399 88999",
    "+91 79801 47044",
    "+91 94770 06681",
  ],
  phoneDisplay: "+91 93399 88999 / +91 79801 47044 / +91 94770 06681",
  email: "advancedcorporatesecurityj@gmail.com",
  adminEmail: "advancedcorporatesecurityj@gmail.com",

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