// src/lib/data/iti-trades.ts
// ============================================================
// ACS — Track A Enterprise B2B ITI & PM-SETU Technical Trade Taxonomy
// Pure zero-import module (compatible with Next.js & Node CLI scripts)
// 6 Trade Categories × 40 NCVT/SCVT/PM-SETU Technical Roles
// ============================================================

export type ItiCategorySlug =
  | "core-electrical-power"
  | "hvac-cooling-data-centers"
  | "manufacturing-heavy-industry"
  | "new-age-pm-setu"
  | "mechanical-plumbing-utilities"
  | "logistics-smart-warehousing";

export interface ItiEquipmentSpec {
  role: string;
  equipmentAndSkills: string;
  certificationLevel: string;
}

export interface ItiTrade {
  slug: string; // e.g. "electrician"
  urlSlug: string; // e.g. "iti-electrician-manpower"
  name: string; // e.g. "ITI Electrician"
  shortName: string; // e.g. "Electrician"
  category: string;
  categorySlug: ItiCategorySlug;
  isPmSetuNewAge: boolean;
  isWave1Priority: boolean;
  isWave2Priority: boolean;
  skillTier: "skilled" | "highlySkilled";
  certificationBadge: string;
  typicalShifts: string;
  deploymentSlaHours: number;
  minHeadcount: number;
  directAnswerSummary: string;
  targetIndustries: string[];
  pmSetuReadinessNote: string;
  equipmentTable: ItiEquipmentSpec[];
  relatedSlugs: string[];
}

export const ITI_CATEGORIES: Array<{
  slug: ItiCategorySlug;
  name: string;
  description: string;
}> = [
  {
    slug: "core-electrical-power",
    name: "Core Electrical & Power Systems",
    description:
      "HT/LT distribution, ACB/VCB switchgear, DG synchronization, industrial wiring, and substation watch-keeping staff.",
  },
  {
    slug: "hvac-cooling-data-centers",
    name: "HVAC, Cooling & Data Centers",
    description:
      "Chiller plant operation, precision CRAC/CRAH data center cooling, VRF/VRV servicing, and BMS automation operators.",
  },
  {
    slug: "manufacturing-heavy-industry",
    name: "Manufacturing & Heavy Industry",
    description:
      "CNC/VMC machining, precision fitting, TIG/MIG/Arc structural welding, tool & die maintenance, and boiler operations.",
  },
  {
    slug: "new-age-pm-setu",
    name: "New-Age / PM-SETU High-Growth",
    description:
      "PM-SETU & Tata Technologies upgraded ITI workforce for EV assembly, solar PV, semiconductor support, PLC/SCADA, and green hydrogen.",
  },
  {
    slug: "mechanical-plumbing-utilities",
    name: "Mechanical, Plumbing & Utilities",
    description:
      "WTP/STP effluent treatment operations, fire hydrant maintenance, industrial piping, pump houses, and elevator utilities.",
  },
  {
    slug: "logistics-smart-warehousing",
    name: "Logistics & Smart Warehousing",
    description:
      "MHE & battery forklift servicing, AS/RS warehouse automation support, cold chain ammonia/Freon plants, and CCTV access control.",
  },
];

export const ITI_TRADES: ItiTrade[] = [
  // ── 1. CORE ELECTRICAL & POWER (7) ─────────────────────────────────────────
  {
    slug: "electrician",
    urlSlug: "iti-electrician-manpower",
    name: "ITI Electrician",
    shortName: "Electrician",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT / SCVT ITI + State Wireman Permit",
    typicalShifts: "3×8-Hr Rotational Shifts (24×7 + Relievers)",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Enterprises deploy NCVT/SCVT-certified ITI Electricians in 48–72 hours through ACS with pre-verified State Wireman Permits, EPF/ESIC coverage, and replacement SLAs.",
    targetIndustries: ["Manufacturing Plants", "IT Parks & Commercial", "3PL Warehouses", "Hospitals"],
    pmSetuReadinessNote:
      "Practical bay assessments cover VFD fault diagnostics, star-delta starter panels, APFC capacitor banks, and LOTO isolation before plant mobilization.",
    equipmentTable: [
      { role: "Shift Maintenance Electrician", equipmentAndSkills: "PCC/MCC panels, DOL & star-delta starters, VFD fault checks, megger & earth pit testing", certificationLevel: "NCVT ITI Electrician" },
      { role: "Industrial Plant Wireman", equipmentAndSkills: "3-phase armoured cable glanding, cable tray laying, industrial busbar & earthing strips", certificationLevel: "SCVT/NCVT + Wireman Permit" },
      { role: "Utility & APFC Technician", equipmentAndSkills: "APFC capacitor banks, UPS distribution, emergency lighting & isolator LOTO", certificationLevel: "NCVT + CEA Safety Training" },
      { role: "Electrical Shift Supervisor", equipmentAndSkills: "Permit-to-Work (PTW) logs, shift handover registers, load balancing audits", certificationLevel: "ITI + Supervisory Competency" },
    ],
    relatedSlugs: ["wireman", "ht-lt-panel-operator", "dg-set-operator", "substation-operator", "bms-operator", "hvac-technician", "iti-fitter", "plc-scada-technician"],
  },
  {
    slug: "wireman",
    urlSlug: "iti-wireman-manpower",
    name: "ITI Wireman",
    shortName: "Wireman",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Wireman Trade + Licensing Board Permit",
    typicalShifts: "8-Hr General + Night Shutdown Maintenance",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "ACS supplies licensed ITI Wireman teams within 48 hours for industrial bay cabling, DB termination, and commercial fit-out compliance under full CLRA payroll.",
    targetIndustries: ["EPC Projects", "Warehouses", "Corporate Fit-Outs", "Factories"],
    pmSetuReadinessNote:
      "Each wireman clears practical conduit bending, armoured XLPE termination, and RCCB/ELCB sensitivity checks aligned with IS 732 standards.",
    equipmentTable: [
      { role: "Industrial Conduit Wireman", equipmentAndSkills: "GI/PVC conduit fabrication, armoured XLPE cable pulling, DB & MCB dressing", certificationLevel: "ITI Wireman (NCVT/SCVT)" },
      { role: "Panel Wiring Technician", equipmentAndSkills: "Control ferrule numbering, contactor logic wiring, relay base termination", certificationLevel: "SCVT + Wireman Permit" },
      { role: "Facility Lighting Wireman", equipmentAndSkills: "High-bay LED drivers, occupancy sensors, UPS raw/clean socket circuits", certificationLevel: "NCVT Wireman Certificate" },
    ],
    relatedSlugs: ["electrician", "lineman", "ht-lt-panel-operator", "dg-set-operator", "iti-plumber", "cctv-access-control-technician", "solar-pv-technician", "industrial-maintenance-technician"],
  },
  {
    slug: "lineman",
    urlSlug: "iti-lineman-manpower",
    name: "ITI Lineman",
    shortName: "Lineman",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Lineman + Height & HV Safety Pass",
    typicalShifts: "General Shift + Emergency Breakdown Crew",
    deploymentSlaHours: 72,
    minHeadcount: 5,
    directAnswerSummary:
      "Bulk NCVT-certified ITI Lineman crews are mobilized in 72 hours for 11kV/33kV industrial estate overhead lines, street-grid feeders, and campus power distribution.",
    targetIndustries: ["Industrial Parks & SEZs", "Steel Plants", "Power Utilities", "Ports"],
    pmSetuReadinessNote:
      "Personnel hold full-body harness certification, discharge rod protocol mastery, and hot-line fault patrolling discipline.",
    equipmentTable: [
      { role: "11kV/33kV Overhead Lineman", equipmentAndSkills: "ACSR conductor stringing, disc/pin insulator replacement, pole hardware fitting", certificationLevel: "NCVT Lineman + Work-at-Height" },
      { role: "Feeder Breakdown Crew", equipmentAndSkills: "AB switch & DO fuse replacement, cable fault patrolling, earthing discharge rods", certificationLevel: "SCVT + Utility Safety Pass" },
      { role: "Estate Streetlight Technician", equipmentAndSkills: "High-mast winch servicing, feeder pillar timers, armoured trench splicing", certificationLevel: "NCVT Electrical / Lineman" },
    ],
    relatedSlugs: ["substation-operator", "transformer-maintenance-technician", "ht-lt-panel-operator", "electrician", "wireman", "dg-set-operator", "solar-pv-technician", "fire-safety-technician"],
  },
  {
    slug: "ht-lt-panel-operator",
    urlSlug: "iti-ht-lt-panel-operator-manpower",
    name: "HT/LT Panel Operator",
    shortName: "HT/LT Panel Operator",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electrician + State Supervisory/HT Permit",
    typicalShifts: "24×7 Continuous 3-Shift Roster",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS deploys HT/LT Panel Operators within 48 hours holding valid electrical permits to manage 11kV/33kV VCBs, 415V ACBs, synchronising panels, and CEA safety logbooks.",
    targetIndustries: ["Data Centers", "IT Parks", "Heavy Manufacturing", "Multi-Specialty Hospitals"],
    pmSetuReadinessNote:
      "Operators are pre-screened on Numerical Relay trip decoding, RMU switching, VCB racking, and arc-flash PPE compliance.",
    equipmentTable: [
      { role: "HT Switchyard Operator", equipmentAndSkills: "11kV/33kV VCB & SF6 breaker racking, RMU isolation, numerical protection relays", certificationLevel: "NCVT + State HT Competency" },
      { role: "LT Distribution Panel Operator", equipmentAndSkills: "415V ACB/MCCB operation, bus-coupler changeover, harmonic & power-factor logs", certificationLevel: "NCVT Electrician + Permit" },
      { role: "AMF & Auto-Sync Operator", equipmentAndSkills: "DG-to-grid AMF sync panels, load shedding relays, SCADA metering telemetry", certificationLevel: "NCVT + Automated Switchgear" },
    ],
    relatedSlugs: ["substation-operator", "dg-set-operator", "transformer-maintenance-technician", "electrician", "bms-operator", "chiller-plant-operator", "data-center-cooling-technician", "plc-scada-technician"],
  },
  {
    slug: "dg-set-operator",
    urlSlug: "iti-dg-set-operator-manpower",
    name: "DG Set Operator",
    shortName: "DG Set Operator",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Diesel Mechanic / Electrician + CPCB Logs",
    typicalShifts: "24×7 Shift Coverage (Commercial & Plant)",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "Certified DG Set Operators are deployed within 48 hours to manage 250 kVA–2000 kVA Caterpillar, Cummins, and Kirloskar generators with AMF changeover and diesel audit logs.",
    targetIndustries: ["IT Parks", "Data Centers", "Hospitals", "Manufacturing Units"],
    pmSetuReadinessNote:
      "Assessed on B-check/C-check coordination, coolant/lube pressure thresholds, battery bank gravity checks, and RECD emission logs.",
    equipmentTable: [
      { role: "Heavy DG Set Operator", equipmentAndSkills: "500–2000 kVA synchronized DG banks, AMF relay panels, day-tank diesel reconciliation", certificationLevel: "NCVT Diesel Mech / Electrician" },
      { role: "Commercial Standby DG Tech", equipmentAndSkills: "Auto-mains failure tests, coolant/oil filter inspections, acoustic enclosure checks", certificationLevel: "SCVT/NCVT ITI" },
      { role: "Battery & Cranking Maintenance", equipmentAndSkills: "24V DC cranking banks, float charger health, alternator excitation troubleshooting", certificationLevel: "NCVT Electrical Trade" },
    ],
    relatedSlugs: ["ht-lt-panel-operator", "diesel-mechanic", "electrician", "substation-operator", "bms-operator", "chiller-plant-operator", "pump-operator", "fire-safety-technician"],
  },
  {
    slug: "transformer-maintenance-technician",
    urlSlug: "iti-transformer-maintenance-technician-manpower",
    name: "Transformer Maintenance Technician",
    shortName: "Transformer Technician",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electrician + HV Preventive Maintenance",
    typicalShifts: "General + Planned Shutdown Rosters",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS deploys Transformer Maintenance Technicians in 72 hours for BDV oil filtration checks, OLTC servicing, Buchholz relay inspection, and industrial substation preventive upkeep.",
    targetIndustries: ["Steel & Cement", "Chemical Plants", "Industrial Estates", "Substations"],
    pmSetuReadinessNote:
      "Screened for silica gel breather regeneration, winding/oil temperature relay testing, and IR polarization index measurements.",
    equipmentTable: [
      { role: "Distribution Transformer Tech", equipmentAndSkills: "Silica gel replacement, Buchholz & OTI/WTI alarms, marshalling box cleaning", certificationLevel: "NCVT Electrician + HV Pass" },
      { role: "OLTC & Bushing Technician", equipmentAndSkills: "On-load tap changer oil checks, bushing IR testing, neutral grounding pits", certificationLevel: "NCVT + State Wireman Permit" },
    ],
    relatedSlugs: ["substation-operator", "ht-lt-panel-operator", "lineman", "electrician", "dg-set-operator", "industrial-maintenance-technician", "boiler-attendant", "plc-scada-technician"],
  },
  {
    slug: "substation-operator",
    urlSlug: "iti-substation-operator-manpower",
    name: "Substation Operator",
    shortName: "Substation Operator",
    category: "Core Electrical & Power Systems",
    categorySlug: "core-electrical-power",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electrician + State Supervisory / Substation Permit",
    typicalShifts: "24×7 Continuous 3-Shift Control Room",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "Licensed 33kV/132kV Substation Operators deployed by ACS within 72 hours under full statutory indemnity, managing relay annunciation, hourly load logs, and breaker isolation.",
    targetIndustries: ["Large SEZs", "Heavy Engineering", "Ports & Refineries", "Rail & Infra"],
    pmSetuReadinessNote:
      "Hands-on testing covers differential/distance relay annunciation panels, DC battery charger banks, and lockout-tagout switching sequences.",
    equipmentTable: [
      { role: "33kV/11kV Control Room Operator", equipmentAndSkills: "SCADA HMI mimic logging, feeder load balancing, trip coil supervision circuits", certificationLevel: "NCVT + Substation Competency" },
      { role: "Switchyard Maintenance Asst.", equipmentAndSkills: "CT/PT marshalling box upkeep, SF6 gas pressure monitoring, isolator greasing", certificationLevel: "NCVT Electrician" },
    ],
    relatedSlugs: ["ht-lt-panel-operator", "transformer-maintenance-technician", "lineman", "dg-set-operator", "electrician", "plc-scada-technician", "solar-pv-technician", "fire-safety-technician"],
  },

  // ── 2. HVAC, COOLING & DATA CENTERS (5) ────────────────────────────────────
  {
    slug: "hvac-technician",
    urlSlug: "iti-hvac-technician-manpower",
    name: "ITI RAC & HVAC Technician",
    shortName: "HVAC Technician",
    category: "HVAC, Cooling & Data Centers",
    categorySlug: "hvac-cooling-data-centers",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT RAC (Refrigeration & Air Conditioning)",
    typicalShifts: "3-Shift Commercial & Cleanroom Coverage",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Hire NCVT-certified ITI RAC & HVAC Technicians in 48 hours for AHU/FCU preventive maintenance, VRV/VRF diagnostics, refrigerant charging, and pharma cleanroom duct balancing.",
    targetIndustries: ["IT Parks", "Hospitals", "Pharma Cleanrooms", "Malls & Hotels"],
    pmSetuReadinessNote:
      "Technicians clear practical nitrogen leak pressure tests, brazing checks, VRF error-code diagnostics, and HEPA pressure differential logging.",
    equipmentTable: [
      { role: "VRF / DX System Technician", equipmentAndSkills: "Daikin/Carrier VRV troubleshooting, copper brazing, vacuum pump & R410A/R32 charging", certificationLevel: "NCVT ITI RAC" },
      { role: "AHU & Cleanroom Operator", equipmentAndSkills: "Pre-filter/HEPA cleaning, belt tensioning, VFD damper actuator checks", certificationLevel: "SCVT/NCVT RAC" },
      { role: "Duct & Package AC Tech", equipmentAndSkills: "Split/cassette chemical jet wash, drain line flushing, superheat/subcooling checks", certificationLevel: "NCVT RAC Certificate" },
    ],
    relatedSlugs: ["chiller-plant-operator", "data-center-cooling-technician", "bms-operator", "hvac-maintenance-technician", "cold-storage-technician", "electrician", "iti-plumber", "industrial-maintenance-technician"],
  },
  {
    slug: "chiller-plant-operator",
    urlSlug: "iti-chiller-plant-operator-manpower",
    name: "Chiller Plant Operator",
    shortName: "Chiller Operator",
    category: "HVAC, Cooling & Data Centers",
    categorySlug: "hvac-cooling-data-centers",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT RAC + Centrifugal/Screw Chiller Experience",
    typicalShifts: "24×7 Continuous Chiller Room Operations",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS supplies Chiller Plant Operators within 48 hours for 300–1500 TR water-cooled screw and centrifugal chillers, cooling towers, primary/secondary chilled-water pumps, and hourly logbooks.",
    targetIndustries: ["Data Centers", "IT Campuses", "Pharma & Food", "Multi-Specialty Hospitals"],
    pmSetuReadinessNote:
      "Pre-verified on York/Trane/Carrier approach temperature calculation, descaling coordination, TDS/pH blowdown logging, and VFD pump staging.",
    equipmentTable: [
      { role: "Water-Cooled Chiller Operator", equipmentAndSkills: "Screw/centrifugal chiller HMI logs, condenser approach tracking, oil-level supervision", certificationLevel: "NCVT RAC (Experienced)" },
      { role: "Cooling Tower & Pump Tech", equipmentAndSkills: "Primary/secondary chilled & condenser pumps, actuator valves, TDS chemical dosing", certificationLevel: "NCVT RAC / Fitter" },
    ],
    relatedSlugs: ["hvac-technician", "data-center-cooling-technician", "bms-operator", "hvac-maintenance-technician", "cold-storage-technician", "pump-operator", "wtp-stp-operator", "ht-lt-panel-operator"],
  },
  {
    slug: "data-center-cooling-technician",
    urlSlug: "iti-data-center-cooling-technician-manpower",
    name: "Data Center Cooling Technician",
    shortName: "Data Center Cooling Tech",
    category: "HVAC, Cooling & Data Centers",
    categorySlug: "hvac-cooling-data-centers",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT RAC + Precision CRAC/CRAH & Tier-III SOPs",
    typicalShifts: "24×7×365 Zero-Downtime 3-Shift",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "Tier-III/Tier-IV Data Center Cooling Technicians mobilized within 48 hours to run precision CRAC/CRAH units, chilled-water loops, hot/cold aisle containment, and humidity controls.",
    targetIndustries: ["Hyperscale Data Centers", "Colocation Hubs", "BFSI Core IT", "Fintech Parks"],
    pmSetuReadinessNote:
      "Operators pass strict psychometric/clean-room discipline, Vertiv/Stulz CRAH alarm response drills, and MOP/SOP escalation protocols.",
    equipmentTable: [
      { role: "CRAC / CRAH Operations Tech", equipmentAndSkills: "Precision airflow balancing, EC fan diagnostics, ultrasonic humidifier cylinder upkeep", certificationLevel: "NCVT RAC + Critical Infra SOP" },
      { role: "In-Row & Chilled Loop Tech", equipmentAndSkills: "Hot/cold aisle thermal mapping, dual-supply valve actuation, leak detection ropes", certificationLevel: "NCVT RAC + BMS Basics" },
    ],
    relatedSlugs: ["bms-operator", "chiller-plant-operator", "ht-lt-panel-operator", "dg-set-operator", "hvac-technician", "hvac-maintenance-technician", "fire-safety-technician", "cctv-access-control-technician"],
  },
  {
    slug: "bms-operator",
    urlSlug: "iti-bms-operator-manpower",
    name: "BMS (Building Management System) Operator",
    shortName: "BMS Operator",
    category: "HVAC, Cooling & Data Centers",
    categorySlug: "hvac-cooling-data-centers",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electrician/Electronics + BMS Workstation Training",
    typicalShifts: "24×7 Command Center & IBMS Shift",
    deploymentSlaHours: 48,
    minHeadcount: 3,
    directAnswerSummary:
      "ACS deploys trained IBMS & BMS Operators in 48 hours to run Honeywell/Schneider/Siemens workstations covering HVAC chillers, fire alarm panels, access control, and energy metering.",
    targetIndustries: ["IT/ITES Tech Parks", "Hyperscale Data Centers", "Hospitals", "Grade-A Commercial Towers"],
    pmSetuReadinessNote:
      "Evaluated on DDC controller alarm acknowledgment, AHU schedule overrides, chilled-water BTU monitoring, and FAS/PA integration drills.",
    equipmentTable: [
      { role: "IBMS Control Room Operator", equipmentAndSkills: "Siemens Desigo / Honeywell EBI / Schneider EcoStruxure alarm logging & trend reports", certificationLevel: "NCVT Electronics / RAC + BMS" },
      { role: "Field DDC & Sensor Tech", equipmentAndSkills: "BACnet/Modbus temperature & DP sensors, motorized damper calibration, VAV boxes", certificationLevel: "NCVT Instrumentation / Elec" },
    ],
    relatedSlugs: ["data-center-cooling-technician", "hvac-technician", "chiller-plant-operator", "cctv-access-control-technician", "fire-safety-technician", "ht-lt-panel-operator", "plc-scada-technician", "electrician"],
  },
  {
    slug: "hvac-maintenance-technician",
    urlSlug: "iti-hvac-maintenance-technician-manpower",
    name: "HVAC Maintenance Technician",
    shortName: "HVAC Maintenance Tech",
    category: "HVAC, Cooling & Data Centers",
    categorySlug: "hvac-cooling-data-centers",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT RAC + Preventive AMC Checklists",
    typicalShifts: "8-Hr General + Rotational Shift Cover",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Contract HVAC Maintenance Technicians from ACS handle multi-site preventive AMC schedules for FCU, AHU, package units, and exhaust scrubbers under 100% EPF/ESIC compliance.",
    targetIndustries: ["Corporate Campuses", "Retail Chains", "Pharma Units", "Hotels & Hospitals"],
    pmSetuReadinessNote:
      "Includes coil fin comb straightening, clamp-meter compressor amperage audit, thermostat calibration, and monthly PPM closure sheets.",
    equipmentTable: [
      { role: "PPM HVAC AMC Technician", equipmentAndSkills: "Quarterly chemical descaling, FCU actuator checks, kitchen/lab exhaust blower servicing", certificationLevel: "NCVT RAC" },
      { role: "Multi-Site Breakdown Tech", equipmentAndSkills: "PCB error diagnosis, capacitor/contactor replacement, refrigerant leak sealing", certificationLevel: "SCVT/NCVT RAC" },
    ],
    relatedSlugs: ["hvac-technician", "chiller-plant-operator", "bms-operator", "cold-storage-technician", "data-center-cooling-technician", "electrician", "iti-plumber", "industrial-maintenance-technician"],
  },

  // ── 3. MANUFACTURING & HEAVY INDUSTRY (9) ──────────────────────────────────
  {
    slug: "fitter",
    urlSlug: "iti-fitter-manpower",
    name: "ITI Fitter",
    shortName: "ITI Fitter",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Fitter Trade + Blueprint Reading",
    typicalShifts: "3×8-Hr Shop-Floor & Line Maintenance",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "ACS supplies NCVT/SCVT ITI Fitters within 48 hours for mechanical assembly, bearing/gearbox alignment, structural fabrication, and preventive line maintenance across factories.",
    targetIndustries: ["Heavy Engineering", "Auto & OEM Plants", "Foundries & Steel", "Process Plants"],
    pmSetuReadinessNote:
      "Every fitter clears vernier/micrometer tolerance reading, tapping/drilling precision, and pneumatic cylinder seal checks before shop-floor deployment.",
    equipmentTable: [
      { role: "Mechanical Assembly Fitter", equipmentAndSkills: "Sub-assembly fixtures, torque wrench fastening, vernier & micrometer inspection", certificationLevel: "NCVT ITI Fitter" },
      { role: "Plant Maintenance Fitter", equipmentAndSkills: "Conveyor alignment, bearing pullers, coupling/gearbox overhauls, hydraulic hoses", certificationLevel: "NCVT Fitter + TPM Training" },
      { role: "Pipe & Structural Fitter", equipmentAndSkills: "Isometric drawing reading, flange fit-up, gasket bolting & steel truss leveling", certificationLevel: "SCVT/NCVT Pipe Fitter" },
    ],
    relatedSlugs: ["cnc-operator", "welder", "turner", "machinist", "millwright-mechanic", "tool-die-maker", "sheet-metal-worker", "industrial-maintenance-technician"],
  },
  {
    slug: "welder",
    urlSlug: "iti-welder-manpower",
    name: "ITI Welder (TIG / MIG / Arc)",
    shortName: "ITI Welder",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Welder + 3G/4G/6G Position Test",
    typicalShifts: "8-Hr & 12-Hr Fabrication Shifts",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Hire ITI Welders (TIG, MIG/MAG, SMAW Arc) within 48 hours with pre-tested 1G–6G positional welding coupons, gas-cutting safety clearance, and complete CLRA/ESIC compliance.",
    targetIndustries: ["Steel & Fabrication", "Automotive Chassis", "Shipbuilding & Ports", "Process Piping"],
    pmSetuReadinessNote:
      "Welders undergo dye-penetrant fillet visual checks, shielding-gas flow calibration, and hot-work spark containment protocol verification.",
    equipmentTable: [
      { role: "TIG (GTAW) Precision Welder", equipmentAndSkills: "SS/Aluminium dairy & pharma orbital/manual TIG, argon purge control", certificationLevel: "NCVT Welder + 6G/SS Test" },
      { role: "MIG / CO2 Production Welder", equipmentAndSkills: "Automotive frame & sheet weldments, wire-feed calibration, zero-spatter settings", certificationLevel: "NCVT/SCVT Welder" },
      { role: "SMAW Arc & Gas Cutter", equipmentAndSkills: "Heavy MS beam fabrication, E7018 structural joints, oxy-acetylene cutting", certificationLevel: "NCVT Welder + Hot Work Safety" },
    ],
    relatedSlugs: ["fitter", "sheet-metal-worker", "millwright-mechanic", "machinist", "turner", "cnc-operator", "boiler-attendant", "industrial-maintenance-technician"],
  },
  {
    slug: "turner",
    urlSlug: "iti-turner-manpower",
    name: "ITI Turner",
    shortName: "Turner",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Turner Trade",
    typicalShifts: "2/3-Shift Machine Shop Roster",
    deploymentSlaHours: 72,
    minHeadcount: 5,
    directAnswerSummary:
      "Certified ITI Turners supplied in 72 hours for precision lathe turning, taper/thread cutting, shaft repair, and toolroom job-work across engineering plants.",
    targetIndustries: ["Machine Shops", "Steel Mills", "Foundries", "Auto Ancillaries"],
    pmSetuReadinessNote:
      "Evaluated on 4-jaw chuck dialing, HSS/carbide tool bit grinding, internal boring, and metric/BSP thread cutting tolerances.",
    equipmentTable: [
      { role: "Precision Centre Lathe Turner", equipmentAndSkills: "Facing, boring, eccentric turning, dial-gauge alignment to ±0.02 mm", certificationLevel: "NCVT ITI Turner" },
      { role: "Maintenance Roll/Shaft Turner", equipmentAndSkills: "Heavy roll skimming, keyway bush sizing, thread chasing & knurling", certificationLevel: "SCVT/NCVT Turner" },
    ],
    relatedSlugs: ["machinist", "cnc-operator", "fitter", "tool-die-maker", "welder", "millwright-mechanic", "sheet-metal-worker", "mechatronics-technician"],
  },
  {
    slug: "machinist",
    urlSlug: "iti-machinist-manpower",
    name: "ITI Machinist",
    shortName: "Machinist",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Machinist (Std & Grinder)",
    typicalShifts: "3-Shift Toolroom & Shop-Floor Coverage",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Deploy NCVT-certified ITI Machinists in 48 hours for milling, slotting, surface/cylindrical grinding, gear shaping, and close-tolerance batch production.",
    targetIndustries: ["Aerospace & Defence", "Auto Components", "Hydraulic Engineering", "Toolrooms"],
    pmSetuReadinessNote:
      "Screened on GD&T blueprint interpretation, indexing head calculations, surface roughness checks, and flood coolant management.",
    equipmentTable: [
      { role: "Milling & Gear Machinist", equipmentAndSkills: "Vertical/horizontal knee mills, dividing head indexing, slotter keyways", certificationLevel: "NCVT Machinist" },
      { role: "Surface & Cylindrical Grinder", equipmentAndSkills: "Wheel balancing/dressing, magnetic chuck setup, micron finish verification", certificationLevel: "NCVT Machinist Grinder" },
    ],
    relatedSlugs: ["cnc-operator", "turner", "tool-die-maker", "fitter", "millwright-mechanic", "welder", "mechatronics-technician", "sheet-metal-worker"],
  },
  {
    slug: "cnc-operator",
    urlSlug: "iti-cnc-operator-manpower",
    name: "CNC / VMC Machine Operator",
    shortName: "CNC Operator",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Turner/Machinist + Fanuc/Siemens CNC",
    typicalShifts: "24×7 Automated Cell 3-Shift Roster",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Hire NCVT-verified CNC & VMC Machine Operators in 48 hours trained on Fanuc, Siemens, and Mitsubishi controls, tool offset calibration, and SPC quality inspection.",
    targetIndustries: ["Aerospace SEZs", "EV & Auto OEMs", "Precision Engineering", "Defence Toolrooms"],
    pmSetuReadinessNote:
      "Built on Tata Technologies–upgraded ITI labs & industry benchmarks covering G/M-code edits, insert indexing, zero-point fixtures, and bore gauge checks.",
    equipmentTable: [
      { role: "VMC 3/4-Axis Operator", equipmentAndSkills: "Fanuc/Siemens G54–G59 work offsets, ATC tool magazine loading, bore/pin gauges", certificationLevel: "NCVT Machinist + CNC/VMC" },
      { role: "CNC Turning Center Operator", equipmentAndSkills: "Turret tool wear compensation, OD/ID insert replacement, bar-feeder runs", certificationLevel: "NCVT Turner + CNC Control" },
      { role: "CNC Setter & In-Process QC", equipmentAndSkills: "First-article inspection, cycle-time debugging, CMM fixture coordination", certificationLevel: "CITS / NCVT Experienced" },
    ],
    relatedSlugs: ["machinist", "turner", "tool-die-maker", "fitter", "mechatronics-technician", "plc-scada-technician", "welder", "millwright-mechanic"],
  },
  {
    slug: "tool-die-maker",
    urlSlug: "iti-tool-and-die-maker-manpower",
    name: "ITI Tool & Die Maker",
    shortName: "Tool & Die Maker",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Tool & Die Maker (Press Tools / Moulds)",
    typicalShifts: "General + 2-Shift Press/Moulding Support",
    deploymentSlaHours: 72,
    minHeadcount: 3,
    directAnswerSummary:
      "ACS mobilizes Tool & Die Makers within 72 hours for progressive stamping dies, plastic injection mould maintenance, EDM electrode prep, and zero-defect press-line changeovers.",
    targetIndustries: ["Sheet Metal Stamping", "Plastic Injection Moulding", "Auto Ancillaries", "Consumer Appliances"],
    pmSetuReadinessNote:
      "Assessed on punch-die clearance adjustment, blue-matching ejector pins, and mould preventive maintenance logs.",
    equipmentTable: [
      { role: "Press Tool Maintenance Tech", equipmentAndSkills: "Progressive/blanking die re-sharpening, punch replacement, stripper alignment", certificationLevel: "NCVT Tool & Die (Press)" },
      { role: "Injection Mould Technician", equipmentAndSkills: "Hot-runner manifold cleaning, core-cavity polishing, ejector pin fitting", certificationLevel: "NCVT Tool & Die (Moulds)" },
    ],
    relatedSlugs: ["machinist", "cnc-operator", "sheet-metal-worker", "fitter", "turner", "millwright-mechanic", "mechatronics-technician", "welder"],
  },
  {
    slug: "sheet-metal-worker",
    urlSlug: "iti-sheet-metal-worker-manpower",
    name: "ITI Sheet Metal Worker",
    shortName: "Sheet Metal Worker",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Sheet Metal Worker",
    typicalShifts: "2-Shift Fabrication & Panel Shop",
    deploymentSlaHours: 72,
    minHeadcount: 5,
    directAnswerSummary:
      "Contract ITI Sheet Metal Workers deployed in 72 hours for CNC press-brake bending, electrical enclosure fabrication, GI HVAC ducting, and metal stamping assemblies.",
    targetIndustries: ["Switchgear Panel Makers", "HVAC Ducting Contractors", "White Goods", "Auto Cabins"],
    pmSetuReadinessNote:
      "Verified on sheet-development layout marking, shearing gap tuning, spot welding prep, and edge deburring quality.",
    equipmentTable: [
      { role: "Press Brake & Shear Operator", equipmentAndSkills: "Hydraulic shearing, bend allowance marking, IP54 panel enclosure folding", certificationLevel: "NCVT Sheet Metal Worker" },
      { role: "HVAC GI Duct Fabricator", equipmentAndSkills: "TDF flange crimping, elbow/reducer layout, airtight mastic sealing", certificationLevel: "SCVT/NCVT Sheet Metal" },
    ],
    relatedSlugs: ["welder", "fitter", "tool-die-maker", "hvac-technician", "machinist", "cnc-operator", "turner", "industrial-maintenance-technician"],
  },
  {
    slug: "millwright-mechanic",
    urlSlug: "iti-millwright-mechanic-manpower",
    name: "Millwright Mechanic",
    shortName: "Millwright Mechanic",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Mechanic Machine Tool Maintenance (MMTM)",
    typicalShifts: "3-Shift Heavy Line Maintenance & Shutdown",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS deploys Millwright / MMTM Mechanics within 72 hours for precision machine erection, laser shaft alignment, heavy press hydraulics, and zero-backlog shutdown turnarounds.",
    targetIndustries: ["Heavy Machinery", "Steel & Cement", "Paper & Textile Mills", "OEM Installations"],
    pmSetuReadinessNote:
      "Candidates prove skill in dial-indicator & laser coupling alignment, industrial rigging calculations, and pneumatic/hydraulic troubleshooting.",
    equipmentTable: [
      { role: "Machine Erection & Alignment", equipmentAndSkills: "Foundation grouting, spirit-level & laser alignment, rigging jacks & cranes", certificationLevel: "NCVT MMTM / Fitter" },
      { role: "Hydraulic & Gearbox Specialist", equipmentAndSkills: "Proportional valves, accumulator charging, helical gearbox overhaul", certificationLevel: "NCVT Millwright / Industrial" },
    ],
    relatedSlugs: ["fitter", "industrial-maintenance-technician", "machinist", "cnc-operator", "welder", "turner", "tool-die-maker", "plc-scada-technician"],
  },
  {
    slug: "boiler-attendant",
    urlSlug: "iti-boiler-attendant-manpower",
    name: "Boiler Attendant (IBR Certified)",
    shortName: "Boiler Attendant",
    category: "Manufacturing & Heavy Industry",
    categorySlug: "manufacturing-heavy-industry",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "State Boiler Attendant Competency (1st/2nd Class)",
    typicalShifts: "24×7 Statutory Continuous Steam Roster",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "Hire First/Second Class IBR-licensed Boiler Attendants via ACS in 72 hours for coal, biomass, oil, and gas-fired steam boilers with strict Chief Inspector of Boilers compliance.",
    targetIndustries: ["Food & Beverage", "Pharma API Plants", "Textiles & Dyeing", "Refineries & Chemicals"],
    pmSetuReadinessNote:
      "License numbers verified directly against state Directorate of Boilers registries along with TDS blowdown and safety-valve lift test logs.",
    equipmentTable: [
      { role: "First/Second Class Operator", equipmentAndSkills: "Steam pressure & drum level watch, ID/FD fan VFD tuning, PRS stations", certificationLevel: "State IBR 1st/2nd Class Cert" },
      { role: "Boiler Feedwater & Briquette Crew", equipmentAndSkills: "Softener hardness checks, economizer soot blowing, ash handling safety", certificationLevel: "NCVT Fitter + Boiler Asst." },
    ],
    relatedSlugs: ["wtp-stp-operator", "pump-operator", "industrial-maintenance-technician", "fitter", "welder", "chiller-plant-operator", "fire-safety-technician", "diesel-mechanic"],
  },

  // ── 4. NEW-AGE / PM-SETU HIGH-GROWTH (8) ─────────────────────────────────
  {
    slug: "ev-mechanic",
    urlSlug: "iti-ev-mechanic-manpower",
    name: "EV (Electric Vehicle) Mechanic",
    shortName: "EV Mechanic",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "PM-SETU / Tata Technologies EV + NCVT",
    typicalShifts: "2-Shift Assembly & Fleet Depot",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Deploy PM-SETU & NCVT-trained EV Mechanics in 48 hours for electric 2W/3W/4W assembly lines, HV powertrain testing, BMS diagnostics, and commercial EV fleet depots.",
    targetIndustries: ["EV OEM Plants", "EV Fleet Depots", "Auto Ancillaries", "Charging Infra"],
    pmSetuReadinessNote:
      "Graduates screened on Class-0 1000V insulated PPE protocols, CAN-bus OBD fault scanning, DC-DC converter testing, and hub/PMSM motor assembly.",
    equipmentTable: [
      { role: "EV Assembly Line Technician", equipmentAndSkills: "BLDC/PMSM drivetrain fitment, HV orange harness routing, EOL torque checks", certificationLevel: "NCVT + PM-SETU EV Track" },
      { role: "EV Diagnostics & Fleet Tech", equipmentAndSkills: "CAN-bus scanner logs, MCU calibration, regenerative braking & charger fault repair", certificationLevel: "NCVT Mechanic EV / Auto" },
    ],
    relatedSlugs: ["battery-pack-assembly-technician", "mechatronics-technician", "plc-scada-technician", "cnc-operator", "electrician", "solar-pv-technician", "fitter", "diesel-mechanic"],
  },
  {
    slug: "battery-pack-assembly-technician",
    urlSlug: "iti-battery-pack-assembly-technician-manpower",
    name: "Battery Pack Assembly Technician",
    shortName: "Battery Pack Tech",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electronics/Fitter + Li-Ion Safety",
    typicalShifts: "2/3-Shift Dry-Room Assembly Lines",
    deploymentSlaHours: 72,
    minHeadcount: 5,
    directAnswerSummary:
      "ACS deploys screened Li-Ion Battery Pack Assembly Technicians in 72 hours for cell grading, spot/laser busbar welding, BMS harness soldering, and thermal potting.",
    targetIndustries: ["EV Battery Plants", "BESS Energy Storage", "Telecom Power", "Clean-Tech OEMs"],
    pmSetuReadinessNote:
      "Pre-tested for cell OCV/IR matching accuracy, thermal runaway PPE discipline, ESD workstation grounding, and IP67 enclosure pressure decay testing.",
    equipmentTable: [
      { role: "Cell Sorting & Spot Weld Tech", equipmentAndSkills: "Cell IR/voltage grading, nickel busbar welding, holder jig precision stacking", certificationLevel: "NCVT Electronics / Fitter" },
      { role: "BMS Integration & EOL Tester", equipmentAndSkills: "NTC thermistor soldering, charge-discharge cycler verification, potting/sealing", certificationLevel: "NCVT Electronics + Li-Ion SOP" },
    ],
    relatedSlugs: ["ev-mechanic", "mechatronics-technician", "plc-scada-technician", "solar-pv-technician", "semiconductor-fab-support-technician", "electrician", "fire-safety-technician", "warehouse-automation-technician"],
  },
  {
    slug: "solar-pv-technician",
    urlSlug: "iti-solar-pv-installation-technician-manpower",
    name: "Solar PV Installation Technician",
    shortName: "Solar PV Technician",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Solar Technician + SCGJ / PM-SETU",
    typicalShifts: "Daylight Site & O&M Plant Shifts",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Mobilize certified Solar PV Technicians in 48 hours for utility-scale solar parks and C&I factory rooftops—covering DC string MC4 crimping, inverter commissioning, and O&M checks.",
    targetIndustries: ["Industrial Rooftop EPCs", "Utility Solar Parks", "Cold Storages", "SEZ Campuses"],
    pmSetuReadinessNote:
      "Field-tested on DC Voc polarity checks, I-V curve tracing, ACDB/DCDB SPD termination, and lifeline height safety harnesses.",
    equipmentTable: [
      { role: "DC Module & String Technician", equipmentAndSkills: "MMS torque checks, MC4 waterproof crimping, string Voc/Isc clamp verification", certificationLevel: "NCVT Solar PV / Electrician" },
      { role: "Inverter & SCADA O&M Tech", equipmentAndSkills: "String/central inverter fault resets, pyranometer cleaning, thermography scans", certificationLevel: "SCGJ / NCVT + DC Safety" },
    ],
    relatedSlugs: ["electrician", "lineman", "wireman", "substation-operator", "green-hydrogen-plant-technician", "battery-pack-assembly-technician", "ev-mechanic", "ht-lt-panel-operator"],
  },
  {
    slug: "semiconductor-fab-support-technician",
    urlSlug: "iti-semiconductor-fab-support-technician-manpower",
    name: "Semiconductor Fab Support Technician",
    shortName: "Semiconductor Fab Tech",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electronics/Mechatronics + Cleanroom/ESD",
    typicalShifts: "24×7 ISO-Class Cleanroom Roster",
    deploymentSlaHours: 72,
    minHeadcount: 5,
    directAnswerSummary:
      "ACS deploys cleanroom-ready Semiconductor & OSAT Support Technicians trained in ESD protocol, UPW/CDA utility monitoring, gas cabinet checks, and automated handler loading.",
    targetIndustries: ["ATMP / OSAT Plants", "Semiconductor Fabs", "EMS Electronics", "Precision Optics"],
    pmSetuReadinessNote:
      "PM-SETU aligned screening ensures strict Class 100/1000 gowning discipline, ESD wrist-strap logging, and ultra-pure utility awareness.",
    equipmentTable: [
      { role: "Sub-Fab Utility Support Tech", equipmentAndSkills: "UPW (ultra-pure water), vacuum pumps, CDA compressors, toxic gas scrubber logs", certificationLevel: "NCVT Instrumentation / RAC" },
      { role: "OSAT / SMT Line Support Tech", equipmentAndSkills: "Wafer/die feeder assist, ESD bench grounding checks, cleanroom WIP handling", certificationLevel: "NCVT Electronics + ESD Cert" },
    ],
    relatedSlugs: ["mechatronics-technician", "plc-scada-technician", "battery-pack-assembly-technician", "data-center-cooling-technician", "bms-operator", "cnc-operator", "wtp-stp-operator", "ev-mechanic"],
  },
  {
    slug: "drone-maintenance-technician",
    urlSlug: "iti-drone-maintenance-technician-manpower",
    name: "Drone Maintenance Technician",
    shortName: "Drone Maintenance Tech",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: false,
    isWave2Priority: false,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electronics / Drone Technician (PM-SETU)",
    typicalShifts: "General + Field Operations Roster",
    deploymentSlaHours: 72,
    minHeadcount: 3,
    directAnswerSummary:
      "Hire PM-SETU ITI Drone Technicians for UAV airframe assembly, ESC/flight-controller calibration, LiPo battery bank management, and industrial/agri drone fleet servicing.",
    targetIndustries: ["UAV Manufacturing", "Agri-Tech Spraying", "Pipeline/Solar Inspection", "Logistics Pilots"],
    pmSetuReadinessNote:
      "Assessed on brushless motor balancing, telemetry link tuning, LiPo storage safety, and post-flight vibration fault logs.",
    equipmentTable: [
      { role: "UAV Assembly & Bench Tech", equipmentAndSkills: "Carbon-frame assembly, ESC soldering, IMU/compass calibration, gimbal balance", certificationLevel: "NCVT Drone / Electronics" },
      { role: "Field Fleet Servicing Tech", equipmentAndSkills: "Propeller crack inspection, smart battery cycle logs, nozzle/payload checks", certificationLevel: "PM-SETU UAV Track" },
    ],
    relatedSlugs: ["mechatronics-technician", "ev-mechanic", "battery-pack-assembly-technician", "plc-scada-technician", "solar-pv-technician", "semiconductor-fab-support-technician", "cnc-operator", "cctv-access-control-technician"],
  },
  {
    slug: "plc-scada-technician",
    urlSlug: "iti-plc-scada-technician-manpower",
    name: "PLC & SCADA Technician",
    shortName: "PLC & SCADA Tech",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electronics / Instrumentation + PLC/HMI",
    typicalShifts: "24×7 Automated Plant Shift Support",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "Deploy NCVT-certified PLC & SCADA Technicians within 72 hours for Siemens/Allen-Bradley I/O diagnostics, proximity/photoelectric sensor replacement, VFD tuning, and HMI monitoring.",
    targetIndustries: ["Automotive Assembly", "FMCG & Bottling", "Pharma Packaging", "Automated Warehouses"],
    pmSetuReadinessNote:
      "Evaluated on ladder-logic I/O forcing, Profibus/Modbus fieldbus fault isolation, solenoid valve wiring, and zero-stop line recovery.",
    equipmentTable: [
      { role: "Field Automation Technician", equipmentAndSkills: "Inductive/photo sensors, 24V relay I/O troubleshooting, SMC/Festo pneumatic manifolds", certificationLevel: "NCVT Instrument Mech + PLC" },
      { role: "Control Panel & Drive Tech", equipmentAndSkills: "VFD parameter backup, HMI alarm recovery, SCADA tag logging", certificationLevel: "NCVT Electronics + PM-SETU" },
    ],
    relatedSlugs: ["mechatronics-technician", "bms-operator", "warehouse-automation-technician", "cnc-operator", "ev-mechanic", "semiconductor-fab-support-technician", "ht-lt-panel-operator", "electrician"],
  },
  {
    slug: "mechatronics-technician",
    urlSlug: "iti-mechatronics-technician-manpower",
    name: "Mechatronics Technician",
    shortName: "Mechatronics Tech",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Mechatronics / Tata Tech PM-SETU Hub",
    typicalShifts: "24×7 Smart Factory 3-Shift Roster",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "Contract Mechatronics Technicians bridge mechanical actuation, pneumatics, sensors, and PLC logic—ideal for robotic cells, automated packaging, and EV manufacturing.",
    targetIndustries: ["Robotic Welding Lines", "EV & Electronics OEMs", "FMCG Packaging", "Smart Warehouses"],
    pmSetuReadinessNote:
      "Directly sourced from modernized ITIs equipped with electro-pneumatic kits, robotic cobot teach-pendant basics, and Industry 4.0 sensors.",
    equipmentTable: [
      { role: "Electro-Pneumatic Line Tech", equipmentAndSkills: "5/2 directional valves, servo/stepper drives, limit switches, vision sensors", certificationLevel: "NCVT Mechatronics" },
      { role: "Robotic Cell Support Tech", equipmentAndSkills: "Pick-and-place gripper upkeep, light curtain safety resets, lubrication", certificationLevel: "PM-SETU Industry 4.0" },
    ],
    relatedSlugs: ["plc-scada-technician", "cnc-operator", "ev-mechanic", "warehouse-automation-technician", "semiconductor-fab-support-technician", "millwright-mechanic", "fitter", "industrial-maintenance-technician"],
  },
  {
    slug: "green-hydrogen-plant-technician",
    urlSlug: "iti-green-hydrogen-plant-technician-manpower",
    name: "Green Hydrogen Plant Technician",
    shortName: "Green Hydrogen Tech",
    category: "New-Age / PM-SETU High-Growth",
    categorySlug: "new-age-pm-setu",
    isPmSetuNewAge: true,
    isWave1Priority: false,
    isWave2Priority: false,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Chemical/Instrument/Electrician + Hazmat",
    typicalShifts: "24×7 Continuous Process Plant Roster",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS supplies PM-SETU aligned Process & Utility Support Technicians for electrolyzer skids, DM water treatment, high-pressure gas compression, and ATEX-zone safety patrols.",
    targetIndustries: ["Green Hydrogen Hubs", "Petrochemical Refineries", "Steel Decarbonization", "Fertilizer Plants"],
    pmSetuReadinessNote:
      "Screened on LEL gas detector calibration, high-pressure tube fitting tightness, DM water conductivity checks, and ATEX LOTO compliance.",
    equipmentTable: [
      { role: "Electrolyzer Utility Tech", equipmentAndSkills: "DM water polishing loop, rectifier DC monitoring, KOH lye circulation", certificationLevel: "NCVT AOCP / Instrument" },
      { role: "Gas Compression & Safety Tech", equipmentAndSkills: "LEL H2 sniffers, flame arrestor checks, stainless tube compression fittings", certificationLevel: "NCVT + Process Hazmat" },
    ],
    relatedSlugs: ["solar-pv-technician", "wtp-stp-operator", "plc-scada-technician", "fire-safety-technician", "boiler-attendant", "pump-operator", "substation-operator", "industrial-maintenance-technician"],
  },

  // ── 5. MECHANICAL, PLUMBING & UTILITIES (7) ────────────────────────────────
  {
    slug: "plumber",
    urlSlug: "iti-plumber-manpower",
    name: "ITI Plumber",
    shortName: "Plumber",
    category: "Mechanical, Plumbing & Utilities",
    categorySlug: "mechanical-plumbing-utilities",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Plumber + Hydro-Testing",
    typicalShifts: "General + 24×7 Commercial Shift Watch",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Contract NCVT/SCVT ITI Plumbers deployed in 48 hours for industrial piping, PPR/CPVC/GI risers, pneumatic flushing, sanitary core upkeep, and hydro-testing in facilities.",
    targetIndustries: ["IT Parks", "Hospitals", "Hotels & Malls", "Industrial Plants"],
    pmSetuReadinessNote:
      "Screened on pipe threading, PPR fusion welding, PRV (pressure reducing valve) calibration, and zero-leakage riser isolation.",
    equipmentTable: [
      { role: "Commercial Utility Plumber", equipmentAndSkills: "UPVC/CPVC/PPR thermal fusion, hydro-pneumatic booster lines, PRV valves", certificationLevel: "NCVT ITI Plumber" },
      { role: "Sanitary & Drain Line Tech", equipmentAndSkills: "Sensor urinal valves, grease traps, CI drainage desilting, sump check valves", certificationLevel: "SCVT/NCVT Plumber" },
    ],
    relatedSlugs: ["pump-operator", "wtp-stp-operator", "fire-safety-technician", "hvac-technician", "wireman", "electrician", "fitter", "industrial-maintenance-technician"],
  },
  {
    slug: "pump-operator",
    urlSlug: "iti-pump-operator-manpower",
    name: "Pump Operator",
    categorySlug: "mechanical-plumbing-utilities",
    shortName: "Pump Operator",
    category: "Mechanical, Plumbing & Utilities",
    isWave1Priority: false,
    isWave2Priority: true,
    isPmSetuNewAge: false,
    skillTier: "skilled",
    certificationBadge: "NCVT Pump Operator-cum-Mechanic",
    typicalShifts: "24×7 Utility Pump-House Roster",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "Hire NCVT-certified Pump Operators within 48 hours for industrial intake pumphouses, hydro-pneumatic boosters, fire jockey pumps, and dewatering utilities.",
    targetIndustries: ["Municipal Estates", "Food & Beverage", "Ports & Steel", "Large Townships"],
    pmSetuReadinessNote:
      "Tested on mechanical seal leaks, gland packing replacement, priming air release, and suction cavitation diagnosis.",
    equipmentTable: [
      { role: "Centrifugal & Booster Operator", equipmentAndSkills: "Grundfos/Kirloskar multistage pumps, NRV checks, pressure-switch cut-in logs", certificationLevel: "NCVT Pump Operator" },
      { role: "Dewatering & Intake Tech", equipmentAndSkills: "Submersible slurry pumps, gland packing adjustment, starter overload resets", certificationLevel: "SCVT Pump / Mechanic" },
    ],
    relatedSlugs: ["wtp-stp-operator", "plumber", "fire-safety-technician", "chiller-plant-operator", "boiler-attendant", "electrician", "fitter", "industrial-maintenance-technician"],
  },
  {
    slug: "wtp-stp-operator",
    urlSlug: "iti-wtp-stp-operator-manpower",
    name: "WTP / STP (Water & Sewage Treatment) Operator",
    shortName: "WTP/STP Operator",
    category: "Mechanical, Plumbing & Utilities",
    categorySlug: "mechanical-plumbing-utilities",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Pump/Plumber/AOCP + PCB Log Compliance",
    typicalShifts: "24×7 Zero-Liquid-Discharge / STP Roster",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "Deploy trained WTP, ETP, and STP Operators in 48 hours to manage MBBR/MBR aeration, RO/DM skids, chemical dosing, and State Pollution Control Board outlet logs.",
    targetIndustries: ["IT Campuses", "Pharma & Chemicals", "Hospitals", "Hotels & SEZs"],
    pmSetuReadinessNote:
      "Trained on MLSS/SVI jar tests, chlorine/alum dosing pumps, filter-press dewatering, and SPCB OCEMS online compliance monitoring.",
    equipmentTable: [
      { role: "STP / ETP Process Operator", equipmentAndSkills: "MBBR/MBR blowers, sludge recirculation, MLSS, pH/COD daily logs", certificationLevel: "NCVT AOCP / Pump Tech" },
      { role: "WTP / RO Skid Technician", equipmentAndSkills: "RO membrane CIP cleaning, multi-grade sand & softener backwash, TDS checks", certificationLevel: "NCVT Utility Technician" },
    ],
    relatedSlugs: ["pump-operator", "plumber", "boiler-attendant", "chiller-plant-operator", "green-hydrogen-plant-technician", "fire-safety-technician", "electrician", "industrial-maintenance-technician"],
  },
  {
    slug: "fire-safety-technician",
    urlSlug: "iti-fire-safety-technician-manpower",
    name: "Fire & Safety Technician",
    shortName: "Fire & Safety Tech",
    category: "Mechanical, Plumbing & Utilities",
    categorySlug: "mechanical-plumbing-utilities",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Fire Tech & Industrial Safety / NIFS",
    typicalShifts: "24×7 Plant & High-Rise Fire Watch",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS supplies NCVT Fire & Safety Technicians in 48 hours for hydrant/sprinkler pressure maintenance, diesel fire pump tests, addressable FAS troubleshooting, and hot-work standbys.",
    targetIndustries: ["Petrochem & Warehouses", "Data Centers", "High-Rise IT Parks", "Hospitals"],
    pmSetuReadinessNote:
      "Evaluated on weekly diesel/main fire pump auto-start drills, FM-200 cylinder pressure gauges, SCBA readiness, and permit-to-work audits.",
    equipmentTable: [
      { role: "Fire System Maintenance Tech", equipmentAndSkills: "Hydrant ring pressure checks, sprinkler deluge valves, diesel pump batteries", certificationLevel: "NCVT Fire & Safety" },
      { role: "FAS & Extinguisher Inspector", equipmentAndSkills: "Addressable smoke/beam detectors, ABC/CO2 hydro-test tracking, evacuation drills", certificationLevel: "NCVT Safety + PSARA Drill" },
    ],
    relatedSlugs: ["cctv-access-control-technician", "bms-operator", "pump-operator", "ht-lt-panel-operator", "data-center-cooling-technician", "boiler-attendant", "plumber", "electrician"],
  },
  {
    slug: "lift-elevator-technician",
    urlSlug: "iti-lift-elevator-maintenance-technician-manpower",
    name: "Lift / Elevator Maintenance Technician",
    shortName: "Elevator Technician",
    category: "Mechanical, Plumbing & Utilities",
    categorySlug: "mechanical-plumbing-utilities",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Lift & Escalator Mechanic / Electrician",
    typicalShifts: "24×7 Rescue & Campus Shift Support",
    deploymentSlaHours: 72,
    minHeadcount: 3,
    directAnswerSummary:
      "Trained ITI Lift & Escalator Mechanics deployed for passenger/freight elevator first-level response, ARD rescue drills, door sensor calibration, and OEM AMC supervision.",
    targetIndustries: ["Grade-A Towers", "Multi-Specialty Hospitals", "Malls & Airports", "Warehouses"],
    pmSetuReadinessNote:
      "Screened on manual emergency lowering (ARD/brake release), shaft limit-switch inspection, and intercom/trap rescue SOPs.",
    equipmentTable: [
      { role: "Campus Lift Duty Technician", equipmentAndSkills: "Manual rescue operations, door interlock cleaning, ARD battery & leveling checks", certificationLevel: "NCVT Lift Mechanic / Elec" },
      { role: "Freight & Goods Hoist Tech", equipmentAndSkills: "Industrial cargo lift limit switches, wire-rope lubrication inspection, VFD drives", certificationLevel: "NCVT Electrician + Hoist SOP" },
    ],
    relatedSlugs: ["electrician", "bms-operator", "hvac-technician", "fire-safety-technician", "forklift-mhe-technician", "industrial-maintenance-technician", "plc-scada-technician", "wireman"],
  },
  {
    slug: "diesel-mechanic",
    urlSlug: "iti-diesel-mechanic-manpower",
    name: "ITI Diesel Mechanic",
    shortName: "Diesel Mechanic",
    category: "Mechanical, Plumbing & Utilities",
    categorySlug: "mechanical-plumbing-utilities",
    isPmSetuNewAge: false,
    isWave1Priority: false,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT/SCVT Mechanic Diesel",
    typicalShifts: "General + 2-Shift Fleet/Utility Yard",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "Hire NCVT Mechanic Diesel staff in 48 hours for DG engine overhauls, diesel forklift servicing, compressor fleets, and heavy construction earthmoving equipment maintenance.",
    targetIndustries: ["Logistics Yards", "Mining & Ports", "DG Service Fleets", "EPC Infra"],
    pmSetuReadinessNote:
      "Practical checks cover CRDI injector bleeding, compression pressure gauges, valve tappet clearance, and cooling radiator flushing.",
    equipmentTable: [
      { role: "Heavy Engine Maintenance Tech", equipmentAndSkills: "Cummins/Kirloskar B & C-checks, fuel injection pumps, turbo & gasket service", certificationLevel: "NCVT Mechanic Diesel" },
      { role: "Diesel Forklift & Fleet Tech", equipmentAndSkills: "Air/fuel filter schedules, brake master cylinders, hydraulic mast hoses", certificationLevel: "SCVT/NCVT Diesel" },
    ],
    relatedSlugs: ["dg-set-operator", "forklift-mhe-technician", "ev-mechanic", "millwright-mechanic", "pump-operator", "fitter", "industrial-maintenance-technician", "cold-storage-technician"],
  },
  {
    slug: "industrial-maintenance-technician",
    urlSlug: "iti-industrial-maintenance-technician-manpower",
    name: "Industrial Maintenance Technician",
    shortName: "Industrial Maint. Tech",
    category: "Mechanical, Plumbing & Utilities",
    categorySlug: "mechanical-plumbing-utilities",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Multi-Skill (Electro-Mechanical)",
    typicalShifts: "24×7 Multi-Craft Plant Maintenance",
    deploymentSlaHours: 48,
    minHeadcount: 5,
    directAnswerSummary:
      "Contract Electro-Mechanical Industrial Maintenance Technicians deployed in 48 hours for conveyor uptime, utility pumps, compressed air headers, and zero-breakdown TPM schedules.",
    targetIndustries: ["FMCG & Bottling", "Pharma Packaging", "Auto & Tire Plants", "Logistics Hubs"],
    pmSetuReadinessNote:
      "Multi-craft assessment blends single/three-phase motor fault checks, belt-chain tensioning, pneumatic FRL servicing, and CMMS job closure.",
    equipmentTable: [
      { role: "Multi-Craft Utility Tech", equipmentAndSkills: "Screw air compressors, dryers, chilled-water headers, belt/chain conveyors", certificationLevel: "NCVT Fitter / Electrician" },
      { role: "Preventive TPM Technician", equipmentAndSkills: "Vibration & thermal gun checks, oil top-up schedules, downtime MTTR logging", certificationLevel: "NCVT Multi-Craft + TPM" },
    ],
    relatedSlugs: ["fitter", "millwright-mechanic", "electrician", "plc-scada-technician", "mechatronics-technician", "pump-operator", "hvac-maintenance-technician", "forklift-mhe-technician"],
  },

  // ── 6. LOGISTICS & SMART WAREHOUSING (4) ───────────────────────────────────
  {
    slug: "forklift-mhe-technician",
    urlSlug: "iti-forklift-mhe-technician-manpower",
    name: "Forklift / MHE Maintenance Technician",
    shortName: "Forklift / MHE Tech",
    category: "Logistics & Smart Warehousing",
    categorySlug: "logistics-smart-warehousing",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Diesel/Electrical + MHE Safety Cert",
    typicalShifts: "24×7 E-Commerce & 3PL Fulfillment Shifts",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS deploys specialized Forklift & MHE Maintenance Technicians in 48 hours for reach trucks, BOPTs, VNA stackers, battery charging bays, and hydraulic mast safety.",
    targetIndustries: ["E-Commerce FC Parks", "3PL Warehouses", "Inland Container Depots", "Cold Chain"],
    pmSetuReadinessNote:
      "Verified on Curtis/Zapi motor controller diagnostics, 48V traction battery watering, polyurethane caster changes, and tilt-cylinder seal kits.",
    equipmentTable: [
      { role: "Battery MHE / Reach-Truck Tech", equipmentAndSkills: "BOPT, reach-truck hydraulic hoses, Curtis fault codes, traction battery charging", certificationLevel: "NCVT Electrician / MMV" },
      { role: "Counterbalance Forklift Tech", equipmentAndSkills: "3T–5T diesel/LPG mast chains, steer-axle kingpins, load-backrest safety audits", certificationLevel: "NCVT Diesel + MHE Cert" },
    ],
    relatedSlugs: ["warehouse-automation-technician", "cold-storage-technician", "diesel-mechanic", "electrician", "industrial-maintenance-technician", "ev-mechanic", "cctv-access-control-technician", "fitter"],
  },
  {
    slug: "warehouse-automation-technician",
    urlSlug: "iti-warehouse-automation-technician-manpower",
    name: "Warehouse Automation Technician",
    shortName: "Warehouse Auto Tech",
    category: "Logistics & Smart Warehousing",
    categorySlug: "logistics-smart-warehousing",
    isPmSetuNewAge: true,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "highlySkilled",
    certificationBadge: "NCVT Electronics / Mechatronics + Conveyor/ASRS",
    typicalShifts: "24×7 Fulfillment Sortation Hub Shifts",
    deploymentSlaHours: 72,
    minHeadcount: 4,
    directAnswerSummary:
      "Hire Warehouse Automation Technicians in 72 hours for high-speed cross-belt sorters, barcode tunnel scanners, motorized roller conveyors, and AS/RS shuttle reliability.",
    targetIndustries: ["E-Commerce Sortation", "Automated 3PL Hubs", "Pharma Distribution", "Air Cargo"],
    pmSetuReadinessNote:
      "Evaluated on Cognex/Sick photo-eye cleaning, VFD conveyor belt tracking, diverter solenoid replacement, and peak-sale uptime support.",
    equipmentTable: [
      { role: "Sorter & Conveyor Line Tech", equipmentAndSkills: "Cross-belt & MDR roller drives, tracking adjustment, VFD & photo-sensor resets", certificationLevel: "NCVT Mechatronics / Elec" },
      { role: "AS/RS & Dock Leveler Tech", equipmentAndSkills: "Hydraulic dock levelers, sectional doors, automated shuttle optical alignment", certificationLevel: "NCVT Electronics + PLC" },
    ],
    relatedSlugs: ["forklift-mhe-technician", "plc-scada-technician", "mechatronics-technician", "cctv-access-control-technician", "cold-storage-technician", "electrician", "industrial-maintenance-technician", "bms-operator"],
  },
  {
    slug: "cold-storage-technician",
    urlSlug: "iti-cold-storage-technician-manpower",
    name: "Cold Storage Refrigeration Technician",
    shortName: "Cold Storage Tech",
    category: "Logistics & Smart Warehousing",
    categorySlug: "logistics-smart-warehousing",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT RAC + Ammonia/Freon Cold Chain Safety",
    typicalShifts: "24×7 Blast Freezer & Reefer Plant",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "Deploy NCVT-certified Cold Storage Technicians within 48 hours to manage -25°C blast freezers, ammonia/R404A compressors, evaporator defrost cycles, and temperature audit trails.",
    targetIndustries: ["Agri & Seafood Exports", "Quick-Commerce Dark Stores", "Pharma Cold Chain", "Dairy Plants"],
    pmSetuReadinessNote:
      "Trained in ammonia PPE emergency isolation, expansion valve superheat tuning, insulated dock-shelter seal upkeep, and HACCP telemetry logs.",
    equipmentTable: [
      { role: "Compressor & Blast Freezer Tech", equipmentAndSkills: "Bitzer/Kirloskar screw/recip compressors, ammonia/R404A purging, oil return checks", certificationLevel: "NCVT RAC + Ammonia Safety" },
      { role: "Cold-Room Evaporator & Dock Tech", equipmentAndSkills: "Hot-gas defrost timers, strip-curtain & dock seal repairs, data-logger audits", certificationLevel: "SCVT/NCVT RAC" },
    ],
    relatedSlugs: ["hvac-technician", "chiller-plant-operator", "forklift-mhe-technician", "warehouse-automation-technician", "hvac-maintenance-technician", "dg-set-operator", "electrician", "fire-safety-technician"],
  },
  {
    slug: "cctv-access-control-technician",
    urlSlug: "iti-cctv-access-control-technician-manpower",
    name: "CCTV & Access Control Technician",
    shortName: "CCTV & Access Tech",
    category: "Logistics & Smart Warehousing",
    categorySlug: "logistics-smart-warehousing",
    isPmSetuNewAge: false,
    isWave1Priority: true,
    isWave2Priority: true,
    skillTier: "skilled",
    certificationBadge: "NCVT Electronics / ICTSM + Biometric/IP Network",
    typicalShifts: "General + 24×7 Gate Security Infra",
    deploymentSlaHours: 48,
    minHeadcount: 4,
    directAnswerSummary:
      "ACS deploys ITI Electronics / ICTSM Technicians in 48 hours to maintain IP CCTV grids, ANPR boom barriers, RFID/biometric turnstiles, and NVR redundancy under unified PSARA SLAs.",
    targetIndustries: ["3PL Fulfillment Parks", "IT SEZs", "Manufacturing Gates", "Hospitals & Banks"],
    pmSetuReadinessNote:
      "Screened on PoE switch VLAN checks, fiber-optic media converter troubleshooting, Hikvision/Axis NVR RAID health, and turnstile solenoid swaps.",
    equipmentTable: [
      { role: "IP CCTV & NVR Field Tech", equipmentAndSkills: "PTZ/ANPR bullet cameras, PoE switches, Cat6/fiber termination, NVR storage logs", certificationLevel: "NCVT Electronics / ICTSM" },
      { role: "Gate Access & Boom Barrier Tech", equipmentAndSkills: "Flap barriers, UHF RFID readers, magnetic locks, biometric attendance sync", certificationLevel: "NCVT + ELV Systems" },
    ],
    relatedSlugs: ["bms-operator", "fire-safety-technician", "warehouse-automation-technician", "forklift-mhe-technician", "wireman", "electrician", "plc-scada-technician", "data-center-cooling-technician"],
  },
];

// Fast O(1) lookups
const TRADE_BY_URL_SLUG = new Map<string, ItiTrade>();
const TRADE_BY_SLUG = new Map<string, ItiTrade>();

for (const trade of ITI_TRADES) {
  TRADE_BY_URL_SLUG.set(trade.urlSlug, trade);
  TRADE_BY_SLUG.set(trade.slug, trade);
}

export function getItiTradeByUrlSlug(urlSlug: string): ItiTrade | undefined {
  const normalized = urlSlug.toLowerCase().trim();
  const direct = TRADE_BY_URL_SLUG.get(normalized);
  if (direct) return direct;

  // PDF alias resolution so shorthand links work without 404s
  const aliases: Record<string, string> = {
    "iti-rac-technician-manpower": "iti-hvac-technician-manpower",
    "iti-refrigeration-air-conditioning-technician-manpower": "iti-hvac-technician-manpower",
    "iti-cnc-vmc-machine-operator-manpower": "iti-cnc-operator-manpower",
    "iti-cnc-machine-operator-manpower": "iti-cnc-operator-manpower",
    "iti-welder-tig-mig-arc-manpower": "iti-welder-manpower",
    "iti-fire-and-safety-technician-manpower": "iti-fire-safety-technician-manpower",
    "iti-solar-pv-technician-manpower": "iti-solar-pv-installation-technician-manpower",
    "iti-battery-pack-tech-manpower": "iti-battery-pack-assembly-technician-manpower",
    "iti-lift-elevator-technician-manpower": "iti-lift-elevator-maintenance-technician-manpower",
  };
  const resolved = aliases[normalized];
  return resolved ? TRADE_BY_URL_SLUG.get(resolved) : undefined;
}

export function getItiTradeBySlug(slug: string): ItiTrade | undefined {
  return TRADE_BY_SLUG.get(slug.toLowerCase().trim());
}

export function isItiManpowerSlug(slug: string): boolean {
  const s = slug.toLowerCase().trim();
  return s.startsWith("iti-") && s.endsWith("-manpower") && Boolean(getItiTradeByUrlSlug(s));
}

export function getRelatedItiTrades(trade: ItiTrade, limit = 8): ItiTrade[] {
  const results: ItiTrade[] = [];
  for (const rSlug of trade.relatedSlugs) {
    const found = TRADE_BY_SLUG.get(rSlug);
    if (found && found.slug !== trade.slug) results.push(found);
    if (results.length >= limit) break;
  }
  return results;
}
