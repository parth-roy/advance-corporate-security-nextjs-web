// src/lib/data/iti-state-wages.ts
// ============================================================
// ACS — State-Level Skilled & Highly Skilled Statutory Wage Engine (2026-27)
// Pure zero-import module (compatible with Next.js & Node CLI scripts)
// Exact WB, KA, MH, and Delhi NCR values align with wb/ka/mh/ncr-wages.ts
// ============================================================

export interface StateWageBenchmark {
  state: string;
  stateSlug: string;
  authorityName: string;
  effectivePeriod: string;
  zoneLabel: string;
  skilledMonthly: number;
  skilledDaily: number;
  highlySkilledMonthly: number;
  highlySkilledDaily: number;
  epfEmployerRatePct: number;
  esicEmployerRatePct: number;
  bonusRatePct: number;
  gratuityRatePct: number;
  lwfNote: string;
  itiBoardName: string;
  authorityCode: string;
}

const STATE_WAGE_BENCHMARKS: Record<string, StateWageBenchmark> = {
  "west-bengal": {
    state: "West Bengal",
    stateSlug: "west-bengal",
    authorityName: "West Bengal Labour Department (Zone A Metro/Industrial)",
    effectivePeriod: "July 2026 – December 2026",
    zoneLabel: "Zone A (Kolkata, Howrah, Dankuni, Haldia, Durgapur) | Zone B Skilled: ₹11,807/mo",
    skilledMonthly: 12777,
    skilledDaily: 491,
    highlySkilledMonthly: 14054,
    highlySkilledDaily: 541,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "WB LWF ₹15/employee half-yearly (Employer share)",
    itiBoardName: "WBSCT&VE&SD (SCVT West Bengal) + NCVT",
    authorityCode: "WB Minimum Wages (Zone A & B) + WB Shops & Establishments",
  },
  karnataka: {
    state: "Karnataka",
    stateSlug: "karnataka",
    authorityName: "Karnataka Labour Dept — Notification No. KAE 411 LWA 2023",
    effectivePeriod: "April 2026 – March 2027",
    zoneLabel: "Zone 1 Bengaluru (Zone 2 Skilled: ₹26,745/mo | Zone 3 Skilled: ₹24,407/mo)",
    skilledMonthly: 29316,
    skilledDaily: 1128,
    highlySkilledMonthly: 32145,
    highlySkilledDaily: 1236,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "KLWF ₹40/yr employer (WC/GPA 2% covered for gross > ₹21,000)",
    itiBoardName: "Karnataka DGT + Tata Technologies–Partnered Upgraded ITIs",
    authorityCode: "KAE 411 LWA 2023 & KIADB Industrial Compliance",
  },
  maharashtra: {
    state: "Maharashtra",
    stateSlug: "maharashtra",
    authorityName: "Maharashtra Labour Commissioner (Engineering Schedule — Zone I)",
    effectivePeriod: "July 2026 – December 2026",
    zoneLabel: "Engineering Zone I (Zone II Skilled: ₹18,270/mo | Commercial Zone I Skilled: ₹15,766/mo)",
    skilledMonthly: 19240,
    skilledDaily: 740,
    highlySkilledMonthly: 20690,
    highlySkilledDaily: 796,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "MLWF ₹75 half-yearly employer share + Mathadi Act alignment",
    itiBoardName: "DVET Maharashtra & MSBSD (NCVT/SCVT)",
    authorityCode: "MIDC Staffing Norms & Maharashtra Mathadi Compliance",
  },
  delhi: {
    state: "Delhi",
    stateSlug: "delhi",
    authorityName: "Govt of NCT of Delhi — Labour Department",
    effectivePeriod: "April 2026 – September 2026",
    zoneLabel: "Delhi NCT Uniform Urban & Industrial Estates",
    skilledMonthly: 21215,
    skilledDaily: 816,
    highlySkilledMonthly: 23000,
    highlySkilledDaily: 885,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "Delhi LWF ₹2.25/half-year employer + WC/GPA for gross > ₹21,000",
    itiBoardName: "DTTE Delhi (Pusa / Arab Ki Sarai ITIs) + NCVT",
    authorityCode: "Delhi Minimum Wages Act & CLRA Delhi Rules",
  },
  haryana: {
    state: "Haryana",
    stateSlug: "haryana",
    authorityName: "Haryana Labour Department (Gurugram / Manesar / Faridabad)",
    effectivePeriod: "2026 DA Cycle",
    zoneLabel: "Industrial & HSIIDC Zones (Skills A/B)",
    skilledMonthly: 14100,
    skilledDaily: 542,
    highlySkilledMonthly: 15800,
    highlySkilledDaily: 608,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "Haryana LWF (2× Employee share capped per statute)",
    itiBoardName: "SDIT Haryana + NCVT / PM-SETU",
    authorityCode: "Haryana Minimum Wages & HSIIDC Compliance",
  },
  "uttar-pradesh": {
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    authorityName: "UP Labour Commissioner (Noida / Greater Noida / Ghaziabad)",
    effectivePeriod: "2026 DA Cycle",
    zoneLabel: "NOIDA / GNIDA Engineering & Electronics Establishments",
    skilledMonthly: 13650,
    skilledDaily: 525,
    highlySkilledMonthly: 15200,
    highlySkilledDaily: 585,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "UP CLRA & Factories Act Payroll Register",
    itiBoardName: "SCVT Uttar Pradesh + NCVT",
    authorityCode: "UP Minimum Wages & NOIDA/UPSIDA Norms",
  },
  gujarat: {
    state: "Gujarat",
    stateSlug: "gujarat",
    authorityName: "Gujarat Labour & Employment Department (Zone I GIDC)",
    effectivePeriod: "2026 DA Revision",
    zoneLabel: "Zone I Municipal/GIDC Belts (Sanand, Hazira, Vadodara, Ankleshwar)",
    skilledMonthly: 13450,
    skilledDaily: 517,
    highlySkilledMonthly: 14900,
    highlySkilledDaily: 573,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "GLWF ₹12 half-yearly + GIDC safety PPE",
    itiBoardName: "DET Gujarat / Kaushalya Skill University + NCVT",
    authorityCode: "Gujarat Minimum Wages & GIDC CLRA Compliance",
  },
  "tamil-nadu": {
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    authorityName: "Tamil Nadu Labour Commissioner (Engineering & IT Establishments)",
    effectivePeriod: "2026 VDA Notification",
    zoneLabel: "Zone A (Chennai, Sriperumbudur, Oragadam, Hosur, Coimbatore)",
    skilledMonthly: 15900,
    skilledDaily: 612,
    highlySkilledMonthly: 17850,
    highlySkilledDaily: 687,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "TN LWF ₹40/yr employer + SIPCOT Gate Compliance",
    itiBoardName: "Tamil Nadu DET + Tata Tech Upgraded Govt ITIs",
    authorityCode: "TN Minimum Wages & SIPCOT/Factories Act",
  },
  telangana: {
    state: "Telangana",
    stateSlug: "telangana",
    authorityName: "Telangana Commissioner of Labour (Zone I Hyderabad/Pharma)",
    effectivePeriod: "2026 CPI Revision",
    zoneLabel: "Hyderabad HITEC City / Patancheru / Pharma City",
    skilledMonthly: 16400,
    skilledDaily: 631,
    highlySkilledMonthly: 18500,
    highlySkilledDaily: 712,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "TS LWF ₹5/yr employer + TGIIC CLRA Pack",
    itiBoardName: "Telangana DET + Advanced Technology Centres (ATC)",
    authorityCode: "Telangana Minimum Wages & TGIIC Compliance",
  },
  "andhra-pradesh": {
    state: "Andhra Pradesh",
    stateSlug: "andhra-pradesh",
    authorityName: "Andhra Pradesh Labour Department (Vizag / Sri City / Tirupati)",
    effectivePeriod: "2026 CPI Cycle",
    zoneLabel: "APIIC & Integrated SEZ Industrial Belts",
    skilledMonthly: 14800,
    skilledDaily: 569,
    highlySkilledMonthly: 16900,
    highlySkilledDaily: 650,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "AP LWF ₹70/yr employer + APIIC SEZ Compliance",
    itiBoardName: "APSSDC / AP Govt ITIs + NCVT",
    authorityCode: "AP Minimum Wages Act & APIIC SEZ Rules",
  },
  rajasthan: {
    state: "Rajasthan",
    stateSlug: "rajasthan",
    authorityName: "Rajasthan Labour Department (Jaipur / Neemrana / Bhiwadi)",
    effectivePeriod: "2026 Notification",
    zoneLabel: "RIICO Industrial & DMIC Corridors",
    skilledMonthly: 12950,
    skilledDaily: 498,
    highlySkilledMonthly: 14500,
    highlySkilledDaily: 558,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "RIICO CLRA Register & EPF/ESIC Digital Challans",
    itiBoardName: "DSDE Rajasthan + NCVT",
    authorityCode: "Rajasthan Minimum Wages & RIICO Compliance",
  },
  odisha: {
    state: "Odisha",
    stateSlug: "odisha",
    authorityName: "Odisha Labour Commissioner (Bhubaneswar / Kalinganagar / Paradip)",
    effectivePeriod: "2026 VDA Cycle",
    zoneLabel: "Steel, Port & IDCO Industrial Belts",
    skilledMonthly: 13390,
    skilledDaily: 515,
    highlySkilledMonthly: 15470,
    highlySkilledDaily: 595,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "Odisha LWF ₹20/half-yr + IDCO Steel Gate Safety",
    itiBoardName: "SCTE&VT Odisha + NCVT (World Skill Center)",
    authorityCode: "Odisha Minimum Wages & IDCO Compliance",
  },
  jharkhand: {
    state: "Jharkhand",
    stateSlug: "jharkhand",
    authorityName: "Jharkhand Labour Department (Jamshedpur / Ranchi / Bokaro)",
    effectivePeriod: "2026 VDA Cycle",
    zoneLabel: "Category A (AIADA/JIADA & Municipal Industrial Belts)",
    skilledMonthly: 13100,
    skilledDaily: 504,
    highlySkilledMonthly: 15100,
    highlySkilledDaily: 581,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "AIADA/BIADA CLRA Site License + ESIC",
    itiBoardName: "Jharkhand DET + NTTF/NCVT",
    authorityCode: "Jharkhand Minimum Wages & AIADA Norms",
  },
  "madhya-pradesh": {
    state: "Madhya Pradesh",
    stateSlug: "madhya-pradesh",
    authorityName: "Madhya Pradesh Labour Commissioner (Indore / Pithampur / Bhopal)",
    effectivePeriod: "2026 DA Cycle",
    zoneLabel: "MPIDC Industrial & SEZ Areas",
    skilledMonthly: 14100,
    skilledDaily: 542,
    highlySkilledMonthly: 15800,
    highlySkilledDaily: 608,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "MP LWF ₹30 half-yearly + MPIDC Safety Pack",
    itiBoardName: "MPDTET + NCVT",
    authorityCode: "MP Minimum Wages & MPIDC SEZ Compliance",
  },
  punjab: {
    state: "Punjab",
    stateSlug: "punjab",
    authorityName: "Punjab Labour Department (Ludhiana / Mohali)",
    effectivePeriod: "2026 CPI Revision",
    zoneLabel: "PSIEC Industrial & IT City Belts",
    skilledMonthly: 13200,
    skilledDaily: 508,
    highlySkilledMonthly: 14800,
    highlySkilledDaily: 569,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "Punjab LWF ₹20/mo employer share",
    itiBoardName: "DTE&IT Punjab + NCVT",
    authorityCode: "Punjab Minimum Wages & PSIEC Norms",
  },
  "himachal-pradesh": {
    state: "Himachal Pradesh",
    stateSlug: "himachal-pradesh",
    authorityName: "HP Labour Department (Baddi / Barotiwala / Nalagarh)",
    effectivePeriod: "2026 Notification",
    zoneLabel: "BBNDA Pharma & Packaging Industrial Zone",
    skilledMonthly: 13650,
    skilledDaily: 525,
    highlySkilledMonthly: 15100,
    highlySkilledDaily: 581,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "BBNDA Cleanroom GMP & HP CLRA Pack",
    itiBoardName: "HP TechEdu (Takniki Shiksha Board) + NCVT",
    authorityCode: "HP Minimum Wages & Pharma Cleanroom SOP",
  },
  kerala: {
    state: "Kerala",
    stateSlug: "kerala",
    authorityName: "Kerala Labour Commissioner (Kochi / Thiruvananthapuram)",
    effectivePeriod: "2026 DA Cycle",
    zoneLabel: "KINFRA, Infopark & Cochin Port Industrial Corridors",
    skilledMonthly: 19200,
    skilledDaily: 738,
    highlySkilledMonthly: 21400,
    highlySkilledDaily: 823,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "Kerala LWF ₹50 half-yearly + WC/GPA > ₹21k",
    itiBoardName: "Kerala DET + NCVT / ASAP Kerala",
    authorityCode: "Kerala Minimum Wages & KINFRA SEZ Compliance",
  },
  assam: {
    state: "Assam",
    stateSlug: "assam",
    authorityName: "Assam Labour Commissioner (Guwahati / Amingaon)",
    effectivePeriod: "2026 Notification",
    zoneLabel: "EPIP Amingaon, Changasari & North-East Hub",
    skilledMonthly: 12100,
    skilledDaily: 465,
    highlySkilledMonthly: 13650,
    highlySkilledDaily: 525,
    epfEmployerRatePct: 13.0,
    esicEmployerRatePct: 3.25,
    bonusRatePct: 8.33,
    gratuityRatePct: 4.81,
    lwfNote: "Assam CLRA + EPF/ESIC 100% Pass-Through",
    itiBoardName: "DECT Assam + NCVT / SCVT",
    authorityCode: "Assam Minimum Wages & AIDC Norms",
  },
};

const DEFAULT_WAGE_BENCHMARK = STATE_WAGE_BENCHMARKS["west-bengal"];

export function getItiStateWageBenchmark(stateSlug: string): StateWageBenchmark {
  return STATE_WAGE_BENCHMARKS[stateSlug.toLowerCase().trim()] || DEFAULT_WAGE_BENCHMARK;
}

export function getAllItiWageBenchmarks(): StateWageBenchmark[] {
  return Object.values(STATE_WAGE_BENCHMARKS);
}

export function computeItiIndicativeRate(
  stateSlug: string,
  skillTier: "skilled" | "highlySkilled"
): {
  benchmark: StateWageBenchmark;
  baseMonthly: number;
  dailyRate: number;
  epfMonthly: number;
  esicOrWcMonthly: number;
  bonusMonthly: number;
  gratuityMonthly: number;
  statutorySubtotal: number;
  usesWcFallback: boolean;
} {
  const benchmark = getItiStateWageBenchmark(stateSlug);
  const baseMonthly =
    skillTier === "highlySkilled" ? benchmark.highlySkilledMonthly : benchmark.skilledMonthly;
  const dailyRate =
    skillTier === "highlySkilled" ? benchmark.highlySkilledDaily : benchmark.skilledDaily;
  const epfMonthly = Math.round(baseMonthly * (benchmark.epfEmployerRatePct / 100));
  const usesWcFallback = baseMonthly > 21000;
  const esicOrWcMonthly = Math.round(baseMonthly * (usesWcFallback ? 0.02 : 0.0325));
  const bonusMonthly = Math.round(baseMonthly * (benchmark.bonusRatePct / 100));
  const gratuityMonthly = Math.round(baseMonthly * (benchmark.gratuityRatePct / 100));
  const statutorySubtotal =
    baseMonthly + epfMonthly + esicOrWcMonthly + bonusMonthly + gratuityMonthly;

  return {
    benchmark,
    baseMonthly,
    dailyRate,
    epfMonthly,
    esicOrWcMonthly,
    bonusMonthly,
    gratuityMonthly,
    statutorySubtotal,
    usesWcFallback,
  };
}
