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
  title: `Bengaluru & Karnataka Statutory Minimum Wages (${KA_CURRENT_PERIOD})`,
  note: `Per Karnataka’s 22 May 2026 notification (No. KAE 411 LWA 2023). Note: The notification is under High Court challenge, with no stay reported as of 8 December 2026. Statutory employer contributions include EPF (13.00%), ESIC (3.25% up to ₹21,000 gross or Workmen's Compensation & GPA cover above ₹21,000), Bonus (8.33%), Gratuity (4.81%), and KLWF (Employee ₹${KA_LWF.employee} / Employer ₹${KA_LWF.employer} annually).`,
  headers: ["Skill Category", "Zone 1 (Greater Bengaluru)", "Zone 2 (District HQs / Corp)", "Zone 3 (Rural / Greenfield KIADB)"],
  rows: [
    ["Unskilled (Helpers / Loaders / HK)", `${fmt(KA_WAGES_ZONE_1.unskilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.unskilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.unskilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.unskilled.monthly)}/mo`],
    ["Semi-Skilled (Packers / Operators)", `${fmt(KA_WAGES_ZONE_1.semiSkilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.semiSkilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.semiSkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.semiSkilled.monthly)}/mo`],
    ["Skilled (Electricians / HVAC / Plumbers)", `${fmt(KA_WAGES_ZONE_1.skilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.skilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.skilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.skilled.monthly)}/mo`],
    ["Highly Skilled (Panel Leads / Supervisors)", `${fmt(KA_WAGES_ZONE_1.highlySkilled.monthly)}/mo (${fmt(KA_WAGES_ZONE_1.highlySkilled.daily)}/day)`, `${fmt(KA_WAGES_ZONE_2.highlySkilled.monthly)}/mo`, `${fmt(KA_WAGES_ZONE_3.highlySkilled.monthly)}/mo`],
  ],
};

const BENGALURU_CORRIDOR_LINKS = [
  { label: "Peenya, Nelamangala & Dobbaspet", href: "/bengaluru/peenya-nelamangala" },
  { label: "Bommasandra, Jigani & Chandapura", href: "/bengaluru/bommasandra-jigani-chandapura" },
  { label: "Whitefield, Hoskote & Malur", href: "/bengaluru/whitefield-hoskote-malur" },
  { label: "HSR Layout, ORR & Bellandur", href: "/bengaluru/hsr-layout-orr-bellandur" },
  { label: "Electronic City & Bommanahalli", href: "/bengaluru/electronic-city-bommanahalli" },
  { label: "Devanahalli & KIADB Aerospace SEZ", href: "/bengaluru/devanahalli-kiadb-aerospace" },
  { label: "Bidadi & Harohalli Industrial Belt", href: "/bengaluru/bidadi-harohalli" },
];

export const BENGALURU_SEO_SERVICES: Record<string, SouthIndiaPageData> = {
  // 1. KW #1, #7, #8
  "manpower-supply": {
    key: "blr-svc-manpower-supply",
    path: "/bengaluru/manpower-supply",
    region: "karnataka",
    hubDisplayName: "Bengaluru Manpower Supply",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Manpower Supply Company in Bangalore",
    metaTitle: "Manpower Supply Company in Bangalore | PF & ESIC | ACS",
    metaDescription:
      "Blue-collar manpower in Bangalore for batches of 5 to 500+: helpers, loaders, packers and operators, with PF/ESIC proof. WhatsApp +91 93314 88999.",
    keywords: [
      "manpower supply company in bangalore",
      "blue collar staffing agency bangalore",
      "pf esic compliant manpower agency bangalore",
      "manpower outsourcing bengaluru",
      "industrial staffing agency bangalore",
      "KAE 411 LWA 2023 compliant staffing",
    ],
    eyebrow: "HSR Layout Regional Office (560102) • 5 to 500+ Staff • +91 93314 88999",
    h1: "Manpower Supply Company in Bangalore: Helpers, Loaders and Operators",
    heroSubtitle:
      "Advance Corporate Security is a blue collar staffing agency in Bangalore and PF ESIC compliant manpower agency serving factories, 3PL warehouses, IT campuses, and MSMEs across Greater Bengaluru. Every deployment runs on direct employer-of-record payroll under Karnataka Notification No. KAE 411 LWA 2023 with full monthly ECR and TRRN documentation.",
    serviceType: "Blue-Collar Manpower Supply & PF/ESIC Compliant Staffing",
    defaultService: "Blue-Collar Manpower Supply (Bangalore)",
    corridors: [
      "Peenya Industrial Area",
      "Nelamangala & Dobbaspet (Dabaspet)",
      "Bommasandra & Jigani",
      "Chandapura & Electronic City",
      "Whitefield & Hoskote",
      "Malur & Narasapura",
      "Devanahalli KIADB",
      "HSR Layout & ORR",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "What Separates a Compliant Manpower Supply Company in Bangalore From Local Brokers",
        paragraphs: [
          "Anyone who has hired shop-floor or warehouse workers in Bengaluru knows the pattern. A local broker quotes ₹1,500 less per head, sends twenty workers on Monday, and disappears the first time HR asks for individual UAN numbers, bank salary credit receipts, or a replacement for six people who dropped out after salary day.",
          "Under the Contract Labour (Regulation & Abolition) Act and EPF regulations, unpaid statutory dues don't stop at the vendor—notices land squarely on the principal employer's desk. As a PF ESIC compliant manpower agency in Bangalore operating continuously since 2000, ACS absorbs the full employer-of-record workload: Aadhaar & bank KYC before Day 1, written appointment letters, fixed-date NEFT salary credits, and verifiable monthly challans sent alongside every invoice.",
          "Our regional operations office sits right on the Outer Ring Road service belt in HSR Layout Sector 6. Field supervisors run morning shift briefings across North, East, and South Bengaluru instead of trying to manage Peenya or Hoskote attendance remotely from another state.",
        ],
        bullets: [
          "Dedicated Aadhaar, PAN, bank passbook & age-proof KYC verification before entry",
          "Fixed-date direct bank salary credits with downloadable digital payslips",
          "Monthly audit pack: UAN-linked EPF ECR, TRRN confirmation, ESIC/WC proof & KLWF",
          "Same-day standby reliever coordination for multi-shift Bengaluru operations",
        ],
      },
      {
        heading: "One Blue Collar Staffing Agency in Bangalore Across All Operational Departments",
        paragraphs: [
          "Procurement managers prefer consolidating non-core headcount under one vetted vendor code rather than reconciling five separate attendance sheets and five different compliance calendars every month. ACS covers the full industrial and campus spectrum across Bengaluru Urban, Bengaluru Rural, Ramanagara, and Kolar border belts.",
          "Whether you need 8 packers for an e-commerce dark store in Bommanahalli, 45 assembly helpers for an electronics supplier near Devanahalli, or a combined housekeeping and MEP maintenance crew for an ORR office building, we keep wage bands, shift differentials, and PPE allocations cleanly separated on a single GST invoice.",
        ],
        bullets: [
          "General helpers, line operators, assembly & packaging crews for factories",
          "Warehouse loaders (Hamali), pickers, packers, sorters & MHE/forklift support",
          "Corporate & industrial housekeeping crews, pantry stewards & office boys",
          "Licensed HT/LT electricians, plumbers, HVAC/chiller & DG set operators",
        ],
      },
      {
        heading: "How Our PF, ESIC & Karnataka Minimum Wage Billing Actually Works",
        paragraphs: [
          "In Karnataka, under the 22 May 2026 Notification No. KAE 411 LWA 2023 (currently under High Court challenge, with no stay reported as of 8 December 2026), Zone 1 (Greater Bengaluru) minimum Basic + VDA starts at ₹24,407/month for unskilled staff and scales up to ₹32,145/month for highly skilled leads. Because Zone 1 gross wages exceed the ₹21,000 ESIC statutory ceiling, many agencies either cut corners on insurance or quote misleadingly low ESIC figures that fall apart during audits.",
          "Our cost sheets spell out every line transparently from the start: Basic + VDA, Employer EPF (13.00% capped or actual as chosen), Workmen's Compensation & Group Personal Accident (GPA) coverage when wages cross ₹21,000 (or ESIC at 3.25% wherever applicable in Zone 3 / eligible cases), Statutory Bonus (8.33%), Gratuity provision (4.81%), annual KLWF (₹100 employer / ₹50 employee), leave/reliever allowance, and agency management fee.",
        ],
      },
      {
        heading: "Mobilization Timeline & Day-to-Day Retention Discipline",
        paragraphs: [
          "Sourcing in Bengaluru is only half the job—keeping month-three attrition under control is where real plant productivity is won. Our field mobilizers recruit inside the residential pockets adjacent to your gate (Nelamangala locals for Tumkur Road, Hoskote/Malur locals for Old Madras Road, Chandapura/Attibele locals for Hosur Road) so commute fatigue doesn't push workers off early morning shifts.",
          "Standard batches of 10 to 50 general workers deploy within 24–48 hours of PO approval and shift-timing sign-off. Larger ramps of 100+ personnel are staged in weekly training-ready cohorts aligned with your line supervisor's induction capacity.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "How fast can a manpower supply company in Bangalore deploy 30–50 workers?",
        answer:
          "For verified helpers, loaders, packers, and housekeeping staff in Peenya, Bommasandra, Whitefield, Hoskote, Electronic City, or Nelamangala, ACS typically mobilizes 10 to 50 staff within 12 to 24 hours after PO sign-off and shift confirmation. Larger 100+ ramps are staggered over 3 to 7 days so KYC checks stay airtight.",
      },
      {
        question: "Are you a PF ESIC compliant manpower agency in Bangalore for Zone 1 wages?",
        answer:
          "Yes. Every invoice is backed by UAN-linked EPF ECR challans, TRRN receipts, and bank transfer statements. Where Karnataka Zone 1 wages exceed the ₹21,000 ESIC ceiling, we cover staff under Workmen's Compensation (WC) and Group Personal Accident (GPA) policies and document the exact premium in your rate sheet.",
      },
      {
        question: "What is the minimum headcount for blue collar staffing in Bengaluru?",
        answer:
          "We serve MSMEs starting from 5 deployed workers (such as a compact warehouse dock crew or MEP shift team) all the way up to enterprise sites running 100 to 500+ multi-shift personnel.",
      },
      {
        question: "Do you charge workers any commission or placement deposit?",
        answer:
          "Never. ACS follows a strict zero-fee policy for candidates. Workers receive full direct bank salaries without broker deductions, which dramatically reduces early-month dropouts and protects your ESG audit standing.",
      },
      {
        question: "Looking for job openings as a candidate instead of hiring for a company?",
        answer:
          "This page is strictly for B2B employers and plant procurement teams. Job seekers can view active direct-payroll openings at /jobs.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      ...BENGALURU_CORRIDOR_LINKS,
      { label: "Contract Labour Contractor in Bangalore", href: "/bengaluru/contract-labour-supply" },
      { label: "Factory Manpower Supply Bangalore", href: "/bengaluru/factory-manpower" },
      { label: "Warehouse Manpower Supply Bangalore", href: "/bengaluru/warehouse-manpower" },
    ],
  },

  // 2. KW #2
  "contract-labour-supply": {
    key: "blr-svc-contract-labour",
    path: "/bengaluru/contract-labour-supply",
    region: "karnataka",
    hubDisplayName: "Bengaluru Contract Labour",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Contract Labour Contractor in Bangalore",
    metaTitle: "Contract Labour Contractor in Bangalore | PF & ESIC | ACS",
    metaDescription:
      "Contract workers for Bengaluru factories and warehouses, with muster rolls, bank payroll and monthly PF/ESIC proof. Call +91 93314 88999.",
    keywords: [
      "contract labour contractor in bangalore",
      "OSH Code manpower agency bengaluru",
      "contract staffing supplier bangalore",
      "third party payroll staffing karnataka",
      "contract workers supply bangalore",
    ],
    eyebrow: "OSH Code Ready Employer of Record • Bengaluru & KIADB • +91 93314 88999",
    h1: "Contract Labour Contractor in Bangalore for Factories and Warehouses",
    heroSubtitle:
      "Advance Corporate Security supplies contract workers for Bengaluru factories and warehouses with transparent muster rolls, direct bank payroll, and monthly PF/ESIC proof—aligned with the OSH Code (50-worker contractor licence threshold).",
    serviceType: "OSH Code Compliant Contract Labour Supply & Third-Party Workforce Payroll",
    defaultService: "Contract Labour Supply (OSH Code Aligned)",
    corridors: [
      "Peenya Phases 1–4",
      "Bommasandra & Jigani",
      "Bidadi & Harohalli",
      "Hoskote & Narasapura",
      "Nelamangala & Dobbaspet (Dabaspet)",
      "Whitefield & Malur",
      "Devanahalli KIADB",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Zero Principal-Employer Wage Risk Under the OSH Code (Section 55)",
        paragraphs: [
          "Many Bengaluru manufacturing plants and logistics parks get burned not by hourly wage rates, but by missing statutory registers during Labour Department or principal-employer client audits. The CLRA Act was repealed on 21 November 2025 and replaced by the OSH Code—under Section 55 of the OSH Code, if a contractor pays late or short, the principal employer must pay the wages owed and may recover them from the contractor.",
          "ACS eliminates that exposure through strict process control. Before your first batch joins, our HSR Layout compliance team verifies applicable contractor-licensing thresholds (50 contract workers under the OSH Code; verify Karnataka state rule forms with counsel), issues standardized employment letters, and builds digital muster rolls linked directly to bank-account payroll runs.",
        ],
        bullets: [
          "Digital muster rolls, wage registers, overtime records & bank NEFT proofs",
          "Full monthly compliance pack issued before invoice release—no chasing follow-ups",
          "Strict 18+ age verification & Aadhaar/PAN KYC prior to gate entry",
          "Contractual indemnification clauses covering statutory PF, ESIC, Bonus & minimum wages",
        ],
      },
      {
        heading: "Flexible Engagement Models: Sourcing + Payroll or Take-Over Payroll",
        paragraphs: [
          "Some Bangalore factories need ACS to recruit, screen, and supervise brand-new workers from scratch. Others already have reliable shop-floor workers currently managed by an unorganized local vendor who cannot meet corporate audit standards. We support both models cleanly.",
          "Through our compliant transition workflow, we onboard existing workers onto ACS direct payroll with zero loss of shop-floor continuity—migrating bank details, generating or linking UAN numbers, briefing workers on transparent salary slips, and removing cash-handling risk overnight.",
        ],
        bullets: [
          "Turnkey Sourcing + On-Site Supervision + Statutory Payroll",
          "Existing Workforce Take-Over / Transfer to Compliant Direct Payroll",
          "Project-Based Short-Term Surge Staffing (Shutdowns, Peak Seasons, Audits)",
          "Multi-Site Master Vendor Agreement Across Karnataka, TN/AP & East India",
        ],
      },
      {
        heading: "Why Clear Wage Communication Matters on Day-to-Day Shifts",
        paragraphs: [
          "Most shop-floor friction starts with minor, preventable misunderstandings: late overtime reconciliation, unannounced deductions, or absent supervisors who don't speak Kannada, Hindi, or Telugu to the workforce. Our site leads communicate clearly in local languages, post approved wage structures openly, and settle queries within 48 hours so your plant stays focused on output.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do we still need a CLRA licence or Form V in Karnataka?",
        answer:
          "The CLRA Act was repealed on 21 November 2025 and replaced by the OSH Code. A contractor now needs a licence from 50 contract workers (not 20). Forms used in Karnataka depend on state rules, so always verify current licensing requirements with your compliance desk.",
      },
      {
        question: "Can ACS take over our existing 40–100 contract workers onto compliant payroll?",
        answer:
          "Yes. We regularly transition existing plant or warehouse workers from unorganized vendors onto ACS direct payroll—verifying KYC, linking existing UANs or creating new ones, and ensuring uninterrupted shift coverage.",
      },
      {
        question: "When are monthly compliance proofs delivered?",
        answer:
          "Every billing cycle includes certified attendance muster rolls, worker-wise salary sheets, bank NEFT transfer proofs, UAN-linked EPF ECR challans with TRRN numbers, and ESIC / WC insurance confirmations.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Manpower Supply Company in Bangalore", href: "/bengaluru/manpower-supply" },
      { label: "Factory Manpower Supply Bangalore", href: "/bengaluru/factory-manpower" },
      { label: "Karnataka Minimum Wages Schedule", href: "/procurement/minimum-wages-karnataka" },
      ...BENGALURU_CORRIDOR_LINKS.slice(0, 3),
    ],
  },

  // 3. KW #3
  "factory-manpower": {
    key: "blr-svc-factory-manpower",
    path: "/bengaluru/factory-manpower",
    region: "karnataka",
    hubDisplayName: "Bengaluru Factory Manpower",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Factory Manpower Supply Bangalore",
    metaTitle: "Factory Manpower Supply Bangalore | Helpers & ITI | ACS",
    metaDescription:
      "Production helpers, assembly operators and ITI trades for factories in Peenya, Bommasandra, Bidadi and Devanahalli. Quote: +91 93314 88999.",
    keywords: [
      "factory manpower supply bangalore",
      "production line helpers bengaluru",
      "manufacturing staffing agency bangalore",
      "CNC operator helper supply peenya",
      "electronics assembly workers devanahalli",
    ],
    eyebrow: "Manufacturing & OEM Staffing • 3-Shift Ready • +91 93314 88999",
    h1: "Factory Manpower Supply in Bangalore for Production and Assembly Lines",
    heroSubtitle:
      "Keep shift targets on schedule across Peenya, Bommasandra, Jigani, Bidadi, Harohalli, Hoskote, Narasapura, and Devanahalli with screened factory helpers, machine-tending assistants, packaging operators, and ITI tradespeople on 100% compliant ACS payroll.",
    serviceType: "Factory Manpower Supply & Manufacturing Production Staffing",
    defaultService: "Factory Manpower Supply (Production & Assembly)",
    corridors: [
      "Peenya Phases 1–4",
      "Bommasandra & Jigani",
      "Bidadi & Harohalli",
      "Narasapura & Vemagal",
      "Hoskote & Malur",
      "Devanahalli KIADB",
      "Doddaballapur",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Workforce Matched to Real Shop-Floor Tolerances — Not Generic Headcount",
        paragraphs: [
          "A precision CNC unit in Peenya needs operators who respect caliper checks and coolant safety. A biopharma packaging line in Bommasandra needs disciplined hygiene habits and batch-label accuracy. An electronics EMS floor near Devanahalli needs ESD-safe dexterity and steady attention during 8-hour seated assembly runs.",
          "When suppliers treat all factory manpower as interchangeable day-labour, scrap rates climb and floor engineers waste hours retraining replacements. ACS segments its Bengaluru talent pools by industry role—machine helpers, sheet-metal/press assistants, electronics/FMCG packing staff, quality-check helpers, and ITI trades—so candidates match your line environment before Gate-1 induction.",
        ],
        bullets: [
          "Production-line helpers, assembly operators & kitting assistants",
          "CNC/VMC machine-loading helpers, deburring, grinding & press-shop support",
          "Finished-goods visual checking, ESD packing, labelling & palletizing",
          "ITI fitters, welders, electricians, ETP/STP & boiler utility staff",
        ],
      },
      {
        heading: "Built for Three-Shift Continuity & OEM Audit Scores",
        paragraphs: [
          "Automotive Tier-1s, aerospace suppliers, and export-oriented factories in Karnataka undergo strict customer audits covering working-hour caps, overtime calculation accuracy, fire/PPE usage, age checks, and timely PF/ESIC remittances. Every ACS worker arrives with documented KYC, safety-shoe/PPE briefing, and clear digital shift-handover logs managed by our local supervisor.",
        ],
      },
      {
        heading: "Local Catchment Hiring Cuts Attrition Across Outer KIADB Nodes",
        paragraphs: [
          "Factory attrition spikes sharpest when workers travel 90 minutes each way across Bengaluru traffic. Our mobilization team runs local outreach directly around Ramanagara/Bidadi, Kolar/Narasapura, Hoskote/Malur, Doddaballapur/Devanahalli, and Anekal/Chandapura—giving your plant stable, local shift attendance rather than transient turnover.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Can ACS handle rotational A/B/C shifts for factories in Bangalore?",
        answer:
          "Yes. Our supervisors maintain rotational rosters across 8-hour A/B/C shifts or 8+OT structures, tracking exact handover counts and overtime hours with zero payroll disputes.",
      },
      {
        question: "Do you supply female workers for packing and electronics assembly lines?",
        answer:
          "Yes. We mobilize verified female assembly, visual-QC, and packing staff for safe, women-friendly plants, adhering strictly to Karnataka shift-hour, transport, and welfare guidelines.",
      },
      {
        question: "Which sectors do you serve across Bangalore's industrial belts?",
        answer:
          "We staff precision engineering, CNC machining, EV & automotive components, aerospace/defence vendors, electronics EMS, biopharma packaging, FMCG food processing, plastics, and sheet-metal plants.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Devanahalli & KIADB Aerospace Corridor", href: "/bengaluru/devanahalli-kiadb-aerospace" },
      { label: "Peenya & Nelamangala Corridor", href: "/bengaluru/peenya-nelamangala" },
      { label: "Bommasandra, Jigani & Chandapura", href: "/bengaluru/bommasandra-jigani-chandapura" },
      { label: "Whitefield, Hoskote & Malur", href: "/bengaluru/whitefield-hoskote-malur" },
    ],
  },

  // 4. KW #4, #6
  "warehouse-manpower": {
    key: "blr-svc-warehouse-manpower",
    path: "/bengaluru/warehouse-manpower",
    region: "karnataka",
    hubDisplayName: "Bengaluru Warehouse Manpower",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Warehouse Manpower Supply in Bangalore",
    metaTitle: "Warehouse Manpower in Bangalore | Loaders & Packers | ACS",
    metaDescription:
      "Pickers, packers, helpers and loading crews for 3PL warehouses in Hoskote, Nelamangala and Whitefield. Request a quote on +91 93314 88999.",
    keywords: [
      "warehouse manpower supply in bangalore",
      "packing and helper manpower bangalore",
      "3PL warehouse staffing bengaluru",
      "e-commerce pickers packers bangalore",
      "warehouse helpers hoskote nelamangala",
    ],
    eyebrow: "3PL, E-Commerce & Cold Chain • Same-Day to 24-Hr Dispatch • +91 93314 88999",
    h1: "Warehouse Manpower in Bangalore: Pickers, Packers, Helpers and Loaders",
    heroSubtitle:
      "Hit dock-to-stock SLAs and dispatch cut-offs with verified warehouse manpower supply in Bangalore—covering packing and helper manpower, pickers, put-away staff, barcode scanners, reverse-logistics sorters, and shift leads across Nelamangala, Hoskote, Whitefield, Bommasandra, and Chandapura.",
    serviceType: "Warehouse Manpower Supply, Packing & Helper Staffing",
    defaultService: "Warehouse Manpower (Pickers, Packers & Helpers)",
    corridors: [
      "Nelamangala & Dobbaspet (Dabaspet)",
      "Hoskote & Malur",
      "Whitefield & Soukya Road",
      "Bommasandra & Jigani",
      "Chandapura & Attibele",
      "Peenya & Yeshwantpur",
      "Kengeri & Bommanahalli",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Stop Losing Line-Haul Cut-Offs to No-Show Fulfillment Staff",
        paragraphs: [
          "In Bengaluru 3PL hubs and e-commerce dark stores, one late morning shift throws off the entire day's picking queue and pushes delivery vans past city traffic curfews. Unorganized cash-wage suppliers cannot handle scanner-based picking workflows, FIFO discipline, or 100% ID traceability inside insured cargo bays.",
          "ACS deploys screened, uniformed warehouse teams matched to modern WMS environments. Whether your site handles fast-moving grocery crates, apparel polybags, fragile electronics cartons, or heavy FMCG pallets, our packing and helper manpower arrives briefed on damage prevention, rack-aisle safety, and shift productivity targets.",
        ],
        bullets: [
          "Pickers, packers, HHT / RF barcode scanner operators & kitting crews",
          "General warehouse helpers, bin stackers, shrink-wrapping & label teams",
          "Inward GRN counting support, return-to-origin (RTO) sorting & repacking",
          "Forklift, reach-truck & BOPT operator support with safety awareness",
        ],
      },
      {
        heading: "Packing and Helper Manpower Built for Peak Sale Weeks",
        paragraphs: [
          "Bengaluru fulfillment volume rarely stays flat year-round. Quarter-end B2B dispatches, festive Diwali/Big-Billion peaks, and sudden client launches require scaling from 25 core workers to 70+ overnight without inviting compliance chaos.",
          "Because ACS maintains active pre-verified talent benches along Tumkur Road (Nelamangala), Old Madras Road (Hoskote/Malur), and Hosur Road (Chandapura/Bommasandra), we pre-screen seasonal packing and helper manpower 5–7 days before your peak event so surge teams hit floor accuracy faster.",
        ],
      },
      {
        heading: "Safety, Shrinkage Control & Clean Monthly Billing",
        paragraphs: [
          "Every warehouse crew is background-checked via Aadhaar KYC prior to entering high-value inventory cages. Workers receive lifting-safety and forklift-lane briefings, full statutory EPF + WC/GPA (or ESIC) coverage, and transparent bank salaries—lowering pilferage risk and keeping insurance audits spotless.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Can ACS supply both packing and helper manpower plus heavy loading crews together?",
        answer:
          "Yes. Most Bengaluru 3PL hubs run packers, pickers, HHT operators, and container loaders/hamali under one ACS supervisor and one consolidated monthly invoice with role-wise wage lines.",
      },
      {
        question: "Do you support night-shift sorting and 24×7 fulfillment warehouses?",
        answer:
          "Yes. We staff rotational day and night shifts across Nelamangala, Hoskote, Whitefield, and Hosur Road with dedicated night-shift supervisors and clear shift-handover attendance counts.",
      },
      {
        question: "How quickly can you replace underperforming or absent warehouse helpers?",
        answer:
          "Multi-headcount sites are backed by corridor-specific standby benches so short-notice replacements arrive within 24–48 hours without pulling your team lead off floor dispatch.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Loading & Unloading Hamali Bangalore", href: "/bengaluru/loading-unloading-hamali" },
      { label: "Peenya & Nelamangala Logistics", href: "/bengaluru/peenya-nelamangala" },
      { label: "Whitefield, Hoskote & Malur Belt", href: "/bengaluru/whitefield-hoskote-malur" },
      { label: "Bommasandra, Jigani & Chandapura", href: "/bengaluru/bommasandra-jigani-chandapura" },
    ],
  },

  // 5. KW #5
  "loading-unloading-hamali": {
    key: "blr-svc-hamali",
    path: "/bengaluru/loading-unloading-hamali",
    region: "karnataka",
    hubDisplayName: "Bengaluru Loading & Hamali",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Loading Unloading Labour Contractor Bangalore",
    metaTitle: "Loading Unloading Labour Contractor Bangalore | Hamali | ACS",
    metaDescription:
      "Verified loading unloading labour contractor Bangalore & bulk hamali crews for 20ft/40ft containers, docks & construction yards. Insured, PF/ESIC compliant. +91 93314 88999.",
    keywords: [
      "loading unloading labour contractor bangalore",
      "hamali contractor bangalore",
      "container stuffing destuffing labour bengaluru",
      "truck loading unloading crew peenya hoskote",
      "material handling labour chandapura jigani",
    ],
    eyebrow: "Container, Dock & Yard Crews • Fully Insured • +91 93314 88999",
    h1: "Loading Unloading Labour Contractor Bangalore — Verified Hamali & Dock Crews",
    heroSubtitle:
      "Replace risky daily-cash gangs with an insured, Aadhaar-verified loading unloading labour contractor in Bangalore. We deploy physically vetted hamali teams for 20ft/40ft container stuffing, truck turnaround, construction material handling, and heavy pallet stacking across all major Bengaluru industrial corridors.",
    serviceType: "Loading, Unloading (Hamali) & Heavy Material Handling Contracting",
    defaultService: "Loading / Unloading (Hamali) Crew",
    corridors: [
      "Peenya & Yeshwantpur",
      "Nelamangala & Dobbaspet (Dabaspet)",
      "Hoskote & Whitefield",
      "Bommasandra & Jigani",
      "Chandapura & Attibele",
      "Kengeri & Bommanahalli",
      "Basavanapura",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Why Insured Hamali Crews Beat Informal Cash Gangs Every Time",
        paragraphs: [
          "Container docks and construction yards are high-strain environments. When a warehouse hires informal cash-paid loaders off the highway, one slipped crate or twisted ankle turns into an uninsured liability dispute—and when trucks arrive two hours late at night, half the gang walks off demanding double rates.",
          "ACS deploys enrolled, physically screened loading/unloading teams wearing safety shoes and reflective vests, backed by Workmen's Compensation & GPA insurance (or ESIC wherever eligible), transparent shift/overtime terms, and on-site supervisors who measure container turnaround time rather than letting trucks sit idle accumulating detention charges.",
        ],
        bullets: [
          "20ft / 40ft container stuffing & destuffing crews for import/export hubs",
          "Truck loading, sack/bag stacking, carton palletizing & shrink-wrapping",
          "Construction material shifting, site obstacle clearance & yard cleanup",
          "Hand pallet-jack, trolley & forklift-helper coordination inside busy docks",
        ],
      },
      {
        heading: "Fixed Monthly Shift Crews or Peak-Surge Container Handling",
        paragraphs: [
          "Operations teams running steady daily dispatches lock in monthly fixed-headcount crews compliant with Karnataka Zone 1 / Zone 2 / Zone 3 minimum wages. Warehouses experiencing lumpy container arrivals or month-end dispatch spikes can layer short-term surge crews under compliant written annexures with zero hidden cash vouchers.",
        ],
      },
      {
        heading: "Active South & West Bengaluru Mobilization",
        paragraphs: [
          "Our Bengaluru regional desk actively staffs heavy material-handling crews along Hosur Road (Chandapura, Bommasandra, Jigani, Electronic City), Tumkur Road (Peenya, Nelamangala), and Old Madras Road (Whitefield, Hoskote, Malur)—minimizing commute delays on early 6 AM and late-night line-haul windows.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do your loading unloading crews carry accident insurance and safety gear?",
        answer:
          "Yes. Safety PPE (steel-toe shoes, gloves, reflective vests) is itemized cleanly in the quote, and every worker is covered under statutory ESIC or Workmen's Compensation & GPA insurance prior to deployment.",
      },
      {
        question: "Can ACS clear 20ft and 40ft containers arriving after regular shift hours?",
        answer:
          "Yes. With advance scheduling, we deploy extended-shift or dedicated night-shift destuffing teams with clear overtime terms agreed in writing upfront so you avoid truck detention penalties.",
      },
      {
        question: "How fast can we book a loading/unloading crew in Bangalore?",
        answer:
          "Standard teams of 5 to 30 loaders in Peenya, Nelamangala, Hoskote, Bommasandra, or Chandapura can typically mobilize within 12 to 24 hours after PO approval.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Warehouse Manpower Supply Bangalore", href: "/bengaluru/warehouse-manpower" },
      { label: "Bommasandra, Jigani & Chandapura", href: "/bengaluru/bommasandra-jigani-chandapura" },
      { label: "Peenya & Nelamangala Corridor", href: "/bengaluru/peenya-nelamangala" },
      { label: "Whitefield, Hoskote & Malur", href: "/bengaluru/whitefield-hoskote-malur" },
    ],
  },

  // 6. KW #9
  "facility-management": {
    key: "blr-svc-facility-mgmt",
    path: "/bengaluru/facility-management",
    region: "karnataka",
    hubDisplayName: "Bengaluru Facility Management",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Facility Management Company in Bangalore",
    metaTitle: "Facility Management Company in Bangalore | Soft IFM & MEP | ACS",
    metaDescription:
      "ISO 9001:2015 facility management company in Bangalore for IT parks, GCCs, hospitals & factories. Soft IFM housekeeping, pantry, office support & MEP AMC. +91 93314 88999.",
    keywords: [
      "facility management company in bangalore",
      "integrated facility management bengaluru",
      "IFM services IT park ORR whitefield",
      "corporate facility management GCC bangalore",
      "soft services and hard services bangalore",
    ],
    eyebrow: "ISO 9001:2015 Integrated IFM • HSR Layout Office • +91 93314 88999",
    h1: "Facility Management Company in Bangalore — Integrated Soft IFM & MEP Solutions",
    heroSubtitle:
      "Consolidate housekeeping, mechanized floor care, pantry hospitality, office support staff, and preventive MEP engineering under one ISO 9001:2015 facility management company in Bangalore—backed by dedicated HSR Layout site managers and auditable monthly compliance packs.",
    serviceType: "Integrated Facility Management (Soft IFM & Technical Hard Services)",
    defaultService: "Integrated Facility Management (Soft IFM + MEP)",
    corridors: [
      "HSR Layout & Koramangala",
      "Outer Ring Road (ORR) & Bellandur",
      "Whitefield & ITPL",
      "Electronic City & Bommanahalli",
      "Hebbal & Manyata Belt",
      "Peenya & Industrial Estates",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "One Single Site Manager Instead of Five Finger-Pointing Vendors",
        paragraphs: [
          "Facility heads across Bengaluru offices and industrial campuses lose hours every week mediating between separate housekeeping, pest control, electrical, and HVAC contractors whenever something goes wrong—an AHU leak dripping onto fresh lobby flooring, or a pantry tripped breaker stalling a leadership meeting.",
          "ACS replaces fragmented sub-vendors with one Integrated Facility Management (IFM) contract. A single site supervisor oversees both Soft Services (groomed housekeeping, washroom SLA checks, pantry stewards, office boys, facade/carpet deep cleans) and Hard Services (HT/LT electricians, plumbers, STP/WTP, DG set, and HVAC technicians), reporting cleanly to your admin lead with one unified KPI scorecard.",
        ],
        bullets: [
          "Soft IFM: Mechanized housekeeping, washroom checklists, waste segregation & pest control",
          "Workplace Support: Groomed pantry attendants, boardroom stewards & office boys",
          "Hard / MEP Services: HT/LT electrical, DG, UPS, HVAC/VRV, chiller & plumbing AMC",
          "Deep Cleaning & Fit-Out Handover: Carpet extraction, glass facade & basement pressure wash",
        ],
      },
      {
        heading: "Manpower-Only or Turnkey Machinery + Consumables Models",
        paragraphs: [
          "Every enterprise procurement team buys slightly differently. Some GCCs prefer issuing chemicals and scrubbers directly to lock in brand discounts, while others want a fixed all-inclusive AMC covering single-disc machines, ride-on scrubbers, microfiber color-coded mops, and branded consumables. ACS structures both models transparently so you never pay hidden markups.",
        ],
      },
      {
        heading: "25+ Years Serving Audit-Heavy Institutions & Campuses",
        paragraphs: [
          "Since 2000, ACS has maintained continuous facility and workforce deployments across demanding institutions including HAL, Indian Air Force, ICMR, FSSAI, CPCB, BSNL, and corporate campuses. That same documentation rigor—daily checklists, preventive maintenance logs, and timely UAN-linked PF/ESIC proofs—powers every Bengaluru commercial and industrial site we run.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "What services are covered by your facility management company in Bangalore?",
        answer:
          "We deliver full Soft IFM (corporate & industrial housekeeping, pantry, office support, pest control, deep cleaning, facade/carpet care) and Technical Hard Services (licensed electricians, plumbers, HVAC/chiller, DG set, BMS & STP/WTP operators) across commercial offices, IT parks, hospitals, and manufacturing plants.",
      },
      {
        question: "Can ACS handle weekend deep cleaning and preventive shutdown maintenance?",
        answer:
          "Yes. High-density campuses in ORR, HSR Layout, Whitefield, and Electronic City regularly schedule carpet shampooing, basement pressure washing, overhead dusting, and electrical/HVAC PM checks on Saturday nights or Sundays.",
      },
      {
        question: "How do you maintain consistent SLA scores across large multi-floor buildings?",
        answer:
          "We assign floor-wise shift leads, hourly washroom inspection checklists, standardized chemical dilution training, and weekly review calls between your workplace admin and our HSR Layout operations manager.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Housekeeping, Office Boy & Pantry Services", href: "/bengaluru/housekeeping-services" },
      { label: "MEP, Electrician & HVAC AMC Services", href: "/bengaluru/mep-technicians" },
      { label: "HSR Layout, ORR & Bellandur Hub", href: "/bengaluru/hsr-layout-orr-bellandur" },
      { label: "Electronic City & Bommanahalli Hub", href: "/bengaluru/electronic-city-bommanahalli" },
    ],
  },

  // 7. KW #10, #11, #12
  "housekeeping-services": {
    key: "blr-svc-housekeeping",
    path: "/bengaluru/housekeeping-services",
    region: "karnataka",
    hubDisplayName: "Bengaluru Housekeeping & Support",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "Housekeeping, Office Boy & Pantry Services Bangalore",
    metaTitle: "Corporate & Industrial Housekeeping Services Bangalore | ACS",
    metaDescription:
      "Corporate housekeeping services Bangalore, industrial housekeeping services & office boy and pantry staff services. Mechanized Soft IFM, PF/ESIC compliant. +91 93314 88999.",
    keywords: [
      "corporate housekeeping services bangalore",
      "industrial housekeeping services bangalore",
      "office boy and pantry staff services bangalore",
      "mechanized cleaning services bengaluru",
      "janitorial agency HSR layout whitefield ORR",
    ],
    eyebrow: "Corporate Soft IFM • Industrial Shop-Floor • Pantry & Office Boys • +91 93314 88999",
    h1: "Corporate Housekeeping, Industrial Cleaning & Office Boy / Pantry Staff in Bangalore",
    heroSubtitle:
      "Trained, uniformed crews delivering corporate housekeeping services in Bangalore for IT parks and GCC offices, heavy mechanized industrial housekeeping services for factories and warehouses, plus vetted office boy and pantry staff services on 100% PF/ESIC compliant payroll.",
    serviceType: "Corporate Housekeeping, Industrial Housekeeping & Office Support / Pantry Staff",
    defaultService: "Housekeeping, Pantry & Office Boy Staff",
    corridors: [
      "HSR Layout & ORR",
      "Bellandur & Marathahalli",
      "Whitefield & ITPL",
      "Electronic City & Bommanahalli",
      "Peenya & Nelamangala",
      "Bommasandra & Jigani",
      "Hoskote & Devanahalli",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Three Distinct Teams — Because Offices & Factory Floors Don't Clean the Same Way",
        paragraphs: [
          "Sending a heavy-duty factory sweeper into a client-facing boardroom or sending an untrained office cleaner into an oil-heavy CNC shop floor guarantees complaints. ACS runs separate training tracks across corporate housekeeping services, industrial housekeeping services, and front-of-house office boy and pantry staff services.",
          "Every staff member arrives in neat uniforms with ID badges, clear supervisor reporting lines, and completed Aadhaar KYC verification—ready for both open corporate floorplans and controlled manufacturing zones.",
        ],
        bullets: [
          "Corporate Housekeeping: Workstations, glass cabins, reception lobbies, cafeterias & washroom SLAs",
          "Industrial Housekeeping: Ride-on scrubber-driers, oil/grease degreasing, swarf & high-bay dusting",
          "Office Boy & Runner Staff: Dak/file movement, courier logs, stationery, print-room & desk support",
          "Pantry Attendants: Hygienic tea/coffee brewing, meeting-room water/refreshment service & dishware care",
        ],
      },
      {
        heading: "Mechanized Equipment & Color-Coded Hygiene Discipline",
        paragraphs: [
          "Modern Bengaluru offices and audit-heavy factories expect more than buckets and worn-out string mops. Our crews follow strict color-coded microfiber zoning (separating washroom, pantry, workstation, and common-area tools to stop cross-contamination) alongside single-disc scrubbers, auto-scrubbers, wet/dry vacuums, and measured dilution protocols for eco-certified cleaning chemicals.",
        ],
      },
      {
        heading: "Reliable Morning Replacements & Complete Wage Transparency",
        paragraphs: [
          "Empty washrooms at 9:30 AM or missing pantry staff before an executive visit hurt workplace experience instantly. Backed by HSR Layout, Whitefield, Electronic City, and Peenya standby benches, ACS covers unscheduled leave fast—while paying fixed-date bank salaries with full PF, WC/GPA (or ESIC), and bonus documentation.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Can we hire housekeeping staff together with office boys and pantry attendants under one contract?",
        answer:
          "Yes. Most Bangalore offices and GCC campuses bundle corporate housekeeping, pantry stewards, and office support boys under a single supervisor and consolidated monthly compliance invoice.",
      },
      {
        question: "Do your industrial housekeeping services cover ride-on scrubber machines and grease removal?",
        answer:
          "Yes. For Peenya, Bommasandra, Jigani, Hoskote, and Devanahalli plants, we supply trained machine operators along with optional bundled scrubber-driers, wet/dry vacuums, and industrial degreasers.",
      },
      {
        question: "Are office boy and pantry staff background-verified?",
        answer:
          "Yes. Every deployed attendant completes Aadhaar KYC, address verification, hygiene grooming checks, and direct bank-account onboarding before stepping onto your floor.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Facility Management Company Bangalore", href: "/bengaluru/facility-management" },
      { label: "HSR Layout, ORR & Bellandur Hub", href: "/bengaluru/hsr-layout-orr-bellandur" },
      { label: "Electronic City & Bommanahalli", href: "/bengaluru/electronic-city-bommanahalli" },
      { label: "MEP, Electrician & HVAC AMC", href: "/bengaluru/mep-technicians" },
    ],
  },

  // 8. KW #13, #14, #15
  "mep-technicians": {
    key: "blr-svc-mep-techs",
    path: "/bengaluru/mep-technicians",
    region: "karnataka",
    hubDisplayName: "Bengaluru MEP & Technicians",
    parentHub: { label: "Bengaluru & Karnataka Hub", path: "/bengaluru-manpower-facility-management" },
    breadcrumbLabel: "MEP Maintenance Services Bangalore",
    metaTitle: "MEP Maintenance Services Bangalore | Electrician & HVAC AMC | ACS",
    metaDescription:
      "Licensed MEP maintenance services Bangalore: industrial electrician manpower, HVAC and plumber AMC services, DG set, chiller & STP/WTP operators. +91 93314 88999.",
    keywords: [
      "mep maintenance services bangalore",
      "industrial electrician manpower bangalore",
      "hvac and plumber amc services bangalore",
      "DG set operator chiller technician bengaluru",
      "STP WTP utility maintenance bangalore",
    ],
    eyebrow: "24×7 Technical Utilities • ITI / Licensed Crew • +91 93314 88999",
    h1: "MEP Maintenance Services Bangalore — Industrial Electricians, HVAC & Plumber AMC",
    heroSubtitle:
      "Prevent costly downtime across factories, IT parks, hospitals, and commercial campuses with skilled MEP maintenance services in Bangalore—deploying industrial electrician manpower, HVAC and plumber AMC services, DG set, chiller, and STP/WTP plant operators on compliant ACS payroll.",
    serviceType: "MEP Maintenance Services, Industrial Electricians & HVAC/Plumbing AMC",
    defaultService: "MEP Technicians (Electricians, HVAC & Plumbers)",
    corridors: [
      "HSR Layout & ORR",
      "Whitefield & ITPL",
      "Electronic City & Bommanahalli",
      "Peenya Industrial Area",
      "Bommasandra & Jigani",
      "Hoskote & Devanahalli",
    ],
    clientLogos: KA_LOGOS,
    sections: [
      {
        heading: "Keep Critical Power, Cooling & Water Utilities Running Without Emergency Callout Costs",
        paragraphs: [
          "Relying on ad-hoc outside contractors every time an HT/LT breaker trips, a VRV unit throws an error code, or a basement sump pump jams costs far more in lost office/production hours than preventive daily staffing. Our MEP maintenance services in Bangalore place trained resident technicians on-site to track panel temperatures, DG diesel levels, earthing readings, chiller pressures, and water-supply valves before small faults escalate.",
          "Every electrical and mechanical crew follows strict Lockout-Tagout (LOTO) safety procedures, insulated-tool checklists, and written shift-handover logbooks reviewed by your facility engineer.",
        ],
        bullets: [
          "Industrial Electrician Manpower: HT/LT panels, switchgear, PCC/MCC, DG & UPS monitoring",
          "HVAC AMC Technicians: Split/VRV/VRF AC, AHU filters, cooling towers & chiller plant checks",
          "Commercial Plumber AMC: Supply lines, hydro-pneumatic pumps, flush valves & leak prevention",
          "STP / WTP / ETP Operators: Dosing logs, blower rounds, water testing & statutory record keeping",
        ],
      },
      {
        heading: "Trade-Verified Hiring — Not Generic Helpers Wearing Blue Shirts",
        paragraphs: [
          "ACS screens MEP candidates for ITI / diploma credentials, valid electrical wireman permits where required, hands-on multimeter/troubleshooting comfort, and prior shift experience in commercial buildings or industrial plants. You receive shortlisted candidate profiles before mobilization for technical sign-off.",
        ],
      },
      {
        heading: "Structured Preventive Maintenance + Multi-Shift Backup",
        paragraphs: [
          "Whether you need one multi-skilled day-shift technician for an HSR Layout corporate office or a 24×7 rotational engineering desk for a Whitefield/Electronic City tech campus or Peenya plant, ACS provides backup reliever coverage during leaves and planned Sunday shutdowns—backed by full statutory PF, WC/GPA, and compliance documentation.",
        ],
      },
    ],
    wageTable: KA_WAGE_TABLE,
    faqs: [
      {
        question: "Do your industrial electrician manpower teams follow LOTO and electrical safety SOPs?",
        answer:
          "Yes. Technicians are briefed on Lockout-Tagout isolation, PPE (arc/insulated gloves, safety shoes), daily thermal/voltage logging, and clear escalation protocols to the client's chief engineer.",
      },
      {
        question: "Can ACS bundle HVAC and plumber AMC services with resident shift technicians?",
        answer:
          "Yes. Clients can hire dedicated resident MEP technicians monthly, bundle periodic preventive AMC servicing (filter cleans, coil washes, pump/valve inspections), or combine MEP seamlessly with Soft IFM housekeeping.",
      },
      {
        question: "What minimum experience do your Bangalore MEP technicians carry?",
        answer:
          "Depending on role tier (Skilled vs. Highly Skilled), candidates hold ITI/Diploma qualifications and 1 to 7+ years of hands-on building or factory utility maintenance experience, with shortlisted profiles shared before joining.",
      },
    ],
    rateCard: KA_RATE_CARD,
    relatedLinks: [
      { label: "Facility Management Company Bangalore", href: "/bengaluru/facility-management" },
      { label: "Housekeeping, Office Boy & Pantry Staff", href: "/bengaluru/housekeeping-services" },
      { label: "HSR Layout, ORR & Bellandur Hub", href: "/bengaluru/hsr-layout-orr-bellandur" },
      { label: "ITI Technical Manpower India", href: "/iti-technical-manpower" },
    ],
  },
};
