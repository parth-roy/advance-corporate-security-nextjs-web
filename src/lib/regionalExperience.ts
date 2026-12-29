// ============================================================
// ACS — Unified Regional Experience Engine (Lightweight Client/Server Module)
// Powers real-time city & region personalization across Homepage, Footer,
// Calculator, and Dedicated Pages without bundling heavy 440KB dictionaries.
// ============================================================

import type { ACSCity } from "./cities";
import { WB_WAGES_ZONE_A, WB_CURRENT_PERIOD } from "./wb-wages";
import { KA_WAGES_ZONE_1, KA_CURRENT_PERIOD } from "./ka-wages";
import { MH_WAGES_ZONE_I, MH_WAGES_ENG_ZONE_I, MH_CURRENT_PERIOD } from "./mh-wages";
import { NCR_WAGES_DELHI, NCR_CURRENT_PERIOD } from "./ncr-wages";
import { getItiLocationBySlug, getItiLocationsByState } from "./data/iti-locations";
import { getContactPolicy } from "./contactPolicy";

export type RegionId =
  | "delhi-ncr"
  | "karnataka"
  | "west-bengal-east"
  | "maharashtra-west"
  | "south-metro"
  | "pan-india";

export type CalculatorZoneKey =
  | "wb-zone-a"
  | "wb-zone-b"
  | "delhi-ncr"
  | "maharashtra-zone-1"
  | "karnataka-zone-1"
  | "central-sphere";

export interface RegionalCorridorCard {
  name: string;
  hub: string;
  sla: string;
  scope: string;
  href: string;
}

export interface RegionalSvgSpoke {
  label: string;
  sla: string;
}

export interface RegionalFooterLink {
  label: string;
  href: string;
  variant: "corridor" | "park";
}

export interface RegionalExperienceConfig {
  regionId: RegionId;
  regionLabel: string;
  commandDeskTitle: string;
  primaryOfficeId: "west-bengal-hq" | "karnataka-bengaluru";
  isWestBengal: boolean;
  primaryPhone: string;
  phones: string[];
  whatsappPhone: string;
  whatsappDigits: string;
  psaraStatusBadge: string;
  psaraNote: string;
  mobilizationSla: string;
  trustStripLabel: string;
  heroLocationSummary: string;
  wageShield: {
    code: string;
    title: string;
    detail: string;
    href: string;
  };
  competitiveBeltHeadline: string;
  competitiveBeltDetail: string;
  corridorHeading: string;
  corridorDescription: string;
  svgCenterHub: string;
  svgCenterSub: string;
  svgSpokes: [
    RegionalSvgSpoke,
    RegionalSvgSpoke,
    RegionalSvgSpoke,
    RegionalSvgSpoke,
    RegionalSvgSpoke
  ];
  corridors: RegionalCorridorCard[];
  barracksHighlight: string;
  footerBarHeading: string;
  footerBarSubtext: string;
  footerStateBadge: { label: string; href: string };
  footerLinks: RegionalFooterLink[];
  defaultCalculatorZone: CalculatorZoneKey;
  localSectorsHighlight: string[];
  regionalLabourOffice: string;
}

const DELHI_NCR_CITIES = new Set([
  "delhi",
  "new-delhi",
  "gurugram",
  "gurgaon",
  "manesar",
  "noida",
  "greater-noida",
  "noida-extension",
  "faridabad",
  "ghaziabad",
  "bhiwadi",
  "bahadurgarh",
  "sonipat",
  "kundli",
  "ballabgarh",
  "dwarka",
  "rohini",
  "saket",
  "janakpuri",
  "laxmi-nagar",
  "ndmc",
]);

const EAST_INDIA_STATES = new Set([
  "west-bengal",
  "odisha",
  "jharkhand",
  "bihar",
  "assam",
  "tripura",
  "sikkim",
  "manipur",
  "meghalaya",
]);

const WEST_INDIA_STATES = new Set([
  "maharashtra",
  "gujarat",
  "goa",
  "madhya-pradesh",
]);

const SOUTH_METRO_STATES = new Set([
  "telangana",
  "tamil-nadu",
  "kerala",
  "andhra-pradesh",
  "puducherry",
]);

export function resolveRegionId(city: Pick<ACSCity, "slug" | "stateSlug">): RegionId {
  const slug = (city.slug || "").toLowerCase();
  const stateSlug = (city.stateSlug || "").toLowerCase();

  if (
    stateSlug === "karnataka" ||
    [
      "bengaluru", "bangalore", "peenya", "hoskote", "bidadi", "bommasandra", "whitefield",
      "electronic-city", "jigani", "devanahalli", "dobbaspet", "yelahanka", "narasapura",
      "vemgal", "malur", "harohalli", "nelamangala", "doddaballapur", "vasanthanarasapura",
      "mysuru", "mysore", "nanjangud", "hebbal-mysore", "mangaluru", "mangalore", "baikampady",
      "hubli", "hubballi", "hubli-and-dharwad", "dharwad", "belgaum", "belagavi", "ballari",
      "bellary", "tumakuru", "tumkur", "udupi", "kolar", "mandya", "hassan", "raichur",
      "bidar", "chitradurga", "davangere", "shivamogga", "shimoga", "hospet", "bijapur",
      "kalaburagi", "gulbarga", "koppal", "yadgir", "karwar", "chamarajanagar",
      "chikkaballapur", "kodagu", "bagalkot", "gangawati", "ranibennur", "bhadravati",
      "robertson-pet", "gadag-and-betigeri", "kgf", "koramangala", "indiranagar",
      "jayanagar", "hsr-layout", "marathahalli", "bellandur",
    ].includes(slug)
  ) {
    return "karnataka";
  }
  if (
    stateSlug === "delhi" ||
    stateSlug === "haryana" ||
    stateSlug === "chandigarh" ||
    DELHI_NCR_CITIES.has(slug)
  ) {
    return "delhi-ncr";
  }
  if (EAST_INDIA_STATES.has(stateSlug)) {
    return "west-bengal-east";
  }
  if (WEST_INDIA_STATES.has(stateSlug)) {
    return "maharashtra-west";
  }
  if (SOUTH_METRO_STATES.has(stateSlug)) {
    return "south-metro";
  }
  return "pan-india";
}

type RegionalExperienceBase = Omit<
  RegionalExperienceConfig,
  "isWestBengal" | "primaryPhone" | "phones" | "whatsappPhone" | "whatsappDigits"
>;

function getRegionalExperienceBase(city: ACSCity): RegionalExperienceBase {
  const regionId = resolveRegionId(city);
  const cityName = city.name || "Kolkata";
  const citySlug = city.slug || "kolkata";
  const stateName = city.state || "West Bengal";
  const stateSlug = city.stateSlug || "west-bengal";

  switch (regionId) {
    case "delhi-ncr":
      return {
        regionId,
        regionLabel: "Delhi NCR & Northern Industrial Belt",
        commandDeskTitle: "Delhi NCR Command & Operations Desk",
        primaryOfficeId: "west-bengal-hq",
        psaraStatusBadge: "Direct Manpower & Soft IFM (Delhi NCR)",
        psaraNote:
          "Direct ACS employer-of-record EPF, ESIC, OSH/CLRA & NCR Minimum Wage compliance across Delhi, Gurugram, Manesar, Noida & Faridabad. Guarding services outside WB/Jharkhand operate strictly via compliant partner frameworks.",
        mobilizationSla: "24–48 Hours",
        trustStripLabel: "Delhi NCR • Okhla, Manesar, Noida & PSU Track",
        heroLocationSummary: `Direct PSARA Form-V licensed security in ${cityName} & ${stateName}, plus mechanized Soft IFM and CLRA-compliant industrial manpower across Okhla, IMT Manesar, Gurugram, Noida SEZ & Faridabad.`,
        wageShield: {
          code: `Delhi / NCR ${NCR_CURRENT_PERIOD.split(" ")[0]} 2026`,
          title: "Delhi NCR Statutory Wage Parity Across Trades",
          detail: `Transparent Delhi NCT statutory wages (₹${NCR_WAGES_DELHI.unskilled.monthly.toLocaleString("en-IN")}+ Unskilled / ₹${NCR_WAGES_DELHI.skilled.monthly.toLocaleString("en-IN")}+ Skilled) & Haryana/UP NCR compliance eliminating broker attrition and site stoppages.`,
          href: "/rate-card-calculator",
        },
        competitiveBeltHeadline: "Deep NCR, Auto-Belt & Industrial Estate Command",
        competitiveBeltDetail: `Dedicated field supervision across ${cityName}, Okhla Ph I–III, Bawana, IMT Manesar, Udyog Vihar, Noida Phase-II, Greater Noida & Faridabad delivering < 4-hour on-site escalation.`,
        corridorHeading: `${cityName}, Okhla, Manesar & Noida Command Corridors`,
        corridorDescription: `Backed by active standby teams in Delhi NCR and full statutory payroll compliance, ACS mobilizes verified Soft IFM housekeeping, MEP technicians, and warehouse/factory manpower across ${cityName} and NCR within 24–48 hours.`,
        svgCenterHub: "DELHI NCR",
        svgCenterSub: "PSARA COMMAND",
        svgSpokes: [
          { label: "OKHLA / BAWANA", sla: "24h" },
          { label: "GURUGRAM-MANESAR", sla: "24h" },
          { label: "NOIDA / GR. NOIDA", sla: "24-36h" },
          { label: "FARIDABAD NIT", sla: "24-48h" },
          { label: "BHIWADI / KUNDLI", sla: "48h" },
        ],
        corridors: [
          {
            name: "Okhla Phase I–III & South Delhi",
            hub: "Delhi Industrial & Corporate CBD",
            sla: "24 Hours",
            scope: "PSARA Gate Security, Corporate Soft IFM, Office Boys, MEP & Export Unit Staffing",
            href: "/location/delhi",
          },
          {
            name: "Gurugram Udyog Vihar & IMT Manesar",
            hub: "Haryana Auto, 3PL & Tech Corridor",
            sla: "24–36 Hours",
            scope: "IT Park Concierge Security, Auto Assembly Helpers, Forklift & Warehouse Loaders",
            href: "/location/gurugram",
          },
          {
            name: "Noida Phase-II, NSEZ & Greater Noida",
            hub: "EMS Electronics & Expressway Zone",
            sla: "24–36 Hours",
            scope: "Cleanroom Housekeeping, EMS Line Helpers, HT/LT Electricians & HVAC Techs",
            href: "/location/noida",
          },
          {
            name: "Bawana, Narela & Mundka DSIIDC",
            hub: "North & West Delhi Logistics Hub",
            sla: "24–48 Hours",
            scope: "Godown Hamali Loading/Unloading, Plastic/Packaging Helpers & Weighbridge Guards",
            href: "/location/new-delhi",
          },
          {
            name: "Faridabad NIT, Ballabgarh & IMT",
            hub: "NH-19 Heavy Engineering Belt",
            sla: "24–48 Hours",
            scope: "Factory General Helpers, CNC/Lathe Operators, Armed Sentries & Shift Supervisors",
            href: "/location/faridabad",
          },
          {
            name: "Sahibabad, Ghaziabad & Bhiwadi",
            hub: "Eastern & Southern NCR Freight Axis",
            sla: "36–48 Hours",
            scope: "3PL Fulfillment Pickers/Packers, Cold-Chain Refrigeration Techs & QRT Patrols",
            href: "/location/ghaziabad",
          },
        ],
        barracksHighlight:
          "Active standby guard pools and field supervision across Delhi NCR (Okhla, Bawana, Gurugram, IMT Manesar, Noida & Faridabad) for 24–48 hr deployment.",
        footerBarHeading: "Delhi NCR & Northern Industrial Corridors & Manufacturing Hubs",
        footerBarSubtext:
          "Warehouse loading, factory staffing, Soft IFM & technical MEP mobilization across Delhi, Gurugram, Noida & Faridabad",
        footerStateBadge: { label: "Delhi NCR Hubs", href: "/location/state/delhi" },
        footerLinks: [
          { label: "Delhi Industrial Core", href: "/location/delhi", variant: "corridor" },
          { label: "Gurugram & Udyog Vihar", href: "/location/gurugram", variant: "corridor" },
          { label: "IMT Manesar Auto Belt", href: "/location/manesar", variant: "corridor" },
          { label: "Noida & NSEZ Hub", href: "/location/noida", variant: "corridor" },
          { label: "Greater Noida Ecotech", href: "/location/greater-noida", variant: "corridor" },
          { label: "Faridabad IMT Belt", href: "/location/faridabad", variant: "park" },
          { label: "Ghaziabad Sahibabad", href: "/location/ghaziabad", variant: "park" },
          { label: "Dwarka Corporate Zone", href: "/location/dwarka", variant: "park" },
          { label: "Saket Commercial CBD", href: "/location/saket", variant: "park" },
        ],
        defaultCalculatorZone: "delhi-ncr",
        localSectorsHighlight: [
          "IT Parks & GCCs (Gurugram / Noida)",
          "Auto Ancillaries (IMT Manesar / Faridabad)",
          "E-Commerce & 3PL Hubs (Bilaspur / Kundli)",
          "EMS Electronics & Export Houses (Okhla / NSEZ)",
        ],
        regionalLabourOffice: "Office of the Labour Commissioner, Govt. of NCT of Delhi / Haryana Labour Dept.",
      };

    case "karnataka":
      return {
        regionId,
        regionLabel: "Karnataka & Bengaluru Industrial Grid (All 31 Districts)",
        commandDeskTitle: "Karnataka & Bengaluru Regional Office (HSR Layout)",
        primaryOfficeId: "karnataka-bengaluru",
        psaraStatusBadge: "HSR Layout Bengaluru Regional Office",
        psaraNote: `Coordinated directly from our Karnataka Regional Office in HSR Layout (Bengaluru — 560102), adhering to Notification No. KAE 411 LWA 2023, KLWF (₹50/₹100), EPF (13%) & ESIC/Workmen's Comp.`,
        mobilizationSla: "24–48 Hours",
        trustStripLabel: "Bengaluru Regional HQ • 31 KA Districts & 80+ KIADB Parks",
        heroLocationSummary: `Managed directly from our HSR Layout, Bengaluru Regional Office — deploying verified Blue-Collar Manpower, mechanized IT/industrial Soft IFM & 5–500+ KIADB factory/warehouse workers across ${cityName} & all 31 Karnataka districts.`,
        wageShield: {
          code: "KA KAE 411 LWA 2023 (22 May 2026)",
          title: "Karnataka Unified Statutory Wage Parity",
          detail: `Transparent Zone 1 Greater Bengaluru (₹${KA_WAGES_ZONE_1.unskilled.monthly.toLocaleString("en-IN")}+ Unskilled / ₹${KA_WAGES_ZONE_1.skilled.monthly.toLocaleString("en-IN")}+ Skilled incl. VDA) & Zone 2/3 billing under the 22 May 2026 notification (under High Court challenge; no stay reported as of 8 December 2026).`,
          href: "/procurement/minimum-wages-karnataka",
        },
        competitiveBeltHeadline: "Deep Bengaluru, KIADB & 31-District Field Command",
        competitiveBeltDetail: `Direct HSR Layout Bengaluru Regional Office supervision across ${cityName}, Peenya, Hoskote, Bommasandra, Jigani, Bidadi, Narasapura & Mysuru delivering < 4-hour on-site escalation.`,
        corridorHeading: `${cityName}, Peenya, Hoskote & Bidadi Command Corridors`,
        corridorDescription: `Powered by our HSR Layout Regional Command Office in Bengaluru and active staging benches across all 31 districts, ACS mobilizes verified guards, Soft IFM crews, and KIADB factory/warehouse teams in ${cityName} within 12–24 hours.`,
        svgCenterHub: "BENGALURU",
        svgCenterSub: "HSR REGIONAL HQ",
        svgSpokes: [
          { label: "PEENYA PH 1–4", sla: "12-24h" },
          { label: "HOSKOTE 3PL", sla: "12-24h" },
          { label: "BOMMASANDRA", sla: "12-24h" },
          { label: "BIDADI-MYSURU", sla: "24h" },
          { label: "NARASAPURA EV", sla: "24h" },
        ],
        corridors: [
          {
            name: "Peenya – Tumakuru NH-48 Axis",
            hub: "Peenya Ph 1–4 & Vasanthanarasapura",
            sla: "12–24 Hours",
            scope: "MSME Machine Operators, Factory Helpers, Gate Security & HT/LT Electricians",
            href: "/corridors/bengaluru-tumakuru-mega-manufacturing-axis",
          },
          {
            name: "Hoskote – Narasapura – Kolar NH-75",
            hub: "3PL Warehouses & EV/EMS Plants",
            sla: "12–24 Hours",
            scope: "Bulk Loading/Unloading (Hamali), Pickers/Packers, Forklift Staff & Cold-Chain Techs",
            href: "/corridors/bengaluru-airport-kolar-aerospace-corridor",
          },
          {
            name: "Bommasandra, Jigani & Electronic City",
            hub: "Hosur Road Pharma & Tech Belt",
            sla: "12–24 Hours",
            scope: "IT Park Soft IFM Housekeeping, Biotech Cleanroom Crews & Biometric Gate Security",
            href: "/industrial-parks/bommasandra-jigani-complex",
          },
          {
            name: "Bidadi – Harohalli – Mysuru NH-275",
            hub: "Toyota/Auto & Heavy Mfg Corridor",
            sla: "24 Hours",
            scope: "3-Shift Assembly Line Manpower, Industrial Plumbers, Riggers & Perimeter Security",
            href: "/corridors/mysuru-bidadi-auto-precision-corridor",
          },
          {
            name: "Devanahalli Aerospace SEZ & BLR Cargo",
            hub: "KIADB Hi-Tech & Air Cargo Hub",
            sla: "24 Hours",
            scope: "Aerospace Security Protocols, Air-Freight Loaders, HVAC Chillers & Fire Marshals",
            href: "/industrial-parks/devanahalli-aerospace-park",
          },
          {
            name: "Hubballi-Dharwad, Belagavi & Mangaluru",
            hub: "North & Coastal Karnataka Nodes",
            sla: "24–48 Hours",
            scope: "Foundry/Port Manpower, Multi-Shift Security & Turnkey CLRA Third-Party Payroll",
            href: "/corridors/bmic-dharwad-belagavi-economic-node",
          },
        ],
        barracksHighlight:
          "Operated from our HSR Layout, Bengaluru Regional Office with standby manpower pools across Peenya, Hoskote, Bommasandra, Bidadi, Narasapura, Mysuru & Hubballi-Dharwad.",
        footerBarHeading: "Karnataka & Bengaluru KIADB Industrial Corridors & Tech Parks",
        footerBarSubtext:
          "HSR Layout Regional Command • Bulk KIADB manpower, warehouse Hamali & MEP across all 31 Karnataka districts",
        footerStateBadge: { label: "Karnataka (31 Districts)", href: "/location/state/karnataka" },
        footerLinks: [
          { label: "Peenya–Tumakuru Axis", href: "/corridors/bengaluru-tumakuru-mega-manufacturing-axis", variant: "corridor" },
          { label: "BLR Airport–Narasapura", href: "/corridors/bengaluru-airport-kolar-aerospace-corridor", variant: "corridor" },
          { label: "Bidadi–Mysuru Belt", href: "/corridors/mysuru-bidadi-auto-precision-corridor", variant: "corridor" },
          { label: "Hubballi–Belagavi BMIC", href: "/corridors/bmic-dharwad-belagavi-economic-node", variant: "corridor" },
          { label: "Ballari Steel Belt", href: "/corridors/ballari-chitradurga-steel-minerals-belt", variant: "corridor" },
          { label: "Peenya Industrial Area", href: "/industrial-parks/peenya-industrial-area", variant: "park" },
          { label: "Bommasandra–Jigani", href: "/industrial-parks/bommasandra-jigani-complex", variant: "park" },
          { label: "Bidadi KIADB", href: "/industrial-parks/bidadi-industrial-area", variant: "park" },
          { label: "Narasapura KIADB", href: "/industrial-parks/narasapura-industrial-area", variant: "park" },
          { label: "Devanahalli Aerospace", href: "/industrial-parks/devanahalli-aerospace-park", variant: "park" },
        ],
        defaultCalculatorZone: "karnataka-zone-1",
        localSectorsHighlight: [
          "IT Parks & ORR Tech Campuses (Bengaluru)",
          "3PL Mega Warehouses (Hoskote / Dobbaspet)",
          "Aerospace, EV & EMS Plants (Devanahalli / Narasapura)",
          "Precision MSMEs & Auto (Peenya / Bidadi)",
        ],
        regionalLabourOffice: "Karnataka Labour Department (Karmika Bhavana, Bengaluru)",
      };

    case "maharashtra-west":
      return {
        regionId,
        regionLabel: "Maharashtra & Western MIDC Industrial Grid",
        commandDeskTitle: "Maharashtra MIDC & Western Command Desk",
        primaryOfficeId: "karnataka-bengaluru",
        psaraStatusBadge: "MIDC & Mathadi Compliant Operations",
        psaraNote: `100% compliant with Maharashtra Minimum Wages Zone I/II/III (${MH_CURRENT_PERIOD}), MLWF (₹25/₹75), and Mathadi Act Section 5/22 mechanized handling exemptions.`,
        mobilizationSla: "24–48 Hours",
        trustStripLabel: "Maharashtra MIDC • Mumbai, Pune, Bhiwandi & Nagpur Track",
        heroLocationSummary: `Deploying compliant security, Soft IFM housekeeping, and Mathadi-dispute-free mechanized logistics & MIDC factory teams across ${cityName}, ${stateName}, Chakan, Bhiwandi, Taloja & Pune.`,
        wageShield: {
          code: `MH ${MH_CURRENT_PERIOD.split(" ")[0]} 2026 Zone I`,
          title: "Maharashtra Zone I/II/III & Mathadi Shield",
          detail: `Transparent Shops (₹${MH_WAGES_ZONE_I.unskilled.monthly.toLocaleString("en-IN")}+) & Engineering (₹${MH_WAGES_ENG_ZONE_I.unskilled.monthly.toLocaleString("en-IN")}+) schedules with MLWF & mechanized Mathadi Sec 5/22 compliance.`,
          href: "/procurement/security-minimum-wages-maharashtra",
        },
        competitiveBeltHeadline: "Deep MIDC, JNPT Port & Auto-Cluster Command",
        competitiveBeltDetail: `Active operations across ${cityName}, Chakan MIDC, Bhiwandi 3PL parks, Taloja, Hinjawadi IT Park, Ranjangaon & Nagpur Butibori delivering < 4-hour supervisory escalation.`,
        corridorHeading: `${cityName}, Chakan, Bhiwandi & Pune MIDC Corridors`,
        corridorDescription: `Backed by Western India operational teams and strict Mathadi Act compliance across MIDC estates, ACS mobilizes verified security, Soft IFM, and industrial manpower in ${cityName} within 24–48 hours.`,
        svgCenterHub: "MUMBAI-PUNE",
        svgCenterSub: "MIDC COMMAND",
        svgSpokes: [
          { label: "BHIWANDI 3PL", sla: "24h" },
          { label: "CHAKAN MIDC", sla: "24-36h" },
          { label: "TALOJA / JNPT", sla: "24h" },
          { label: "HINJAWADI IT", sla: "24h" },
          { label: "NAGPUR-AURIC", sla: "36-48h" },
        ],
        corridors: [
          {
            name: "Bhiwandi – Thane – JNPT Logistics Axis",
            hub: "Mumbai MMR & Raigad Port Belt",
            sla: "24 Hours",
            scope: "Mechanized 3PL Loaders, Container Stuffing, Weighbridge & Port Gate Guarding",
            href: "/corridors/mumbai-thane-raigad-jnpt-corridor",
          },
          {
            name: "Chakan – Talegaon – Pimpri Auto MIDC",
            hub: "Pune Automotive & Precision Belt",
            sla: "24–36 Hours",
            scope: "Assembly Line Helpers, CNC/Welders, HT/LT Electricians & Shift Supervisors",
            href: "/corridors/pune-chakan-talegaon-auto-axis",
          },
          {
            name: "Hinjawadi IT Park & Ranjangaon",
            hub: "Pune Tech & 5-Star MIDC Hub",
            sla: "24 Hours",
            scope: "IT Campus Housekeeping ROI, HVAC/Chiller Techs, Office Support & Access Control",
            href: "/industrial-parks/hinjawadi-infotech-park",
          },
          {
            name: "Taloja MIDC & Navi Mumbai Chemical",
            hub: "Raigad Pharma & Cold-Chain Zone",
            sla: "24–36 Hours",
            scope: "Hazchem Safety Sentries, STP/WTP Utility Operators & Industrial Plumbers",
            href: "/industrial-parks/taloja-midc",
          },
          {
            name: "AURIC Shendra-Bidkin & Nashik Ambad",
            hub: "DMIC Smart Industrial Corridor",
            sla: "36–48 Hours",
            scope: "Greenfield Plant Staffing, Factory Helpers, Riggers & CLRA Third-Party Payroll",
            href: "/corridors/aurangabad-auric-dmic-corridor",
          },
          {
            name: "Nagpur Butibori MIHAN Mega Hub",
            hub: "Central India Multimodal Logistics",
            sla: "36–48 Hours",
            scope: "5-Star MIDC Security, Warehouse Pickers/Packers & MEP Maintenance Crew",
            href: "/corridors/nagpur-vidarbha-heavy-logistics-corridor",
          },
        ],
        barracksHighlight:
          "Active mobilization benches across Mumbai MMR, Bhiwandi, Taloja, Pune Chakan, Hinjawadi, Nashik, AURIC & Nagpur Butibori.",
        footerBarHeading: "Maharashtra & Western MIDC Industrial Corridors & Logistics Parks",
        footerBarSubtext:
          "Mathadi Sec 5/22 compliant logistics crews, MIDC factory staffing & IT Park Soft IFM across Maharashtra",
        footerStateBadge: { label: "Maharashtra MIDC", href: "/location/state/maharashtra" },
        footerLinks: [
          { label: "Mumbai–Thane–JNPT", href: "/corridors/mumbai-thane-raigad-jnpt-corridor", variant: "corridor" },
          { label: "Pune–Chakan Auto Axis", href: "/corridors/pune-chakan-talegaon-auto-axis", variant: "corridor" },
          { label: "AURIC–DMIC Belt", href: "/corridors/aurangabad-auric-dmic-corridor", variant: "corridor" },
          { label: "Nagpur Butibori MIHAN", href: "/corridors/nagpur-vidarbha-heavy-logistics-corridor", variant: "corridor" },
          { label: "Nashik Ambad MIDC", href: "/corridors/nashik-ambad-precision-engineering-corridor", variant: "corridor" },
          { label: "Chakan MIDC", href: "/industrial-parks/chakan-midc", variant: "park" },
          { label: "Taloja MIDC", href: "/industrial-parks/taloja-midc", variant: "park" },
          { label: "Hinjawadi IT Park", href: "/industrial-parks/hinjawadi-infotech-park", variant: "park" },
          { label: "Ranjangaon MIDC", href: "/industrial-parks/ranjangaon-five-star-midc", variant: "park" },
          { label: "Butibori 5-Star MIDC", href: "/industrial-parks/butibori-five-star-midc", variant: "park" },
        ],
        defaultCalculatorZone: "maharashtra-zone-1",
        localSectorsHighlight: [
          "Auto & EV Manufacturing (Chakan / Ranjangaon)",
          "3PL Logistics & JNPT Container Hubs (Bhiwandi / Taloja)",
          "IT Parks & BFSI Campuses (Mumbai / Hinjawadi)",
          "Heavy Engineering & Chemicals (Nashik / Butibori)",
        ],
        regionalLabourOffice: "Maharashtra Labour Commissionerate & Mathadi Compliance Desk",
      };

    case "south-metro":
      return {
        regionId,
        regionLabel: "Southern India Industrial & Tech Corridors",
        commandDeskTitle: "Southern Command (Coordinated via Bengaluru HSR Regional Office)",
        primaryOfficeId: "karnataka-bengaluru",
        psaraStatusBadge: "Southern Regional Desk (Bengaluru HQ)",
        psaraNote: `Coordinated via our HSR Layout Bengaluru Regional Office with 100% EPF (13%), ESIC (3.25%), ${stateName} Minimum Wage & Labour Welfare Fund compliance.`,
        mobilizationSla: "24–48 Hours",
        trustStripLabel: "Southern India • Bengaluru HQ, Chennai, Hyderabad & Kochi",
        heroLocationSummary: `Coordinated from our HSR Layout, Bengaluru Regional Office — delivering Soft IFM, MEP technicians, bulk warehouse & factory manpower, and compliant security solutions in ${cityName}, ${stateName}.`,
        wageShield: {
          code: `${stateName} Statutory Parity`,
          title: "State Sphere & Central Sphere Audit Compliance",
          detail: `100% compliant ${stateName} Minimum Wage billing, 13% EPF ECRs, 3.25% ESIC, Statutory Bonus & LWF remittances eliminating Principal Employer risk.`,
          href: "/compliance",
        },
        competitiveBeltHeadline: "Southern Auto, Pharma & IT Park Command",
        competitiveBeltDetail: `Coordinated supervision from our Bengaluru Regional HQ across ${cityName}, ${stateName}, Hyderabad Pharma/HITEC hubs, Sriperumbudur-Oragadam auto belts, and Kochi InfoPark.`,
        corridorHeading: `${cityName}, Hyderabad & Chennai Southern Corridors`,
        corridorDescription: `Backed by our HSR Layout Bengaluru Regional Office and Southern India operations network, ACS deploys facility management, MEP maintenance, and industrial workforce in ${cityName} within 24–48 hours.`,
        svgCenterHub: "SOUTH HUB",
        svgCenterSub: "BLR REGIONAL HQ",
        svgSpokes: [
          { label: cityName.toUpperCase().slice(0, 14), sla: "24-48h" },
          { label: "BENGALURU HQ", sla: "12-24h" },
          { label: "CHENNAI-ORAGADAM", sla: "24-48h" },
          { label: "HYDERABAD HITEC", sla: "24-48h" },
          { label: "COIMBATORE-KOCHI", sla: "36-48h" },
        ],
        corridors: [
          {
            name: `${cityName} Commercial & Industrial Hub`,
            hub: `${stateName} Core Deployment`,
            sla: "24–48 Hours",
            scope: "Mechanized Soft IFM, Corporate Guarding, Office Support, HVAC & Electricians",
            href: `/location/${citySlug}`,
          },
          {
            name: "Bengaluru Southern Regional Command",
            hub: "HSR Layout HQ • Peenya & Hoskote",
            sla: "12–24 Hours",
            scope: "Southern India Dispatch Center, Bulk Hamali & KIADB Plant Workforce",
            href: "/location/state/karnataka",
          },
          {
            name: "Hyderabad HITEC, Genome Valley & Shamshabad",
            hub: "Telangana Pharma & IT Corridor",
            sla: "24–48 Hours",
            scope: "Cleanroom Housekeeping, Bio-Pharma Utility Plumbers, Chiller Techs & Security",
            href: "/location/hyderabad",
          },
          {
            name: "Chennai Sriperumbudur & Oragadam",
            hub: "Tamil Nadu Auto & Port Axis",
            sla: "24–48 Hours",
            scope: "Automotive Assembly Helpers, Container Stuffing, Machine Operators & Patrols",
            href: "/location/chennai",
          },
          {
            name: "Hosur & Coimbatore Engineering Belt",
            hub: "EV, Textile & Foundry Corridor",
            sla: "36–48 Hours",
            scope: "CNC/Lathe Operators, Factory Helpers, Certified Wiremen & Gate Control",
            href: "/location/coimbatore",
          },
          {
            name: "Kochi InfoPark & Visakhapatnam Port",
            hub: "Coastal Logistics & Maritime Hub",
            sla: "36–48 Hours",
            scope: "Port/Warehouse Security, Marine Cold-Chain HVAC & Facility Management",
            href: "/location/kochi",
          },
        ],
        barracksHighlight:
          "Coordinated via our HSR Layout Bengaluru Regional Office with rapid mobilization across Hyderabad, Chennai, Coimbatore, Kochi & Southern industrial belts.",
        footerBarHeading: `Southern India & ${stateName} Industrial & Tech Hubs`,
        footerBarSubtext:
          "HSR Layout Bengaluru Regional Command • Serving IT Parks, Auto Plants, Pharma & 3PL Warehouses across South India",
        footerStateBadge: { label: `${stateName} Hub`, href: `/location/state/${stateSlug}` },
        footerLinks: [
          { label: `${cityName} Services`, href: `/location/${citySlug}`, variant: "corridor" },
          { label: "Bengaluru Regional HQ", href: "/location/bengaluru", variant: "corridor" },
          { label: "Hyderabad Tech & Pharma", href: "/location/hyderabad", variant: "corridor" },
          { label: "Chennai Auto Corridor", href: "/location/chennai", variant: "corridor" },
          { label: "Coimbatore Engineering", href: "/location/coimbatore", variant: "park" },
          { label: "Kochi InfoPark Hub", href: "/location/kochi", variant: "park" },
          { label: "Peenya KIADB Hub", href: "/industrial-parks/peenya-industrial-area", variant: "park" },
          { label: "Bommasandra–Hosur Belt", href: "/industrial-parks/bommasandra-jigani-complex", variant: "park" },
        ],
        defaultCalculatorZone: "central-sphere",
        localSectorsHighlight: [
          "IT Campuses & GCCs",
          "Pharma & Cleanroom Plants",
          "Automotive & EV Assembly",
          "Port & 3PL Cold-Chain Warehouses",
        ],
        regionalLabourOffice: `${stateName} State Labour Commissionerate & EPFO Regional Desk`,
      };

    case "west-bengal-east":
      return {
        regionId,
        regionLabel: "West Bengal & Eastern India Industrial Grid",
        commandDeskTitle: "West Bengal Registered Corporate HQ (Barrackpore)",
        primaryOfficeId: "west-bengal-hq",
        psaraStatusBadge: "Direct PSARA Form-V (WB & Jharkhand)",
        psaraNote: `Operated directly from our Registered Corporate HQ in Barrackpore (WB — 700120) under WB & Jharkhand PSARA Form-V licenses and WB Gazette ${WB_CURRENT_PERIOD} wages.`,
        mobilizationSla: "24–48 Hours",
        trustStripLabel: "West Bengal & East India • Barrackpore HQ & PSU Track",
        heroLocationSummary: `Managed directly from our Barrackpore Registered Corporate HQ — deploying PSARA Form-V guards, Soft IFM crews, and verified factory, warehouse & MEP workers across ${cityName}, ${stateName} & Eastern India.`,
        wageShield: {
          code: `WB ${WB_CURRENT_PERIOD.split(" ")[0]}–Dec 2026 Zone A / B`,
          title: "Statutory Wage Parity Across Trades",
          detail: `Transparent Zone A (₹${WB_WAGES_ZONE_A.unskilled.monthly.toLocaleString("en-IN")}+ Unskilled / ₹${WB_WAGES_ZONE_A.skilled.monthly.toLocaleString("en-IN")}+ Skilled) & Zone B pass-through billing eliminating underpaid broker attrition and factory gate stoppages.`,
          href: "/rate-card-calculator",
        },
        competitiveBeltHeadline: "Deep Tier-1, Tier-2 & Eastern Industrial Belt Command",
        competitiveBeltDetail: `Active cluster officers across ${cityName}, Dankuni, Haldia, Uluberia, Kolkata Sector V, Durgapur, Siliguri, Jamshedpur & Bhubaneswar deliver < 4-hour on-site escalation.`,
        corridorHeading: `${cityName === "Kolkata" ? "Dankuni, Haldia" : `${cityName}, Dankuni`} & Eastern Command Corridors`,
        corridorDescription: `Backed by active staging benches powered by our 24×7 Barrackpore Registered Corporate HQ and WBIP 2026 corridor clusters, ACS mobilizes verified security, mechanized housekeeping, and factory/warehouse manpower in ${cityName} within 24–48 hours.`,
        svgCenterHub: "KOLKATA",
        svgCenterSub: "HQ COMMAND",
        svgSpokes: [
          { label: "DANKUNI (EDFC)", sla: "24h" },
          { label: "ULUBERIA NH-16", sla: "24h" },
          { label: "HALDIA PORT", sla: "24-48h" },
          { label: "DELHI NCR HUB", sla: "48-72h" },
          { label: "DURGAPUR-PANAGARH", sla: "36-48h" },
        ],
        corridors: [
          {
            name: "Dankuni – EDFC & NH-19 Belt",
            hub: "SFA Dankuni & Hooghly Cluster",
            sla: "24 Hours",
            scope: "Gate Security, Weighbridge Controllers, Warehouse Pickers & Hamali Gangs",
            href: "/corridors/dankuni-hooghly-industrial-belt",
          },
          {
            name: "Uluberia – Dhulagarh NH-16 Axis",
            hub: "ESR Uluberia & Sankrail Poly Park",
            sla: "24–36 Hours",
            scope: "3PL Dock Security, Loading/Unloading Crews, Cold-Chain HVAC & Electricians",
            href: "/industrial-parks/esr-uluberia",
          },
          {
            name: "Haldia Port & Petrochemical Zone",
            hub: "Haldia Dock, Refinery & Kharagpur",
            sla: "24–48 Hours",
            scope: "ISPS Port Guarding, Hazchem Plant Workers, Pipe Fitters & Utility Plumbers",
            href: "/corridors/haldia-petrochemical-port-industrial-zone",
          },
          {
            name: "Kolkata Sector V, New Town & CBD",
            hub: "NDITA Tech Parks & Hospitals",
            sla: "Same-Day / 24 Hrs",
            scope: "Concierge Guarding, Soft IFM Housekeeping ROI, Office Peons, Pantry & MEP",
            href: "/corridors/kolkata-it-data-center-corridor-sector-v-new-town",
          },
          {
            name: "Durgapur – Panagarh – Asansol",
            hub: "WBIDC Panagarh & Steel Belt",
            sla: "36–48 Hours",
            scope: "Heavy Plant Guarding, Factory Line Manpower, Welding/Rigging & QRT Patrols",
            href: "/corridors/durgapur-asansol-heavy-industrial-belt",
          },
          {
            name: "Jamshedpur, Ranchi, Bhubaneswar & Guwahati",
            hub: "Eastern India Industrial Grid",
            sla: "24–48 Hours",
            scope: "PSARA Form-V Security (Jharkhand/East), Mining/Steel Plant Staffing & IFM",
            href: "/corridors/jamshedpur",
          },
        ],
        barracksHighlight:
          "Permanent regional barracks and training facilities in Barrackpore HQ, Kolkata, Dankuni, Haldia, Kharagpur, Durgapur, Asansol, Jamshedpur & Siliguri for 24–48 hr mobilization.",
        footerBarHeading: "West Bengal & Eastern Industrial Corridors & Logistics Parks",
        footerBarSubtext:
          "PSARA guarding, bulk loading & MEP mobilization across all 23 WB districts & Eastern India",
        footerStateBadge: { label: "West Bengal (23 Districts)", href: "/location/state/west-bengal" },
        footerLinks: [
          { label: "Dankuni–Hooghly Belt", href: "/corridors/dankuni-hooghly-industrial-belt", variant: "corridor" },
          { label: "Haldia Petrochemical", href: "/corridors/haldia-petrochemical-port-industrial-zone", variant: "corridor" },
          { label: "Durgapur–Asansol Belt", href: "/corridors/durgapur-asansol-heavy-industrial-belt", variant: "corridor" },
          { label: "Kolkata Sector V & New Town", href: "/corridors/kolkata-it-data-center-corridor-sector-v-new-town", variant: "corridor" },
          { label: "Bhubaneswar–Kalinga Nagar", href: "/corridors/bhubaneswar", variant: "corridor" },
          { label: "Jamshedpur–Adityapur", href: "/corridors/jamshedpur", variant: "corridor" },
          { label: "ESR Uluberia (Howrah)", href: "/industrial-parks/esr-uluberia", variant: "park" },
          { label: "SFA Dankuni (Hooghly)", href: "/industrial-parks/sfa-dankuni", variant: "park" },
          { label: "Panagarh Industrial Park", href: "/industrial-parks/panagarh-industrial-park", variant: "park" },
          { label: "Vidyasagar Park (Kharagpur)", href: "/industrial-parks/vidyasagar-industrial-park", variant: "park" },
        ],
        defaultCalculatorZone: "wb-zone-a",
        localSectorsHighlight: [
          "3PL Logistics Parks (Dankuni / Uluberia / Dhulagarh)",
          "Petrochemicals & Ports (Haldia / Kharagpur)",
          "IT Parks & Hospitals (Sector V / New Town / Kolkata)",
          "Steel, Foundries & Mining (Durgapur / Howrah / Jamshedpur)",
        ],
        regionalLabourOffice: "West Bengal Labour Commissionerate / EPFO Regional Office, Barrackpore",
      };

    case "pan-india":
    default:
      return {
        regionId: "pan-india",
        regionLabel: `${stateName} & Pan-India Command Grid`,
        commandDeskTitle: "Pan-India Dual Command Grid (West Bengal HQ + Bengaluru Regional HQ)",
        primaryOfficeId: "west-bengal-hq",
        psaraStatusBadge: `Direct Manpower & IFM (${cityName})`,
        psaraNote: `Direct ACS employer-of-record CLRA/EPF/ESIC compliance for blue-collar manpower, Soft IFM & ITI trades across ${stateName}, with state-compliant PSARA security coverage.`,
        mobilizationSla: "24–72 Hours",
        trustStripLabel: `${cityName}, ${stateName} • Pan-India Dual-HQ Network`,
        heroLocationSummary: `Operating across ${cityName}, ${stateName} and 850+ cities nationwide from our Barrackpore (West Bengal) Corporate HQ and HSR Layout (Bengaluru) Regional Office.`,
        wageShield: {
          code: `${stateName} & Central Sphere Parity`,
          title: "State & Central Minimum Wage Audit Shield",
          detail: `Transparent ${stateName} gazetted wages + Central Sphere PSU parity, 13% EPF ECR receipts, 3.25% ESIC, and Bonus compliance across all outsourced manpower.`,
          href: "/rate-card-calculator",
        },
        competitiveBeltHeadline: `Local ${cityName} & Pan-India Cluster Supervision`,
        competitiveBeltDetail: `Dual-command oversight from our West Bengal HQ and Bengaluru Regional Office covering ${cityName}, ${stateName} and major industrial zones across India.`,
        corridorHeading: `${cityName} & National Industrial Command Corridors`,
        corridorDescription: `Coordinated from our Barrackpore Corporate HQ and HSR Layout Bengaluru Regional Office, ACS mobilizes verified security, mechanized Soft IFM, and industrial manpower across ${cityName}, ${stateName} and national freight corridors.`,
        svgCenterHub: cityName.toUpperCase().slice(0, 11),
        svgCenterSub: "ACTIVE HUB",
        svgSpokes: [
          { label: "BENGALURU HQ", sla: "24h" },
          { label: "DELHI NCR HUB", sla: "24-48h" },
          { label: "KOLKATA HQ", sla: "24h" },
          { label: "MUMBAI-PUNE", sla: "24-48h" },
          { label: `${stateName.toUpperCase().slice(0, 13)}`, sla: "24-72h" },
        ],
        corridors: [
          {
            name: `${cityName} (${stateName}) Rapid Hub`,
            hub: "Local Commercial & Industrial Zone",
            sla: "24–72 Hours",
            scope: "PSARA Partner Guarding, Soft IFM Housekeeping, Bulk Helpers & MEP Support",
            href: `/location/${citySlug}`,
          },
          {
            name: "Karnataka & Bengaluru Regional HQ",
            hub: "HSR Layout • Peenya • Hoskote",
            sla: "12–24 Hours",
            scope: "KIADB Factory Staffing, 3PL Hamali Loaders, IT Park IFM & Security",
            href: "/location/state/karnataka",
          },
          {
            name: "Delhi NCR – Manesar – Noida Hub",
            hub: "Northern Industrial Operations",
            sla: "24–48 Hours",
            scope: "Auto & Electronics Plants, Corporate Offices, 3PL Hubs & Armed Security",
            href: "/location/delhi",
          },
          {
            name: "West Bengal Registered HQ & East Hub",
            hub: "Barrackpore • Dankuni • Haldia",
            sla: "24 Hours",
            scope: "23-District Coverage, Port & Refinery Security, Foundries & Logistics",
            href: "/location/state/west-bengal",
          },
          {
            name: "Maharashtra MIDC & Western Axis",
            hub: "Mumbai • Pune Chakan • Bhiwandi",
            sla: "24–48 Hours",
            scope: "Mathadi-Compliant Warehousing, Auto MIDC Helpers & IT Park Soft IFM",
            href: "/location/state/maharashtra",
          },
          {
            name: "Pan-India Government & PSU Tenders",
            hub: "GeM & CPPP National Coverage",
            sla: "Per Tender SLA",
            scope: "Central Sphere Wage Compliance, Defence, Hospitals, Universities & PSUs",
            href: "/tenders",
          },
        ],
        barracksHighlight: `Supported by dual command HQs in West Bengal (Barrackpore) and Karnataka (Bengaluru), plus regional dispatch centers serving ${cityName}, ${stateName} within 24–72 hours.`,
        footerBarHeading: `${stateName} & Pan-India Industrial Corridors & Logistics Hubs`,
        footerBarSubtext: `Dual-HQ operations covering ${cityName}, ${stateName} plus West Bengal, Karnataka, Maharashtra & Delhi NCR`,
        footerStateBadge: { label: `${stateName} Directory`, href: `/location/state/${stateSlug}` },
        footerLinks: [
          { label: `${cityName} Hub`, href: `/location/${citySlug}`, variant: "corridor" },
          { label: `${stateName} Cities`, href: `/location/state/${stateSlug}`, variant: "corridor" },
          { label: "Bengaluru HSR Regional HQ", href: "/location/state/karnataka", variant: "corridor" },
          { label: "Delhi NCR Command", href: "/location/delhi", variant: "corridor" },
          { label: "West Bengal Registered HQ", href: "/location/state/west-bengal", variant: "park" },
          { label: "Maharashtra MIDC Hub", href: "/location/state/maharashtra", variant: "park" },
          { label: "Peenya KIADB (Bengaluru)", href: "/industrial-parks/peenya-industrial-area", variant: "park" },
          { label: "Chakan MIDC (Pune)", href: "/industrial-parks/chakan-midc", variant: "park" },
        ],
        defaultCalculatorZone: "central-sphere",
        localSectorsHighlight: [
          `Commercial Offices & Retail (${cityName})`,
          `Manufacturing & Warehousing (${stateName})`,
          "Hospitals & Educational Campuses",
          "Govt, PSU & Infrastructure Sites",
        ],
        regionalLabourOffice: `${stateName} Labour Commissionerate & Central Sphere (CLC) Desk`,
      };
  }
}

export function getRegionalExperience(city: ACSCity): RegionalExperienceConfig {
  const base = getRegionalExperienceBase(city);
  // STRICT RULE:
  //   - Call numbers: West Bengal ONLY gets WB numbers; EVERYWHERE else gets +91 93314 88999
  //   - WhatsApp: ALWAYS +91 93314 88999 globally
  const policy = getContactPolicy(city.stateSlug || city.state, city.slug || city.name);
  return {
    ...base,
    isWestBengal: policy.isWestBengal,
    primaryPhone: policy.primaryPhone,
    phones: [...policy.phones],
    whatsappPhone: policy.whatsappPhone,
    whatsappDigits: policy.whatsappDigits,
  };
}

/** Format city + state cleanly — prevents "India, India" when neutral default is active */
export function formatCityState(city?: Pick<ACSCity, "name" | "state"> | null): string {
  const name = (city?.name || "India").trim();
  const state = (city?.state || "").trim();
  if (!state || name.toLowerCase() === state.toLowerCase()) return name;
  return `${name}, ${state}`;
}

/** Build a valid service×city URL when city is active, falling back safely */
export function buildCityServiceHref(
  serviceSlug: string,
  citySlug?: string | null,
  stateSlug?: string | null
): string {
  const safeService =
    serviceSlug === "integrated-facility-management" ? "facility-management" : serviceSlug;

  // Track A ITI Technical Manpower URL format: /[city]/iti-[trade]-manpower
  if (safeService.startsWith("iti-") && safeService.endsWith("-manpower")) {
    if (citySlug) {
      const directLoc = getItiLocationBySlug(citySlug);
      if (directLoc) return `/${directLoc.slug}/${safeService}`;
    }
    if (stateSlug) {
      const stateHubs = getItiLocationsByState(stateSlug);
      if (stateHubs.length > 0) return `/${stateHubs[0].slug}/${safeService}`;
    }
    return `/services/${safeService}`;
  }

  if (!citySlug) return `/services/${safeService}`;
  return `/services/${safeService}/${citySlug}`;
}
