// src/lib/anshJobsSeed.ts
// Active Verified Urgent Hiring Requirements — Sri City Industrial Park (Andhra Pradesh)

export interface SeedJob {
  _id: string;
  title: string;
  category: string;
  vacancy: string;
  jobType: "Full-time" | "Part-time" | "Both";
  isContractual: boolean;
  workLocationType: "Work from Office" | "Work from Home" | "Field Job";
  city: string;
  locality: string;
  salaryMin: number;
  salaryMax: number;
  isSalaryNegotiable?: boolean;
  salaryText?: string;
  hasIncentives: boolean;
  incentivesText: string;
  salaryBreakdown?: {
    basePay?: number;
    pfDeduction?: number;
    esicDeduction?: number;
    inHandEstimated?: number;
    incentivesAmount?: number;
    estimatedGross?: number;
  };
  benefits: string[];
  shift: "Day" | "Night" | "Rotational" | "Flexible";
  workingDays: string;
  requiresDeposit: boolean;
  depositDetails?: string;
  gender: "Male" | "Female" | "Any";
  qualification: string;
  expMin: number;
  expMax: number;
  skills: string[];
  assetsNeeded: string[];
  documentsRequired: string[];
  description: string;
  posterImage?: string;
  contactPhone?: string;
  status: "active" | "closed";
  createdAt: string;
}

export const SRI_CITY_URGENT_JOBS: SeedJob[] = [
  {
    _id: "694400011310c89491566201",
    title: "Female Packing Workers (Direct Factory Hiring)",
    category: "Workforce Outsourcing & Manpower",
    vacancy: "100 Vacancies (Urgent Hiring)",
    jobType: "Full-time",
    isContractual: false,
    workLocationType: "Work from Office",
    city: "Sri City",
    locality: "Sri City Industrial Park (Satyavedu / Tada), Tirupati Dist., AP",
    salaryMin: 13608,
    salaryMax: 13608,
    isSalaryNegotiable: false,
    salaryText: "₹13,608 / Month Net In-Hand + OT ₹63/hr",
    hasIncentives: true,
    incentivesText: "Overtime ₹63/hr + PF & ESIC Medical Cover + Canteen",
    salaryBreakdown: {
      basePay: 13608,
      inHandEstimated: 13608,
      incentivesAmount: 63,
      estimatedGross: 15800,
    },
    benefits: [
      "PF + ESIC Medical Cover",
      "100% Free Joining (Zero Fees)",
      "Safe Women-Friendly Plant",
      "On-Time Bank Salary + Canteen",
      "Overtime Pay ₹63/hr",
      "Spot Selection • No Security Deposit",
    ],
    shift: "Rotational",
    workingDays: "6 Days Working (8-Hr Shift + OT ₹63/hr)",
    requiresDeposit: false,
    gender: "Female",
    qualification: "Women (18–35 Yrs) • Freshers Welcome",
    expMin: 0,
    expMax: 3,
    skills: [
      "Finished Goods & Box Packing",
      "Carton Taping & Labelling",
      "Production Line Visual Check",
      "Batch Sorting & Dispatch Prep",
    ],
    assetsNeeded: [],
    documentsRequired: [
      "Aadhaar Card (Original & Copy)",
      "Bank Passbook / Account Copy",
      "2 Passport Size Color Photographs",
    ],
    description:
      "Direct Factory Hiring by Advance Corporate Security (ACS) for 100 Urgent Vacancies of Female Packing Workers at Sri City Industrial Park (Satyavedu / Tada), Tirupati District, Andhra Pradesh.\n\n" +
      "• Net Take-Home Salary: ₹13,608 / month Net In-Hand + Overtime ₹63/hour.\n" +
      "• Statutory & Plant Welfare: PF + ESIC Medical Cover, On-Time Bank Salary, Subsidized Canteen, Safe Women-Friendly Plant.\n" +
      "• Zero Charges: 100% Free Joining — No Agency Fees and No Security Deposit (Spot Selection).\n" +
      "• Eligibility: Women candidates aged 18–35 years (Freshers Welcome).\n" +
      "• Ideal For Candidates Commuting From: Sullurupeta, Tada, Satyavedu, Varadaiahpalem & Gummidipoondi.\n" +
      "• Walk-In Documents: Bring Aadhaar Card, Bank Passbook & 2 Photos.\n" +
      "• Immediate Interview Helpline (Call / WhatsApp): +91 93314 88999.",
    posterImage: "/images/careers/sri-city-female-packing-workers.jpg",
    contactPhone: "+91 93314 88999",
    status: "active",
    createdAt: "2026-12-18T07:00:00.000Z",
  },
  {
    _id: "694400021310c89491566202",
    title: "Site Supervisor & Field Mobilizer (Sri City Site)",
    category: "Operations & Supervision",
    vacancy: "Urgent Local Hiring (Immediate Joining)",
    jobType: "Full-time",
    isContractual: false,
    workLocationType: "Field Job",
    city: "Sri City",
    locality: "Sri City Industrial Park (Tada / Satyavedu / Sullurupeta), AP",
    salaryMin: 15000,
    salaryMax: 15000,
    isSalaryNegotiable: false,
    salaryText: "₹15,000 Fixed / Month + ₹200 / Joinee (15 Days) + Petrol",
    hasIncentives: true,
    incentivesText: "₹200 per Joinee (after 15 days completion) + Petrol Allowance",
    salaryBreakdown: {
      basePay: 15000,
      inHandEstimated: 15000,
      incentivesAmount: 200,
      estimatedGross: 15000,
    },
    benefits: [
      "Direct Company Payroll (ACS)",
      "₹200 / Joinee Incentive (15 Days Retention)",
      "Petrol / Field Travel Allowance",
      "Fast-Track Growth to Area Manager",
      "PF & ESIC Statutory Coverage",
    ],
    shift: "Day",
    workingDays: "6 Days Working (On-Site & Field Outreach)",
    requiresDeposit: false,
    gender: "Male",
    qualification: "Male (21–35 Yrs) • Fluent Telugu + Basic English/Hindi",
    expMin: 1,
    expMax: 5,
    skills: [
      "Daily Female Worker Sourcing & Mobilization",
      "On-Site Attendance, Shifts & Staff Retention",
      "Field Outreach (Tada, Sullurupeta & Satyavedu)",
      "Plant Coordination & Daily Reporting to ACS",
      "Fluent Telugu + Basic English/Hindi",
    ],
    assetsNeeded: [
      "Own Bike / Two-Wheeler Preferred",
      "Strong Local Network in Tada / Satyavedu / Sullurupeta",
    ],
    documentsRequired: [
      "Aadhaar Card & PAN Card",
      "Driving Licence & Two-Wheeler RC",
      "Bank Passbook / Account Proof",
      "2 Passport Size Photographs",
    ],
    description:
      "Immediate Local Hiring by Advance Corporate Security (ACS) for Site Supervisor & Field Mobilizer at Sri City Industrial Park (Tada / Satyavedu / Sullurupeta), Tirupati District, Andhra Pradesh.\n\n" +
      "• Compensation: ₹15,000 Fixed / Month + ₹200 per Joinee (after 15 days retention) + Petrol Allowance on Direct Company Payroll.\n" +
      "• Key Responsibilities:\n" +
      "  1. Daily Female Worker Sourcing & Mobilization for Sri City factories.\n" +
      "  2. On-Site Attendance tracking, shift management & staff retention.\n" +
      "  3. Field Outreach across Tada, Sullurupeta, Satyavedu & surrounding belts.\n" +
      "  4. Plant Coordination & Daily Reporting to ACS Operations.\n" +
      "• Eligibility: Male candidates aged 21–35 years, Fluent in Telugu + Basic English/Hindi, Own Bike Preferred, Strong Local Network.\n" +
      "• Career Growth: Clear promotion track to Area Manager.\n" +
      "• Immediate Interview Helpline (Call / WhatsApp): +91 93314 88999.",
    posterImage: "/images/careers/sri-city-site-supervisor-mobilizer.jpg",
    contactPhone: "+91 93314 88999",
    status: "active",
    createdAt: "2026-12-18T07:00:00.000Z",
  },
];

// Backward-compatible export symbol consumed by existing routes
export const ANSH_FURNITURE_JOBS = SRI_CITY_URGENT_JOBS;
