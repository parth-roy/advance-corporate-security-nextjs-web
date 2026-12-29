// src/lib/ka-faqs.ts
// Single source of truth for Bengaluru & Karnataka procurement FAQs.
// Both visible UI copy and FAQPage JSON-LD MUST render from this array so they cannot drift.
// Note: Verify SLA, team size, OSH Code Karnataka rules, and wage stay status with counsel before publishing.

export const kaProcurementFaqs: ReadonlyArray<readonly [string, string]> = [
  [
    "How quickly can ACS deploy warehouse or factory workers in Bengaluru?",
    "Plan for 24–48 hours for a standard batch once the purchase order, shift timings and site requirements are confirmed. Larger ramps are scheduled in phases so identity, age and bank checks finish before workers reach your gate. Confirm dates on +91 93314 88999.",
  ],
  [
    "What is the minimum wage for unskilled workers in Bengaluru?",
    "Under Karnataka’s 22 May 2026 notification (No. KAE 411 LWA 2023), the Zone 1 unskilled rate is ₹24,407.23 a month, including ₹1,030.80 dearness allowance. Employer contributions, bonus and service charges are extra. The notification is under High Court challenge, with no stay reported as of 8 December 2026.",
  ],
  [
    "How do Karnataka Zone 1, Zone 2 and Zone 3 wages differ?",
    "Zone 1 is Greater Bengaluru, Zone 2 covers other city corporations and district headquarters, and Zone 3 the remaining areas. Monthly unskilled rates are ₹24,407, ₹22,282 and ₹20,350. Your site’s exact location decides the zone, so confirm it before comparing quotes.",
  ],
  [
    "What compliance documents will we receive each month?",
    "The monthly billing pack includes UAN-linked EPF ECR with TRRN proof, ESIC or insurance receipts, bank salary transfers, attendance muster and wage sheets. Labour Welfare Fund proof follows when paid. Ask for a sample pack before signing.",
  ],
  [
    "Do we still need a CLRA licence or Form V?",
    "The CLRA Act was repealed on 21 November 2025 and replaced by the OSH Code. A contractor now needs a licence from 50 contract workers, not 20. Forms used in Karnataka depend on state rules, so ask your contractor for its current licence.",
  ],
  [
    "Are we liable if a manpower contractor fails to pay wages?",
    "Yes. Under section 55 of the OSH Code, if a contractor pays late or short, the principal employer must pay the wages owed and may recover them from the contractor. Check bank salary proof and statutory challans every month.",
  ],
  [
    "What is the minimum team size, and can ACS take over existing workers?",
    "Teams start from 5 workers and scale to 500 or more across shifts. For existing workers, ACS verifies identity and bank details, links or creates UANs, issues appointment letters and moves them to direct payroll after agreeing the transition date.",
  ],
  [
    "Which Bengaluru industrial areas does ACS cover?",
    "From its HSR Layout office, ACS serves Peenya, Nelamangala, Dobbaspet, Bommasandra, Jigani, Electronic City, Whitefield, Hoskote, Devanahalli and Bidadi with industrial manpower, loaders, factory helpers, housekeeping, MEP technicians and direct placement.",
  ],
] as const;

export const kaProcurementFaqObjects: { question: string; answer: string }[] =
  kaProcurementFaqs.map(([question, answer]) => ({ question, answer }));
