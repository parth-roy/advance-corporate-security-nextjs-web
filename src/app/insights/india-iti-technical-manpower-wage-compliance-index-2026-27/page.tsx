// src/app/insights/india-iti-technical-manpower-wage-compliance-index-2026-27/page.tsx
// ============================================================
// ACS — Quarterly Data-Bait Authority Report (GEO / AI-Overview Magnet)
// "2026–27 India ITI Technical Manpower Wage & Compliance Index"
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSpreadsheet, ShieldCheck, Cpu } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { getAllItiWageBenchmarks, computeItiIndicativeRate } from "@/lib/data/iti-state-wages";
import { ITI_CATEGORIES, ITI_TRADES } from "@/lib/data/iti-trades";
import { buildItiTechnicalPageSchema, serializeJsonLd, type BreadcrumbItem } from "@/lib/schema";
import RegionalContextBanner from "@/components/common/RegionalContextBanner";
import { ItiFunnelActionSuite } from "@/components/iti/ItiLeadFunnels";
import { ItiDynamicWageIndexSpotlight } from "@/components/iti/ItiDynamicRegionalSections";

export const metadata: Metadata = {
  title: "2026–27 India ITI Technical Manpower Wage & Compliance Index | ACS",
  description:
    "Authoritative 2026–27 benchmark comparing state-notified Skilled & Highly Skilled ITI minimum wages, EPF/ESIC/Bonus/Gratuity loading, shift allowances, and PM-SETU industrial readiness across West Bengal, Karnataka, Maharashtra & Pan-India.",
  keywords: [
    "2026 India ITI technical manpower wage index",
    "West Bengal Karnataka Maharashtra skilled minimum wages 2026",
    "PM-SETU industrial readiness checklist",
    "EPF ESIC CLRA contractor cost sheet benchmark",
  ],
  alternates: {
    canonical: `${siteConfig.url}/insights/india-iti-technical-manpower-wage-compliance-index-2026-27`,
  },
};

export default function ItiWageComplianceIndexPage() {
  const benchmarks = getAllItiWageBenchmarks();
  const pageUrl = `${siteConfig.url}/insights/india-iti-technical-manpower-wage-compliance-index-2026-27`;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: siteConfig.url },
    { name: "Insights", url: `${siteConfig.url}/insights` },
    { name: "2026–27 ITI Wage & Compliance Index", url: pageUrl },
  ];

  const faqs = [
    {
      question: "How should enterprise procurement teams audit an ITI manpower agency cost sheet in 2026?",
      answer:
        "Verify that the Base+VDA wage matches the latest state Skilled or Highly Skilled notification (e.g., ₹12,777 in WB Zone A, ₹29,316 in Karnataka Zone 1, ₹19,240 in Maharashtra Engineering Zone I), and confirm full employer EPF (13%), ESIC (3.25% up to ₹21,000 or 2% WC above), 8.33% Bonus, 4.81% Gratuity, and state LWF before contractor margin.",
    },
    {
      question: "Why are Karnataka Zone 1 Skilled ITI rates exempt from ESIC?",
      answer:
        "Because Karnataka Notification No. KAE 411 LWA 2023 sets Skilled Base+VDA at ₹29,316/mo (above the statutory ₹21,000 ESIC ceiling), compliant contractors replace the 3.25% ESIC contribution with Workmen's Compensation & Group Personal Accident (WC/GPA ~2%) insurance plus mandatory EPF.",
    },
    {
      question: "What distinguishes PM-SETU aligned ITI technicians from standard fresher hires?",
      answer:
        "PM-SETU and Tata Technologies–partnered ITIs train technicians on EV powertrains, 3/4/5-axis Fanuc CNC controls, PLC/SCADA fieldbus logic, and industrial mechatronics rather than outdated manual equipment alone.",
    },
  ];

  const schema = buildItiTechnicalPageSchema({
    pageUrl,
    serviceName: "2026–27 India ITI Technical Manpower Wage & Compliance Index",
    description: metadata.description as string,
    breadcrumbs,
    faqs,
  });

  const leadCtx = {
    tradeName: "Skilled & Highly Skilled ITI Workforce",
    cityName: "Kolkata",
    stateName: "West Bengal",
    industrialZone: "WB, KA, MH, NCR, TN, GJ Hubs",
    skilledMonthly: 12777,
    highlySkilledMonthly: 14054,
    authorityName: "State Labour Department Notifications (2026–27)",
    effectivePeriod: "2026–27 Annual Edition",
    syncWithCityContext: true,
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />

      {/* Report Header */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16">
        <div className="container-acs max-w-5xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-gold bg-white/10 px-3 py-1 rounded-full mb-4 border border-white/15">
            <FileSpreadsheet className="w-4 h-4" />
            Quarterly B2B Research Report • 2026–27 Edition
          </div>
          <h1 className="text-white font-roboto font-black text-3xl sm:text-5xl leading-tight mb-4">
            2026–27 India ITI Technical Manpower Wage &amp; Compliance Index
          </h1>
          <p className="text-sky-100 text-base sm:text-lg leading-relaxed">
            A procurement-grade statutory benchmark spanning <strong>West Bengal, Karnataka, Maharashtra, Delhi NCR, Tamil Nadu, Gujarat</strong> and 12+ industrial corridors—covering Skilled vs. Highly Skilled minimum wages, employer EPF/ESIC loading, shift rules, and PM-SETU plant readiness.
          </p>
        </div>
      </section>

      <RegionalContextBanner compact />

      {/* Main Comparison Table */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-10">
          <ItiDynamicWageIndexSpotlight />

          <div className="p-6 rounded-2xl bg-sky-50 border border-sky-200">
            <h2 className="text-navy font-roboto font-black text-xl mb-2">
              Executive Procurement Takeaways (2026–27)
            </h2>
            <ul className="grid md:grid-cols-2 gap-3 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>
                  <strong>Bengaluru Zone 1 vs. WB Zone A Wage Spread:</strong> Skilled Base+VDA ranges from ₹12,777/mo in West Bengal (Zone A) to ₹29,316/mo in Bengaluru (KAE 411 LWA 2023), reflecting local KIADB industrial demand.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>
                  <strong>Maharashtra Dual-Schedule Rule:</strong> Engineering &amp; MIDC factories require the Engineering Schedule (₹19,240/mo Skilled in Zone I), significantly above Commercial Shops schedules (₹15,766/mo).
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-navy font-roboto font-black text-2xl sm:text-3xl mb-4">
              State-by-State Skilled &amp; Highly Skilled Minimum Wage Table (2026–27)
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="py-3.5 px-4">State / Hub</th>
                    <th className="py-3.5 px-4">Skilled Base+VDA</th>
                    <th className="py-3.5 px-4">Skilled Floor w/ PF/ESIC</th>
                    <th className="py-3.5 px-4">Highly Skilled Base+VDA</th>
                    <th className="py-3.5 px-4">ESIC / WC Rule</th>
                    <th className="py-3.5 px-4">ITI Verification Board</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {benchmarks.map((b) => {
                    const skilledCalc = computeItiIndicativeRate(b.stateSlug, "skilled");
                    return (
                      <tr key={b.stateSlug} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 font-bold text-navy">
                          <Link href={`/locations/${b.stateSlug}/iti-manpower`} className="hover:underline text-sky-800">
                            {b.state}
                          </Link>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-emerald-700">
                          ₹{b.skilledMonthly.toLocaleString("en-IN")}/mo
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-navy">
                          ₹{skilledCalc.statutorySubtotal.toLocaleString("en-IN")}/mo
                        </td>
                        <td className="py-3.5 px-4 font-bold text-sky-900">
                          ₹{b.highlySkilledMonthly.toLocaleString("en-IN")}/mo
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {skilledCalc.usesWcFallback ? "WC / GPA (2%) > ₹21k" : "ESIC 3.25%"}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{b.itiBoardName}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <ItiFunnelActionSuite {...leadCtx} />

          {/* PM-SETU Readiness Checklist */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
            <div className="flex items-center gap-2 text-navy font-roboto font-black text-2xl">
              <Cpu className="w-6 h-6 text-sky-600" />
              PM-SETU Industrial Readiness Checklist by Trade Track
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ITI_CATEGORIES.map((cat) => {
                const count = ITI_TRADES.filter((t) => t.categorySlug === cat.slug).length;
                return (
                  <div key={cat.slug} className="p-4 rounded-xl bg-white border border-slate-200">
                    <div className="font-bold text-navy text-sm mb-1">
                      {cat.name} ({count} Trades)
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{cat.description}</p>
                  </div>
                );
              })}
            </div>
            <div className="pt-2">
              <Link
                href="/iti-technical-manpower"
                className="inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:text-navy"
              >
                Explore All {ITI_TRADES.length} Trades in the National Pillar Hub <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Audit CTA */}
          <div className="p-6 rounded-2xl bg-navy text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase">
                <ShieldCheck className="w-4 h-4" /> Principal Employer Audit Protection
              </div>
              <div className="font-roboto font-bold text-lg">
                Need a custom state-compliant cost sheet for your plant or warehouse?
              </div>
            </div>
            <Link
              href="/rate-card-calculator"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-amber-400 text-navy font-extrabold text-xs shrink-0 transition"
            >
              Launch Statutory Rate Calculator <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
