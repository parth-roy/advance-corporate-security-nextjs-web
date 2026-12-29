import {
  KA_CURRENT_PERIOD,
  KA_WAGES_ZONE_1,
  KA_WAGES_ZONE_2,
  KA_WAGES_ZONE_3,
  KA_LWF,
} from "@/lib/ka-wages";
import type { SouthIndiaPageData, SouthIndiaClientLogo, SouthIndiaWageTable } from "./south-india-hubs";

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const KA_LOGOS: SouthIndiaClientLogo[] = [
  { name: "HAL (Hindustan Aeronautics Ltd)", logo: "/images/clients/hal.jpeg" },
  { name: "Indian Air Force", logo: "/images/clients/iaf.png" },
  { name: "Metro Railway Projects" },
  { name: "ITD Cementation", logo: "/images/clients/itd.jpeg" },
  { name: "Simplex Infra" },
];

const KA_RATE_CARD = {
  regionLabel: "Karnataka",
  pdfUrl: "/downloads/ACS-2026-Karnataka-Rate-Card.pdf",
  pdfFileName: "ACS-2026-Karnataka-Rate-Card.pdf",
};

const KA_WAGE_TABLE: SouthIndiaWageTable = {
  title: `Bengaluru Corridor Minimum Wages (${KA_CURRENT_PERIOD})`,
  note: `Source: Karnataka Labour Department 22 May 2026 Notification (No. KAE 411 LWA 2023). Note: Under High Court challenge, with no stay reported as of 8 December 2026. Zone 1 covers Greater Bengaluru; outer industrial panchayats/taluks fall under Zone 2 or Zone 3 depending on exact factory gate address. Statutory additions: EPF (13.00%), ESIC (3.25% ≤ ₹21,000 gross or WC/GPA cover > ₹21,000), Bonus (8.33%), Gratuity (4.81%), KLWF (₹${KA_LWF.employee}/₹${KA_LWF.employer} annual).`,
  headers: ["Skill Category", "Zone 1 (Greater Bengaluru)", "Zone 2 (Corp / Dist HQ)", "Zone 3 (Rural / Outer KIADB)"],
  rows: [
    ["Unskilled (Helpers / Loaders / HK)", `${fmt(KA_WAGES_ZONE_1.unskilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_2.unskilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.unskilled.monthly)}/mo`],
    ["Semi-Skilled (Packers / Operators)", `${fmt(KA_WAGES_ZONE_1.semiSkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_2.semiSkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.semiSkilled.monthly)}/mo`],
    ["Skilled (Electricians / HVAC / Fitters)", `${fmt(KA_WAGES_ZONE_1.skilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_2.skilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.skilled.monthly)}/mo`],
    ["Highly Skilled (Leads / Supervisors)", `${fmt(KA_WAGES_ZONE_1.highlySkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_2.highlySkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.highlySkilled.monthly)}/mo`],
  ],
};

const CORE_SERVICE_LINKS = [
  { label: "Manpower Supply Company in Bangalore", href: "/bengaluru/manpower-supply" },
  { label: "Contract Labour Contractor in Bangalore", href: "/bengaluru/contract-labour-supply" },
  { label: "Factory Manpower Supply Bangalore", href: "/bengaluru/factory-manpower" },
  { label: "Warehouse Manpower Supply Bangalore", href: "/bengaluru/warehouse-manpower" },
  { label: "Loading & Unloading Hamali Bangalore", href: "/bengaluru/loading-unloading-hamali" },
  { label: "Facility Management Company Bangalore", href: "/bengaluru/facility-management" },
  { label: "Housekeeping, Pantry & Office Boys", href: "/bengaluru/housekeeping-services" },
  { label: "MEP, Electrician & HVAC AMC", href: "/bengaluru/mep-technicians" },
];

export const BENGALURU_SEO_CORRIDORS: Record<string, SouthIndiaPageData> = {
  // 1. Peenya & Nelamangala
  "peenya-nelamangala": {
    key: "blr-cor-peenya-nelamangala",
    path: "/bengaluru/peenya-nelamangala",
    region: "karnataka",
    hubDisplayName: "Peenya & Nelamangala",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Peenya & Nelamangala Corridor",
    metaTitle: "Manpower Supply in Peenya & Nelamangala Bangalore | ACS",
    metaDescription:
      "Factory manpower, CNC helpers, warehouse loaders & industrial housekeeping across Peenya Phases 1–4, Yeshwantpur, Nelamangala & Dobbaspet (Dabaspet, NH-48). +91 93314 88999.",
    keywords: [
      "manpower supply peenya bangalore",
      "warehouse loaders nelamangala",
      "contract labour contractor peenya industrial area",
      "factory helpers dobbaspet dabaspet tumkur road",
      "industrial housekeeping peenya",
    ],
    eyebrow: "Tumkur Road (NH-48) Industrial & 3PL Axis • +91 93314 88999",
    h1: "Manpower, Warehouse Loaders & Industrial IFM in Peenya, Nelamangala & Dobbaspet",
    heroSubtitle:
      "Serving South Asia's densest MSME manufacturing hub and North-West Bengaluru's mega 3PL logistics belt—deploying verified CNC/machine helpers, container loading crews, industrial electricians, and mechanized housekeeping across Peenya Phases 1–4, Yeshwantpur, Nelamangala, and Dobbaspet (Dabaspet).",
    serviceType: "Factory Manpower, Warehouse Loaders & Industrial Housekeeping (Peenya & Nelamangala)",
    defaultService: "Factory & Warehouse Manpower (Peenya / Nelamangala)",
    corridors: [
      "Peenya Phases 1–4",
      "Rajagopalanagar & Laggere",
      "Yeshwantpur",
      "Dasarahalli & Jalahalli",
      "Nelamangala",
      "Dobbaspet / Dabaspet (NH-48)",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Two Very Different Belts on the Same NH-48 Highway",
        paragraphs: [
          "Drive west up Tumkur Road and operational needs split sharply in 20 kilometers. Inside Peenya Phases 1 to 4, thousands of precision machine shops, hydraulic fabricators, electroplaters, and aerospace sub-contractors need steady CNC/VMC helpers, deburring hands, licensed HT/LT wiremen, and heavy oil-floor cleaning crews who know industrial safety inside out.",
          "Push past the NICE Road junction toward Nelamangala and Dobbaspet (Dabaspet), and the skyline switches to massive 3PL fulfillment sheds, FMCG cold rooms, and 20ft/40ft container yards where the #1 metric is truck turnaround speed, scanner-ready pick/pack accuracy, and zero-absenteeism night sorting.",
          "ACS deploys dedicated corridor supervisors along Tumkur Road who recruit locally from Peenya, Rajagopalanagar, Dasarahalli, Madavara, and Nelamangala—eliminating two-hour cross-city commutes so 6 AM and 10 PM shifts actually start on time.",
        ],
        bullets: [
          "Peenya MSME & OEM Units: CNC helpers, press-shop staff, welders, fitters & electricians",
          "Nelamangala / Dobbaspet (Dabaspet) Logistics: Container loaders (Hamali), pickers, packers & sorters",
          "Shop-Floor Soft IFM: Ride-on scrubber operators, swarf clearance & grease degreasing",
          "Complete PF, WC/GPA (or ESIC) & KAE 411 LWA 2023 compliance with monthly ECR proof",
        ],
      },
      {
        heading: "Built to Handle Both 5-Worker MSMEs & 150-Head Mega Warehouses",
        paragraphs: [
          "Small Peenya toolrooms often struggle to find reputable corporate staffing agencies because big national players ignore requirements under 50 heads. ACS gladly staffs 5 to 20 worker batches for MSME engineering units with the exact same bank-payroll, Aadhaar KYC, and monthly audit discipline we deliver to 150-head Nelamangala distribution centers.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "How fast can ACS deploy loaders or factory helpers in Peenya and Nelamangala?",
        answer:
          "Standard teams of 5 to 40 helpers, loaders, or housekeeping staff along Tumkur Road (Peenya, Yeshwantpur, Nelamangala) typically mobilize within 12 to 24 hours after PO approval and shift briefing.",
      },
      {
        question: "Do you handle industrial housekeeping for oily CNC machine shops in Peenya?",
        answer:
          "Yes. Our industrial housekeeping crews handle swarf removal, machine-bay degreasing, walkway safety marking upkeep, and scrubber-drier operations tailored to Peenya engineering floors.",
      },
      {
        question: "Are workers insured for heavy loading inside Nelamangala 3PL warehouses?",
        answer:
          "Yes. Every deployed loader is covered under statutory ESIC or Workmen's Compensation & GPA insurance and wears appropriate safety PPE (shoes, gloves, reflective vests).",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      ...CORE_SERVICE_LINKS.slice(0, 5),
      { label: "Peenya Industrial Area Profile", href: "/industrial-parks/peenya-industrial-area" },
    ],
  },

  // 2. Bommasandra, Jigani & Chandapura
  "bommasandra-jigani-chandapura": {
    key: "blr-cor-bommasandra-jigani-chandapura",
    path: "/bengaluru/bommasandra-jigani-chandapura",
    region: "karnataka",
    hubDisplayName: "Bommasandra, Jigani & Chandapura",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Bommasandra, Jigani & Chandapura",
    metaTitle: "Manpower & Loaders Bommasandra, Jigani & Chandapura | ACS",
    metaDescription:
      "Bulk loaders/unloaders, pharma & factory manpower, housekeeping & MEP technicians in Bommasandra, Jigani, Chandapura, Attibele & Anekal (Hosur Road). +91 93314 88999.",
    keywords: [
      "manpower supply bommasandra jigani",
      "loading unloading labour chandapura bangalore",
      "factory helpers jigani industrial area",
      "biopharma housekeeping bommasandra",
      "hosur road manpower contractor attibele",
    ],
    eyebrow: "Hosur Road (NH-44) Industrial Belt • Active Chandapura Desk • +91 93314 88999",
    h1: "Manpower Supply, Loaders & Facility Services in Bommasandra, Jigani & Chandapura",
    heroSubtitle:
      "Supporting biopharma plants, granite/sheet-metal factories, warehouses, and construction sites along Hosur Road—with Aadhaar-verified loaders/unloaders, production helpers, cleanroom housekeeping crews, and licensed MEP technicians recruited locally from Anekal, Chandapura, and Attibele.",
    serviceType: "Factory Manpower, Heavy Loaders & Biopharma Housekeeping (South Bengaluru)",
    defaultService: "Factory Manpower & Loaders (Bommasandra / Chandapura)",
    corridors: [
      "Bommasandra Phases 1–4",
      "Jigani Industrial Area",
      "Chandapura",
      "Attibele & Anekal",
      "Hebbagodi & Huskur",
      "Hosur Road (NH-44)",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Active Local Recruiting Right Inside the Chandapura–Jigani Catchment",
        paragraphs: [
          "The Bommasandra–Jigani–Chandapura corridor blends heavy sheet-metal and granite yards, precision medical-electronics plants, biopharma campuses, and fast-growing construction/logistics hubs straddling the Karnataka–Tamil Nadu border near Attibele.",
          "Because ACS actively hires workers right inside Chandapura, Hebbagodi, Anekal, Attibele, and Jigani, our morning crews arrive locally without depending on Outer Ring Road or Silk Board traffic bottlenecks. That cuts both late check-ins and first-month attrition sharply.",
        ],
        bullets: [
          "Heavy Material Loaders/Unloaders for yards, warehouses & construction sites",
          "Biopharma & Medical-Device Cleanroom Housekeeping (SOP & logbook trained)",
          "Production-Line Helpers, Packing Staff & Machine Operators (Jigani / Bommasandra)",
          "Licensed HT/LT Electricians, Plumbers, STP/ETP & HVAC Utility Operators",
        ],
      },
      {
        heading: "Audit Discipline for Biopharma & Export-Oriented Manufacturers",
        paragraphs: [
          "Plants around Bommasandra and Jigani regularly face quality, EHS, and labour-compliance audits from global pharma and industrial buyers. ACS keeps individual KYC files, age checks (18+), PPE issuance records, fixed-date bank salary credits, and UAN-linked EPF ECR receipts ready every month—plus WC/GPA or ESIC insurance protecting every heavy-handling worker on site.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do you supply Loader/Unloader teams directly in Chandapura and Bommasandra?",
        answer:
          "Yes. We run active recruitment for Loader/Unloader and material-handling manpower in Chandapura, Bommasandra, Jigani, and Attibele—available on compliant monthly payroll with safety gear and accident coverage.",
      },
      {
        question: "Can ACS handle biopharma and lab housekeeping SOPs in Bommasandra?",
        answer:
          "Yes. Our pharma-focused housekeeping staff are trained in color-coded mopping, gowning sequence, controlled-zone disinfection, and timestamped shift logbooks.",
      },
      {
        question: "How quickly can you start a 10–30 worker batch in Jigani or Chandapura?",
        answer:
          "Standard helper, loader, and housekeeping teams deploy within 24–48 hours of PO approval and KYC confirmation.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      ...CORE_SERVICE_LINKS.slice(0, 6),
      { label: "Bommasandra–Jigani Complex Profile", href: "/industrial-parks/bommasandra-jigani-complex" },
      { label: "Electronic City & Bommanahalli", href: "/bengaluru/electronic-city-bommanahalli" },
    ],
  },

  // 3. Whitefield, Hoskote & Malur
  "whitefield-hoskote-malur": {
    key: "blr-cor-whitefield-hoskote-malur",
    path: "/bengaluru/whitefield-hoskote-malur",
    region: "karnataka",
    hubDisplayName: "Whitefield, Hoskote & Malur",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Whitefield, Hoskote & Malur",
    metaTitle: "Manpower & IFM Whitefield, Hoskote, Malur & Narasapura | ACS",
    metaDescription:
      "3PL warehouse manpower, loaders, factory helpers, IT park Soft IFM & MEP technicians across Whitefield, Soukya Road, Hoskote, Malur & Narasapura. +91 93314 88999.",
    keywords: [
      "warehouse manpower hoskote whitefield",
      "manpower supply malur narasapura",
      "facility management whitefield ITPL",
      "loading unloading labour soukya road",
      "industrial staffing old madras road bangalore",
    ],
    eyebrow: "East Bengaluru & Kolar Industrial Axis (NH-75) • +91 93314 88999",
    h1: "Manpower, 3PL Loaders & Soft IFM in Whitefield, Hoskote & Malur",
    heroSubtitle:
      "Covering East Bengaluru's dual economy—Grade-A IT campuses around Whitefield/ITPL and mega 3PL/manufacturing clusters stretching across Soukya Road, Hoskote, Malur, Vemagal, and Narasapura—under one compliant ACS contract.",
    serviceType: "Warehouse Manpower, Factory Staffing, Soft IFM & MEP (East Bengaluru)",
    defaultService: "Warehouse, Factory & IFM (Whitefield / Hoskote)",
    corridors: [
      "Whitefield & ITPL",
      "Brookefield & Hoodi",
      "Soukya Road & Kadugodi",
      "Hoskote Industrial Area",
      "Malur & Narasapura",
      "Vemagal (NH-75)",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Seamless Coverage From ITPL Tech Campuses to NH-75 Mega Sheds",
        paragraphs: [
          "Whitefield hosts dense multinational offices requiring white-glove Soft IFM, pantry hospitality, washroom checklists, and resident HVAC/electrical engineers. Fifteen minutes east down Soukya Road and NH-75 sit some of South India's biggest FMCG, cold-chain, e-commerce, and auto-EV warehouses across Hoskote, Malur, and Narasapura.",
          "Our East Bengaluru mobilization network recruits separately for these two worlds: hospitality-groomed office attendants and housekeeping teams for Whitefield campuses, and stamina-tested pickers, packers, container loaders, and factory operators for Hoskote, Malur, and Narasapura industrial gates.",
        ],
        bullets: [
          "Whitefield & ITPL Campuses: Soft IFM housekeeping, pantry, office boys & MEP technicians",
          "Soukya Road & Hoskote 3PL Hubs: Bulk pickers, packers, RF scanners & hamali dock crews",
          "Malur, Vemagal & Narasapura Plants: Production helpers, assembly & ITI maintenance staff",
          "Flexible surge ramps for Q4 e-commerce peaks & seasonal dispatch spikes",
        ],
      },
      {
        heading: "Clear Zone-Wise Wage Compliance Across Greater Bengaluru & Kolar Border",
        paragraphs: [
          "Because Whitefield sits inside Zone 1 (Greater Bengaluru) while outer Malur, Vemagal, and Narasapura plots may fall under Zone 2 or Zone 3 under Notification No. KAE 411 LWA 2023 (22 May 2026; under High Court challenge, no stay reported as of 8 December 2026), applying the wrong wage zone either inflates costs unnecessarily or creates statutory underpayment exposure. ACS confirms the exact gate jurisdiction before issuing every commercial quote.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do you supply both Whitefield corporate Soft IFM and Hoskote 3PL loaders?",
        answer:
          "Yes. Separate vetted hiring pools serve Whitefield corporate campuses (housekeeping, pantry, office boys, MEP) and Hoskote/Soukya Road/Malur warehouses (loaders, pickers, packers, supervisors).",
      },
      {
        question: "Can ACS ramp up 50–100 seasonal workers in Hoskote for festive e-commerce peaks?",
        answer:
          "Yes. With 5–7 days notice before peak events, our East Bengaluru and Kolar field mobilizers pre-screen KYC-verified surge batches ready to join on Day 1 of the spike.",
      },
      {
        question: "How do you manage statutory compliance for Malur and Narasapura factories?",
        answer:
          "Every worker is on direct ACS payroll with verified Aadhaar/bank onboarding, fixed-date NEFT salary credits, UAN-linked EPF ECR challans, ESIC or WC/GPA cover, and annual KLWF remittance.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      ...CORE_SERVICE_LINKS.slice(3, 8),
      { label: "Narasapura Industrial Area Profile", href: "/industrial-parks/narasapura-industrial-area" },
      { label: "HSR Layout, ORR & Bellandur Hub", href: "/bengaluru/hsr-layout-orr-bellandur" },
    ],
  },

  // 4. HSR Layout, ORR & Bellandur
  "hsr-layout-orr-bellandur": {
    key: "blr-cor-hsr-orr-bellandur",
    path: "/bengaluru/hsr-layout-orr-bellandur",
    region: "karnataka",
    hubDisplayName: "HSR Layout, ORR & Bellandur",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "HSR Layout, ORR & Bellandur",
    metaTitle: "Facility Management & Housekeeping HSR Layout, ORR & Bellandur | ACS",
    metaDescription:
      "Local HSR Layout office (560102): corporate housekeeping, office boys, pantry staff, Soft IFM & MEP/HVAC AMC for ORR, Bellandur, Sarjapur & Koramangala offices. +91 93314 88999.",
    keywords: [
      "facility management HSR layout bangalore",
      "corporate housekeeping outer ring road bellandur",
      "office boy pantry staff HSR layout koramangala",
      "MEP HVAC maintenance ORR IT parks",
      "soft IFM vendor bellandur marathahalli",
    ],
    eyebrow: "Our Karnataka Regional Office Is Right Here — HSR Sector 6 (560102) • +91 93314 88999",
    h1: "Corporate Facility Management, Housekeeping & MEP in HSR Layout, ORR & Bellandur",
    heroSubtitle:
      "Managed directly from our HSR Layout 6th Sector office on the ORR service road—providing groomed corporate housekeeping, pantry attendants, office boys, and preventive MEP/HVAC technicians for startups, SaaS headquarters, GCCs, and multi-floor tech parks along ORR and Bellandur.",
    serviceType: "Corporate Soft IFM, Housekeeping, Office Support & MEP (HSR / ORR / Bellandur)",
    defaultService: "Corporate Housekeeping, Pantry & MEP (HSR / ORR)",
    corridors: [
      "HSR Layout Sectors 1–7",
      "Outer Ring Road (ORR)",
      "Bellandur & Ecospace Belt",
      "Marathahalli & Sarjapur Road",
      "Koramangala & Indiranagar",
      "BTM Layout & Silk Board",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Zero Distance Between Our Ops Office & Your Workplace Floor",
        paragraphs: [
          "Most facility vendors serving Bellandur and HSR Layout run out of distant suburban offices—so when a pantry attendant skips a morning shift or a conference-room AC leaks before a board meeting, you wait hours for a supervisor stuck on Outer Ring Road.",
          "ACS's Karnataka Regional Office sits right at No. 2, 3rd Floor, ORR Service Road, 6th Sector, HSR Layout (560102). That puts our operations managers, uniform stock, and standby relievers literally minutes from startups in HSR and Koramangala, high-growth offices on Sarjapur Road, and Grade-A GCC towers in Bellandur and Marathahalli.",
        ],
        bullets: [
          "Groomed Corporate Housekeeping: Hourly washroom SLA checks, glass & workstation detailing",
          "Pantry & Office Support Boys: Hospitality tea/coffee service, courier/dak & meeting room resets",
          "Resident MEP Technicians: Electrical panels, VRV/AC maintenance, plumbing, UPS & DG rounds",
          "Weekend Deep Cleaning: Carpet extraction, chair shampooing, facade glass & basement wash",
        ],
      },
      {
        heading: "Right-Sized Contracts From 40-Seat Startups to 2,000-Seat GCC Floors",
        paragraphs: [
          "High-growth SaaS companies in HSR Layout and Indiranagar need flexible headcount that scales cleanly as new floors open—without locking into punitive legacy minimums. Enterprise GCCs along Bellandur ORR need ISO 9001:2015 documentation, background verification trails, and clean monthly ECR audit packs. We run both seamlessly off the same HSR regional desk.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Can we visit your HSR Layout office before onboarding ACS?",
        answer:
          "Yes. Our Karnataka Regional Office is located at No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru 560102. Call +91 93314 88999 to schedule a quick operations briefing.",
      },
      {
        question: "Do you handle small office setups needing just 2–5 housekeeping and pantry staff?",
        answer:
          "Yes. Startups and branch offices across HSR Layout, Koramangala, Indiranagar, and BTM routinely start with 2 to 5 dedicated staff (or multi-skilled housekeeping + office boy combos) on compliant payroll.",
      },
      {
        question: "How quickly can you replace an absent attendant on the ORR Bellandur corridor?",
        answer:
          "Because our HSR Layout hub maintains a local South/East Bengaluru reliever pool, urgent cover for essential pantry, washroom, or technician posts is prioritized immediately.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Facility Management Company Bangalore", href: "/bengaluru/facility-management" },
      { label: "Housekeeping, Office Boy & Pantry Staff", href: "/bengaluru/housekeeping-services" },
      { label: "MEP, Electrician & HVAC AMC", href: "/bengaluru/mep-technicians" },
      { label: "Electronic City & Bommanahalli", href: "/bengaluru/electronic-city-bommanahalli" },
    ],
  },

  // 5. Electronic City & Bommanahalli
  "electronic-city-bommanahalli": {
    key: "blr-cor-ecity-bommanahalli",
    path: "/bengaluru/electronic-city-bommanahalli",
    region: "karnataka",
    hubDisplayName: "Electronic City & Bommanahalli",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Electronic City & Bommanahalli",
    metaTitle: "Manpower & IFM Electronic City & Bommanahalli Bangalore | ACS",
    metaDescription:
      "Corporate housekeeping, pantry, office boys, MEP technicians & dark-store/warehouse manpower across Electronic City Phase 1 & 2, Bommanahalli, Kudlu & Singasandra. +91 93314 88999.",
    keywords: [
      "facility management electronic city bangalore",
      "manpower supply bommanahalli kudlu",
      "corporate housekeeping electronic city phase 1 2",
      "warehouse helpers singasandra bommanahalli",
      "MEP electrician AMC electronic city",
    ],
    eyebrow: "Elevated Expressway & South Tech/Garment Belt • +91 93314 88999",
    h1: "Facility Management, Housekeeping & Manpower in Electronic City & Bommanahalli",
    heroSubtitle:
      "Tailored staffing across Electronic City Phases 1 & 2, Bommanahalli, Kudlu Gate, Singasandra, and Garvebhavipalya—combining IT-campus Soft IFM and MEP teams with high-reliability warehouse, garment, and dark-store helpers.",
    serviceType: "Soft IFM, MEP Maintenance & Warehouse Manpower (Electronic City & Bommanahalli)",
    defaultService: "Soft IFM, MEP & Helpers (Electronic City / Bommanahalli)",
    corridors: [
      "Electronic City Phase 1",
      "Electronic City Phase 2",
      "Bommanahalli & Hongasandra",
      "Kudlu Gate & Singasandra",
      "Garvebhavipalya",
      "Konappana Agrahara",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Covering Both IT Campuses and Busy Urban Logistics / Garment Hubs",
        paragraphs: [
          "Bommanahalli, Kudlu Gate, and Singasandra are packed with garment export units, last-mile e-commerce hubs, commercial showrooms, and mid-size warehouses that run on tight daily margins and constant helper turnover. Five minutes south down the elevated highway, Electronic City Phases 1 and 2 house sprawling R&D campuses, electronics plants, and corporate offices demanding disciplined Soft IFM and round-the-clock MEP reliability.",
          "With our HSR Layout office positioned right north of Silk Board along the same corridor, ACS supplies dedicated local crews matched precisely to each facility type—without stretching supervisors across opposite ends of Bengaluru.",
        ],
        bullets: [
          "Electronic City Phase 1 & 2: Mechanized housekeeping, pantry, office support & MEP/HVAC AMC",
          "Bommanahalli & Singasandra: Packing helpers, dark-store pickers, dispatch & loading crews",
          "Garment & Light Manufacturing: Finishing helpers, ironing/packing lines & floor upkeep",
          "Transparent monthly billing: UAN-linked EPF ECR, WC/GPA (or ESIC) & bank NEFT proof",
        ],
      },
      {
        heading: "Smooth Shift Continuity Without Last-Minute Scramble",
        paragraphs: [
          "Whether you run 8 AM corporate reception rounds in Electronic City Phase 1 or high-volume evening grocery sorting in Bommanahalli, ACS keeps attendance predictable via biometric/register checks, local residential hiring, and proactive supervisor escalations before shift gaps disrupt operations.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do you serve both Electronic City Phase 1 and Phase 2?",
        answer:
          "Yes. Our field supervisors regularly cover both Electronic City Phase 1 and Phase 2—plus adjacent Konappana Agrahara, Singasandra, Kudlu Gate, and Bommanahalli.",
      },
      {
        question: "Can ACS supply dark-store pickers, packers, and loaders in Bommanahalli?",
        answer:
          "Yes. We deploy verified, physically fit pickers, packers, and loading/unloading helpers for quick-commerce dark stores and urban warehouses along the Bommanahalli–Hosur Road belt.",
      },
      {
        question: "Do you offer weekend deep cleaning and HVAC/electrical AMC for IT buildings?",
        answer:
          "Yes. Scheduled weekend deep cleans, carpet shampooing, high-bay dusting, and preventive electrical/HVAC maintenance are built easily into monthly facility contracts.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Bommasandra, Jigani & Chandapura", href: "/bengaluru/bommasandra-jigani-chandapura" },
      { label: "HSR Layout, ORR & Bellandur Hub", href: "/bengaluru/hsr-layout-orr-bellandur" },
      { label: "Facility Management Company Bangalore", href: "/bengaluru/facility-management" },
      { label: "Warehouse Manpower Supply Bangalore", href: "/bengaluru/warehouse-manpower" },
    ],
  },

  // 6. Devanahalli & KIADB Aerospace
  "devanahalli-kiadb-aerospace": {
    key: "blr-cor-devanahalli-aerospace",
    path: "/bengaluru/devanahalli-kiadb-aerospace",
    region: "karnataka",
    hubDisplayName: "Devanahalli & KIADB Aerospace SEZ",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Devanahalli & KIADB Aerospace",
    metaTitle: "Factory Manpower Devanahalli & KIADB Aerospace SEZ | ACS",
    metaDescription:
      "Production helpers, electronics assembly operators, female packing staff, Soft IFM & MEP techs for Devanahalli, KIADB Aerospace SEZ, Doddaballapur & Foxconn belt. +91 93314 88999.",
    keywords: [
      "factory manpower devanahalli KIADB aerospace",
      "electronics assembly operators devanahalli bangalore",
      "manpower supply doddaballapur foxconn belt",
      "aerospace park staffing bengaluru rural",
      "contract labour contractor devanahalli",
    ],
    eyebrow: "North Bengaluru Aerospace, Electronics & Airport Logistics Belt • +91 93314 88999",
    h1: "Factory Manpower & Industrial IFM in Devanahalli & KIADB Aerospace SEZ",
    heroSubtitle:
      "Audit-ready production-line helpers, electronics assembly operators, packaging staff, industrial housekeeping, and MEP utility technicians mobilized across Devanahalli, KIADB Aerospace & Hardware Parks, Doddaballapur, the Foxconn corridor, and Kempegowda Airport cargo zones.",
    serviceType: "Factory Manpower, Electronics Assembly & Industrial IFM (Devanahalli / KIADB)",
    defaultService: "Factory Manpower (Devanahalli / KIADB Aerospace)",
    corridors: [
      "KIADB Aerospace Park",
      "KIADB Hardware & IT Park",
      "Devanahalli",
      "Doddaballapur",
      "Foxconn Corridor (Bengaluru Rural)",
      "Chikkaballapur & Yelahanka",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Purpose-Built Staffing for Global Aerospace, Defence & Electronics Audits",
        paragraphs: [
          "The Devanahalli–Doddaballapur corridor anchors Karnataka's highest-growth aerospace, defence machining, electronics EMS, and air-cargo operations. Vendors operating inside KIADB Aerospace Park and Hardware Park cannot afford sloppy onboarding—global OEMs audit age verification, working-hour caps, ESD awareness, PPE discipline, and verifiable monthly bank/PF records.",
          "With 25+ years supporting HAL (Hindustan Aeronautics Ltd), Indian Air Force, and Indian Navy installations, ACS understands precision-sector documentation culture firsthand. Every operator we mobilize clears Aadhaar/PAN KYC, basic literacy & dexterity checks, and written payroll onboarding before Gate-1 entry.",
        ],
        bullets: [
          "Electronics Assembly, Visual-QC & ESD-Ready Packing Operators (Male & Female)",
          "Precision Machining Helpers, CNC/Sheet-Metal Support & Kitting Crews",
          "Airport-Zone Air-Cargo Loaders, Palletizing & Cold-Storage Helpers",
          "Industrial Housekeeping, HT/LT Electricians, HVAC, Compressed-Air & STP/ETP Staff",
        ],
      },
      {
        heading: "Staggered Local Ramps Across North Bengaluru & Chikkaballapur",
        paragraphs: [
          "Scaling an electronics or aerospace line from 30 to 150 operators fails when contractors bus in temporary workers from distant cities who leave mid-training. ACS runs structured local mobilization across Devanahalli, Vijayapura, Doddaballapur, Yelahanka, and Chikkaballapur—delivering training-ready weekly batches aligned with your IE/training schedule.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Can ACS handle large 50–200 operator ramps for Devanahalli and Doddaballapur plants?",
        answer:
          "Yes. Our North Bengaluru field team recruits locally across Devanahalli, Doddaballapur, Yelahanka, and Chikkaballapur to supply staggered weekly cohorts matched to your internal line-training capacity.",
      },
      {
        question: "Do you supply female workers for electronics assembly and packing in Devanahalli?",
        answer:
          "Yes. We mobilize verified female assembly, visual inspection, and packaging staff for safe, compliant manufacturing units with transparent bank payroll and statutory welfare coverage.",
      },
      {
        question: "Which Karnataka minimum wage zone applies inside KIADB Aerospace Park?",
        answer:
          "Depending on the exact municipal/panchayat boundary of your plot under Notification No. KAE 411 LWA 2023, rates align with Zone 1, Zone 2, or Zone 3. ACS verifies your exact gate classification in writing before submitting a commercial sheet.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Factory Manpower Supply Bangalore", href: "/bengaluru/factory-manpower" },
      { label: "Contract Labour Contractor in Bangalore", href: "/bengaluru/contract-labour-supply" },
      { label: "Devanahalli Aerospace Park Profile", href: "/industrial-parks/devanahalli-aerospace-park" },
      { label: "Bidadi & Harohalli Industrial Belt", href: "/bengaluru/bidadi-harohalli" },
      { label: "Whitefield, Hoskote & Malur", href: "/bengaluru/whitefield-hoskote-malur" },
    ],
  },

  // 7. Bidadi & Harohalli Industrial Belt (New Corridor Gap Page)
  "bidadi-harohalli": {
    key: "blr-cor-bidadi-harohalli",
    path: "/bengaluru/bidadi-harohalli",
    region: "karnataka",
    hubDisplayName: "Bidadi & Harohalli",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Bidadi & Harohalli Corridor",
    metaTitle: "Factory Manpower & IFM in Bidadi & Harohalli | ACS",
    metaDescription:
      "OSH Code compliant factory manpower, assembly helpers, loaders, Soft IFM & MEP technicians for Bidadi Phases 1–2 & Harohalli Phases 1–4. Call +91 93314 88999.",
    keywords: [
      "factory manpower bidadi",
      "manpower supply harohalli industrial area",
      "warehouse loaders bidadi ramnagara",
      "industrial housekeeping bidadi",
      "contract labour supplier bidadi harohalli",
    ],
    eyebrow: "NH-275 Mysuru Expressway & Kanakapura Belt • +91 93314 88999",
    h1: "Factory Manpower, Warehouse Loaders & Soft IFM in Bidadi & Harohalli",
    heroSubtitle:
      "Direct employer-of-record staffing for automotive OEMs, Tier-1 ancillaries, FMCG bottling plants, polymer molding units, and logistics warehouses across Bidadi Phases 1–2, Harohalli Phases 1–4, and Kumbalgodu—managed from our HSR Layout, Bengaluru office with full PF, ESIC/WC, and Zone 2 compliance.",
    serviceType: "Factory Manpower, Assembly Helpers, Soft IFM & MEP (Bidadi & Harohalli)",
    defaultService: "Factory Manpower & IFM (Bidadi / Harohalli)",
    corridors: [
      "Bidadi Phase 1 & 2",
      "Harohalli Phases 1–4",
      "Kumbalgodu",
      "Ramanagara",
      "Kanakapura Road Axis",
      "NH-275 Mysuru Expressway",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Built for 3-Shift Automotive, Bottling & Precision Polymer Plants",
        paragraphs: [
          "Along the Bengaluru–Mysuru Expressway (NH-275) and Kanakapura Road, Bidadi and Harohalli operate on tight takt-time manufacturing schedules—auto-component press shops, beverage filling lines, packaging converters, and cold-chain dispatch docks run continuously across A, B, and C shifts.",
          "Our HSR Layout operations desk recruits locally from Bidadi town, Ramanagara, Harohalli, Kaggalipura, and Kumbalgodu so shift crews live near the plant gate rather than losing 90 minutes each way through South Bengaluru traffic.",
        ],
        bullets: [
          "JIT Production Helpers, Assembly Operators & Packaging/Bottling Line Staff",
          "Dock Loaders (Hamali), Raw-Material Handlers & Dispatch Helpers",
          "Industrial Housekeeping, Floor Degreasing & STP/ETP Utility Operators",
          "Licensed HT/LT Electricians, Mechanical Fitters, HVAC & DG Set Technicians",
        ],
      },
      {
        heading: "Zone 2 Wage Clarity & OSH Code Documentation",
        paragraphs: [
          "Because Bidadi and Harohalli lie in Ramanagara district outside Greater Bengaluru Zone 1 municipal limits, factory gate addresses must be verified against Zone 2 / Zone 3 rates under Karnataka’s 22 May 2026 Notification No. KAE 411 LWA 2023 (currently under High Court challenge, with no stay reported as of 8 December 2026).",
          "Every billing pack includes UAN-linked EPF ECR with TRRN proof, ESIC or WC/GPA insurance documentation, signed attendance musters, and bank salary credit proofs—protecting principal employers under Section 55 of the OSH Code.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "How quickly can ACS deploy factory or warehouse manpower in Bidadi and Harohalli?",
        answer:
          "Plan for 24–48 hours for a standard batch of 10 to 50 workers once the PO, shift timings, and site SOPs are confirmed. Call +91 93314 88999 for staggered bulk ramp schedules.",
      },
      {
        question: "Do Bidadi and Harohalli sites fall under Karnataka Zone 2 minimum wages?",
        answer:
          "Most plots in Bidadi and Harohalli (Ramanagara district) align with Zone 2 or Zone 3 depending on the exact panchayat/municipal boundary. ACS confirms your gate’s exact zone under the 22 May 2026 notification before quoting.",
      },
      {
        question: "Does ACS supply both production helpers and MEP/ETP technicians at Bidadi?",
        answer:
          "Yes. You can consolidate assembly helpers, warehouse loaders, mechanized housekeeping, HT/LT electricians, plumbers, and STP/ETP operators under one compliant vendor contract.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Factory Manpower Supply Bangalore", href: "/bengaluru/factory-manpower" },
      { label: "Bidadi KIADB Industrial Park Profile", href: "/industrial-parks/bidadi-industrial-area" },
      { label: "Contract Labour Contractor in Bangalore", href: "/bengaluru/contract-labour-supply" },
      { label: "Karnataka Minimum Wages Schedule", href: "/procurement/minimum-wages-karnataka" },
    ],
  },
};
