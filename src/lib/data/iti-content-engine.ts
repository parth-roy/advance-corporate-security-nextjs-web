// src/lib/data/iti-content-engine.ts
// ============================================================
// ACS — Human-Grade 10-Section ITI pSEO Content & Anti-Slop Engine
// Uses 5 distinct Economy-Profile Modular Prose Engines (zero spintax)
// ============================================================

import type { ItiTrade } from "./iti-trades";
import type { ItiLocationNode, EconomyProfile } from "./iti-locations";
import { computeItiIndicativeRate, type StateWageBenchmark } from "./iti-state-wages";
import { getLocalDeploymentZones } from "../locationFaqHelper";

export interface MultiAreaDeploymentCard {
  areaName: string;
  sectorType: string;
  distanceLabel: string;
  tradeCoverageDetail: string;
}

export function buildMultiAreaDeploymentCards(
  loc: ItiLocationNode,
  tradeLabel: string
): MultiAreaDeploymentCard[] {
  const knownZones = getLocalDeploymentZones(loc.slug, loc.state);
  const seen = new Set<string>();
  const cards: MultiAreaDeploymentCard[] = [];

  for (const z of knownZones) {
    const key = z.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cards.push({
      areaName: z.name,
      sectorType: z.type,
      distanceLabel: z.distance,
      tradeCoverageDetail: `24×7 compliant ${tradeLabel} shift coverage with ${loc.deploymentSlaHours}-hr bench replacement from ${loc.commandHq.split(",")[0]}.`,
    });
  }

  for (const iz of loc.industrialZones) {
    const key = iz.toLowerCase();
    if (seen.has(key) || cards.length >= 6) continue;
    seen.add(key);
    cards.push({
      areaName: iz,
      sectorType: loc.economyProfile.replace(/_/g, " "),
      distanceLabel: "Active Belt",
      tradeCoverageDetail: `Dedicated ${tradeLabel} deployment aligned with ${loc.nearestItis[0] || loc.cityDisplay} talent feeders & statutory CLRA payroll.`,
    });
  }

  return cards.slice(0, 6);
}

export const BANNED_AI_SLOP_PHRASES = [
  "in today's fast-paced",
  "look no further",
  "leading provider committed to excellence",
  "seamless experience",
  "unlock the power",
  "one-stop destination",
  "world-class solutions",
  "unparalleled service",
] as const;

export function findAiSlopMatches(text: string): string[] {
  const lower = text.toLowerCase();
  return BANNED_AI_SLOP_PHRASES.filter((phrase) => lower.includes(phrase));
}

export interface ItiFaqItem {
  question: string;
  answer: string;
}

export interface ItiAssembledContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h2s: [string, string, string, string, string];
  trustStripBullets: [string, string, string];
  directAnswerBlock: string;
  localDemandParagraphs: string[];
  operationalMetrics: Array<{ label: string; value: string }>;
  complianceChecklist: Array<{ title: string; detail: string }>;
  deploymentSteps: Array<{ step: string; title: string; detail: string }>;
  pmSetuReadiness: {
    heading: string;
    lead: string;
    pillars: Array<{ title: string; detail: string }>;
  };
  proofSnapshot: {
    badge: string;
    headline: string;
    narrative: string;
    stats: Array<{ label: string; value: string }>;
  };
  faqs: ItiFaqItem[];
  keywords: string[];
  wageBreakdown: ReturnType<typeof computeItiIndicativeRate>;
}

function formatShortTitle(trade: ItiTrade, cityLabel: string): string {
  const full = `${trade.name} Manpower in ${cityLabel} | ACS`;
  if (full.length <= 60) return full;
  const compact = `ITI ${trade.shortName} Manpower in ${cityLabel} – ACS`;
  if (compact.length <= 60) return compact;
  const ultraCompact = `${trade.shortName} Staffing ${cityLabel} | ACS`;
  return ultraCompact.slice(0, 60).trim();
}

function formatMetaDescription(trade: ItiTrade, loc: ItiLocationNode): string {
  const primaryZone = loc.industrialZones[0] || loc.state;
  if (loc.stateSlug === "karnataka") {
    const kaRaw = `Hire NCVT/SCVT certified ${trade.shortName} manpower in ${loc.cityDisplay} (${primaryZone}). 100% EPF/CLRA compliant. Call +91 93314 88999.`;
    if (kaRaw.length <= 160) return kaRaw;
    return `Hire ${trade.shortName} ITI manpower in ${loc.cityDisplay}, Karnataka. EPF/CLRA compliant B2B staffing. Call +91 93314 88999.`;
  }
  const raw = `Hire NCVT/SCVT certified ${trade.name} technicians in ${loc.cityDisplay} & ${primaryZone}. 100% EPF/ESIC/CLRA compliant contract staffing by ACS. Get quote.`;
  if (raw.length <= 160) return raw;
  return `Hire NCVT/SCVT ${trade.shortName} manpower in ${loc.cityDisplay} (${primaryZone}). 100% EPF/ESIC/CLRA compliant B2B staffing by ACS. Request quote.`;
}

function buildEconomySpecificParagraphs(
  profile: EconomyProfile,
  trade: ItiTrade,
  loc: ItiLocationNode,
  wage: StateWageBenchmark
): string[] {
  const zonesText = loc.industrialZones.slice(0, 3).join(", ");
  const itiText = loc.nearestItis.slice(0, 2).join(" and ");

  switch (profile) {
    case "DATA_CENTER_IT":
      return [
        `Mission-critical IT/ITES campuses, colocation data halls, and Grade-A towers across ${zonesText} operate under zero-downtime N+1 power and precision thermal envelopes. Deploying unverified freelance technicians exposes facilities to trip events, SLA penalties, and statutory audit failure during quarterly FM reviews.`,
        `ACS bridges recruitment near ${itiText} with hands-on pre-deployment testing tailored for ${loc.cityDisplay}. Our ${trade.name} rosters cover ${trade.typicalShifts.toLowerCase()}, maintaining strict permit-to-work registers, LOTO lockout logs, and ASHRAE/CEA safety compliance under ${wage.authorityCode}.`,
      ];

    case "HEAVY_MFG_AUTO":
      return [
        `Continuous production cells, stamping lines, and Tier-1 automotive ancillaries operating in ${zonesText} require technical staff who can read engineering tolerances, isolate machine breakdowns rapidly, and sustain 3-shift OEE targets without absenteeism disruption.`,
        `Working across recruitment pipelines feeding from ${itiText}, ACS screens ${trade.name} candidates for practical blueprint reading, ${trade.equipmentTable[0]?.equipmentAndSkills || "equipment diagnostics"}, and shop-floor PPE discipline before mobilizing them to ${loc.cityDisplay} under ${loc.deploymentSlaHours}-hour operational readiness and ${wage.authorityCode}.`,
      ];

    case "WAREHOUSING_COLD_CHAIN":
      return [
        `High-throughput 3PL fulfillment parks, e-commerce sortation hubs, and temperature-controlled cold storages across ${zonesText} depend on uninterrupted dock equipment, MHE charging bays, rack lighting, and compressor telemetry during 24×7 dispatch windows.`,
        `ACS mobilizes background-verified ${trade.name} personnel drawn from regional clusters near ${itiText}. Every technician deployed in ${loc.cityDisplay} follows preventive PM checklists, shift-handover logs, and 100% pass-through EPF/ESIC payroll compliant with ${wage.authorityCode}.`,
      ];

    case "PORTS_PETROCHEM":
      return [
        `Marine terminals, chemical process corridors, and continuous-duty refineries along ${zonesText} enforce stringent work-permit protocols covering hot-work spark barriers, confined-space gas monitoring, IBR steam safety, and hazmat switchgear isolation.`,
        `ACS supplies vetted ${trade.name} teams sourced through certified technical pipelines including ${itiText}, ensuring trade test documentation, gate security clearance, and statutory compliance under ${wage.authorityCode} before reporting on site in ${loc.cityDisplay}.`,
      ];

    case "PHARMA_HEALTHCARE":
      return [
        `cGMP pharmaceutical cleanrooms, API formulation plants, and multi-specialty hospitals in ${zonesText} rely on calibrated HEPA differential pressures, zero-liquid-discharge ETP/STP treatment, and sterile steam/chilled-water utilities that cannot tolerate untrained utility operators.`,
        `Deploying vetted talent around ${itiText}, ACS validates ${trade.name} technicians on logbook hygiene, GDP/GMP gowning SOPs, and emergency utility changeover across ${loc.cityDisplay}, backed by ${wage.authorityCode}.`,
      ];
  }
}

export function buildItiPageContent(
  trade: ItiTrade,
  loc: ItiLocationNode
): ItiAssembledContent {
  const wageBreakdown = computeItiIndicativeRate(loc.stateSlug, trade.skillTier);
  const { benchmark } = wageBreakdown;
  const primaryZone = loc.industrialZones[0] || loc.name;

  const metaTitle = formatShortTitle(trade, loc.cityDisplay);
  const metaDescription = formatMetaDescription(trade, loc);
  const h1 = `ITI-Certified ${trade.name} Manpower Supplier in ${loc.cityDisplay}`;

  const h2s: [string, string, string, string, string] = [
    `Why Enterprises in ${loc.cityDisplay} & ${primaryZone} Need Verified ${trade.shortName} Staff`,
    `Technical Scope & Equipment Handled by Our ${trade.shortName} Workforce`,
    `Statutory Compliance, NCVT Verification & Deployment SLA`,
    `Skilled ${trade.shortName} Wage Benchmarks in ${loc.state} (2026)`,
    `Frequently Asked Questions on Hiring ${trade.name} in ${loc.cityDisplay}`,
  ];

  const trustStripBullets: [string, string, string] = [
    `${trade.certificationBadge}`,
    `100% EPF, ESIC, Bonus & CLRA Indemnity (${loc.state})`,
    `${loc.deploymentSlaHours}-Hr Mobilization from ${loc.commandHq}`,
  ];

  const directAnswerBlock = `To deploy verified ${trade.name} personnel in ${loc.cityDisplay} (${loc.industrialZones.slice(0, 2).join(" & ")}), B2B facilities engage Advance Corporate Security (ACS) on a 100% compliant contract staffing model. Within ${loc.deploymentSlaHours} hours, ACS screens NCVT/SCVT certificates, police/KYC records, and practical trade skills while assuming full EPF (13%), ESIC (3.25%), CLRA licensing, and guaranteed shift replacement accountability.`;

  const localDemandParagraphs = buildEconomySpecificParagraphs(
    loc.economyProfile,
    trade,
    loc,
    benchmark
  );

  const operationalMetrics = [
    { label: "Target Clusters Covered", value: loc.industrialZones.slice(0, 2).join(" • ") },
    { label: "ITI Sourcing Ecosystem", value: loc.nearestItis.slice(0, 2).join(" • ") },
    { label: "Shift & Duty Structure", value: trade.typicalShifts },
    { label: "Minimum Contract Batch", value: `${trade.minHeadcount}+ Personnel (Scalable to 500+)` },
  ];

  const complianceChecklist = [
    {
      title: "NCVT / SCVT & Permit Authentication",
      detail: `Original DGT NCVT MIS portal roll verification plus State Board checks (${benchmark.itiBoardName}) and Wireman/IBR/HT permits where mandated.`,
    },
    {
      title: "100% Employer-of-Record Indemnity",
      detail: "ACS holds complete Principal Employer risk protection under the Contract Labour (Regulation & Abolition) Act, 1970 across multi-site rosters.",
    },
    {
      title: "EPF (13%) & ESIC (3.25%) Pass-Through",
      detail: "Every technician receives UAN-linked EPF remittances and ESIC medical coverage (or 2% WC/GPA policy where gross wages exceed ₹21,000).",
    },
    {
      title: `${loc.state} Minimum Wages & LWF Adherence`,
      detail: `${benchmark.authorityName} (${benchmark.effectivePeriod}) skilled/highly-skilled base + VDA parity with ${benchmark.lwfNote}.`,
    },
    {
      title: "GeM & PSU Tender Audit Readiness",
      detail: "ISO 9001:2015 processes, audited balance sheets, PSARA licenses, and monthly ECR challan packs delivered prior to invoice clearance.",
    },
    {
      title: `${loc.deploymentSlaHours}-Hour Bench Replacement SLA`,
      detail: `Dedicated reliever bench managed via ${loc.commandHq} guarantees immediate replacement for absenteeism, attrition, or performance escalation.`,
    },
  ];

  const deploymentSteps = [
    {
      step: "01",
      title: "Scope, Shift & Site Audit Submission",
      detail: `Specify headcount (${trade.minHeadcount} to 500+), panel/machine makes, shift timings, and mandatory statutory permits in ${loc.cityDisplay}.`,
    },
    {
      step: "02",
      title: "NCVT/SCVT & Practical Trade Screening",
      detail: `Technicians sourced near ${loc.nearestItis[0] || loc.cityDisplay} pass certificate validation, background/police checks, and hands-on equipment assessments.`,
    },
    {
      step: "03",
      title: "Gate Onboarding & Safety Induction",
      detail: `Biometric enrollment, ESIC PEHCHAN/UAN activation, PPE kit allocation, and site-specific LOTO / SOP briefing within ${loc.deploymentSlaHours} hours.`,
    },
    {
      step: "04",
      title: "Monthly Compliance Pack & Continuity",
      detail: "Single GST invoice bundled with bank wage transfer proof, ECR PF/ESIC challans, attendance logs, and supervisor SLA governance.",
    },
  ];

  const pmSetuReadiness = {
    heading: `PM-SETU, Skill India & NAPS Alignment for ${loc.cityDisplay} Plants`,
    lead: `Modern factories, hyperscale data centers, and EV lines in ${loc.state} require skills beyond textbook theory. ACS aligns ${trade.name} deployment with DGT's PM-SETU ITI upgradation initiatives, NAPS apprenticeship pipelines, and employer-specific practical bay screening.`,
    pillars: [
      {
        title: "Gap-Bridging Practical Assessment",
        detail: trade.pmSetuReadinessNote,
      },
      {
        title: "Local Government & Tata-Partnered ITI Feeds",
        detail: `Active talent sourcing across ${loc.nearestItis.join(", ")} combined with NAPS apprentice-to-regular retention tracks.`,
      },
      {
        title: "Multi-Site Career & Attrition Control",
        detail: "Timely 7th-of-month DBT wage credits, statutory social security, and technical supervisor mentoring keep shift attrition low.",
      },
    ],
  };

  const proofSnapshot = {
    badge: `${loc.phaseLabel} — Verified Command Coverage`,
    headline: `Mobilization Readiness Across ${primaryZone} & ${loc.cityDisplay}`,
    narrative: `ACS coordinates shift mobilization across ${loc.industrialZones.join(", ")} directly through ${loc.commandHq}. With an ISO 9001:2015 audited statutory engine, 24×7 escalation desk, and pre-vetted NCVT/SCVT talent pools, plant heads eliminate multi-vendor fragmentation across electrical, HVAC, mechanical maintenance, and utility operations.`,
    stats: [
      { label: "Standard Mobilization SLA", value: `${loc.deploymentSlaHours} Hours` },
      { label: "Statutory Compliance Score", value: "100% EPF/ESIC/CLRA" },
      { label: "Shift Attendance Governance", value: "Biometric + Reliever Pool" },
      { label: "Operations Command Desk", value: loc.commandHq.split(",")[0] },
    ],
  };

  const faqs: ItiFaqItem[] = [
    {
      question: `Are ACS ${trade.name} technicians in ${loc.cityDisplay} NCVT/SCVT verified?`,
      answer: `Yes. Every ${trade.name} deployed in ${loc.cityDisplay} undergoes original NCVT MIS / ${benchmark.itiBoardName} certificate verification, police & Aadhaar KYC background screening, and practical trade evaluation prior to site gate onboarding.`,
    },
    {
      question: `Does ACS handle EPF, ESIC, CLRA and ${loc.state} Minimum Wages compliance?`,
      answer: `Yes. ACS acts as the compliant Principal Employer-of-Record under CLRA rules. All staff receive ${loc.state} notified ${trade.skillTier === "highlySkilled" ? "Highly Skilled" : "Skilled"} minimum wages (₹${wageBreakdown.baseMonthly.toLocaleString("en-IN")}/month base+VDA benchmark) plus 13% EPF, 3.25% ESIC (or WC/GPA above ₹21,000), 8.33% Statutory Bonus, and audited monthly ECR challan packs.`,
    },
    {
      question: `What is the minimum headcount and mobilization timeline in ${primaryZone}?`,
      answer: `B2B contracts typically start from ${trade.minHeadcount} technical personnel (or bundled multi-trade IFM rosters of 10 to 500+ staff). Standard mobilization across ${loc.industrialZones.slice(0, 2).join(" and ")} is ${loc.deploymentSlaHours} hours through ${loc.commandHq}.`,
    },
    {
      question: `How does ACS handle unplanned absenteeism or 24×7 shift replacements?`,
      answer: `ACS includes scheduled relievers in 3×8-hour continuous contracts and maintains an active district standby pool near ${loc.nearestItis[0] || loc.cityDisplay}, guaranteeing replacement within the contract SLA so critical machinery or data center utilities never run short-staffed.`,
    },
    {
      question: `Can we deploy ${trade.name} staff together with PSARA security and housekeeping under one IFM contract?`,
      answer: `Yes. Over 60% of our industrial clients consolidate ${trade.name}, MEP utilities, mechanized housekeeping, and PSARA-licensed security guarding into a single Integrated Facility Management (IFM) SLA with unified supervision and consolidated monthly GST billing.`,
    },
    {
      question: `Are ACS contracts eligible for GeM, PSU, and corporate vendor empanelment?`,
      answer: `Yes. ACS is GeM empanelled, ISO 9001:2015 certified, and holds active CLRA & PSARA registrations. Procurement teams can download or request our complete Vendor Empanelment & Statutory Dossier directly from this page.`,
    },
  ];

  const keywords = [
    `${trade.name} manpower supplier in ${loc.cityDisplay}`,
    `ITI ${trade.shortName} agency ${loc.cityDisplay}`,
    `contract ${trade.name} outsourcing ${loc.state}`,
    `skilled technical manpower provider ${primaryZone}`,
    `NCVT verified ${trade.shortName} staffing ${loc.cityDisplay}`,
    `PM-SETU aligned technical workforce ${loc.state}`,
    `CLRA EPF ESIC compliant factory staffing ${loc.state}`,
    `GeM empanelled technical manpower vendor ${loc.state}`,
    `${trade.targetIndustries[0]} ${trade.shortName} manpower ${loc.cityDisplay}`,
    `24x7 shift technician manpower ${primaryZone}`,
  ];

  return {
    metaTitle,
    metaDescription,
    h1,
    h2s,
    trustStripBullets,
    directAnswerBlock,
    localDemandParagraphs,
    operationalMetrics,
    complianceChecklist,
    deploymentSteps,
    pmSetuReadiness,
    proofSnapshot,
    faqs,
    keywords,
    wageBreakdown,
  };
}

export function buildTradeHubContent(trade: ItiTrade) {
  const nationalBenchmarks = [
    computeItiIndicativeRate("west-bengal", trade.skillTier),
    computeItiIndicativeRate("karnataka", trade.skillTier),
    computeItiIndicativeRate("maharashtra", trade.skillTier),
    computeItiIndicativeRate("delhi", trade.skillTier),
  ];

  const h1 = `${trade.name} Contract Manpower Supply — Pan-India B2B Staffing`;
  const metaTitle = `${trade.name} Manpower Supply India | Compliant – ACS`.slice(0, 60);
  const metaDescription = `Deploy NCVT/SCVT certified ${trade.name} teams across West Bengal, Karnataka, Maharashtra & Pan-India with 100% EPF, ESIC & CLRA compliance. Get a quote.`;

  const faqs: ItiFaqItem[] = [
    {
      question: `Which states does ACS deploy ${trade.name} teams across?`,
      answer: `ACS operates primary operational hubs across West Bengal (Kolkata, Dankuni, Haldia, Durgapur), Karnataka (Peenya, Whitefield, Electronic City, Bidadi, Hoskote), and Maharashtra (Mumbai, Navi Mumbai, Chakan, Pune, Bhiwandi), expanding across Gujarat, Tamil Nadu, Delhi NCR, Telangana, AP, and Tier-2 industrial corridors.`,
    },
    {
      question: `How does ACS verify ${trade.name} trade credentials before plant onboarding?`,
      answer: `Every candidate undergoes NCVT/SCVT certificate validation (${trade.certificationBadge}), Aadhaar KYC & police verification, and hands-on technical screening covering ${trade.equipmentTable.map((e) => e.role).join(", ")}.`,
    },
    {
      question: `What statutory compliance documentation accompanies monthly billing?`,
      answer: `ACS delivers a complete audit pack alongside each invoice: state minimum wage register, bank DBT payout confirmation, UAN-level EPF ECR challan, ESIC payment proof (or WC/GPA policy), LWF receipts, and active CLRA Form XIII registers.`,
    },
    {
      question: `Can ACS support NAPS apprentice deployment alongside regular ITI contract technicians?`,
      answer: `Yes. ACS structures blended NAPS apprenticeship and NCVT contract technician cohorts aligned with PM-SETU industrial readiness standards for high-volume manufacturing plants and OEMs.`,
    },
    {
      question: `What is the standard deployment SLA for bulk ${trade.name} requirements (20 to 200+ staff)?`,
      answer: `Initial mobilization begins within ${trade.deploymentSlaHours} hours in priority corridors (Kolkata/Howrah, Bengaluru KIADB, MMR/Pune MIDC), scaling to full shift strength within 5–10 working days depending on specialized permit screening.`,
    },
  ];

  return {
    h1,
    metaTitle,
    metaDescription,
    nationalBenchmarks,
    faqs,
  };
}
