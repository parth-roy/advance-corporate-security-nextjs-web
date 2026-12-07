// ============================================================
// ACS — Location × Service Dynamic FAQ Engine
// Drives FAQPage JSON-LD on all 12,500+ PSEO pages
// Keywords from SEO Research Report integrated
// ============================================================

import { WB_EXTRA_LOCAL_ZONES } from "./data/wb-local-zones";
import { MH_EXTRA_LOCAL_ZONES } from "./data/mh-local-zones";
import { KA_EXTRA_LOCAL_ZONES } from "./data/ka-local-zones";
import { WB_WAGES_ZONE_A, WB_WAGES_ZONE_B, WB_CURRENT_PERIOD } from "./wb-wages";
import { MH_WAGES_ZONE_I, MH_WAGES_ENG_ZONE_I, MH_CURRENT_PERIOD } from "./mh-wages";
import { KA_WAGES_ZONE_1, KA_CURRENT_PERIOD } from "./ka-wages";

export interface FAQ {
  question: string;
  answer: string;
}

export interface FaqContext {
  cityName: string;
  stateName: string;
  serviceSlug: string;
  serviceName: string;
  serviceShortName: string;
  schemaType: string;
}

export function generateServiceCityFaqs(ctx: FaqContext): FAQ[] {
  const { cityName, stateName, serviceName, serviceShortName, serviceSlug } = ctx;
  const isSecurityService = ctx.schemaType === 'SecurityService';
  const isFacility = [
    'housekeeping',
    'janitorial',
    'pest-control',
    'facade-cleaning',
    'mep-maintenance',
    'industrial-electrician-contractors',
    'commercial-plumbing-contractors',
    'hvac-ac-maintenance-staffing',
    'office-support-peon-pantry-staff',
  ].includes(serviceSlug);
  const isManpower = [
    'manpower-outsourcing',
    'placement-services',
    'payroll-management',
    'warehouse-manpower-supply',
    'industrial-factory-workers',
    'loading-unloading-labour',
    'carpentry-painting-civil-labour',
    'commercial-shifting-relocation-labour',
  ].includes(serviceSlug);

  const baseFaqs: FAQ[] = [
    // FAQ 1 — PSARA / Licensing (Security) OR ISO (Facility/Manpower)
    isSecurityService ? {
      question: `Are Advance Corporate Security's security guards in ${cityName} PSARA licensed?`,
      answer: `Yes. All ACS security personnel deployed in ${cityName}, ${stateName} strictly adhere to PSARA guidelines. Guards are background-verified, police-cleared, and trained per Ministry of Home Affairs standards. ACS holds state PSARA Form-V licenses in core operational jurisdictions (West Bengal, Delhi NCR, Jharkhand) and deploys nationwide under compliant partner frameworks.`
    } : {
      question: `Is Advance Corporate Security ISO 9001:2015 certified for ${serviceName} in ${cityName}?`,
      answer: `Yes. ACS is ISO 9001:2015 certified, ensuring that all ${serviceName} delivered in ${cityName}, ${stateName} meet internationally recognized quality management standards. Our service delivery follows documented SOPs with regular internal audits, ensuring consistent quality for every client.`
    },
    // FAQ 2 — Deployment speed
    {
      question: `How quickly can ACS deploy ${serviceShortName} personnel in ${cityName}?`,
      answer: `ACS can typically mobilize trained ${serviceShortName} staff in ${cityName} within 24–72 hours for standard contracts. For urgent requirements or critical infrastructure in ${stateName}, emergency deployment can often be arranged within 12–24 hours through our 24x7 control room operations. Contact us to discuss your specific timeline.`
    },
    // FAQ 3 — Cost / Pricing
    {
      question: `What is the cost of ${serviceName} in ${cityName}?`,
      answer: `The cost of ${serviceName} in ${cityName} depends on the number of personnel required, shift timings (day/night/24x7), site complexity, and contract duration. ACS provides transparent, all-inclusive monthly quotations covering staff salaries, PF, ESIC, uniform, and equipment costs. Contact us for a free site assessment and customized quotation.`
    },
    // FAQ 4 — Statutory compliance
    {
      question: `Does ACS handle PF, ESIC, and Minimum Wage compliance for staff in ${cityName}?`,
      answer: `Absolutely. ACS fully manages all statutory compliances including Provident Fund (PF), Employee State Insurance (ESIC), Professional Tax, Bonus Act, and ${stateName} state minimum wage regulations for all staff deployed in ${cityName}. ACS assumes complete employer-of-record responsibility with 100% statutory adherence and documented contractual indemnification.`
    },
    // FAQ 5 — Service-specific / industries
    {
      question: `Which industries does ACS serve with ${serviceName} in ${cityName}?`,
      answer: `ACS provides ${serviceName} in ${cityName} to a wide range of sectors including corporate offices, IT parks, hospitals, banks, government establishments, educational institutions, manufacturing plants, warehouses, shopping malls, hotels, and residential complexes across ${stateName}. We serve both public sector and private enterprise clients.`
    },
  ];

  // Suppress unused variable warnings for isFacility (used implicitly via serviceSlug checks)
  void isFacility;

  // Add service-specific FAQ 6
  if (isSecurityService && serviceSlug === 'security-guard') {
    baseFaqs.push({
      question: `Can ACS provide armed security guards for industrial sites near ${cityName}?`,
      answer: `Yes. ACS provides PSARA-licensed armed security guards specifically trained for industrial environments, banks, and high-value asset protection in and around ${cityName}. Our armed guard teams include ex-servicemen with licensed firearms training and hazmat awareness for plant environments.`
    });
  } else if (serviceSlug === 'housekeeping') {
    baseFaqs.push({
      question: `How quickly can ACS deploy housekeeping staff for a new corporate office in ${cityName}?`,
      answer: `ACS can deploy trained, uniformed corporate housekeeping staff in ${cityName} within 48–72 hours for standard office setups. For large corporate campuses or hospitals in ${stateName}, we conduct a pre-deployment site survey to create a customized cleaning schedule and staffing plan at no extra cost.`
    });
  } else if (serviceSlug === 'loading-unloading-labour' || serviceSlug === 'warehouse-manpower-supply') {
    baseFaqs.push({
      question: `Can ACS supply bulk hamali, loading-unloading labour, and warehouse packers in ${cityName}?`,
      answer: `Yes. ACS supplies bulk contract gangs (10 to 300+ workers per shift) for container stuffing/destuffing, truck loading/unloading, pallet jack movement, godown stacking, and e-commerce sortation across ${cityName}, ${stateName}. Every worker is covered under ESIC (3.25%), EPF (13%), safety PPE, and shift attendance logs.`
    });
  } else if (serviceSlug === 'industrial-electrician-contractors') {
    baseFaqs.push({
      question: `Do your industrial electricians in ${cityName} hold valid wireman permits for HT/LT panels and DG sets?`,
      answer: `Yes. All ACS industrial electricians and DG operators deployed in ${cityName} possess valid ITI trade certificates and West Bengal/state Wireman Licensing Board permits for 415V/11kV HT/LT panels, AMF/DG changeover maintenance, capacitor banks, and factory shift troubleshooting.`
    });
  } else if (serviceSlug === 'commercial-plumbing-contractors') {
    baseFaqs.push({
      question: `Can ACS provide licensed industrial plumbers and STP/WTP operators in ${cityName}?`,
      answer: `Yes. ACS deploys experienced pipeline fitters, commercial maintenance plumbers, STP/WTP/ETP plant operators, and fire-hydrant piping technicians for factories, warehouses, hospitals, and corporate campuses in ${cityName}, ${stateName}.`
    });
  } else if (serviceSlug === 'hvac-ac-maintenance-staffing') {
    baseFaqs.push({
      question: `Does ACS staff HVAC chiller technicians and cold storage refrigeration mechanics in ${cityName}?`,
      answer: `Yes. We provide on-site residential shift HVAC technicians, VRF/VRV AC mechanics, AHU duct cleaners, and industrial refrigeration mechanics for cold storages, pharma depots, hospitals, and commercial towers across ${cityName}.`
    });
  } else if (serviceSlug === 'industrial-factory-workers') {
    baseFaqs.push({
      question: `What karkhana and factory worker categories does ACS deploy in ${cityName}?`,
      answer: `In ${cityName}, ACS supplies general karkhana helpers, production line feeders, packaging machine operators, ITI welders (ARC/MIG/TIG), fabricators, CNC/lathe helpers, and quality sorting staff under CLRA third-party payroll with zero principal-employer legal risk.`
    });
  } else if (serviceSlug === 'carpentry-painting-civil-labour') {
    baseFaqs.push({
      question: `Can we hire industrial crate carpenters, epoxy floor crew, and civil maintenance labour in ${cityName}?`,
      answer: `Yes. ACS provides export wooden-crate packing carpenters, modular office furniture repair carpenters, industrial shed painters, epoxy warehouse floor coating crews, and masonry civil repair teams in ${cityName} on AMC or project contracts.`
    });
  } else if (serviceSlug === 'office-support-peon-pantry-staff') {
    baseFaqs.push({
      question: `Are ACS office boys, peons, and pantry staff in ${cityName} police-verified and uniformed?`,
      answer: `Yes. Every office boy, dak runner, pantry attendant, and reception support staff deployed in ${cityName} undergoes strict antecedent verification, hygiene orientation, and uniform onboarding under monthly PF/ESIC payroll.`
    });
  } else if (serviceSlug === 'commercial-shifting-relocation-labour') {
    baseFaqs.push({
      question: `Does ACS handle corporate office shifting and factory machinery rigging in ${cityName}?`,
      answer: `Yes. ACS deploys trained relocation gangs, IT workstation packers, pallet-rack dismantling crews, and heavy machinery rigging helpers for weekend commercial office moves and plant relocations across ${cityName} and neighbouring hubs.`
    });
  } else if (isManpower) {
    baseFaqs.push({
      question: `What is the minimum wage for contract labour in ${stateName}?`,
      answer: `ACS strictly follows the current ${stateName} state minimum wage notification for all contract labour deployed in ${cityName}. We maintain complete wage registers, attendance records, and statutory deposit receipts as mandated by the Minimum Wages Act, 1948 — giving you complete audit-ready documentation.`
    });
  }

  if (stateName === 'West Bengal') {
    baseFaqs.push({
      question: `What are the ${WB_CURRENT_PERIOD} West Bengal Minimum Wages (Zone A vs Zone B) applicable in ${cityName}?`,
      answer: `Under the West Bengal Labour Commissioner Gazette (${WB_CURRENT_PERIOD}), Zone A municipal/industrial rates are ₹${WB_WAGES_ZONE_A.unskilled.monthly.toLocaleString('en-IN')}/mo (Unskilled), ₹${WB_WAGES_ZONE_A.semiSkilled.monthly.toLocaleString('en-IN')}/mo (Semi-Skilled), ₹${WB_WAGES_ZONE_A.skilled.monthly.toLocaleString('en-IN')}/mo (Skilled), and ₹${WB_WAGES_ZONE_A.highlySkilled.monthly.toLocaleString('en-IN')}/mo (Highly Skilled). Zone B non-municipal Gram Panchayat industrial pockets follow ₹${WB_WAGES_ZONE_B.unskilled.monthly.toLocaleString('en-IN')}/mo to ₹${WB_WAGES_ZONE_B.highlySkilled.monthly.toLocaleString('en-IN')}/mo, revised every January and July alongside 13.00% EPF, 3.25% ESIC, 8.33% Bonus, and WB LWF (₹3/₹30).`
    });
  } else if (stateName === 'Maharashtra') {
    baseFaqs.push({
      question: `What are the ${MH_CURRENT_PERIOD} Maharashtra Minimum Wages (Zone I / II / III) applicable in ${cityName}?`,
      answer: `Under the Maharashtra Labour Commissionerate notification (${MH_CURRENT_PERIOD}), Shops & Commercial rates in Zone I (including Pune, Mumbai, Thane, Chakan) are ₹${MH_WAGES_ZONE_I.unskilled.monthly.toLocaleString('en-IN')}/mo (Unskilled) to ₹${MH_WAGES_ZONE_I.skilled.monthly.toLocaleString('en-IN')}/mo (Skilled), incorporating ₹4,134/mo VDA. Engineering Industry rates are ₹${MH_WAGES_ENG_ZONE_I.unskilled.monthly.toLocaleString('en-IN')}/mo to ₹${MH_WAGES_ENG_ZONE_I.skilled.monthly.toLocaleString('en-IN')}/mo, with ₹2,790/mo VDA. All deployments incorporate 13.00% EPF, 3.25% ESIC, 8.33% statutory bonus, 4.81% gratuity, and MLWF (₹25 employee / ₹75 employer).`
    });
    baseFaqs.push({
      question: `How does ACS handle Mathadi Act compliance for warehouse and loading operations in ${cityName}?`,
      answer: `In ${cityName} and surrounding MIDC belts (such as Chakan, Bhiwandi, and Taloja), ACS supplies mechanized warehouse and cargo-handling teams (operating forklifts, reach trucks, and electric pallet trucks). Under Section 5 and Section 22 of the Maharashtra Mathadi, Hamal and Other Manual Workers Act, 1969, mechanized captive handling is legally exempt from manual headloader toli jurisdictions, guaranteeing smooth, dispute-free 24×7 loading operations.`
    });
  } else if (stateName === 'Karnataka') {
    baseFaqs.push({
      question: `What are the ${KA_CURRENT_PERIOD} Karnataka Minimum Wages under Consolidated Notification KAE 411 LWA 2023 in ${cityName}?`,
      answer: `Under Karnataka's unified Gazette Notification No. KAE 411 LWA 2023 (${KA_CURRENT_PERIOD}), Zone 1 (Greater Bengaluru Authority / BBMP) wages are ₹${KA_WAGES_ZONE_1.unskilled.monthly.toLocaleString('en-IN')}/mo (Unskilled), ₹${KA_WAGES_ZONE_1.semiSkilled.monthly.toLocaleString('en-IN')}/mo (Semi-Skilled), and ₹${KA_WAGES_ZONE_1.skilled.monthly.toLocaleString('en-IN')}/mo (Skilled), incorporating ₹1,030.80/mo VDA. All deployments include 13.00% EPF, 3.25% ESIC (or 2.0% Workmen's Compensation & GPA for salaries > ₹21,000), 8.33% Bonus, 4.81% Gratuity, and Karnataka Labour Welfare Fund (KLWF ₹50/₹100).`
    });
    baseFaqs.push({
      question: `How does ACS mitigate union and labor supply disruptions in industrial clusters like Peenya, Bidadi, or Narasapura near ${cityName}?`,
      answer: `ACS operates dedicated regional hiring centers and biometric deployment control across Karnataka industrial hubs. We maintain compliant third-party CLRA payroll, liaison with KIADB single-window cells, and adhere to Peenya Industrial Association (PIA) vendor standards, providing guaranteed attendance and non-unionized shift continuity.`
    });
  }

  return baseFaqs;
}

export function generateCityHubFaqs(cityName: string, stateName: string): FAQ[] {
  const isDirectPsaraState = ["West Bengal", "Delhi", "Jharkhand"].includes(stateName);

  return [
    {
      question: `What services does Advance Corporate Security provide in ${cityName}?`,
      answer: `In ${cityName}, ACS provides an end-to-end suite of B2B workforce solutions: PSARA-compliant Security Guard Services (armed sentries, corporate security, industrial gatekeepers, lady guards), Integrated Facility Management (deep corporate housekeeping, janitorial sanitation, MEP electrical/plumbing maintenance, pest eradication, facade cleaning), Manpower Outsourcing & Contract Staffing, and Payroll & Statutory Compliance Management. Every deployment is managed under ISO 9001:2015 certified standard operating procedures with dedicated field supervisory rounds.`
    },
    {
      question: `How does ACS maintain PSARA compliance and security licensing in ${stateName}?`,
      answer: isDirectPsaraState
        ? `In ${stateName}, ACS holds direct Form-V PSARA licenses granted by the State Controlling Authority under the Private Security Agencies (Regulation) Act, 2005. All security guards deployed in ${cityName} undergo mandatory antecedent verification, police clearance, and 160 hours of training in physical defense, gatepass management, and emergency response per MHA Model Rules.`
        : `Across ${stateName}, ACS delivers enterprise security solutions under a fully compliant regulatory framework, partnering with empanelled, state-licensed PSARA agencies and operating direct facility management and contract staffing under the Contract Labour (R&A) Act, 1970. All deployed personnel carry comprehensive police verification and ISO 9001:2015 quality assurance.`
    },
    {
      question: `What are the minimum wage, EPF, and ESIC statutory requirements for security & facility staff in ${cityName}, ${stateName}?`,
      answer: `All staff deployed by ACS in ${cityName} are billed with 100% adherence to the statutory wage notifications of ${stateName} (or Central Sphere rates for PSUs, mines, banking, and defence establishments). Quotations incorporate statutory employer contributions: EPF at 13.00% (12% EPF + 0.5% EDLI + 0.5% Admin), ESIC at 3.25% for gross monthly wages up to ₹21,000, statutory bonus accrual at 8.33% under the Payment of Bonus Act, 1965, Gratuity at 4.81%, and State Labour Welfare Fund (LWF) contributions. Clients receive monthly verifiable ECR challans and TRRN bank receipts.`
    },
    {
      question: `What is ACS's deployment SLA and emergency supervisory response time in ${cityName}?`,
      answer: `ACS operates a standard 24–48 hour deployment SLA for full guard detachments and facility teams in ${cityName}. For critical industrial incidents or unexpected requirements, our Rapid Deployment Squads can mobilize within 12–24 hours. Regional Field Security Officers conduct routine day/night surprise inspections and maintain a 30–60 minute physical response time in the event of an on-site security escalation. A dedicated 10–15% reliever pool ensures zero vacant guard posts.`
    },
    {
      question: `How does ACS conduct site risk assessments and enforce security SOPs in ${cityName}?`,
      answer: `Prior to deployment in ${cityName}, ACS operational managers conduct an on-site physical security audit evaluating perimeter boundaries, entry/exit choke points, lighting, and vehicular flows. Deployments follow four strict standard operating procedures: (1) Biometric & digital visitor management (VMS) with ID capture, (2) Dual-signoff material gatepass verification for Returnable and Non-Returnable consignments, (3) Timed electronic RFID wand checkpoint patrols every 45 minutes, and (4) Structured emergency escalation protocols with direct liaison to local ${cityName} police and fire stations.`
    },
    {
      question: `Does ACS provide corporate housekeeping, facility management, and MEP maintenance in ${cityName}?`,
      answer: `Yes. In addition to security guarding, ACS manages corporate housekeeping and facility upkeep for corporate offices, healthcare facilities, warehouses, and IT parks across ${cityName}, ${stateName}. Our facility management teams deploy mechanized cleaning equipment (scrubber-driers, high-pressure washers), hospital-grade disinfectants, and skilled technicians for MEP (Mechanical, Electrical, and Plumbing) preventative maintenance.`
    },
    {
      question: `How can commercial enterprises and procurement committees in ${cityName} request an on-site survey and quotation?`,
      answer: `Enterprise procurement officers in ${cityName} can request a comprehensive on-site survey and transparent B2B cost matrix by calling our ${
        stateName.toLowerCase().includes("karnataka")
          ? "Karnataka & Bengaluru direct operations helpline at +91 93314 88999 (or National Command Desk +91 93399 88999)"
          : "24×7 helpdesk at +91 93399 88999 / +91 79801 47044"
      } or emailing advancedcorporatesecurityj@gmail.com. ACS delivers itemized commercial proposals within 24–48 hours, complete with state minimum wage reconciliations, statutory compliance dossiers, and client reference letters.`
    },
  ];
}

export interface StateWageFramework {
  stateName: string;
  sphere: string;
  sphereDescription: string;
  epfRate: string;
  esicRate: string;
  bonusRate: string;
  gratuityRate: string;
  lwfDetails: string;
  wageRevisionFrequency: string;
  complianceAssurance: string;
}

export function getStateWageFramework(stateName: string): StateWageFramework {
  const normState = stateName.toLowerCase().trim();

  let lwfDetails = "Statutory deductions aligned with State Labour Welfare Board rules or exempt where unnotified.";
  if (normState.includes("west bengal")) {
    lwfDetails = "₹3 Employee / ₹30 Employer (Bi-annual June & December remittance to West Bengal Labour Welfare Board).";
  } else if (normState.includes("maharashtra")) {
    lwfDetails = "₹25 Employee / ₹75 Employer (Bi-annual June & December remittance to Maharashtra Labour Welfare Board).";
  } else if (normState.includes("delhi")) {
    lwfDetails = "₹0.75 Employee / ₹2.25 Employer (Bi-annual remittance to Delhi Labour Welfare Board).";
  } else if (normState.includes("haryana")) {
    lwfDetails = "₹25 Employee / ₹50 Employer (Monthly/Bi-annual remittance to Haryana Labour Welfare Board).";
  } else if (normState.includes("gujarat")) {
    lwfDetails = "₹6 Employee / ₹12 Employer (Bi-annual June & December remittance to Gujarat Labour Welfare Board).";
  } else if (normState.includes("karnataka")) {
    lwfDetails = "₹50 Employee / ₹100 Employer (Annual December remittance to Karnataka Labour Welfare Board under KLWF Act).";
  } else if (normState.includes("tamil nadu")) {
    lwfDetails = "₹20 Employee / ₹40 Employer (Annual December remittance to Tamil Nadu Labour Welfare Board).";
  } else if (normState.includes("telangana") || normState.includes("andhra")) {
    lwfDetails = "₹20 Employee / ₹50 Employer (Annual remittance to State Labour Welfare Board).";
  } else if (normState.includes("punjab")) {
    lwfDetails = "₹5 Employee / ₹20 Employer (Monthly remittance to Punjab Labour Welfare Board).";
  } else if (normState.includes("rajasthan") || normState.includes("madhya pradesh")) {
    lwfDetails = "₹10 Employee / ₹30 Employer (Bi-annual remittance to State Labour Welfare Board).";
  } else if (normState.includes("odisha")) {
    lwfDetails = "₹10 Employee / ₹20 Employer (Bi-annual remittance to Odisha Labour Welfare Board).";
  }

  return {
    stateName,
    sphere: `${stateName} State Sphere & Central Sphere Alignment`,
    sphereDescription: `Commercial establishments, corporate offices, IT parks, retail, and private industrial facilities in ${stateName} fall under the ${stateName} State Minimum Wages framework. Establishments operating in Central Sphere domains (such as PSUs, scheduled banks, defence cantonments, railways, mines, and major ports) are strictly aligned with Chief Labour Commissioner (Central) wage revisions. ACS maintains automated billing dockets reconciling both spheres with zero audit liability.`,
    epfRate: "13.00% (12.00% Employer EPF + 0.50% EDLI Insurance + 0.50% Administrative Charges on basic wage ceiling)",
    esicRate: "3.25% (Employer contribution on gross monthly wages ≤ ₹21,000; Employee 0.75%)",
    bonusRate: "8.33% (Statutory floor under Payment of Bonus Act, 1965 / Monthly accrual)",
    gratuityRate: "4.81% (Statutory reserve under Payment of Gratuity Act, 1972 on completed tenure)",
    lwfDetails,
    wageRevisionFrequency: normState.includes("west bengal")
      ? "Bi-annual Cost of Living Allowance (VDA) updates notified by the West Bengal Labour Commissionerate (effective January 1 and July 1 each calendar year for State Sphere; April & October for Central Sphere PSUs)."
      : `Bi-annual Cost of Living Allowance (VDA) updates notified by the ${stateName} Labour Commissionerate (or April and October under Central Sphere notifications).`,
    complianceAssurance: `ACS provides certified TRRN payment receipts for EPFO, ESIC monthly challans, and digitally stamped Form-B Wage Registers by the 15th of each deployment cycle, indemnifying principal employers from joint liability under Section 21 of the CLRA Act.`
  };
}

export interface SecuritySopItem {
  code: string;
  name: string;
  objective: string;
  implementation: string;
}

export interface CityRiskAssessment {
  cityName: string;
  stateName: string;
  tier: number;
  tierLabel: string;
  economicArchetype: string;
  riskRating: 'Moderate' | 'Elevated' | 'High';
  primaryVulnerabilities: string[];
  recommendedSops: SecuritySopItem[];
  mobilizationSla: string;
  supervisoryResponseTime: string;
  relieverPoolBuffer: string;
  controlRoomSupport: string;
}

export function getCityRiskAssessment(cityName: string, stateName: string, tier: number = 2): CityRiskAssessment {
  const normCity = cityName.toLowerCase().trim();

  let tierLabel = `Tier-${tier} Commercial & Industrial Hub`;
  let economicArchetype = "Mixed Industrial, Commercial & Institutional Hub";
  let riskRating: 'Moderate' | 'Elevated' | 'High' = 'Elevated';
  let primaryVulnerabilities: string[] = [];
  let supervisoryResponseTime = "30–45 Minutes Field Officer On-Site";

  if (tier === 1 || ['kolkata', 'mumbai', 'delhi', 'bengaluru', 'hyderabad', 'chennai', 'pune', 'ahmedabad'].includes(normCity)) {
    tierLabel = "Tier-1 Metro / Primary Economic Hub";
    economicArchetype = "Multinational Corporate HQs, IT/ITES Tech Corridors, Banking & Commercial Complexes";
    riskRating = "Elevated";
    primaryVulnerabilities = [
      "High-volume visitor and contractor throughput with impersonation and unauthorized floor-access risks",
      "Corporate IP, digital assets, and sensitive computing equipment pilferage or exfiltration",
      "Multi-tenant vehicle congestion and executive transit bottlenecks during peak operational hours",
      "High-rise commercial fire safety, emergency evacuation bottlenecks, and false-alarm containment"
    ];
    supervisoryResponseTime = "20–30 Minutes Field Inspection Dispatch";
  } else if (['asansol', 'durgapur', 'haldia', 'jamshedpur', 'dhanbad', 'rourkela', 'bokaro'].includes(normCity)) {
    tierLabel = "Tier-2 Heavy Industrial & Metallurgical Corridor";
    economicArchetype = "Integrated Steel Manufacturing, Heavy Engineering, Thermal Power & Mining Support";
    riskRating = "High";
    primaryVulnerabilities = [
      "Expansive factory perimeter intrusions, scrap-metal theft, and night-shift raw material pilferage",
      "Heavy commercial vehicle logistics, weighbridge manipulation, and bulk material inward/outward gate fraud",
      "Industrial labor disputes, union gate picketing, and unscheduled plant shift disruptions",
      "High-temperature production zones, hazmat storage vulnerabilities, and factory act safety enforcement"
    ];
    supervisoryResponseTime = "30–45 Minutes Field Supervisory Dispatch";
  } else if (['dankuni', 'howrah', 'siliguri', 'barrackpore', 'noida', 'gurgaon', 'gurugram', 'ghaziabad', 'faridabad'].includes(normCity)) {
    tierLabel = "Tier-2 Multi-Modal Logistics & Industrial Freight Corridor";
    economicArchetype = "Supply Chain Warehousing, Light Manufacturing, Auto Ancillary & Freight Terminals";
    riskRating = "High";
    primaryVulnerabilities = [
      "Warehouse loading-dock pilferage, carton tampering, and transit consignment shortages",
      "Perimeter fencing vulnerability along national highway corridors and unlit logistics belts",
      "Temporary contract worker turnover without antecedent police clearance or biometric verification",
      "Heavy container traffic congestion, weighbridge verification discrepancies, and fire hazard in dry packaging storage"
    ];
    supervisoryResponseTime = "30–45 Minutes Field Supervisory Dispatch";
  } else if (tier === 2) {
    tierLabel = "Tier-2 Regional Commercial Hub & Manufacturing Center";
    economicArchetype = "State Capital Commercial Belt, MSME Manufacturing, Healthcare & Education Clusters";
    riskRating = "Elevated";
    primaryVulnerabilities = [
      "Commercial premise intrusion, retail/banking footfall management, and cash-in-transit coordination",
      "Perimeter boundary breaches in sprawling educational campuses or healthcare complexes",
      "Unverified casual labor engagement leading to asset loss and lack of statutory record-keeping",
      "Emergency medical or fire escalation delays requiring dedicated on-site first-responder guard units"
    ];
    supervisoryResponseTime = "30–60 Minutes Field Supervisory Dispatch";
  } else {
    tierLabel = "Tier-3 Emerging Industrial & District Resource Hub";
    economicArchetype = "Agro-Processing, Cold Chain Warehousing, District Administration & Regional Distribution";
    riskRating = "Moderate";
    primaryVulnerabilities = [
      "Isolated rural/semi-urban perimeter vulnerability with extended local police response latency",
      "Nighttime theft of agricultural produce, solar assets, generators, and distribution wiring",
      "Absence of formal gate logging and manual entry registers susceptible to record falsification",
      "Seasonal power outages disrupting lighting and CCTV perimeter coverage"
    ];
    supervisoryResponseTime = "45–60 Minutes Field Supervisory Dispatch";
  }

  const recommendedSops: SecuritySopItem[] = [
    {
      code: "SOP-SEC-01",
      name: "Biometric & Digital Visitor Management (VMS)",
      objective: "Eliminate unauthorized pedestrian access and impersonation at perimeter gates.",
      implementation: `Mandatory digital photo capture, government ID scanning, host authorization via OTP/phone confirmation, and time-stamped barcode visitor badges for all external contractors and visitors in ${cityName}.`
    },
    {
      code: "SOP-SEC-02",
      name: "Dual-Signoff Material Gatepass Control",
      objective: "Prevent inventory shrinkage, tool-crib losses, and unauthorized asset egress.",
      implementation: `Strict enforcement of Returnable (RGP) and Non-Returnable (NRGP) gate passes. Every vehicle and consignment undergoes physical seal verification, invoice cross-matching, and digital gate log entry prior to barrier release in ${cityName}.`
    },
    {
      code: "SOP-SEC-03",
      name: "Timed RFID Perimeter Patrol Checks",
      objective: "Ensure 100% active guard surveillance along vulnerable boundaries and blind spots.",
      implementation: `Field guards scan electronic RFID checkpoints at 45-minute intervals throughout night shifts. Patrol data synchronizes to the ACS Central Control Room, triggering immediate supervisory escalation if any checkpoint is skipped.`
    },
    {
      code: "SOP-SEC-04",
      name: "Emergency & Incident Response Protocol",
      objective: "Provide immediate containment and structured multi-tier escalation during site emergencies.",
      implementation: `Deployment of certified First Aid & Fire-Safety trained guards. 24×7 direct line to ACS Quick Reaction Teams (QRT), client security coordinators, and local ${cityName} police, fire, and trauma care facilities.`
    }
  ];

  return {
    cityName,
    stateName,
    tier,
    tierLabel,
    economicArchetype,
    riskRating,
    primaryVulnerabilities,
    recommendedSops,
    mobilizationSla: "24–48 Hours for full guard detachment mobilization",
    supervisoryResponseTime,
    relieverPoolBuffer: "10–15% Dedicated Reliever Reserve ensuring zero post vacancy",
    controlRoomSupport: stateName.toLowerCase().includes("karnataka")
      ? "Karnataka Regional Operations Desk (+91 93314 88999) & 24×7 Control Room (+91 93399 88999)"
      : "24×7 Pan-India Control Room (+91 93399 88999 / +91 79801 47044)"
  };
}

export interface LocalZone {
  name: string;
  type: string;
  distance: string;
}

const KNOWN_CITY_ZONES: Record<string, LocalZone[]> = {
  asansol: [
    { name: 'Asansol-Durgapur Industrial Corridor', type: 'Steel & Heavy Engineering', distance: 'Core Zone' },
    { name: 'IISCO Steel Plant & Burnpur Works', type: 'Steel Manufacturing', distance: '3 km' },
    { name: 'Asansol Station Road Commercial Hub', type: 'Commercial & Banking', distance: 'Central' },
    { name: 'Kulti & Barakar Foundry Belt', type: 'Foundry & Engineering', distance: '8–12 km' },
  ],
  durgapur: [
    { name: 'Durgapur Steel Plant Township', type: 'Steel & Heavy Industry', distance: 'Core Zone' },
    { name: 'ADDA Industrial Estate Phases I–V', type: 'Manufacturing & SME Hub', distance: '2–6 km' },
    { name: 'Durgapur Pharma & Chemicals SEZ', type: 'Pharma & Chemicals', distance: 'City Limits' },
    { name: 'City Centre Durgapur Commercial Belt', type: 'Corporate & Retail Hub', distance: 'Central' },
  ],
  siliguri: [
    { name: 'Sevoke Road Commercial & Trade Hub', type: 'Trade & Commerce', distance: 'Core Zone' },
    { name: 'Bagdogra Industrial Growth Centre', type: 'Logistics & Aviation Zone', distance: '12 km' },
    { name: 'Dabgram-Fulbari Trade Corridor', type: 'Cross-Border Trade & Warehousing', distance: '8 km' },
    { name: 'NJP & Matigara Logistics Hub', type: 'Rail & Road Freight', distance: '4–7 km' },
  ],
  haldia: [
    { name: 'Haldia Petrochemical Complex', type: 'Petrochemicals & Refinery', distance: 'Core Zone' },
    { name: 'Haldia Port Trust Industrial Area', type: 'Port & Shipping Hub', distance: '2 km' },
    { name: 'WBIIDC Haldia Industrial Growth Centre', type: 'MSME & Manufacturing', distance: '3 km' },
    { name: 'Durgachak & Sutahata Chemical Belt', type: 'Chemical & Pharmaceutical', distance: '5–8 km' },
  ],
  kharagpur: [
    { name: 'IIT Kharagpur Technology Precinct', type: 'R&D & Technology Hub', distance: 'Campus Zone' },
    { name: 'Kharagpur Industrial Growth Centre', type: 'Manufacturing & Engineering', distance: '3 km' },
    { name: 'Nimpura & Inda Industrial Area', type: 'Light Manufacturing & Logistics', distance: '2–4 km' },
    { name: 'SH-5 Jhargram Road Logistics Corridor', type: 'Road Freight & Warehousing', distance: '6 km' },
  ],
  barasat: [
    { name: 'Madhyamgram-Barasat NH-12 Commercial Corridor', type: 'Commercial & Logistics', distance: 'Core Zone' },
    { name: 'Barasat Industrial Area', type: 'Light Manufacturing & Packaging', distance: '2 km' },
    { name: 'BNR Industrial Park – Noapara', type: 'Warehousing & Distribution', distance: '4 km' },
    { name: 'Barasat Bus Terminal Commercial Hub', type: 'Retail & Corporate Services', distance: 'Central' },
  ],
  kalyani: [
    { name: 'Kalyani Industrial Growth Centre', type: 'Pharma & Light Manufacturing', distance: 'Core Zone' },
    { name: 'HFC & GNFC Plant Zone', type: 'Fertilizers & Chemicals', distance: '2 km' },
    { name: 'Kalyani University & Institutional Belt', type: 'Educational & Research', distance: '3 km' },
    { name: 'Kalyani Expressway Logistics Link', type: 'Road Freight Corridor', distance: '1 km' },
  ],
  darjeeling: [
    { name: 'Darjeeling Tea Estate Processing Zone', type: 'Agri-Processing & Exports', distance: 'District Wide' },
    { name: 'Darjeeling Town Tourism Commercial Hub', type: 'Hospitality & Retail', distance: 'Core Zone' },
    { name: 'Sukhiapokhri & Kurseong Commercial Belt', type: 'Trade & Commerce', distance: '12–20 km' },
    { name: 'Darjeeling Himalayan Railway Corridor', type: 'Heritage & Logistics', distance: 'Town Zone' },
  ],
  jalpaiguri: [
    { name: 'Jalpaiguri Tea Industry Processing Hub', type: 'Agri-Processing', distance: 'District Wide' },
    { name: 'Jalpaiguri Industrial Area', type: 'MSME & Light Manufacturing', distance: '3 km' },
    { name: 'Maynaguri-Siliguri Freight Corridor', type: 'Logistics & Distribution', distance: '8 km' },
    { name: 'Jalpaiguri Commercial Center', type: 'Banking & Corporate Services', distance: 'Central' },
  ],
  malda: [
    { name: 'Malda Mango Belt Agri-Processing Zone', type: 'Agri-Processing & Cold Storage', distance: 'District Wide' },
    { name: 'English Bazar Commercial Hub', type: 'Retail & Banking', distance: 'Core Zone' },
    { name: 'Malda Industrial Area', type: 'Light Manufacturing', distance: '3 km' },
    { name: 'NH-12 Malda Freight Corridor', type: 'Logistics & Transport', distance: 'Transit Belt' },
  ],
  baharampur: [
    { name: 'Berhampore Industrial Area', type: 'Textile & Light Manufacturing', distance: '2 km' },
    { name: 'Murshidabad Silk Weaving Cluster', type: 'Handloom & Textile', distance: 'District Wide' },
    { name: 'Jiaganj-Azimganj Trade Hub', type: 'Textile & Trade', distance: '5 km' },
    { name: 'Berhampore Commercial Center', type: 'Banking & Commerce', distance: 'Central' },
  ],
  raiganj: [
    { name: 'North Dinajpur Industrial Area', type: 'Agri-Processing & Light Industry', distance: '3 km' },
    { name: 'Raiganj Commercial Hub', type: 'Trade & Banking', distance: 'Central' },
    { name: 'Dalkhola Trade Corridor', type: 'Inter-State Trade & Logistics', distance: '25 km' },
    { name: 'North Dinajpur Foodgrain Belt', type: 'Agriculture & Storage', distance: 'District Wide' },
  ],
  bankura: [
    { name: 'Bankura Industrial Area', type: 'MSME & Light Manufacturing', distance: '2 km' },
    { name: 'Bishnupur Handicraft & Tourism Belt', type: 'Heritage Tourism & Crafts', distance: '22 km' },
    { name: 'Bankura Mining & Minerals Belt', type: 'Mining & Materials', distance: 'District Wide' },
    { name: 'Bankura Commercial Center', type: 'Banking & Corporate', distance: 'Central' },
  ],
  puruliya: [
    { name: 'Purulia Mining & Minerals Zone', type: 'Mining & Minerals', distance: 'District Wide' },
    { name: 'Purulia Power Plant Logistics Zone', type: 'Power Generation Support', distance: '10 km' },
    { name: 'Purulia Industrial Area', type: 'MSME & Manufacturing', distance: '3 km' },
    { name: 'Purulia Commercial Hub', type: 'Retail & Banking', distance: 'Central' },
  ],
  'salt-lake': [
    { name: 'Salt Lake Sector V Software Technology Park', type: 'IT / ITES & Software', distance: 'Primary Hub' },
    { name: 'DLF IT Park Salt Lake', type: 'Corporate IT Towers', distance: 'Within Sector' },
    { name: 'Bengal Intelligent Park', type: 'Technology & Startups', distance: 'Sector I' },
    { name: 'Ecospace Business Park', type: 'MNC & Corporate Offices', distance: 'Action Area II' },
  ],
  'new-town': [
    { name: 'New Town Action Area I–III Business Zone', type: 'Corporate & Financial Hub', distance: 'Core Zone' },
    { name: 'Ecospace & Unitech Infospace Park', type: 'IT & BPO Hub', distance: '2 km' },
    { name: 'Newtown Kolkata Development Authority Zone', type: 'Smart City Infrastructure', distance: 'City Wide' },
    { name: 'Rajarhat New Town Tech Corridor', type: 'IT & Startups', distance: 'Action Area II' },
  ],
  dankuni: [
    { name: 'Dankuni Multi-Modal Freight Terminal', type: 'Rail-Road Freight Hub', distance: 'Core Zone' },
    { name: 'Dankuni Industrial Area', type: 'Manufacturing & Logistics', distance: '1 km' },
    { name: 'NH-19 Dankuni Logistics Corridor', type: 'National Highway Freight', distance: 'Transit Belt' },
    { name: 'Konnagar-Hindmotor Industrial Link', type: 'Industrial Corridor', distance: '3–6 km' },
  ],
  serampore: [
    { name: 'Serampore Textile Mills Heritage Belt', type: 'Textile & Manufacturing', distance: 'Core Zone' },
    { name: 'Serampore-Rishra Industrial Corridor', type: 'Engineering & Light Industry', distance: '2 km' },
    { name: 'Uttarpara-Konnagar Riverside Zone', type: 'Corporate & Light Industry', distance: '4 km' },
    { name: 'GT Road Serampore Commercial Hub', type: 'Retail & Banking', distance: 'Central' },
  ],
  uluberia: [
    { name: 'Uluberia Industrial Growth Centre', type: 'Heavy Industry & Food Processing', distance: 'Core Zone' },
    { name: 'Bagnan Rubber Industry Cluster', type: 'Rubber & Chemical Processing', distance: '8 km' },
    { name: 'Uluberia NH-16 Logistics Corridor', type: 'National Highway Freight', distance: 'Transit Belt' },
    { name: 'Shyampur-Uluberia Riverside Belt', type: 'Agri-Processing & Warehousing', distance: '5 km' },
  ],
  bisnupur: [
    { name: 'Bishnupur Terracotta Handicraft Cluster', type: 'Handcraft & Tourism', distance: 'City Wide' },
    { name: 'Bankura-Bishnupur Mining Belt', type: 'Mining & Mineral Resources', distance: '15 km' },
    { name: 'Bishnupur Heritage Tourism Zone', type: 'Tourism & Hospitality', distance: 'Core Zone' },
    { name: 'South Bengal NH-14 Trade Corridor', type: 'Trade & Logistics', distance: 'Transit Belt' },
  ],
  bishnupur: [
    { name: 'Bishnupur Terracotta Handicraft Cluster', type: 'Handcraft & Tourism', distance: 'City Wide' },
    { name: 'Bankura-Bishnupur Mining Belt', type: 'Mining & Mineral Resources', distance: '15 km' },
    { name: 'Bishnupur Heritage Tourism Zone', type: 'Tourism & Hospitality', distance: 'Core Zone' },
    { name: 'South Bengal NH-14 Trade Corridor', type: 'Trade & Logistics', distance: 'Transit Belt' },
  ],
  bolpur: [
    { name: 'Bolpur-Santiniketan University Town Zone', type: 'Educational & Cultural', distance: 'Core Zone' },
    { name: 'Birbhum Tourism Corridor', type: 'Heritage Tourism', distance: '3 km' },
    { name: 'Bolpur Industrial Area', type: 'Light Manufacturing', distance: '2 km' },
    { name: 'Birbhum Rampurhat Trade Corridor', type: 'Trade & Commerce', distance: '30 km' },
  ],
  rampurhat: [
    { name: 'Rampurhat Industrial Area', type: 'Light Manufacturing & Agri-Processing', distance: '2 km' },
    { name: 'Birbhum Power Transmission Corridor', type: 'Power Infrastructure', distance: 'District Wide' },
    { name: 'Rampurhat Commercial Hub', type: 'Trade & Banking', distance: 'Central' },
    { name: 'Suri-Rampurhat NH-60 Corridor', type: 'Road Freight & Logistics', distance: 'Transit Belt' },
  ],
  suri: [
    { name: 'Suri Birbhum Industrial Area', type: 'MSME & Light Manufacturing', distance: '2 km' },
    { name: 'Birbhum Coal Belt Zone', type: 'Mining & Energy Resources', distance: 'District Wide' },
    { name: 'Suri Commercial Center', type: 'Retail & Banking', distance: 'Central' },
    { name: 'Dubrajpur Road Ceramics Cluster', type: 'Ceramics & Minerals', distance: '20 km' },
  ],
  jhargram: [
    { name: 'Jhargram Industrial Growth Centre', type: 'Manufacturing & Agri-Processing', distance: '3 km' },
    { name: 'Jhargram Forest-Based Industries Zone', type: 'Wood Processing & Agro', distance: 'District Wide' },
    { name: 'Jhargram Tourism & Eco Belt', type: 'Ecotourism & Hospitality', distance: 'Core Zone' },
    { name: 'Jhargram-Kharagpur NH-49 Corridor', type: 'Logistics & Freight', distance: 'Transit Belt' },
  ],
  alipurduar: [
    { name: 'Alipurduar Tea & Forest Industry Hub', type: 'Agri-Processing & Tea', distance: 'District Wide' },
    { name: 'Alipurduar North Bengal Trade Hub', type: 'Cross-Border Trade', distance: 'Core Zone' },
    { name: 'Hasimara Bhutan Trade Corridor', type: 'International Trade & Logistics', distance: '18 km' },
    { name: 'Cooch Behar-Alipurduar NH-31C Corridor', type: 'Road Freight', distance: 'Transit Belt' },
  ],
  'cooch-behar': [
    { name: 'Cooch Behar Industrial Area', type: 'Agri-Processing & MSME', distance: '2 km' },
    { name: 'Cooch Behar-Dhubri Trade Corridor', type: 'Cross-Border Trade', distance: '12 km' },
    { name: 'Cooch Behar Historical Commercial Hub', type: 'Retail & Banking', distance: 'Central' },
    { name: 'North Bengal Agri-Processing Zone', type: 'Food Processing & Cold Chain', distance: 'District Wide' },
  ],
  balurghat: [
    { name: 'Balurghat Industrial Area', type: 'Agri-Processing & Light Industry', distance: '2 km' },
    { name: 'Dakshin Dinajpur Foodgrain Hub', type: 'Foodgrain & Storage', distance: 'District Wide' },
    { name: 'Balurghat-Hili Border Trade Zone', type: 'India-Bangladesh Trade', distance: '30 km' },
    { name: 'Balurghat Commercial Center', type: 'Retail & Commerce', distance: 'Central' },
  ],
  barrackpur: [
    { name: 'Barrackpur Cantonment Defence Zone', type: 'Defence & Administrative', distance: 'Within Sector' },
    { name: 'BT Road Industrial Corridor', type: 'Industrial Corridor', distance: '1–3 km' },
    { name: 'Titagarh Wagons Manufacturing Plant', type: 'Heavy Engineering & Rail', distance: '3 km' },
    { name: 'Kalyani Expressway Logistics Zone', type: 'Logistics & Distribution', distance: '4 km' },
  ],
  raniganj: [
    { name: 'Raniganj Coalfield Mining Zone', type: 'Coal Mining & Energy', distance: 'City Wide' },
    { name: 'Raniganj-Durgapur Industrial Corridor', type: 'Heavy Industry & Steel', distance: '8 km' },
    { name: 'BCCL & ECL Mining Operations', type: 'Coal India Subsidiary Ops', distance: 'District Wide' },
    { name: 'Raniganj Commercial Hub', type: 'Trade & Commerce', distance: 'Central' },
  ],
  kulti: [
    { name: 'Kulti IISCO Foundry Zone', type: 'Steel Foundry & Heavy Engineering', distance: 'Core Zone' },
    { name: 'Barakar River Industrial Belt', type: 'Manufacturing & Processing', distance: '2 km' },
    { name: 'Kulti-Asansol Industrial Link', type: 'Heavy Industry Corridor', distance: '5 km' },
    { name: 'Kulti Commercial Hub', type: 'Trade & Commerce', distance: 'Central' },
  ],
  burnpur: [
    { name: 'Burnpur IISCO Steel Plant', type: 'Integrated Steel Plant', distance: 'Core Zone' },
    { name: 'Burnpur-Asansol Steel Corridor', type: 'Steel & Heavy Engineering', distance: '3 km' },
    { name: 'Burnpur Township Industrial Support Zone', type: 'Engineering Services', distance: 'City Wide' },
    { name: 'Durgapur Expressway Freight Corridor', type: 'Logistics & Transport', distance: 'Transit Belt' },
  ],
  durgachak: [
    { name: 'Durgachak Port & Chemical Zone', type: 'Port & Chemical Industry', distance: 'Core Zone' },
    { name: 'Haldia-Durgachak Petrochemical Belt', type: 'Petrochemicals & Refinery', distance: '5 km' },
    { name: 'WBIIDC Durgachak Industrial Area', type: 'MSME & Manufacturing', distance: '2 km' },
    { name: 'Durgachak Logistics Hub', type: 'Port Logistics & Freight', distance: 'Core Zone' },
  ],
  sutahata: [
    { name: 'Sutahata Chemical Processing Zone', type: 'Chemical & Pharma', distance: 'Core Zone' },
    { name: 'Haldia-Sutahata Industrial Link', type: 'Industrial Corridor', distance: '10 km' },
    { name: 'Purba Medinipur Agri-Processing Hub', type: 'Agri-Processing', distance: 'District Wide' },
    { name: 'Sutahata NH-41 Logistics Corridor', type: 'Road Freight', distance: 'Transit Belt' },
  ],
  barrackpore: [

    { name: "Barrackpore Cantonment & Defence Base", type: "Defence & Administrative", distance: "Within Sector" },
    { name: "BT Road Industrial & Warehousing Corridor", type: "Industrial Corridor", distance: "1–3 km" },
    { name: "Titagarh & Khardaha Industrial Belt", type: "Heavy Engineering & Manufacturing", distance: "3–5 km" },
    { name: "Shyamnagar & Naihati Manufacturing Link", type: "Textile & Manufacturing", distance: "6–8 km" },
    { name: "Kalyani Expressway Logistics Link", type: "Logistics & Distribution", distance: "4–6 km" },
  ],
  kolkata: [
    { name: "Salt Lake Sector V Tech Park", type: "IT / ITES Commercial Hub", distance: "Primary Core" },
    { name: "New Town Rajarhat Business Zone", type: "Corporate & Financial Hub", distance: "Within City" },
    { name: "Taratala & Hyde Road Industrial Area", type: "Manufacturing & Logistics", distance: "South Core" },
    { name: "Kasba Industrial Estate", type: "Commercial & Light Industrial", distance: "East Core" },
    { name: "Dankuni Multi-Modal Freight Terminal", type: "Logistics & Inland Container Hub", distance: "12 km" },
  ],
  howrah: [
    { name: "Baltikuri & Dasnagar Engineering Hub", type: "Engineering & Foundry", distance: "Core Zone" },
    { name: "Dhulagarh Industrial & Freight Park", type: "Logistics & Warehousing", distance: "8 km" },
    { name: "Uluberia Industrial Growth Centre", type: "Heavy Industry & Food Processing", distance: "15 km" },
    { name: "Kona Expressway Commercial Corridor", type: "Commercial Transport", distance: "4 km" },
  ],
  mumbai: [
    { name: "Bandra Kurla Complex (BKC)", type: "Financial & Corporate HQ", distance: "Primary Hub" },
    { name: "Andheri East MIDC & SEEPZ", type: "IT / Electronics SEZ", distance: "Western Hub" },
    { name: "Lower Parel Commercial Mills District", type: "Corporate Offices & Banking", distance: "Central Hub" },
    { name: "Taloja & Navi Mumbai Industrial Corridor", type: "Chemical & Manufacturing", distance: "Extended Zone" },
  ],
  pune: [
    { name: "Hinjawadi Rajiv Gandhi Infotech Park", type: "IT / ITES Park", distance: "Phase 1–3" },
    { name: "Chakan Industrial Area", type: "Automotive & Heavy Engineering", distance: "Auto Cluster" },
    { name: "Bhosari & Pimpri MIDC", type: "Industrial & Manufacturing", distance: "Pimpri-Chinchwad" },
    { name: "Magarpatta Cybercity & Kharadi", type: "IT Special Economic Zone", distance: "East Hub" },
  ],
  bengaluru: [
    { name: "Electronic City Phase 1 & 2", type: "IT & Electronics Cluster", distance: "South Hub" },
    { name: "Whitefield EPIP & ITPL Zone", type: "Tech Park & R&D Center", distance: "East Hub" },
    { name: "Peenya Industrial Area", type: "Manufacturing & Small Scale Hub", distance: "North-West Hub" },
    { name: "Outer Ring Road (ORR) Tech Corridor", type: "Enterprise Corporate Hub", distance: "Central Belt" },
  ],
  delhi: [
    { name: "Okhla Industrial Area Phases I-III", type: "Manufacturing & Export Hub", distance: "South Delhi" },
    { name: "Connaught Place Financial District", type: "Corporate & Banking HQ", distance: "Central Delhi" },
    { name: "Naraina & Mayapuri Industrial Area", type: "Light Industrial & Metal Works", distance: "West Delhi" },
    { name: "Patparganj Industrial Estate", type: "Commercial & Packaging", distance: "East Delhi" },
  ],
  gurugram: [
    { name: "DLF Cyber City & Cyber Hub", type: "MNC Corporate Towers", distance: "Phase 2 & 3" },
    { name: "Udyog Vihar Phases I-V", type: "Commercial & IT Corridor", distance: "Adjacent NH-48" },
    { name: "IMT Manesar Industrial Township", type: "Automotive & Manufacturing SEZ", distance: "Manesar Belt" },
    { name: "Golf Course Road Corporate Belt", type: "Executive Business Centers", distance: "South Gurugram" },
  ],
  gurgaon: [
    { name: "DLF Cyber City & Cyber Hub", type: "MNC Corporate Towers", distance: "Phase 2 & 3" },
    { name: "Udyog Vihar Phases I-V", type: "Commercial & IT Corridor", distance: "Adjacent NH-48" },
    { name: "IMT Manesar Industrial Township", type: "Automotive & Manufacturing SEZ", distance: "Manesar Belt" },
    { name: "Golf Course Road Corporate Belt", type: "Executive Business Centers", distance: "South Gurugram" },
  ],
  faridabad: [
    { name: "Sector 24 & 25 Industrial Area", type: "Heavy Engineering & Manufacturing", distance: "Core Sector" },
    { name: "Mathura Road NH-19 Industrial Belt", type: "Commercial & Logistics Corridor", distance: "Transit Belt" },
    { name: "Ballabhgarh Industrial Hub", type: "Automotive Ancillary & Forging", distance: "South Faridabad" },
    { name: "NIT Faridabad Commercial Hub", type: "Banking & Corporate Offices", distance: "Central Zone" },
  ],
  noida: [
    { name: "Noida Sector 62 & 63 IT Cluster", type: "Technology & Software Parks", distance: "Core Zone" },
    { name: "Noida-Greater Noida Expressway Zone", type: "Corporate Institutional Belt", distance: "Expressway" },
    { name: "Greater Noida Ecotech Industrial Hub", type: "Electronics & Heavy Manufacturing", distance: "Greater Noida" },
    { name: "Hosiery Complex Phase-II", type: "Textile & Garment SEZ", distance: "Phase 2" },
  ],
  ghaziabad: [
    { name: "Sahibabad Industrial Area Site 4", type: "Manufacturing & Heavy Engineering", distance: "Sahibabad Core" },
    { name: "Kavi Nagar & Loni Industrial Belt", type: "Light Manufacturing & Warehousing", distance: "North Zone" },
    { name: "Bulandshahr Road Industrial Area", type: "Foundry & Auto Ancillary", distance: "East Corridor" },
    { name: "Mohan Nagar Commercial Hub", type: "Corporate & Logistics Center", distance: "Central Ghaziabad" },
  ],
  hyderabad: [
    { name: "HITEC City & Madhapur", type: "IT / ITES Software Hub", distance: "Cyberabad" },
    { name: "Gachibowli Financial District", type: "Banking & Global Financial Centers", distance: "West Zone" },
    { name: "Patancheru Industrial Area", type: "Pharma & Chemical Corridor", distance: "NH-65 Belt" },
    { name: "Jeedimetla Industrial Development Area", type: "Engineering & Heavy Industry", distance: "North Zone" },
  ],
  chennai: [
    { name: "OMR (Old Mahabalipuram Road) IT Expressway", type: "IT / ITES Corridor", distance: "South Chennai" },
    { name: "Sriperumbudur Industrial Hub", type: "Electronics & Automotive SEZ", distance: "West Corridor" },
    { name: "Ambattur Industrial Estate", type: "Manufacturing & Engineering", distance: "North-West" },
    { name: "Guindy Industrial Estate", type: "Commercial & Light Manufacturing", distance: "Central Zone" },
  ],
  ahmedabad: [
    { name: "Sanand GIDC Automotive Corridor", type: "Automotive & Engineering", distance: "West Belt" },
    { name: "Changodar Industrial Area", type: "Pharma & Heavy Engineering", distance: "NH-8A" },
    { name: "SG Highway Corporate Corridor", type: "Financial & Corporate Offices", distance: "City Core" },
    { name: "Vatva & Naroda GIDC", type: "Chemical & Industrial Estate", distance: "East Ahmedabad" },
  ],
  ...WB_EXTRA_LOCAL_ZONES,
  ...MH_EXTRA_LOCAL_ZONES,
  ...KA_EXTRA_LOCAL_ZONES,
};

export function getLocalDeploymentZones(cityName: string, stateName: string): LocalZone[] {
  const slug = cityName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
  if (KNOWN_CITY_ZONES[slug]) {
    return KNOWN_CITY_ZONES[slug];
  }

  return [
    { name: `${cityName} Commercial & Administrative Center`, type: "Corporate & Banking", distance: "Core Sector" },
    { name: `${cityName} Industrial Area & Growth Center`, type: "Manufacturing & Warehousing", distance: "2–5 km" },
    { name: `${stateName} State Highway Logistics Corridor`, type: "Freight & Distribution", distance: "Transit Belt" },
    { name: `${cityName} Healthcare & Institutional Complex`, type: "Hospitals & Education", distance: "City Limits" },
  ];
}

