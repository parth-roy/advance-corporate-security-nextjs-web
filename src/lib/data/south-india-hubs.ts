import {
  KA_CURRENT_PERIOD,
  KA_WAGES_ZONE_1,
  KA_WAGES_ZONE_2,
  KA_WAGES_ZONE_3,
  KA_LWF,
} from "@/lib/ka-wages";

export interface SouthIndiaClientLogo {
  name: string;
  logo?: string;
}

export interface SouthIndiaSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SouthIndiaWageTable {
  title: string;
  note: string;
  headers: string[];
  rows: string[][];
}

export interface SouthIndiaPageData {
  key: string;
  path: string;
  region: "karnataka" | "tn-ap" | "telangana";
  hubDisplayName: string;
  parentHub?: { label: string; path: string };
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  heroSubtitle: string;
  serviceType: string;
  defaultService: string;
  corridors: string[];
  clientLogos: SouthIndiaClientLogo[];
  sections: SouthIndiaSection[];
  clusterLinks?: { title: string; desc: string; href: string }[];
  wageTable: SouthIndiaWageTable;
  faqs: { question: string; answer: string }[];
  rateCard: {
    regionLabel: string;
    pdfUrl: string;
    pdfFileName: string;
  };
  relatedLinks: { label: string; href: string }[];
}

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const KA_LOGOS: SouthIndiaClientLogo[] = [
  { name: "HAL (Hindustan Aeronautics Ltd)", logo: "/images/clients/hal.jpeg" },
  { name: "Indian Air Force", logo: "/images/clients/iaf.png" },
  { name: "Metro Railway Projects" },
  { name: "ITD Cementation", logo: "/images/clients/itd.jpeg" },
  { name: "Simplex Infra" },
];

const TN_AP_LOGOS: SouthIndiaClientLogo[] = [
  { name: "Ordnance Factory Board", logo: "/images/clients/ofb.jpeg" },
  { name: "Indian Navy", logo: "/images/clients/indian-navy.jpeg" },
  { name: "Indian Oil (IOCL)" },
  { name: "Bhushan Power & Steel", logo: "/images/clients/bhushan-steel.png" },
  { name: "Titagarh" },
  { name: "HNG Glass", logo: "/images/clients/hng.png" },
];

const TS_LOGOS: SouthIndiaClientLogo[] = [
  { name: "NIPER (Pharma)" },
  { name: "ICMR", logo: "/images/clients/icmr.jpeg" },
  { name: "FSSAI", logo: "/images/clients/fssai.png" },
  { name: "ESI Hospitals" },
  { name: "CPCB", logo: "/images/clients/cpcb.jpeg" },
  { name: "BSNL", logo: "/images/clients/bsnl.png" },
];

const KA_WAGE_TABLE: SouthIndiaWageTable = {
  title: `Karnataka Minimum Wages & Compliance Table (${KA_CURRENT_PERIOD})`,
  note: `Based on Karnataka Labour Department Notification No. KAE 411 LWA 2023. Employer statutory overheads include EPF (13.00%), ESIC (3.25% up to ₹21,000 gross or WC/GPA cover above ₹21,000), Bonus (8.33%), Gratuity (4.81%), and KLWF (Employee ₹${KA_LWF.employee} / Employer ₹${KA_LWF.employer} annually).`,
  headers: ["Skill Category", "Zone 1 (Bengaluru BBMP)", "Zone 2 (Mysuru / Hubballi / Mangaluru)", "Zone 3 (Rural / Greenfield KIADB)"],
  rows: [
    ["Unskilled (Helpers / Loaders)", `${fmt(KA_WAGES_ZONE_1.unskilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.unskilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.unskilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.unskilled.monthly)}/mo`],
    ["Semi-Skilled (Packers / Operators)", `${fmt(KA_WAGES_ZONE_1.semiSkilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.semiSkilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.semiSkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.semiSkilled.monthly)}/mo`],
    ["Skilled (Electricians / HVAC / Fitters)", `${fmt(KA_WAGES_ZONE_1.skilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.skilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.skilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.skilled.monthly)}/mo`],
    ["Highly Skilled (Leads / Panel Techs)", `${fmt(KA_WAGES_ZONE_1.highlySkilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.highlySkilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.highlySkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.highlySkilled.monthly)}/mo`],
  ],
};

const TN_AP_WAGE_TABLE: SouthIndiaWageTable = {
  title: "Tamil Nadu & Andhra Pradesh 2026 Compliance Structure",
  note: "Base + VDA is mapped per plant under the active Tamil Nadu or Andhra Pradesh Minimum Wages Gazette notification for your exact scheduled employment and zone. Every monthly invoice breaks down net take-home pay separately from statutory contributions.",
  headers: ["Compliance Component", "Applicable Rule / Rate", "Audit Proof Shared Monthly"],
  rows: [
    ["Basic + VDA Wages", "Active TN / AP Gazette Notification by Industry & Zone", "Signed Wage Register + Bank NEFT Sheet"],
    ["EPF (Employer Share)", "13.00% (PF 3.67% + EPS 8.33% + EDLI 0.50% + Admin 0.50%)", "UAN-linked ECR Challan + TRRN Receipt"],
    ["ESIC (Employer Share)", "3.25% (eligible wage ceiling) / Employee 0.75%", "Monthly ESIC Contribution Receipt"],
    ["Statutory Bonus & Gratuity", "8.33% Bonus | 4.81% Gratuity Provision", "Annual / Monthly Accrual Statement"],
    ["State LWF & PT", "As per TN / AP Labour Welfare Fund & Professional Tax rules", "Half-Yearly / Annual Remittance Copy"],
    ["Active Sri City Reference", "Female Packing Workers: ₹13,608 Net + OT ₹63/hr (Dec 2026)", "Direct Payroll Offer + PF/ESIC Enrollment"],
  ],
};

const TS_WAGE_TABLE: SouthIndiaWageTable = {
  title: "Telangana 2026 Compliance & Billing Structure",
  note: "Base + VDA follows the active Telangana Labour Department Minimum Wages notification matching your scheduled employment (Pharma, Commercial/IT Park, or Logistics/3PL) and skill tier.",
  headers: ["Compliance Component", "Applicable Rule / Rate", "Audit Proof Shared Monthly"],
  rows: [
    ["Basic + VDA Wages", "Active Telangana Minimum Wages Schedule by Sector & Skill", "Signed Muster Roll + Direct Bank Proof"],
    ["EPF (Employer Share)", "13.00% (PF 3.67% + EPS 8.33% + EDLI 0.50% + Admin 0.50%)", "UAN-linked ECR Challan + TRRN Receipt"],
    ["ESIC (Employer Share)", "3.25% (eligible ceiling) / WC & GPA above ceiling", "ESIC Portal Receipt / Policy Schedule"],
    ["Statutory Bonus & Gratuity", "8.33% Bonus | 4.81% Gratuity Provision", "Line-Item Cost Sheet & Accrual Ledger"],
    ["Telangana LWF & PT", "As notified under Telangana Shops / Industrial rules", "Challan Copy With Quarterly/Annual Pack"],
    ["Cleanroom / Shift Allowance", "Optional site-specific PPE, night-shift & gowning allowance", "Pre-Approved Rate Card Annexure"],
  ],
};

const KA_RATE_CARD = {
  regionLabel: "Karnataka",
  pdfUrl: "/downloads/ACS-2026-Karnataka-Rate-Card.pdf",
  pdfFileName: "ACS-2026-Karnataka-Rate-Card.pdf",
};

const TN_AP_RATE_CARD = {
  regionLabel: "TN & AP",
  pdfUrl: "/downloads/ACS-2026-TN-AP-Rate-Card.pdf",
  pdfFileName: "ACS-2026-TN-AP-Rate-Card.pdf",
};

const TS_RATE_CARD = {
  regionLabel: "Telangana",
  pdfUrl: "/downloads/ACS-2026-Telangana-Rate-Card.pdf",
  pdfFileName: "ACS-2026-Telangana-Rate-Card.pdf",
};

export const SOUTH_INDIA_PAGES: Record<string, SouthIndiaPageData> = {
  // ════════════════════════════════════════════════════════════════
  // A. BENGALURU & KARNATAKA HUB + 3 CLUSTERS (ZERO PSARA MENTIONS)
  // ════════════════════════════════════════════════════════════════
  "bengaluru-hub": {
    key: "bengaluru-hub",
    path: "/bengaluru-manpower-facility-management",
    region: "karnataka",
    hubDisplayName: "Bengaluru & Karnataka",
    breadcrumbLabel: "Bengaluru & Karnataka Hub",
    metaTitle: "Bengaluru Manpower, Soft IFM & MEP Staffing Agency | ACS",
    metaDescription:
      "HSR Layout Bengaluru office: 100% PF/ESIC compliant blue-collar manpower, warehouse loaders, factory staffing, Soft IFM housekeeping & MEP technicians across Karnataka.",
    keywords: [
      "manpower outsourcing Bengaluru",
      "blue collar staffing Karnataka",
      "warehouse loaders hamali Bengaluru",
      "factory manpower Peenya Devanahalli",
      "Soft IFM housekeeping HSR Layout ORR",
      "MEP technicians Bengaluru IT parks",
    ],
    eyebrow: "Karnataka Regional Office • HSR Layout, Bengaluru (560102) • +91 93314 88999",
    h1: "Bengaluru & Karnataka Blue-Collar Manpower, Factory Staffing & Soft IFM",
    heroSubtitle:
      "Operating from our HSR Layout 6th Sector office on Outer Ring Road, Advance Corporate Security supplies verified warehouse loaders, factory floor operators, mechanized housekeeping crews, and licensed MEP technicians across Greater Bengaluru and all 31 Karnataka districts under 100% CLRA, EPF, ESIC, and KAE 411 LWA 2023 compliance.",
    serviceType: "Blue-Collar Manpower, Factory Staffing, Soft IFM & MEP Maintenance",
    defaultService: "Blue-Collar Manpower / Factory Staffing",
    corridors: [
      "Peenya Industrial Area",
      "Bommanahalli & Chandapura",
      "Jigani & Bommasandra",
      "Whitefield & ITPL",
      "Electronic City",
      "HSR Layout & ORR",
      "Devanahalli Aerospace SEZ",
      "Bidadi & Harohalli",
      "Hoskote & Narasapura",
      "Nelamangala & Dabaspet",
      "Doddaballapur",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Why Bengaluru Plant Heads & Admin Teams Choose a Local HSR Layout Partner",
        paragraphs: [
          "Managing blue-collar attendance in Bengaluru is rarely a sourcing problem on Day 1—it becomes a retention and statutory problem by Month 2. When workers commute from Nelamangala, Hoskote, Chandapura, or Doddaballapur, small delays in salary credit, missing PF/UAN mapping, or absent field supervisors immediately trigger 15–20% shift dropouts.",
          "Our Karnataka regional desk sits directly on the Outer Ring Road corridor in HSR Layout Sector 6. That means site supervisors run physical morning roll-calls, handle urgent reliever swaps within 12–24 hours, and reconcile muster data before payroll closes—not three states away over email.",
          "Every worker deployed by ACS in Karnataka is hired on direct employer-of-record payroll with Aadhaar KYC, bank-account verification, and complete statutory coverage. Your plant or GCC never inherits hidden wage liability or unfiled ECR arrears.",
        ],
        bullets: [
          "12–24 hour mobilization for 10 to 50 worker batches in Greater Bengaluru",
          "Direct bank salary on fixed monthly date with downloadable payslips",
          "Monthly audit pack: UAN-linked EPF ECR, TRRN proof, ESIC receipt & KLWF",
          "Dedicated local supervisor & reliever bench across North, South & East Bengaluru",
        ],
      },
      {
        heading: "Core Workforce Verticals We Deliver Across Karnataka",
        paragraphs: [
          "Instead of juggling three different labour contractors for loading docks, housekeeping, and electrical maintenance, Bengaluru procurement teams consolidate all non-core facility and plant roles under one compliant ACS vendor code.",
          "Whether you run a 20-person Peenya CNC workshop, a 150-head Hoskote 3PL fulfillment center, or a multi-floor ORR corporate campus, our commercial rate sheets break down wages, statutory charges, uniforms, and management fee clearly line by line.",
        ],
        bullets: [
          "Warehouse Loaders (Hamali), Pickers, Packers & Forklift/BOPT Support",
          "Production Helpers, Assembly Operators & Packaging Line Staff",
          "Mechanized Soft IFM, Pantry, Washroom & Deep-Clean Housekeeping Crews",
          "HT/LT Electricians, Plumbers, STP/WTP, DG Set & HVAC Technicians",
        ],
      },
      {
        heading: "Statutory Clarity Under Notification No. KAE 411 LWA 2023",
        paragraphs: [
          "Karnataka's consolidated minimum wage structure divides deployments into Zone 1 (Greater Bengaluru BBMP), Zone 2 (other City Municipal Corporations and district headquarters), and Zone 3 (rural taluks and greenfield KIADB nodes). Because Zone 1 gross rates exceed the ₹21,000 ESIC ceiling for most skill bands, ACS transparently budgets Workmen's Compensation & Group Personal Accident (GPA) coverage so workers remain protected without surprise invoice add-ons.",
        ],
      },
    ],
    clusterLinks: [
      {
        title: "Manpower Supply Company in Bangalore",
        desc: "Blue-collar staffing & 100% PF/ESIC compliant manpower supply (5 to 500+ staff) across Bengaluru.",
        href: "/bengaluru/manpower-supply",
      },
      {
        title: "Contract Labour Contractor in Bangalore",
        desc: "CLRA-ready employer of record, muster rolls, Form-V alignment & bank payroll.",
        href: "/bengaluru/contract-labour-supply",
      },
      {
        title: "Factory Manpower Supply Bangalore",
        desc: "Production helpers, CNC assistants, assembly operators & OEM-audit ready shift teams.",
        href: "/bengaluru/factory-manpower",
      },
      {
        title: "Warehouse Manpower Supply Bangalore",
        desc: "Pickers, packers, RF scanners, packing & helper manpower for 3PL & e-commerce hubs.",
        href: "/bengaluru/warehouse-manpower",
      },
      {
        title: "Loading & Unloading Hamali Bangalore",
        desc: "Insured 20ft/40ft container destuffing, truck loading & construction yard crews.",
        href: "/bengaluru/loading-unloading-hamali",
      },
      {
        title: "Facility Management Company Bangalore",
        desc: "Single-vendor ISO 9001:2015 Integrated Soft IFM & preventive MEP services.",
        href: "/bengaluru/facility-management",
      },
      {
        title: "Housekeeping, Office Boy & Pantry Staff",
        desc: "Corporate & industrial mechanized housekeeping, pantry stewards & office boys.",
        href: "/bengaluru/housekeeping-services",
      },
      {
        title: "MEP, Electrician & HVAC AMC Services",
        desc: "Licensed HT/LT electricians, HVAC/chiller, plumber AMC & STP/WTP operators.",
        href: "/bengaluru/mep-technicians",
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "How quickly can ACS deploy 30–50 verified warehouse or factory workers in Bengaluru?",
        answer:
          "For standard batches of 10 to 50 helpers, loaders, or housekeeping staff inside Greater Bengaluru, Peenya, Hoskote, Chandapura, or Bidadi, mobilization typically takes 12 to 24 hours after PO confirmation and shift sign-off. Larger 100+ ramps are staggered over 3 to 7 days with KYC checks completed prior to joining.",
      },
      {
        question: "How is ESIC handled when Karnataka Zone 1 minimum wages cross ₹21,000?",
        answer:
          "Under Karnataka Notification No. KAE 411 LWA 2023, Zone 1 monthly Basic + VDA starts at ₹24,407 for unskilled workers, which exceeds the ₹21,000 ESIC wage ceiling. ACS covers eligible staff under Workmen's Compensation (WC) and Group Personal Accident (GPA) insurance and documents the exact policy cost in your commercial sheet.",
      },
      {
        question: "Does ACS handle PF, attendance, and payroll reconciliation locally in Bengaluru?",
        answer:
          "Yes. All payroll, muster verification, UAN generation, EPF ECR deposits, and KLWF annual remittances are handled by ACS as the employer-of-record, supported by our HSR Layout Sector 6 regional office.",
      },
      {
        question: "What is the minimum team size for Bengaluru contracts?",
        answer:
          "We support both MSME sites starting from 5 workers (for example, a small warehouse or MEP AMC team) and large multi-shift manufacturing or 3PL hubs running 100 to 500+ deployed staff.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Peenya & Nelamangala Corridor", href: "/bengaluru/peenya-nelamangala" },
      { label: "Bommasandra, Jigani & Chandapura", href: "/bengaluru/bommasandra-jigani-chandapura" },
      { label: "Whitefield, Hoskote & Malur", href: "/bengaluru/whitefield-hoskote-malur" },
      { label: "HSR Layout, ORR & Bellandur", href: "/bengaluru/hsr-layout-orr-bellandur" },
      { label: "Electronic City & Bommanahalli", href: "/bengaluru/electronic-city-bommanahalli" },
      { label: "Devanahalli & KIADB Aerospace SEZ", href: "/bengaluru/devanahalli-kiadb-aerospace" },
      { label: "Karnataka Wage Schedule 2026–27", href: "/procurement/security-minimum-wages-karnataka" },
    ],
  },

  "blr-warehouse": {
    key: "blr-warehouse",
    path: "/bengaluru/warehouse-loaders-hamali-staffing",
    region: "karnataka",
    hubDisplayName: "Bengaluru Warehousing",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Warehouse Loaders & Hamali",
    metaTitle: "Warehouse Loaders & Hamali Staffing Bengaluru | ACS",
    metaDescription:
      "Bulk warehouse loaders, hamali crews, pickers & packers across Peenya, Bommanahalli, Whitefield, Jigani, Chandapura, Kengeri, Nelamangala & Hoskote. +91 93314 88999.",
    keywords: [
      "warehouse loaders Bengaluru",
      "hamali contractor Peenya Hoskote",
      "loading unloading labour Chandapura Jigani",
      "3PL warehouse staffing Whitefield Nelamangala",
      "pickers packers manpower Bengaluru",
    ],
    eyebrow: "Bengaluru 3PL & Logistics Belt • Same-Day to 24-Hr Dispatch • +91 93314 88999",
    h1: "Warehouse Loaders, Hamali & 3PL Logistics Staffing in Bengaluru",
    heroSubtitle:
      "Keep inbound containers moving and dispatch cut-offs met across Peenya, Bommanahalli, Whitefield, Jigani, Chandapura, Kengeri, Basavanapura, Nelamangala, and Hoskote with physically vetted loading/unloading crews, pickers, packers, and dock supervisors on direct compliant payroll.",
    serviceType: "Warehouse Loading, Unloading (Hamali) & 3PL Fulfillment Manpower",
    defaultService: "Warehouse Loaders / Hamali Staffing",
    corridors: [
      "Peenya",
      "Bommanahalli",
      "Whitefield",
      "Jigani",
      "Chandapura",
      "Kengeri",
      "Basavanapura",
      "Nelamangala",
      "Hoskote",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Built for Peak-Volume Docks, Not Casual Daily Cash Labour",
        paragraphs: [
          "Unorganized daily-wage loading gangs expose Bengaluru warehouses to three expensive headaches: sudden absenteeism right before festive or month-end dispatches, cargo damage from untrained stacking, and zero accident insurance when a heavy pallet slips.",
          "ACS replaces ad-hoc cash gangs with enrolled, Aadhaar-verified loading/unloading crews deployed on structured 8-hour or rotational shifts. Every worker receives safety-shoe & hi-vis PPE induction, safe lifting briefings, and coverage under statutory WC/GPA or ESIC schemes before stepping onto your dock.",
        ],
        bullets: [
          "Container stuffing/destuffing, truck loading & pallet-jack handling crews",
          "E-commerce & retail pickers, packers, barcode scanners & bin sorters",
          "Dedicated dock floor supervisors who track carton throughput per shift",
          "Flexible surge buffer for month-end, Diwali & Q4 e-commerce peaks",
        ],
      },
      {
        heading: "Micro-Hub Mobilization Across All 4 Sides of Bengaluru",
        paragraphs: [
          "Travel time kills warehouse punctuality. Our field mobilizers recruit inside the residential pockets directly next to each logistics belt—so crews reach Peenya and Nelamangala via Tumkur Road, Whitefield and Hoskote via Old Madras Road, and Jigani, Bommanahalli, and Chandapura along Hosur Road without two-hour cross-city commutes.",
          "We currently recruit actively for Chandapura and Bommasandra heavy-material Loader/Unloader deployments directly via our Bengaluru hiring desk (+91 93314 88999).",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Can ACS supply loading crews on both monthly fixed payroll and surge/seasonal terms?",
        answer:
          "Yes. Core dock loaders, pickers, and packers typically run on monthly fixed-headcount billing under KAE 411 LWA 2023 wages, while seasonal e-commerce or container-surge teams can be added under short-term compliant project annexures.",
      },
      {
        question: "Do workers come with safety shoes and basic warehouse SOP induction?",
        answer:
          "Yes. Safety PPE (shoes, gloves, reflective vests) is itemized cleanly in the commercial sheet, and every crew receives pre-shift briefing on safe stacking, dock-edge awareness, and forklift lane clearance.",
      },
      {
        question: "How do you handle sudden absenteeism on early morning 6 AM shifts?",
        answer:
          "Every multi-headcount site is paired with a standby reliever pool recruited from the same local corridor (e.g., Nelamangala, Hoskote, or Chandapura) and coordinated by our site supervisor for fast backup deployment.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Bengaluru & Karnataka Hub", href: "/bengaluru-manpower-facility-management" },
      { label: "Loader/Unloader Job Opening (Chandapura)", href: "/jobs/bengaluru-loader-unloader-warehouse" },
      { label: "Warehouse Logistics Money Page", href: "/services/warehouse-logistics-manpower-bengaluru" },
      { label: "Bommasandra–Jigani Complex", href: "/industrial-parks/bommasandra-jigani-complex" },
    ],
  },

  "blr-factory": {
    key: "blr-factory",
    path: "/bengaluru/factory-manpower-devanahalli-aerospace-electronics",
    region: "karnataka",
    hubDisplayName: "Devanahalli & KIADB Belt",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Devanahalli & Aerospace Factory Manpower",
    metaTitle: "Factory Manpower Devanahalli, Aerospace SEZ & Bidadi | ACS",
    metaDescription:
      "Production helpers, assembly operators & ITI technicians for Devanahalli KIADB Aerospace SEZ, Doddaballapur, Foxconn belt, Bidadi & Narasapura. Call +91 93314 88999.",
    keywords: [
      "factory manpower Devanahalli Aerospace SEZ",
      "electronics assembly operators Foxconn belt",
      "Doddaballapur KIADB manpower contractor",
      "Bidadi Narasapura factory staffing",
      "industrial helpers Bengaluru Rural",
    ],
    eyebrow: "North & East Manufacturing Belt • KIADB Compliance Ready • +91 93314 88999",
    h1: "Factory Manpower for Devanahalli Aerospace SEZ, Doddaballapur, Bidadi & Narasapura",
    heroSubtitle:
      "Dedicated production-line helpers, electronics assembly operators, packaging staff, and ITI tradespeople mobilized for precision manufacturing, aerospace, EV, and electronics plants across North and West/East Karnataka corridors.",
    serviceType: "Industrial Factory Manpower & Production Line Staffing",
    defaultService: "Factory Manpower & Assembly Operators",
    corridors: [
      "Devanahalli",
      "KIADB Aerospace SEZ",
      "Doddaballapur",
      "Foxconn Belt (Devanahalli / Doddaballapur)",
      "Bidadi",
      "Narasapura",
      "Harohalli",
      "Vemagal",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Workforce Supply Matched to Aerospace, Electronics & Auto Takt Times",
        paragraphs: [
          "Electronics assembly plants near Devanahalli and Doddaballapur and Tier-1 auto suppliers in Bidadi and Narasapura run tight quality and audit tolerances. Sending unscreened helpers creates rework, ESD mistakes, and customer-audit failures.",
          "ACS runs structured pre-deployment screening—verifying age proof, basic literacy for SOP checklists, eyesight/dexterity where assembly lines require it, and prior factory shift comfort—so your internal trainers can bring new operators up to line speed in fewer days.",
        ],
        bullets: [
          "Assembly line helpers, PCB/electronics packing & ESD-ready clean floor staff",
          "CNC/VMC machine-loading helpers, press-shop assistants & deburring crews",
          "ITI fitters, welders, electricians, quality checkers & utility operators",
          "Three-shift rotational attendance tracking & canteen/transport coordination",
        ],
      },
      {
        heading: "Audit-Ready Documentation for OEMs & Export Plants",
        paragraphs: [
          "Global OEMs and defence/aerospace primes routinely audit Tier-1 and Tier-2 vendor contractors for child-labour checks, minimum-wage parity, overtime payout records, and timely EPF/ESIC deposits. Our Barrackpore + HSR Layout compliance team keeps digital employee files, ID KYC, bank salary proof, and monthly ECR packs ready for both announced and surprise audits.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do you handle large ramps (100+ operators) for Devanahalli, Doddaballapur, and Narasapura?",
        answer:
          "Yes. Our field mobilization network recruits locally across Chikkaballapur, Devanahalli, Doddaballapur, Kolar, Hoskote, and Ramanagara belts to deliver staggered 50–200+ operator ramps matched to your training-batch capacity.",
      },
      {
        question: "Which minimum wage zone applies to Bidadi, Narasapura, and Devanahalli plants?",
        answer:
          "Zone depends on the exact municipal/panchayat limit where the factory gate falls under Karnataka Notification No. KAE 411 LWA 2023 (typically Zone 1 for BBMP limits and Zone 2/3 for outer KIADB nodes). We confirm the applicable zone in writing before quoting.",
      },
      {
        question: "Can ACS include female assembly and packing line workers?",
        answer:
          "Yes. We mobilize verified female assembly, visual-inspection, and packing teams for safe, compliant manufacturing plants, following statutory shift-hour and welfare safeguards.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Bengaluru & Karnataka Hub", href: "/bengaluru-manpower-facility-management" },
      { label: "Devanahalli Aerospace Park", href: "/industrial-parks/devanahalli-aerospace-park" },
      { label: "Bidadi Industrial Area", href: "/industrial-parks/bidadi-industrial-area" },
      { label: "Narasapura Industrial Area", href: "/industrial-parks/narasapura-industrial-area" },
    ],
  },

  "blr-ifm": {
    key: "blr-ifm",
    path: "/bengaluru/soft-ifm-mechanized-housekeeping-mep",
    region: "karnataka",
    hubDisplayName: "Bengaluru IT Parks & GCCs",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Soft IFM, Housekeeping & MEP",
    metaTitle: "Soft IFM, Housekeeping & MEP Maintenance Bengaluru | ACS",
    metaDescription:
      "Mechanized housekeeping, Soft IFM, pantry & licensed MEP technicians for HSR Layout, ORR, Whitefield & Electronic City IT parks and GCC offices. +91 93314 88999.",
    keywords: [
      "Soft IFM Bengaluru ORR",
      "mechanized housekeeping HSR Layout Whitefield",
      "MEP maintenance Electronic City IT park",
      "corporate facility management GCC Bengaluru",
      "HVAC electrician AMC office campus",
    ],
    eyebrow: "Corporate Offices, IT Parks & GCCs • HSR Layout Regional Desk • +91 93314 88999",
    h1: "Soft IFM, Mechanized Housekeeping & MEP Technicians in Bengaluru",
    heroSubtitle:
      "Single-vendor Integrated Facility Management for high-footfall corporate offices, IT parks, and Global Capability Centres (GCCs) across HSR Layout, Outer Ring Road (ORR), Whitefield, and Electronic City—combining groomed Soft IFM teams with preventive MEP engineering staff.",
    serviceType: "Soft IFM, Mechanized Housekeeping & Technical MEP Maintenance",
    defaultService: "Soft IFM, Housekeeping & MEP Technicians",
    corridors: [
      "HSR Layout",
      "Outer Ring Road (ORR)",
      "Whitefield",
      "Electronic City",
      "Bellandur & Marathahalli",
      "Koramangala & Indiranagar",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "SLA-Driven Soft Services Without Constant Admin Follow-Up",
        paragraphs: [
          "Workplace admins in Bengaluru GCCs shouldn't spend half their morning chasing washroom checklists, pantry replenishment, or absent scrub-machine operators. ACS deploys uniformed, soft-skills-trained housekeeping crews backed by zone supervisors, hourly washroom logs, and eco-certified chemical dilution SOPs.",
          "Consumables, single-disc machines, ride-on scrubbers, wet/dry vacuums, and quarterly deep-cleaning schedules can be bundled transparently into one fixed monthly AMC or kept on a manpower-only model—whichever fits your procurement policy.",
        ],
        bullets: [
          "Mechanized lobby, workstation, cafeteria & washroom housekeeping",
          "Trained pantry attendants, boardroom stewards & office support boys",
          "Glass facade, upholstery shampooing, carpet extraction & pest control",
          "Digital/register-based shift checklists audited by HSR Layout field managers",
        ],
      },
      {
        heading: "Preventive MEP Teams Keeping Zero-Downtime Workspaces Running",
        paragraphs: [
          "Alongside Soft IFM, ACS provides ITI/diploma-qualified electricians, plumbers, HVAC/VRV technicians, DG operators, and BMS desk operators for commercial campuses and mixed-use tech parks. Technicians log daily transformer, chiller, UPS, and STP/WTP readings to flag anomalies before they disrupt employee seating floors.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do you provide both manpower-only IFM and machinery + consumables bundled contracts?",
        answer:
          "Yes. Admin teams can choose a pure manpower contract (where the client buys chemicals directly) or a turnkey Soft IFM AMC including commercial scrubbers, vacuums, and branded consumables itemized clearly on the rate sheet.",
      },
      {
        question: "Can ACS cover night-shift deep cleaning and weekend HVAC/electrical shutdowns?",
        answer:
          "Yes. Corporate campuses along ORR, Whitefield, and Electronic City routinely schedule carpet shampooing, high-pressure basement washes, and HT/LT panel preventive maintenance during late-evening or Sunday windows.",
      },
      {
        question: "How fast is technician or housekeeping replacement if someone calls in sick?",
        answer:
          "Our HSR Layout regional hub maintains standby relievers across South and East Bengaluru so essential washroom, pantry, and shift-electrician posts stay covered without service-level penalties.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Bengaluru & Karnataka Hub", href: "/bengaluru-manpower-facility-management" },
      { label: "Industrial Housekeeping Bengaluru", href: "/services/industrial-housekeeping-bengaluru" },
      { label: "MEP Utility Maintenance Bengaluru", href: "/services/mep-utility-maintenance-bengaluru" },
      { label: "Contract Staffing Compliance KA", href: "/services/contract-staffing-compliance-karnataka" },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // B. CHENNAI & SRI CITY (TN + AP BORDER) HUB + 3 CLUSTERS
  // ════════════════════════════════════════════════════════════════
  "chennai-sri-city-hub": {
    key: "chennai-sri-city-hub",
    path: "/chennai-sri-city-industrial-manpower",
    region: "tn-ap",
    hubDisplayName: "Chennai & Sri City",
    breadcrumbLabel: "Chennai & Sri City Hub",
    metaTitle: "Chennai & Sri City Industrial Manpower & IFM Hub | ACS",
    metaDescription:
      "Bulk factory manpower, female packing workers, EV/auto operators & industrial IFM across Sri City SEZ (Tada/Satyavedu), Oragadam, Sriperumbudur & Chennai. +91 93314 88999.",
    keywords: [
      "manpower supply Sri City SEZ",
      "industrial staffing Chennai Oragadam",
      "female packing workers Sri City Tada",
      "Sriperumbudur EV auto manpower contractor",
      "industrial housekeeping Chennai OMR Guindy",
    ],
    eyebrow: "TN–AP Industrial Corridor • Active Sri City Hiring Desk • +91 93314 88999",
    h1: "Chennai & Sri City Industrial Manpower, Factory Packing & Soft IFM",
    heroSubtitle:
      "Covering both sides of the Tamil Nadu–Andhra Pradesh manufacturing border, Advance Corporate Security supplies verified factory operators, female packing lines, warehouse loaders, and industrial housekeeping/MEP teams across Sri City SEZ, Gummidipoondi, Oragadam, Sriperumbudur, OMR, and Ambattur.",
    serviceType: "Industrial Manpower, Female Packing Workforce & Facility Management",
    defaultService: "Factory Manpower / Packing Workers",
    corridors: [
      "Sri City SEZ",
      "Tada & Sullurupeta",
      "Satyavedu & Naidupeta",
      "Tirupati EMC",
      "Gummidipoondi SIPCOT",
      "Oragadam",
      "Sriperumbudur",
      "Maraimalai Nagar",
      "OMR & Guindy",
      "Ambattur & Mahindra World City",
    ],
    clientLogos: TN_AP_LOGOS,
    sections: [
      {
        heading: "One Cross-Border Workforce Partner for TN & AP Manufacturing Belts",
        paragraphs: [
          "The Chennai–Sri City corridor operates as one connected supply chain, yet hiring compliance shifts the moment a plant crosses from Gummidipoondi (Tamil Nadu) into Tada and Sri City (Andhra Pradesh). Vendors who only work one state struggle when groups expand across both SIPCOT and Sri City SEZ plots.",
          "ACS runs active ground mobilization directly across Tada, Satyavedu, Sullurupeta, Varadaiahpalem, and Gummidipoondi—currently staffing high-volume female packing drives inside Sri City—while supporting OEM, EV, auto-component, and corporate facility requirements down through Sriperumbudur, Oragadam, and Chennai city belts.",
        ],
        bullets: [
          "Active field mobilizers speaking Telugu, Tamil, Hindi & English on the ground",
          "Direct company payroll with zero joining fees or candidate security deposits",
          "Separate statutory tracking for Tamil Nadu & Andhra Pradesh wage notifications",
          "Dedicated site supervisors handling daily attendance, shift transport & retention",
        ],
      },
      {
        heading: "From Women-Friendly Packing Lines to Heavy Auto & EV Assembly",
        paragraphs: [
          "Different manufacturing floors need very different hiring filters. FMCG, electronics, and packaging plants inside Sri City prioritize high-retention female packing crews with safe shift environments and subsidized canteen welfare. Meanwhile, Oragadam and Sriperumbudur auto/EV plants need physically fit operators, ITI welders/fitters, and line-quality assistants comfortable with continuous takt cycles.",
          "We customize onboarding checklists, medical/KYC documents, and PPE kits per plant instead of forcing one generic worker pool onto every customer.",
        ],
      },
    ],
    clusterLinks: [
      {
        title: "Sri City Female Packing & Factory Manpower",
        desc: "Sri City SEZ, Tada, Sullurupeta, Naidupeta & Tirupati EMC bulk women-friendly packing lines.",
        href: "/sri-city/female-packing-factory-manpower-supplier",
      },
      {
        title: "EV & Auto Manufacturing — Oragadam & Sriperumbudur",
        desc: "Oragadam, Sriperumbudur, Gummidipoondi SIPCOT, Maraimalai Nagar, Tiruvallur & Hosur.",
        href: "/chennai/manufacturing-ev-auto-manpower-oragadam-sriperumbudur",
      },
      {
        title: "Industrial Housekeeping & MEP — Chennai",
        desc: "OMR IT corridor, Guindy, Ambattur Industrial Estate & Mahindra World City IFM.",
        href: "/chennai/industrial-housekeeping-mep-facility-management",
      },
    ],
    wageTable: TN_AP_WAGE_TABLE,
    faqs: [
      {
        question: "Does ACS actively mobilize workers inside Sri City Industrial Park today?",
        answer:
          "Yes. We run active direct factory recruitment for Female Packing Workers and local Site Supervisors / Field Mobilizers covering Sri City, Tada, Satyavedu, Sullurupeta, Varadaiahpalem, and Gummidipoondi. Reach our regional desk on +91 93314 88999.",
      },
      {
        question: "Can you bill separate Tamil Nadu and Andhra Pradesh plants under one master agreement?",
        answer:
          "Yes. Master service terms can stay unified while site-wise invoices map strictly to the active Tamil Nadu or Andhra Pradesh minimum wage schedules, PF/ESIC accounts, and local GST compliance requirements.",
      },
      {
        question: "What is your typical ramp timeline for 50–100 production or packing operators?",
        answer:
          "Initial batches of 20–30 KYC-verified workers start within 48–72 hours of commercial sign-off, with full 100-worker ramps completed in staged weekly onboarding batches through our local field mobilizers.",
      },
    ],
    rateCard: TN_AP_RATE_CARD,
    relatedLinks: [
      { label: "Sri City Industrial Park Hub", href: "/industrial-parks/sri-city-industrial-park" },
      { label: "Sri City Female Packing Jobs (/jobs)", href: "/jobs/sri-city-female-packing-worker" },
      { label: "Chennai Factory Helper Jobs (/jobs)", href: "/jobs/chennai-factory-helper-operator" },
      { label: "ITI Technical Manpower India", href: "/iti-technical-manpower" },
    ],
  },

  "sri-city-packing": {
    key: "sri-city-packing",
    path: "/sri-city/female-packing-factory-manpower-supplier",
    region: "tn-ap",
    hubDisplayName: "Sri City SEZ",
    parentHub: { label: "Chennai & Sri City Hub", path: "/chennai-sri-city-industrial-manpower" },
    breadcrumbLabel: "Sri City Female Packing Manpower",
    metaTitle: "Sri City Female Packing & Factory Manpower Supplier | ACS",
    metaDescription:
      "Bulk female packing workers & factory helpers for Sri City SEZ, Tada, Sullurupeta, Naidupeta & Tirupati EMC. Zero candidate fee, PF/ESIC compliant. +91 93314 88999.",
    keywords: [
      "female packing manpower supplier Sri City",
      "contract packing workers Tada Sullurupeta",
      "Sri City SEZ labour contractor",
      "Naidupeta Tirupati EMC factory staffing",
      "women factory workforce Andhra Pradesh",
    ],
    eyebrow: "Active Local Mobilization • Sri City, Tada & Tirupati EMC • +91 93314 88999",
    h1: "Female Packing & Factory Manpower Supplier for Sri City SEZ",
    heroSubtitle:
      "High-retention women-friendly packing, sorting, labelling, and light-assembly teams mobilized locally from Sullurupeta, Tada, Satyavedu, Varadaiahpalem, Naidupeta, and Gummidipoondi—100% free joining for workers, full PF & ESIC compliance for plants.",
    serviceType: "Female Packing & Light-Assembly Factory Manpower",
    defaultService: "Female Packing Workers (Sri City SEZ)",
    corridors: [
      "Sri City SEZ",
      "Tada",
      "Sullurupeta",
      "Satyavedu",
      "Varadaiahpalem",
      "Naidupeta",
      "Tirupati EMC",
      "Gummidipoondi",
    ],
    clientLogos: TN_AP_LOGOS,
    sections: [
      {
        heading: "Why Local Village-Level Mobilization Outperforms Outstation Brokers",
        paragraphs: [
          "Sri City FMCG, food, electronics, and personal-care plants lose productivity fastest when contractors dump unverified outstation batches who leave after their first salary cycle. Real retention comes from hiring women who live inside the daily bus catchment around Sullurupeta, Tada, Satyavedu, Varadaiahpalem, and Gummidipoondi.",
          "Our dedicated local Site Supervisors & Field Mobilizers speak Telugu fluently, conduct honest walk-in briefings (exact take-home pay, overtime rate, shift hours, canteen, and zero agency fee), and stay on-site daily to resolve attendance and retention issues before they snowball into line stoppages.",
        ],
        bullets: [
          "Box packing, carton taping, batch labelling & finished-goods inspection",
          "Safe women-friendly plant onboarding with transparent bank-account salary",
          "Full Aadhaar, bank passbook & age verification before Gate-1 entry",
          "PF + ESIC enrollment from Day 1 with monthly ECR & TRRN proof",
        ],
      },
      {
        heading: "Transparent Pay Benchmarks Help Keep Attrition Low",
        paragraphs: [
          "On our active December 2026 Sri City factory drive, Female Packing Workers receive ₹13,608 net in-hand per month plus overtime at ₹63/hr, PF & ESIC medical coverage, and canteen support—with zero security deposit or broker commission deducted from salaries. Honest pay communication protects your plant's brand reputation across nearby villages.",
        ],
      },
    ],
    wageTable: TN_AP_WAGE_TABLE,
    faqs: [
      {
        question: "Does ACS charge any joining fee or commission to Sri City factory workers?",
        answer:
          "Never. All ACS factory recruitment is 100% free joining with zero security deposit, protecting both workers and your corporate ESG/social-audit standing.",
      },
      {
        question: "How does ACS handle shift attendance and daily reporting inside Sri City?",
        answer:
          "A dedicated on-site ACS Site Supervisor tracks shift-wise headcount, replacements, overtime hours, and retention issues, submitting daily headcount reports to both plant HR and ACS operations.",
      },
      {
        question: "Can you supply both female packing staff and male warehouse/loading helpers at the same plant?",
        answer:
          "Yes. Most Sri City units run mixed lines—female crews for packing/QC and male crews for finished-goods loading, pallet handling, and housekeeping—under one consolidated monthly compliance invoice.",
      },
    ],
    rateCard: TN_AP_RATE_CARD,
    relatedLinks: [
      { label: "Chennai & Sri City Hub", href: "/chennai-sri-city-industrial-manpower" },
      { label: "Active Female Packing Job Page", href: "/jobs/sri-city-female-packing-worker" },
      { label: "Sri City Industrial Park Profile", href: "/industrial-parks/sri-city-industrial-park" },
      { label: "Careers & Urgent Posters", href: "/careers" },
    ],
  },

  "chennai-ev-auto": {
    key: "chennai-ev-auto",
    path: "/chennai/manufacturing-ev-auto-manpower-oragadam-sriperumbudur",
    region: "tn-ap",
    hubDisplayName: "Oragadam & Sriperumbudur",
    parentHub: { label: "Chennai & Sri City Hub", path: "/chennai-sri-city-industrial-manpower" },
    breadcrumbLabel: "EV & Auto Manufacturing Manpower",
    metaTitle: "EV & Auto Manpower Oragadam, Sriperumbudur & Hosur | ACS",
    metaDescription:
      "Contract helpers, assembly operators, welders & ITI technicians for Oragadam, Sriperumbudur, Gummidipoondi SIPCOT, Maraimalai Nagar, Tiruvallur & Hosur. +91 93314 88999.",
    keywords: [
      "auto EV manpower Oragadam",
      "factory staffing Sriperumbudur SIPCOT",
      "Gummidipoondi contract labour supplier",
      "Maraimalai Nagar Tiruvallur helpers",
      "Hosur EV manufacturing staffing",
    ],
    eyebrow: "Tamil Nadu Auto, EV & Electronics Belt • +91 93314 88999",
    h1: "Manufacturing, EV & Auto Manpower for Oragadam, Sriperumbudur & SIPCOT",
    heroSubtitle:
      "Shop-floor helpers, assembly operators, welding/press assistants, and ITI maintenance technicians deployed for OEMs and Tier-1/Tier-2 auto, EV, and electronics suppliers across Oragadam, Sriperumbudur, Gummidipoondi SIPCOT, Maraimalai Nagar, Tiruvallur, and Hosur.",
    serviceType: "Auto, EV & Heavy Manufacturing Contract Staffing",
    defaultService: "EV / Auto Manufacturing Manpower",
    corridors: [
      "Oragadam",
      "Sriperumbudur",
      "Gummidipoondi SIPCOT",
      "Maraimalai Nagar",
      "Tiruvallur",
      "Hosur",
    ],
    clientLogos: TN_AP_LOGOS,
    sections: [
      {
        heading: "Takt-Time Staffing for Auto & EV Production Lines",
        paragraphs: [
          "From battery-pack and wiring-harness assembly in Hosur and Oragadam to sheet-metal press shops and Tier-1 molding plants in Sriperumbudur and Gummidipoondi, unplanned line vacancies cost far more per hour than the labour rate itself.",
          "ACS builds skill-segmented standby pools—separating general material feeders from experienced MIG/TIG welders, CNC helpers, torque-gun assemblers, and ITI electrical technicians—so replacements match the exact station skill needed instead of sending whoever is free that morning.",
        ],
        bullets: [
          "Assembly line operators, harness & EV battery-pack support staff",
          "CNC/VMC machine tenders, press-shop loaders & quality-check assistants",
          "Forklift/tugger support, kitting & line-side material replenishment crews",
          "Safety-PPE induction & strict shift-handover attendance controls",
        ],
      },
      {
        heading: "Built for Global Automotive & Electronics Social Audits",
        paragraphs: [
          "Automotive OEM audits examine overtime caps, wage-slip transparency, timely PF/ESIC remittance, and canteen/PPE compliance down to individual bank statements. ACS maintains auditable monthly dossiers (UAN ECR, TRRN, ESIC, bank transfer proof, and muster registers) so vendor compliance scores remain green.",
        ],
      },
    ],
    wageTable: TN_AP_WAGE_TABLE,
    faqs: [
      {
        question: "Can ACS supply ITI-qualified technicians alongside general line helpers?",
        answer:
          "Yes. We deploy NCVT/SCVT ITI electricians, fitters, welders, machinists, and HVAC/utility operators together with unskilled/semi-skilled production helpers under one unified PO.",
      },
      {
        question: "Do you handle rotational 3-shift operations across Oragadam and Sriperumbudur?",
        answer:
          "Yes. Multi-shift rosters (A/B/C rotational or 8+OT) are supervised by dedicated ACS shift leads with documented handover counts.",
      },
      {
        question: "What documentation is required before billing?",
        answer:
          "Each monthly invoice includes certified attendance sheets, worker-wise wage calculation, bank-NEFT credit proof, EPF ECR + TRRN, and ESIC payment confirmations.",
      },
    ],
    rateCard: TN_AP_RATE_CARD,
    relatedLinks: [
      { label: "Chennai & Sri City Hub", href: "/chennai-sri-city-industrial-manpower" },
      { label: "Chennai Factory Helper Jobs (/jobs)", href: "/jobs/chennai-factory-helper-operator" },
      { label: "ITI Technical Manpower South India", href: "/jobs/iti-electrician-hvac-mep-technician-south-india" },
      { label: "ITI Technical Manpower Pillar", href: "/iti-technical-manpower" },
    ],
  },

  "chennai-ifm": {
    key: "chennai-ifm",
    path: "/chennai/industrial-housekeeping-mep-facility-management",
    region: "tn-ap",
    hubDisplayName: "Chennai IFM & MEP",
    parentHub: { label: "Chennai & Sri City Hub", path: "/chennai-sri-city-industrial-manpower" },
    breadcrumbLabel: "Industrial Housekeeping & MEP",
    metaTitle: "Industrial Housekeeping & MEP Facility Management Chennai | ACS",
    metaDescription:
      "Mechanized factory housekeeping, Soft IFM & preventive MEP technicians across OMR, Guindy, Ambattur & Mahindra World City. 100% PF/ESIC compliant. +91 93314 88999.",
    keywords: [
      "industrial housekeeping Chennai",
      "facility management OMR Guindy",
      "MEP maintenance Ambattur Mahindra World City",
      "mechanized factory cleaning Tamil Nadu",
      "HVAC electrician AMC Chennai",
    ],
    eyebrow: "Chennai Industrial & IT Facility Services • +91 93314 88999",
    h1: "Industrial Housekeeping & MEP Facility Management in Chennai",
    heroSubtitle:
      "Mechanized floor cleaning, oil/grease shop-floor upkeep, corporate Soft IFM, and preventive MEP technicians (electrical, plumbing, STP/WTP, DG & HVAC) serving factories and business parks across OMR, Guindy, Ambattur, and Mahindra World City.",
    serviceType: "Industrial Housekeeping, Soft IFM & MEP Maintenance",
    defaultService: "Industrial Housekeeping & MEP",
    corridors: [
      "OMR (Old Mahabalipuram Road)",
      "Guindy Industrial Estate",
      "Ambattur Industrial Estate",
      "Mahindra World City",
      "Perungudi & Sholinganallur",
    ],
    clientLogos: TN_AP_LOGOS,
    sections: [
      {
        heading: "Engineered Cleaning for Both Glass IT Parks & Heavy Shop Floors",
        paragraphs: [
          "Cleaning an OMR tech campus takes microfiber color-coding, discreet washroom turnarounds, and pantry hospitality. Cleaning an Ambattur or Mahindra World City factory floor takes heavy degreasers, ride-on scrubber-driers, swarf/debris clearance, and strict machine-guard safety.",
          "ACS trains separate crews for corporate Soft IFM versus heavy industrial housekeeping, pairing them with checklist-driven site supervisors so floor-audits and client walkthroughs pass consistently.",
        ],
        bullets: [
          "Ride-on scrubber & single-disc mechanized floor maintenance",
          "Shop-floor degreasing, overhead duct dusting & high-bay cleaning",
          "Corporate Soft IFM, washroom hygiene, pantry & office boy teams",
          "STP/WTP, DG set, HT/LT electrical & chiller/HVAC preventive AMC staff",
        ],
      },
      {
        heading: "Zero Surprise Breakdowns With Preventive MEP Staffing",
        paragraphs: [
          "Licensed electricians, commercial plumbers, and HVAC technicians log daily panel temperatures, earthing checks, water-tank levels, and filter cleanings. Escalations route cleanly through your facility engineer with backup technician coverage during leaves or planned weekend shutdowns.",
        ],
      },
    ],
    wageTable: TN_AP_WAGE_TABLE,
    faqs: [
      {
        question: "Do you bring floor-scrubbing machines and industrial chemicals?",
        answer:
          "Yes, we offer both manpower-only staffing and turnkey packages bundling ride-on/walk-behind scrubbers, wet-dry vacuums, and biodegradable cleaning chemicals.",
      },
      {
        question: "Can ACS cover multi-building campuses in Mahindra World City and OMR?",
        answer:
          "Yes. Large campuses are staffed with shift-wise zone leads, a single site manager for admin coordination, and monthly SLA scorecards.",
      },
    ],
    rateCard: TN_AP_RATE_CARD,
    relatedLinks: [
      { label: "Chennai & Sri City Hub", href: "/chennai-sri-city-industrial-manpower" },
      { label: "Integrated Facility Management", href: "/services/integrated-facility-management" },
      { label: "ITI Electrician / HVAC Jobs", href: "/jobs/iti-electrician-hvac-mep-technician-south-india" },
    ],
  },

  // ════════════════════════════════════════════════════════════════
  // C. HYDERABAD & TELANGANA HUB + 3 CLUSTERS
  // ════════════════════════════════════════════════════════════════
  "hyderabad-hub": {
    key: "hyderabad-hub",
    path: "/hyderabad-manpower-facility-management",
    region: "telangana",
    hubDisplayName: "Hyderabad & Telangana",
    breadcrumbLabel: "Hyderabad & Telangana Hub",
    metaTitle: "Hyderabad Manpower, Pharma IFM & GCC Facility Mgmt | ACS",
    metaDescription:
      "100% PF/ESIC compliant pharma cleanroom housekeeping, HITEC City corporate IFM & MEP, and Shamshabad/Medchal 3PL warehouse manpower in Hyderabad. +91 93314 88999.",
    keywords: [
      "manpower outsourcing Hyderabad",
      "pharma cleanroom housekeeping Genome Valley",
      "corporate IFM HVAC MEP HITEC City",
      "warehouse 3PL manpower Shamshabad Medchal",
      "facility management company Telangana",
    ],
    eyebrow: "Telangana Enterprise & Pharma Hub • South India Desk • +91 93314 88999",
    h1: "Hyderabad & Telangana Manpower, Pharma Cleanroom IFM & 3PL Staffing",
    heroSubtitle:
      "Compliance-first workforce solutions built for Hyderabad's three growth engines: Genome Valley & Patancheru pharma cleanrooms, HITEC City / Gachibowli GCCs & data centers, and Shamshabad / Medchal 3PL logistics hubs.",
    serviceType: "Pharma Cleanroom Housekeeping, Corporate IFM & 3PL Manpower",
    defaultService: "Pharma IFM / Corporate Housekeeping / 3PL Staffing",
    corridors: [
      "Genome Valley",
      "Patancheru",
      "Kukatpally & Jeedimetla",
      "Medchal & Kompally",
      "HITEC City & Madhapur",
      "Gachibowli & Financial District",
      "Shamshabad",
      "Uppal",
    ],
    clientLogos: TS_LOGOS,
    sections: [
      {
        heading: "Built Around Audit-Heavy Pharma, GCC & Logistics Operations",
        paragraphs: [
          "Hyderabad procurement teams face stricter operational audits than almost any other metro in India—USFDA/GMP hygiene scrutiny in Genome Valley, uptime SLAs in HITEC City data centers and GCC campuses, and rapid container turnarounds near Shamshabad airport cargo parks.",
          "With 25+ years serving institutions like ICMR, FSSAI, CPCB, BSNL, and ESI Hospitals, ACS brings documentation discipline—documented SOPs, verified KYC files, direct bank salary transfers, and full PF/ESIC ECR proofs—to every Telangana deployment.",
        ],
        bullets: [
          "GMP-oriented cleanroom sanitation & pharma packing/utility crews",
          "White-glove Soft IFM, HVAC, chiller & BMS operators for GCC campuses",
          "High-throughput 3PL warehouse loaders, pickers, packers & sorters",
          "Full monthly compliance dossier: UAN ECR, TRRN, ESIC & wage register",
        ],
      },
      {
        heading: "One Single-Window Desk Covering East, West & South Hyderabad",
        paragraphs: [
          "Coordinated through our South India operations desk (+91 93314 88999), ACS scales from 10-person specialized MEP teams to 200+ shift workers across multi-building pharma campuses and logistics corridors with transparent line-item rate cards.",
        ],
      },
    ],
    clusterLinks: [
      {
        title: "Pharma Cleanroom Housekeeping — Genome Valley",
        desc: "Genome Valley, Patancheru, Kukatpally, Medchal & Jeedimetla GMP-aligned sanitation & support.",
        href: "/hyderabad/pharma-cleanroom-housekeeping-genome-valley",
      },
      {
        title: "Corporate IFM, HVAC & MEP — HITEC City",
        desc: "HITEC City, Gachibowli, Financial District & Madhapur GCC campuses & data centers.",
        href: "/hyderabad/corporate-ifm-hvac-mep-hitec-city",
      },
      {
        title: "Warehouse & 3PL Manpower — Shamshabad & Medchal",
        desc: "Shamshabad, Kompally, Uppal & Medchal logistics parks, cargo & fulfillment hubs.",
        href: "/hyderabad/warehouse-3pl-manpower-shamshabad-medchal",
      },
    ],
    wageTable: TS_WAGE_TABLE,
    faqs: [
      {
        question: "Does ACS have institutional healthcare, lab, and pharma-adjacent compliance experience?",
        answer:
          "Yes. Our 25-year track record includes institutional deployments for ICMR, FSSAI, CPCB, BSNL, and ESI Hospitals—giving us direct familiarity with strict hygiene logs, shift continuity, and government/enterprise statutory audits.",
      },
      {
        question: "How fast can ACS start mobilization for a Hyderabad site?",
        answer:
          "Standard 10–50 headcount teams typically deploy within 24–48 hours after PO approval and site SOP alignment. Specialized cleanroom or BMS/HVAC technician hires are shortlisted within 3–5 business days.",
      },
      {
        question: "Can we download a Telangana 2026 compliance breakdown before requesting a quote?",
        answer:
          "Yes—use the gated 2026 Telangana Rate Card PDF form at the bottom of this page to download the statutory structure immediately.",
      },
    ],
    rateCard: TS_RATE_CARD,
    relatedLinks: [
      { label: "Genome Valley Pharma Cleanroom", href: "/hyderabad/pharma-cleanroom-housekeeping-genome-valley" },
      { label: "HITEC City IFM & MEP", href: "/hyderabad/corporate-ifm-hvac-mep-hitec-city" },
      { label: "Shamshabad & Medchal 3PL Staffing", href: "/hyderabad/warehouse-3pl-manpower-shamshabad-medchal" },
      { label: "Hyderabad Pharma / Housekeeping Jobs", href: "/jobs/hyderabad-housekeeping-pharma-packing" },
    ],
  },

  "hyd-pharma": {
    key: "hyd-pharma",
    path: "/hyderabad/pharma-cleanroom-housekeeping-genome-valley",
    region: "telangana",
    hubDisplayName: "Genome Valley & Patancheru",
    parentHub: { label: "Hyderabad & Telangana Hub", path: "/hyderabad-manpower-facility-management" },
    breadcrumbLabel: "Pharma Cleanroom Housekeeping",
    metaTitle: "Pharma Cleanroom Housekeeping Genome Valley Hyderabad | ACS",
    metaDescription:
      "GMP-aligned cleanroom housekeeping, pharma packing helpers & ETP/utility crews across Genome Valley, Patancheru, Kukatpally, Medchal & Jeedimetla. +91 93314 88999.",
    keywords: [
      "pharma cleanroom housekeeping Genome Valley",
      "Patancheru pharma manpower supplier",
      "Jeedimetla Kukatpally industrial cleaning",
      "Medchal biotech facility management",
      "GMP sanitation crew Hyderabad",
    ],
    eyebrow: "Pharma, Biotech & Life Sciences • GMP SOP Ready • +91 93314 88999",
    h1: "Pharma Cleanroom Housekeeping & Support Staffing in Genome Valley",
    heroSubtitle:
      "Protocol-trained cleanroom sanitation crews, gowning-room attendants, secondary packing helpers, and utility operators serving pharmaceutical, biotech, and lab facilities across Genome Valley, Patancheru, Kukatpally, Medchal, and Jeedimetla.",
    serviceType: "Pharma Cleanroom Housekeeping & Biotech Support Staffing",
    defaultService: "Pharma Cleanroom Housekeeping",
    corridors: [
      "Genome Valley",
      "Patancheru",
      "Kukatpally",
      "Medchal",
      "Jeedimetla",
      "Balanagar & Bollaram",
    ],
    clientLogos: TS_LOGOS,
    sections: [
      {
        heading: "Discipline Over Improvisation in Controlled Environments",
        paragraphs: [
          "General office cleaners cannot walk into a Grade C/D corridor or biotech lab without risking cross-contamination, improper disinfectant dilution, or skipped log entries. ACS screens and briefs pharma sanitation staff specifically on gowning sequence, unidirectional mopping, color-coded mop heads, and accurate timestamped cleaning logs.",
          "Our supervisors verify PPE compliance before every shift and coordinate smoothly with your QA/QC team whenever batch-changeover deep cleans are scheduled.",
        ],
        bullets: [
          "Color-coded cleanroom mopping, corridor sanitization & gowning-area upkeep",
          "Secondary packaging, carton sealing, bottle labelling & store helpers",
          "ETP/STP, boiler utility helpers & waste-segregation handling crews",
          "Medical-fitness screening, hygiene SOP sign-off & full PF/ESIC records",
        ],
      },
      {
        heading: "Reliable Shift Continuity for Continuous Pharma Cycles",
        paragraphs: [
          "Pharma units cannot halt sterilizations or batch changeovers for missing housekeeping staff. ACS pairs multi-shift deployments across Patancheru, Genome Valley, and Jeedimetla with local standby pools so night shifts and weekend sanitation windows stay fully staffed.",
        ],
      },
    ],
    wageTable: TS_WAGE_TABLE,
    faqs: [
      {
        question: "Do ACS workers follow gowning and SOP logbook practices?",
        answer:
          "Yes. Workers are briefed on plant-specific gowning order, disinfectant contact times, lint-free wiping tools, and shift-wise logbook sign-offs supervised by our site lead.",
      },
      {
        question: "Can we bundle secondary packing helpers with cleanroom housekeeping?",
        answer:
          "Yes. Bundling packing, store, housekeeping, and utility support under one compliant contract cuts vendor overhead while keeping clear role-wise wage mapping.",
      },
    ],
    rateCard: TS_RATE_CARD,
    relatedLinks: [
      { label: "Hyderabad & Telangana Hub", href: "/hyderabad-manpower-facility-management" },
      { label: "Hyderabad Pharma & Housekeeping Jobs", href: "/jobs/hyderabad-housekeeping-pharma-packing" },
      { label: "HITEC City Corporate IFM & MEP", href: "/hyderabad/corporate-ifm-hvac-mep-hitec-city" },
    ],
  },

  "hyd-hitec": {
    key: "hyd-hitec",
    path: "/hyderabad/corporate-ifm-hvac-mep-hitec-city",
    region: "telangana",
    hubDisplayName: "HITEC City & Gachibowli",
    parentHub: { label: "Hyderabad & Telangana Hub", path: "/hyderabad-manpower-facility-management" },
    breadcrumbLabel: "Corporate IFM, HVAC & MEP",
    metaTitle: "Corporate IFM, HVAC & MEP Staffing HITEC City Hyderabad | ACS",
    metaDescription:
      "Soft IFM, mechanized housekeeping, HVAC/chiller techs & BMS operators for HITEC City, Gachibowli, Financial District & Madhapur GCCs & data centers. +91 93314 88999.",
    keywords: [
      "corporate IFM HITEC City",
      "HVAC MEP staffing Gachibowli",
      "facility management Financial District Hyderabad",
      "data center cooling technicians Madhapur",
      "GCC housekeeping Hyderabad",
    ],
    eyebrow: "GCC Campuses, IT Parks & Data Centers • +91 93314 88999",
    h1: "Corporate IFM, HVAC & MEP Staffing in HITEC City & Gachibowli",
    heroSubtitle:
      "Groomed Soft IFM crews, pantry hospitality teams, and preventive MEP/HVAC engineers keeping Grade-A offices, Global Capability Centres (GCCs), and data centers running smoothly across HITEC City, Gachibowli, Financial District, and Madhapur.",
    serviceType: "Corporate Integrated Facility Management, HVAC & MEP Engineering",
    defaultService: "Corporate IFM & HVAC / MEP Staffing",
    corridors: [
      "HITEC City",
      "Gachibowli",
      "Financial District",
      "Madhapur",
      "Kondapur & Raidurg",
    ],
    clientLogos: TS_LOGOS,
    sections: [
      {
        heading: "Workplace Experience + Critical Infrastructure Under One Contract",
        paragraphs: [
          "High-density tech floors in HITEC City and Financial District depend equally on spotless front-of-house hospitality and rock-solid backend utilities. Splitting housekeeping and MEP across uncoordinated vendors creates finger-pointing when an AHU drips onto a workstation ceiling or a pantry circuit trips mid-townhall.",
          "ACS assigns one site manager who supervises both Soft IFM teams (housekeeping, pantry, office support, pest control) and hard-service technical teams (HT/LT electricians, chiller/VRV HVAC technicians, BMS operators, and plumbers).",
        ],
        bullets: [
          "Chiller, precision-AC (PAC), VRV/VRF & data-center cooling technicians",
          "HT/LT panel electricians, DG set operators & UPS monitoring staff",
          "Mechanized lobby/floor housekeeping, washroom SLA logs & pantry teams",
          "Weekend preventive maintenance & incident-escalation reporting",
        ],
      },
      {
        heading: "Transparent Compliance for Global GCC Vendor Onboarding",
        paragraphs: [
          "Enterprise procurement portals require clean GST records, ISO 9001:2015 certification, background-verification trails, and predictable statutory billing. ACS supplies complete onboarding documentation upfront and timely UAN-linked ECR packs every month.",
        ],
      },
    ],
    wageTable: TS_WAGE_TABLE,
    faqs: [
      {
        question: "Do you provide precision-cooling and BMS operators for data centers in Hyderabad?",
        answer:
          "Yes. We deploy ITI/diploma-qualified technicians experienced in PAC/chiller monitoring, HT/LT switchgear rounds, and BMS alarm logging on 24×7 rotational shifts.",
      },
      {
        question: "Can ACS manage multi-floor fit-out handovers and deep cleans in Gachibowli?",
        answer:
          "Yes. Post-interior deep cleaning, glass facade washing, carpet extraction, and pantry setup teams can be mobilized rapidly alongside ongoing monthly AMC staffing.",
      },
    ],
    rateCard: TS_RATE_CARD,
    relatedLinks: [
      { label: "Hyderabad & Telangana Hub", href: "/hyderabad-manpower-facility-management" },
      { label: "ITI HVAC / MEP Technician Jobs", href: "/jobs/iti-electrician-hvac-mep-technician-south-india" },
      { label: "Integrated Facility Management", href: "/services/integrated-facility-management" },
    ],
  },

  "hyd-3pl": {
    key: "hyd-3pl",
    path: "/hyderabad/warehouse-3pl-manpower-shamshabad-medchal",
    region: "telangana",
    hubDisplayName: "Shamshabad & Medchal",
    parentHub: { label: "Hyderabad & Telangana Hub", path: "/hyderabad-manpower-facility-management" },
    breadcrumbLabel: "Warehouse & 3PL Manpower",
    metaTitle: "Warehouse & 3PL Manpower Shamshabad, Medchal & Uppal | ACS",
    metaDescription:
      "Bulk loaders, pickers, packers & logistics dispatch manpower across Shamshabad, Medchal, Kompally & Uppal warehouse parks. 100% PF/ESIC compliant. +91 93314 88999.",
    keywords: [
      "warehouse manpower Shamshabad",
      "3PL staffing Medchal Kompally",
      "loading unloading labour Uppal Hyderabad",
      "e-commerce pickers packers Telangana",
      "logistics park labour contractor Hyderabad",
    ],
    eyebrow: "Hyderabad Logistics & Air-Cargo Belt • +91 93314 88999",
    h1: "Warehouse & 3PL Logistics Manpower in Shamshabad, Medchal & Uppal",
    heroSubtitle:
      "High-throughput container loaders, pickers, packers, barcode sorters, and shift supervisors mobilized across Shamshabad air-cargo logistics parks, Medchal, Kompally, and Uppal industrial warehouses on direct compliant payroll.",
    serviceType: "3PL Warehouse Staffing, Loading-Unloading & Fulfillment Crews",
    defaultService: "Warehouse & 3PL Manpower",
    corridors: [
      "Shamshabad",
      "Medchal",
      "Kompally",
      "Uppal",
      "Kothur & Shadnagar",
    ],
    clientLogos: TS_LOGOS,
    sections: [
      {
        heading: "Keep Dock-to-Stock & Same-Day Dispatch Moving Without Daily Cash Chaos",
        paragraphs: [
          "E-commerce fulfillment centers in Medchal and Kompally and air-cargo warehouses near Shamshabad cannot miss line-haul departures because a local labour broker ran short of loaders. ACS replaces informal cash gangs with verified, uniformed warehouse teams running fixed shift rosters and supervisor-tracked carton counts.",
          "Workers are screened for ID KYC, age (18+), physical stamina, and basic handheld-scanner readiness where fulfillment apps are used.",
        ],
        bullets: [
          "Inbound container destuffing, palletizing & outbound truck loading crews",
          "Pickers, packers, HHT/barcode scanners & reverse-logistics sorters",
          "Cold-storage, FMCG & pharma warehouse dispatch helpers",
          "Peak-season flexible surge teams with complete PF/ESIC/WC coverage",
        ],
      },
      {
        heading: "Safety & Zero-Liability Billing",
        paragraphs: [
          "Every worker on your dock is covered under statutory EPF, ESIC (or WC/GPA), and workplace safety briefings covering heavy lifting, pallet-jack traffic lanes, and fire exits. Monthly billing arrives cleanly with muster sheets, ECR receipts, and bank salary proof.",
        ],
      },
    ],
    wageTable: TS_WAGE_TABLE,
    faqs: [
      {
        question: "Can ACS handle night-shift sorting surges in Shamshabad and Medchal?",
        answer:
          "Yes. We deploy dedicated night-shift line-haul loading and e-commerce sorting crews with shift supervisors and pre-agreed shift allowances.",
      },
      {
        question: "How quickly can you scale from 20 to 60 workers during sale weeks?",
        answer:
          "With 5–7 days advance notice before peak sale events, our local Telangana mobilization desk pre-screens surge batches ready to join on Day 1 of the spike.",
      },
    ],
    rateCard: TS_RATE_CARD,
    relatedLinks: [
      { label: "Hyderabad & Telangana Hub", href: "/hyderabad-manpower-facility-management" },
      { label: "Loader/Unloader Jobs (South India)", href: "/jobs/bengaluru-loader-unloader-warehouse" },
      { label: "Genome Valley Pharma Cleanroom", href: "/hyderabad/pharma-cleanroom-housekeeping-genome-valley" },
    ],
  },
};
