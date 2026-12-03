// ============================================================
// ACS — Delhi NCR Unified Statutory Wage Constants
// SINGLE SOURCE OF TRUTH for Delhi & NCR wage data across the platform
//
// Source: Office of the Labour Commissioner, Govt. of NCT of Delhi
//         (Order F.No.12(142)/02/MW/VII/Partfile) & Haryana/UP NCR Schedules
//         Semi-annual DA revision cycle: April & October
// ============================================================

export type NCRSkillLevel = "unskilled" | "semiSkilled" | "skilled" | "highlySkilled";

export const NCR_WAGES_DELHI = {
  unskilled: { monthly: 17494, daily: 673 },
  semiSkilled: { monthly: 19279, daily: 742 },
  skilled: { monthly: 21215, daily: 816 },
  highlySkilled: { monthly: 23000, daily: 885 },
} as const;

export const NCR_EPF_EMPLOYER_RATE = 0.13; // 13.00%
export const NCR_ESIC_EMPLOYER_RATE = 0.0325; // 3.25% (<= ₹21,000 gross)
export const NCR_WC_GPA_RATE = 0.02; // 2.00% fallback when gross > ₹21,000
export const NCR_BONUS_RATE = 0.0833; // 8.33%
export const NCR_GRATUITY_RATE = 0.0481; // 4.81%

export const NCR_LWF = {
  delhi: { employee: 0.75, employer: 2.25, cadence: "biannual" as const },
  haryana: { employee: 25, employer: 50, cadence: "monthly/biannual" as const },
} as const;

export const NCR_CURRENT_PERIOD = "April 2026 – September 2026 (DA Cycle)";
export const NCR_VDA_REVISION_MONTHS = ["April", "October"] as const;

export function getNCRMonthlyWage(skill: NCRSkillLevel): number {
  return NCR_WAGES_DELHI[skill].monthly;
}

export function computeNCREmployerCost(skill: NCRSkillLevel): {
  basicWage: number;
  epf: number;
  esicOrWc: number;
  bonus: number;
  gratuity: number;
  lwfPerMonth: number;
  totalCTC: number;
} {
  const basicWage = getNCRMonthlyWage(skill);
  const epf = Math.round(basicWage * NCR_EPF_EMPLOYER_RATE);
  const esicOrWc =
    basicWage <= 21000
      ? Math.round(basicWage * NCR_ESIC_EMPLOYER_RATE)
      : Math.round(basicWage * NCR_WC_GPA_RATE);
  const bonus = Math.round(basicWage * NCR_BONUS_RATE);
  const gratuity = Math.round(basicWage * NCR_GRATUITY_RATE);
  const lwfPerMonth = 1;

  return {
    basicWage,
    epf,
    esicOrWc,
    bonus,
    gratuity,
    lwfPerMonth,
    totalCTC: basicWage + epf + esicOrWc + bonus + gratuity + lwfPerMonth,
  };
}

export const NCR_DELHI_WAGE_NOTE = `Delhi NCT Minimum Wages Act — Unskilled ₹${NCR_WAGES_DELHI.unskilled.monthly.toLocaleString("en-IN")} / Semi-Skilled ₹${NCR_WAGES_DELHI.semiSkilled.monthly.toLocaleString("en-IN")} / Skilled ₹${NCR_WAGES_DELHI.skilled.monthly.toLocaleString("en-IN")} per month (${NCR_CURRENT_PERIOD}) with full EPF (13%), ESIC (3.25%), Bonus (8.33%) & LWF compliance.`;
