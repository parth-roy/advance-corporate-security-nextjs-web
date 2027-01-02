// src/lib/karnataka/appendix-copy.ts
// ============================================================
// ACS — Appendix A & B Karnataka Copy & Scope Overrides (KA-08)
// Applied cleanly via `getKaCopyOverride(pageId, path, flags)` WITHOUT
// mutating shared/non-KA records in `south-india-hubs.ts` or
// `bengaluru-seo-*.ts`, and independently reversible via `KA_CONTENT_MODE`
// (`off` | `pilot` | `expanded`).
// ============================================================

import {
  getKaFeatureFlags,
  isKaContentEnabledForPage,
  type KaFeatureFlags,
} from "./scope";

export interface KaCopyOverride {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  openingCopy: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  faqs: Array<{ question: string; answer: string }>;
  internalLinks: Array<{ label: string; href: string }>;
  exampleBlock?: {
    label: string;
    heading: string;
    paragraphs: string[];
  };
  corridorBrief?: {
    question: string;
    note: string;
  };
}

export const KA_APPENDIX_OVERRIDES: Readonly<Record<string, KaCopyOverride>> = Object.freeze({
  "bengaluru-hub": {
    metaTitle: "Bengaluru staffing & facility services | ACS",
    metaDescription:
      "Compare factory, warehouse, housekeeping and technical staffing in Bengaluru. Share the worksite, shifts and start window for a scoped proposal.",
    h1: "Find the right team for your Bengaluru site",
    openingCopy:
      "Tell us what needs to happen on a normal shift. We’ll help you separate the roles you need every day from specialist support and seasonal cover.",
    primaryCtaLabel: "Choose a service",
    primaryCtaHref: "#services",
    secondaryCtaLabel: "Check site coverage",
    secondaryCtaHref: "#coverage",
    faqs: [
      {
        question: "Which service should I choose?",
        answer:
          "Start with the work itself. Use warehouse staffing for daily picking and loading crews for a defined truck schedule.",
      },
      {
        question: "Can I ask about two sites?",
        answer:
          "Yes. List both localities and the shifts at each so the proposal can separate travel and supervision.",
      },
      {
        question: "What should I send?",
        answer:
          "The locality, roles or tasks, work hours and intended start window. A headcount estimate is enough.",
      },
    ],
    internalLinks: [
      { label: "Warehouse teams by shift", href: "/bengaluru/warehouse-manpower" },
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
      { label: "Recurring workplace cleaning", href: "/bengaluru/housekeeping-services" },
    ],
  },
  "blr-svc-manpower-supply": {
    metaTitle: "Manpower supply in Bangalore for employers | ACS",
    metaDescription:
      "Compare helpers, packers and operators for a Bengaluru business. Share duties, location and shift coverage to request a staffing estimate.",
    h1: "Hire helpers, packers and operators in Bengaluru",
    openingCopy:
      "Start with your daily tasks and the number of shifts. We’ll turn that list into a proposed mix of helpers, operators and team leads.",
    primaryCtaLabel: "Request a staffing plan",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Compare contract models",
    secondaryCtaHref: "/bengaluru/contract-labour-supply",
    faqs: [
      {
        question: "Do I need exact numbers?",
        answer: "No. Describe output per shift and the work area.",
      },
      {
        question: "Does this cover recruitment?",
        answer:
          "This form is for business staffing. Identify one-time hiring separately so the desk can confirm the right route.",
      },
      {
        question: "What changes the estimate?",
        answer: "Skills, coverage hours, site access, equipment and relief arrangements.",
      },
    ],
    internalLinks: [
      { label: "Contract workforce scope", href: "/bengaluru/contract-labour-supply" },
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
      { label: "Warehouse teams by shift", href: "/bengaluru/warehouse-manpower" },
    ],
  },
  "blr-svc-contract-labour": {
    metaTitle: "Contract labour supplier in Bangalore | ACS",
    metaDescription:
      "Review contract staffing for your Bengaluru site. Compare payroll responsibilities, supervision, replacement cover and the items included in a quote.",
    h1: "Plan a contract workforce for your Bengaluru site",
    openingCopy:
      "Changing contractors or starting a new site? Share your shift pattern and review date. Ask for a responsibility list beside the commercial estimate.",
    primaryCtaLabel: "Request a contract estimate",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "View the vendor checklist",
    secondaryCtaHref: "/services/contract-staffing-compliance-karnataka",
    faqs: [
      {
        question: "How do I compare vendors?",
        answer: "Use the same shift hours and role mix. Compare inclusions separately.",
      },
      {
        question: "What evidence should we request?",
        answer:
          "Ask which attendance, payroll and applicable statutory records each vendor will supply and when.",
      },
      {
        question: "Can we plan a transition?",
        answer:
          "Share the handover date and current staffing levels. Confirm overlap and induction before signing.",
      },
    ],
    internalLinks: [
      { label: "General staffing", href: "/bengaluru/manpower-supply" },
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
      { label: "Peenya and Nelamangala sites", href: "/bengaluru/peenya-nelamangala" },
    ],
  },
  "blr-svc-factory-manpower": {
    metaTitle: "Factory manpower supply in Bangalore | ACS",
    metaDescription:
      "Request a role-wise staffing plan for production, assembly and packing in Peenya, Jigani or Bidadi. Specify the shift pattern and induction needs.",
    h1: "Staff your Bengaluru production line by role and shift",
    openingCopy:
      "Tell us where the line slows down. We’ll separate packing and material handling from tasks that need machine training, then scope each shift with you.",
    primaryCtaLabel: "Get a factory staffing plan",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Review induction needs",
    secondaryCtaHref: "#example-scope",
    faqs: [
      {
        question: "Can helpers operate machines?",
        answer: "Only after the role, training and site authorisation are confirmed.",
      },
      {
        question: "How do we plan a ramp-up?",
        answer:
          "Share the first shift date, expected output and when the next line opens.",
      },
      {
        question: "What belongs in a quote?",
        answer:
          "Separate role counts, shift cover, supervisor time, protective equipment and travel.",
      },
    ],
    internalLinks: [
      { label: "Peenya and Nelamangala sites", href: "/bengaluru/peenya-nelamangala" },
      { label: "Bommasandra and Jigani operations", href: "/bengaluru/bommasandra-jigani-chandapura" },
      { label: "Bidadi factory coverage", href: "/bengaluru/bidadi-harohalli" },
    ],
    exampleBlock: {
      label: "Illustrative example — not an actual client deployment",
      heading: "What changes the team size?",
      paragraphs: [
        "A line feeding two packing stations may need different cover from a line with machine changeovers. List each station, normal output and the tasks that require training. Mark what your operators will retain. We’ll separate material movement, packing, trained operators and supervision so you can check the headcount before discussing price.",
        "Before the first shift agree induction dates, authorisation for equipment, protective gear, attendance sign-off and who handles a missed shift. Send the line start date and the roles that need cover first.",
      ],
    },
  },
  "blr-svc-warehouse-manpower": {
    metaTitle: "Warehouse staffing in Bangalore | Pickers & packers | ACS",
    metaDescription:
      "Need pickers, packers or loaders in Hoskote or Nelamangala? Share daily volume and shift times for an itemised Bengaluru warehouse staffing quote.",
    h1: "Hire warehouse pickers and packers by shift in Bengaluru",
    openingCopy:
      "When does the last truck leave? Share your dispatch cut-off, daily orders and busiest hours. We’ll help you plan picking, packing and loading as separate tasks.",
    primaryCtaLabel: "Get a shift-wise quote",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "See a sample roster",
    secondaryCtaHref: "#example-scope",
    faqs: [
      {
        question: "Can I request peak cover?",
        answer:
          "Share peak dates and average and peak volumes. Confirm availability before relying on extra staff.",
      },
      {
        question: "What about scanner work?",
        answer:
          "List the device and workflow so the desk can scope familiarity and training.",
      },
      {
        question: "Do you quote unloading separately?",
        answer:
          "Yes, request a separate line for truck frequency, cargo and handling equipment.",
      },
    ],
    internalLinks: [
      { label: "Hoskote and Whitefield sites", href: "/bengaluru/whitefield-hoskote-malur" },
      { label: "Peenya and Nelamangala sites", href: "/bengaluru/peenya-nelamangala" },
      { label: "Dock loading crews", href: "/bengaluru/loading-unloading-hamali" },
    ],
    exampleBlock: {
      label: "Illustrative example — shift assignments, not a guaranteed strength",
      heading: "A sample two-shift roster",
      paragraphs: [
        "Suppose you need 20 people on the floor over two shifts. A morning team might have eight pickers and four packers. The second shift might need four pickers and four packers to clear dispatch. That is 12 picking and eight packing assignments per day. Add weekend cover, breaks, scanner training and supervision separately. These are shift assignments, not a guaranteed establishment strength.",
        "Send your dispatch window. Give us your site, orders per shift, last truck time and peak dates. Ask us to return a roster with backup cover, assumptions and an itemised estimate.",
      ],
    },
  },
  "blr-svc-hamali": {
    metaTitle: "Loading & unloading crews in Bangalore | ACS",
    metaDescription:
      "Request a hamali crew estimate for Bengaluru docks. Share truck frequency, goods, handling equipment and loading windows for a defined scope.",
    h1: "Plan a loading or unloading crew for your dock",
    openingCopy:
      "Tell us what arrives, when trucks queue and how goods move inside the site. Ask for a crew estimate that separates handling time from waiting time.",
    primaryCtaLabel: "Scope my dock crew",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Compare warehouse staffing",
    secondaryCtaHref: "/bengaluru/warehouse-manpower",
    faqs: [
      {
        question: "Per truck or monthly?",
        answer: "Describe the frequency and ask for both bases where feasible.",
      },
      {
        question: "What about equipment?",
        answer:
          "Identify who supplies and operates the equipment. Confirm site checks before work.",
      },
      {
        question: "What drives the crew size?",
        answer: "Cargo, handling distance, vehicle size, dock space and time window.",
      },
    ],
    internalLinks: [
      { label: "Warehouse teams by shift", href: "/bengaluru/warehouse-manpower" },
      { label: "Hoskote and Whitefield sites", href: "/bengaluru/whitefield-hoskote-malur" },
      { label: "Peenya and Nelamangala sites", href: "/bengaluru/peenya-nelamangala" },
    ],
  },
  "blr-svc-facility-mgmt": {
    metaTitle: "Facility management services in Bangalore | ACS",
    metaDescription:
      "Combine housekeeping and planned maintenance for a Bengaluru office or factory. Request a site review with responsibilities and exclusions listed.",
    h1: "Plan housekeeping and maintenance under one site scope",
    openingCopy:
      "Bring your floor plan, asset list and service hours. We’ll map daily cleaning, planned maintenance and escalation responsibilities in one proposal.",
    primaryCtaLabel: "Request a facility review",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Compare housekeeping only",
    secondaryCtaHref: "/bengaluru/housekeeping-services",
    faqs: [
      {
        question: "Can we keep an existing specialist?",
        answer: "List retained vendors so responsibilities stay separate.",
      },
      {
        question: "How is service reviewed?",
        answer: "Agree inspection frequency, issue categories and who signs completion.",
      },
      {
        question: "What is outside the scope?",
        answer:
          "Require a written list of excluded equipment, spares, major repairs and specialist work.",
      },
    ],
    internalLinks: [
      { label: "Recurring workplace cleaning", href: "/bengaluru/housekeeping-services" },
      { label: "Technician coverage", href: "/bengaluru/mep-technicians" },
      { label: "ORR office coverage", href: "/bengaluru/hsr-layout-orr-bellandur" },
    ],
  },
  "blr-svc-housekeeping": {
    metaTitle: "Office & industrial housekeeping in Bangalore | ACS",
    metaDescription:
      "Plan recurring housekeeping in Whitefield, Bellandur or Electronic City. Compare shifts, washroom checks, machines and supplies in a site quote.",
    h1: "Get a housekeeping plan for your Bengaluru workplace",
    openingCopy:
      "Share the space you use, the hours it stays open and the areas that need the most attention. We’ll help you compare staffing, machines and supplies separately.",
    primaryCtaLabel: "Request a housekeeping estimate",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Plan a site walk-through",
    secondaryCtaHref: "#example-scope",
    faqs: [
      {
        question: "What if I lack headcount?",
        answer: "Share floor area, occupancy, washrooms and operating hours.",
      },
      {
        question: "Are supplies included?",
        answer: "Identify buyer-supplied items and ask for a separate consumables line.",
      },
      {
        question: "Can the factory floor be included?",
        answer:
          "Describe floor type, machinery and access windows. Confirm permitted methods at the site.",
      },
    ],
    internalLinks: [
      { label: "ORR office coverage", href: "/bengaluru/hsr-layout-orr-bellandur" },
      { label: "Electronic City workplaces", href: "/bengaluru/electronic-city-bommanahalli" },
      { label: "Combined facilities contract", href: "/bengaluru/facility-management" },
    ],
    exampleBlock: {
      label: "Illustrative example — site walk-through guide",
      heading: "What should the site review cover?",
      paragraphs: [
        "An office with busy washrooms and a late cafeteria shift has different cleaning needs from a similar-sized office that closes at six. Tell us your occupied floor area, busiest hours, washrooms and opening days. We’ll separate routine rounds from periodic machine cleaning and show who supplies chemicals, tools and consumables.",
        "During the walk-through agree on inspection areas, cleaning frequency and the person who verifies completion. Request a sample log before finalising the scope.",
      ],
    },
  },
  "blr-svc-mep-techs": {
    metaTitle: "MEP technicians & HVAC maintenance in Bangalore | ACS",
    metaDescription:
      "Scope electrician, HVAC and utility support for a Bengaluru facility. Share equipment, operating hours and planned maintenance needs for a quote.",
    h1: "Scope technician coverage for your Bengaluru facility",
    openingCopy:
      "Need a technician on shift or planned visits for specific assets? Send the equipment list, operating hours and service history to compare the two.",
    primaryCtaLabel: "Request technical coverage",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Compare a maintenance contract",
    secondaryCtaHref: "/bengaluru/facility-management",
    faqs: [
      {
        question: "Do I need an AMC?",
        answer: "Compare fixed on-site hours with preventive visits and breakdown support.",
      },
      {
        question: "Who provides spares?",
        answer: "Specify whether parts, tools and specialist visits are included.",
      },
      {
        question: "How do we verify skills?",
        answer:
          "Ask for relevant trade qualifications and site-specific authorisations before assigning work.",
      },
    ],
    internalLinks: [
      { label: "Combined facilities contract", href: "/bengaluru/facility-management" },
      { label: "Electronic City workplaces", href: "/bengaluru/electronic-city-bommanahalli" },
      { label: "Aerospace site requirements", href: "/bengaluru/devanahalli-kiadb-aerospace" },
    ],
  },
  "blr-cor-peenya-nelamangala": {
    metaTitle: "Peenya factory & Nelamangala warehouse staffing | ACS",
    metaDescription:
      "Scope Peenya production-line staffing or Nelamangala and Dabaspete warehouse crews. Share the exact worksite, shift hours and duties.",
    h1: "Peenya factory staffing & Nelamangala warehouse crews",
    openingCopy:
      "Is the work on a production line or at a dispatch dock? Confirm the actual unit in Peenya, Nelamangala or Dabaspete so supervisor and truck handover terms fit the site.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Production-line staffing",
    secondaryCtaHref: "/bengaluru/factory-manpower",
    faqs: [
      {
        question: "Can we scope Peenya and Nelamangala separately?",
        answer: "Yes. Separate production-line supervision from dock dispatch crews and truck timings.",
      },
      {
        question: "What if the site is in Dabaspete?",
        answer: "Enter Dabaspete (Dobbaspet) explicitly so commute and shift timings match your gate.",
      },
    ],
    internalLinks: [
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
      { label: "Warehouse teams by shift", href: "/bengaluru/warehouse-manpower" },
    ],
    corridorBrief: {
      question: "Is the work on a production line or at a dispatch dock?",
      note: "Show separate supervisor and truck handover requirements for Peenya plants vs. Nelamangala / Dabaspete 3PL docks.",
    },
  },
  "blr-cor-bommasandra-jigani-chandapura": {
    metaTitle: "Factory helpers in Bommasandra & Jigani | ACS",
    metaDescription:
      "Plan factory helpers, packing teams and induction shifts in Bommasandra, Jigani or Chandapura. Share line start dates and shift details.",
    h1: "Factory helpers in Bommasandra and Jigani",
    openingCopy:
      "Which line starts first? Share induction slots, packing duties and shift timings in Bommasandra, Jigani or Chandapura to plan attendance cover cleanly.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Production-line staffing",
    secondaryCtaHref: "/bengaluru/factory-manpower",
    faqs: [
      {
        question: "Should we list Chandapura separately from Bommasandra?",
        answer: "Yes. Confirm the exact locality so travel and shift-changeover assumptions match.",
      },
      {
        question: "Can packaging lines ramp in phases?",
        answer: "Share the first line start date and induction capacity so onboarding happens ahead of shift one.",
      },
    ],
    internalLinks: [
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
      { label: "Contract workforce scope", href: "/bengaluru/contract-labour-supply" },
    ],
    corridorBrief: {
      question: "Which line starts first?",
      note: "Confirm induction slots, packing duties and shift timings separately for Bommasandra, Jigani or Chandapura.",
    },
  },
  "blr-cor-whitefield-hoskote-malur": {
    metaTitle: "Hoskote warehouse teams & Whitefield office cleaning | ACS",
    metaDescription:
      "Split Hoskote or Malur dispatch crews from Whitefield recurring office cleaning. Confirm the exact site locality and shift window.",
    h1: "Hoskote warehouse teams and Whitefield office services",
    openingCopy:
      "Where is the site? Confirm whether you need shift-wise dispatch crews in Hoskote or Malur, or recurring office housekeeping in Whitefield.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Warehouse teams by shift",
    secondaryCtaHref: "/bengaluru/warehouse-manpower",
    faqs: [
      {
        question: "Why confirm Hoskote, Malur or Whitefield separately?",
        answer:
          "Each site has different shift patterns, transport requirements and scope (3PL dock vs. recurring office cleaning).",
      },
      {
        question: "Can we ask for both warehouse and office scopes?",
        answer: "Yes. List each locality separately so supervision and consumables stay itemised.",
      },
    ],
    internalLinks: [
      { label: "Warehouse teams by shift", href: "/bengaluru/warehouse-manpower" },
      { label: "Recurring workplace cleaning", href: "/bengaluru/housekeeping-services" },
    ],
    corridorBrief: {
      question: "Where is the site?",
      note: "Split Hoskote or Malur dispatch needs from Whitefield recurring cleaning. Never record a Malur buyer as the whole corridor.",
    },
  },
  "blr-cor-hsr-orr-bellandur": {
    metaTitle: "Office housekeeping in HSR Layout & Bellandur | ACS",
    metaDescription:
      "Plan recurring office housekeeping, washroom rounds and pantry hours across HSR Layout, Bellandur and ORR Bengaluru. Confirm your exact building.",
    h1: "Office housekeeping in HSR Layout and Bellandur",
    openingCopy:
      "How late is the office occupied? Share washroom rounds, pantry hours and floor area across HSR Layout, Bellandur or ORR for an itemised proposal.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Recurring workplace cleaning",
    secondaryCtaHref: "/bengaluru/housekeeping-services",
    faqs: [
      {
        question: "Which team handles HSR Layout, ORR and Bellandur enquiries?",
        answer:
          "Confirmed Karnataka worksites route directly to the Karnataka desk, with corporate facilities brought in as an internal collaborator when needed.",
      },
      {
        question: "Can pantry and washroom rounds be quoted separately?",
        answer: "Yes. Specify operating days, late shifts and buyer-supplied consumables.",
      },
    ],
    internalLinks: [
      { label: "Recurring workplace cleaning", href: "/bengaluru/housekeeping-services" },
      { label: "Combined facilities contract", href: "/bengaluru/facility-management" },
    ],
    corridorBrief: {
      question: "How late is the office occupied?",
      note: "Add washroom rounds, pantry hours and confirm HSR Layout / Bellandur / ORR routing directly to the Karnataka desk.",
    },
  },
  "blr-cor-ecity-bommanahalli": {
    metaTitle: "Electronic City facility & assembly support | ACS",
    metaDescription:
      "Separate campus technical maintenance visits from assembly production shifts across Electronic City and Bommanahalli, Bengaluru.",
    h1: "Electronic City facility and assembly support",
    openingCopy:
      "Is this for a campus or assembly site? Separate preventive technical maintenance visits from daily production shifts across Electronic City and Bommanahalli.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Technician coverage",
    secondaryCtaHref: "/bengaluru/mep-technicians",
    faqs: [
      {
        question: "Can campus MEP and factory staffing be split in one review?",
        answer: "Yes. Provide the asset list for technical visits separately from line station counts.",
      },
    ],
    internalLinks: [
      { label: "Technician coverage", href: "/bengaluru/mep-technicians" },
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
    ],
    corridorBrief: {
      question: "Is this for a campus or assembly site?",
      note: "Separate technical maintenance visits from production shifts before comparing quotes.",
    },
  },
  "blr-cor-devanahalli-aerospace": {
    metaTitle: "Technical staffing for Devanahalli industrial sites | ACS",
    metaDescription:
      "Prepare a trade and induction matrix for non-airside technical and industrial staffing at Devanahalli and KIADB parks, Bengaluru.",
    h1: "Technical staffing for Devanahalli industrial sites",
    openingCopy:
      "Which tasks require site approval? Share your trade and induction matrix for non-airside technical or industrial staffing in Devanahalli and KIADB parks.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Technician coverage",
    secondaryCtaHref: "/bengaluru/mep-technicians",
    faqs: [
      {
        question: "Does this cover airside clearance?",
        answer:
          "No airside clearance is promised. Roles are scoped strictly for client-approved non-airside industrial facilities and onboarding checks.",
      },
    ],
    internalLinks: [
      { label: "Technician coverage", href: "/bengaluru/mep-technicians" },
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
    ],
    corridorBrief: {
      question: "Which tasks require site approval?",
      note: "Prepare a trade and induction matrix. Avoid airside clearance promises.",
    },
  },
  "blr-cor-bidadi-harohalli": {
    metaTitle: "Bidadi & Harohalli factory workforce planning | ACS",
    metaDescription:
      "Plan Bidadi and Harohalli factory shift start times, transport feasibility and backup cover before confirming a launch date.",
    h1: "Bidadi and Harohalli factory workforce planning",
    openingCopy:
      "What are the shift start times? Check commute distance, bus access and backup cover in Bidadi or Harohalli before committing to a launch date.",
    primaryCtaLabel: "Confirm site",
    primaryCtaHref: "#instant-quote",
    secondaryCtaLabel: "Production-line staffing",
    secondaryCtaHref: "/bengaluru/factory-manpower",
    faqs: [
      {
        question: "What affects start dates in Bidadi and Harohalli?",
        answer: "Shift timing, local transport/bus access, induction slots and relief cover availability.",
      },
    ],
    internalLinks: [
      { label: "Production-line staffing", href: "/bengaluru/factory-manpower" },
      { label: "Contract workforce scope", href: "/bengaluru/contract-labour-supply" },
    ],
    corridorBrief: {
      question: "What are the shift start times?",
      note: "Check distance, bus access and backup before offering a launch date.",
    },
  },
});

export function getKaCopyOverride(
  pageId: string,
  path: string,
  region: string,
  flags: KaFeatureFlags = getKaFeatureFlags()
): KaCopyOverride | null {
  if (!isKaContentEnabledForPage({ id: pageId, path, region }, flags)) {
    return null;
  }
  return KA_APPENDIX_OVERRIDES[pageId] ?? null;
}
