// src/app/iti-technical-manpower/page.tsx
// ============================================================
// ACS — Tier 1 National Pillar Page (/iti-technical-manpower)
// 1,800–2,500 Words National B2B ITI & PM-SETU Technical Workforce Hub
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Cpu,
  MapPin,
  ArrowRight,
  Building2,
  Award,
  FileSpreadsheet,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ITI_CATEGORIES, ITI_TRADES } from "@/lib/data/iti-trades";
import { ITI_LOCATIONS, getItiStatesSummary, getItiZoneHubs } from "@/lib/data/iti-locations";
import { getAllItiWageBenchmarks } from "@/lib/data/iti-state-wages";
import { buildItiTechnicalPageSchema, serializeJsonLd, type BreadcrumbItem } from "@/lib/schema";
import { ItiQuickQuoteForm, ItiFunnelActionSuite } from "@/components/iti/ItiLeadFunnels";

export const metadata: Metadata = {
  title: "ITI Technical Manpower Outsourcing India | NCVT & PM-SETU – ACS",
  description:
    "Contract B2B deployment of NCVT/SCVT & PM-SETU ITI electricians, HVAC chiller operators, CNC machinists, welders, EV & BMS staff across WB, Karnataka, Maharashtra & Pan-India.",
  keywords: [
    "ITI technical manpower outsourcing India",
    "NCVT certified manpower agency India",
    "PM-SETU aligned technical workforce",
    "NAPS apprentice deployment agency",
    "GeM empanelled technical manpower vendor",
    "CLRA compliant factory staffing India",
    "data center electrical and HVAC manpower",
    "contract ITI technicians outsourcing",
  ],
  alternates: { canonical: `${siteConfig.url}/iti-technical-manpower` },
};

const NATIONAL_FAQS = [
  {
    question: "How is ACS ITI Technical Manpower Outsourcing structured differently from job portals or brokers?",
    answer:
      "ACS operates exclusively as a compliant B2B Enterprise Employer-of-Record under CLRA rules. Every plant, data center, warehouse, or hospital receives verified NCVT/SCVT technical staff on ACS payroll with 13% EPF, 3.25% ESIC, 8.33% Statutory Bonus, 4.81% Gratuity, police KYC verification, and guaranteed shift replacement SLAs.",
  },
  {
    question: "Which 35+ NCVT/SCVT and PM-SETU trades can enterprises deploy through ACS?",
    answer:
      "We mobilize 40 specialized technical roles spanning Core Electrical & Power (HT/LT, DG, Substation), HVAC & Data Centers (RAC, Chiller, CRAC, IBMS), Manufacturing (Fitter, TIG/MIG Welder, CNC/VMC, Tool & Die, IBR Boiler), PM-SETU New-Age Trades (EV Mechanic, Battery Assembly, Solar PV, Semiconductor Sub-Fab, PLC/SCADA, Mechatronics, Green Hydrogen), Utilities (WTP/STP, Fire & Safety, Lift, Plumber), and Smart Warehousing (Forklift/MHE, Sorter Automation, Cold Storage, CCTV).",
  },
  {
    question: "What are ACS's primary operational hubs across West Bengal, Karnataka, Maharashtra & Pan-India?",
    answer:
      "Phase 1 priority belts operate from our Barrackpore West Bengal HQ (Salt Lake Sector V, New Town, Dankuni, Haldia, Howrah, Durgapur), HSR Layout Bengaluru Regional Office (Peenya, Electronic City, Whitefield, Bommasandra, Bidadi, Devanahalli, Hoskote, Narasapura), and Maharashtra MIDC hubs (Mumbai, Navi Mumbai TTC/Airoli, Bhiwandi, Chakan, PCMC, Ranjangaon, Hinjewadi), alongside Phase 2–3 clusters in Gujarat, Tamil Nadu, Delhi NCR, Telangana, AP, Odisha, and Jharkhand.",
  },
  {
    question: "Can ACS deploy PM-SETU upgraded ITI technicians and NAPS apprentices together?",
    answer:
      "Yes. ACS coordinates with upgraded Government & Tata Technologies–partnered ITIs (DGT/PM-SETU, WBSCT&VE&SD, DVET Maharashtra, Karnataka DGT) to supply both experienced NCVT contract technicians and structured NAPS apprenticeship cohorts with full statutory payroll tracking.",
  },
  {
    question: "Does ACS support GeM tenders, PSU empanelments, and multi-site IFM bundling?",
    answer:
      "Yes. ACS is ISO 9001:2015 certified, PSARA licensed, and GeM empanelled. Procurement teams can combine ITI technical maintenance with PSARA security guarding and mechanized housekeeping into one consolidated GST invoice and monthly ECR audit pack.",
  },
];

export default function ItiTechnicalManpowerPillarPage() {
  const statesSummary = getItiStatesSummary();
  const zoneHubs = getItiZoneHubs().slice(0, 12);
  const wageBenchmarks = getAllItiWageBenchmarks().slice(0, 8);
  const pageUrl = `${siteConfig.url}/iti-technical-manpower`;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: "ITI Technical Manpower", url: pageUrl },
  ];

  const schema = buildItiTechnicalPageSchema({
    pageUrl,
    serviceName: "Enterprise ITI Technical & PM-SETU Manpower Outsourcing India",
    description: metadata.description as string,
    breadcrumbs,
    faqs: NATIONAL_FAQS,
  });

  const leadCtx = {
    tradeName: "Multi-Trade ITI Technical Staffing",
    cityName: "Pan-India Industrial Hubs",
    stateName: "WB / Karnataka / Maharashtra",
    industrialZone: "WBIDC, KIADB & MIDC Clusters",
    skilledMonthly: 29316,
    highlySkilledMonthly: 32145,
    authorityName: "State Statutory Wage Notifications (2026–27)",
    effectivePeriod: "2026–27 Statutory Cycle",
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />

      {/* Tier 1 National Pillar Hero */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16">
        <div className="container-acs">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
              {breadcrumbs.map((b, i) => (
                <li key={b.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={b.url.replace(siteConfig.url, "") || "/"} className="hover:text-sky-300">
                        {b.name}
                      </Link>
                      <span>/</span>
                    </>
                  ) : (
                    <span className="text-gold font-semibold">{b.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="badge-sky text-xs font-bold">
                🏭 Track A Enterprise B2B Technical Workforce Engine
              </span>
              <h1 className="text-white font-roboto font-black text-3xl sm:text-5xl leading-tight">
                NCVT, SCVT &amp; PM-SETU Certified <span className="text-gold">ITI Technical Manpower</span> Outsourcing Across India
              </h1>
              <p className="text-sky-100 text-base sm:text-lg leading-relaxed max-w-2xl">
                Bulk contract deployment (10 to 500+ staff) for manufacturing plants, hyperscale data centers, EV assembly lines, 3PL warehouses, hospitals, and PSU establishments—with 100% EPF, ESIC, CLRA indemnity, and 48–72 hour regional mobilization.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-gold font-black text-xl">{ITI_TRADES.length} Roles</div>
                  <div className="text-[11px] text-sky-100">Core + PM-SETU Trades</div>
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-gold font-black text-xl">{ITI_LOCATIONS.length}+ Hubs</div>
                  <div className="text-[11px] text-sky-100">MIDC / KIADB / WBIDC</div>
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-gold font-black text-xl">100%</div>
                  <div className="text-[11px] text-sky-100">EPF / ESIC / CLRA Audit</div>
                </div>
                <div className="p-3 rounded-xl bg-white/10 border border-white/15">
                  <div className="text-gold font-black text-xl">48 Hrs</div>
                  <div className="text-[11px] text-sky-100">Priority Belt SLA</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ItiQuickQuoteForm {...leadCtx} />
            </div>
          </div>
        </div>
      </section>

      {/* Master 6-Category × 40 Trade Matrix */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="section-label">Master Technical Trade Taxonomy</p>
              <h2 className="text-navy text-2xl sm:text-4xl font-roboto font-black">
                All 6 Industrial Domains &amp; {ITI_TRADES.length} Certified Trades
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Select any specialized NCVT/SCVT or PM-SETU trade below to inspect exact equipment SOPs, state minimum wage benchmarks, and city-specific deployment pages.
              </p>
            </div>
            <Link
              href="/insights/india-iti-technical-manpower-wage-compliance-index-2026-27"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-bold text-xs shrink-0 hover:bg-amber-100 transition"
            >
              <FileSpreadsheet className="w-4 h-4" />
              2026–27 ITI Wage &amp; Compliance Index →
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ITI_CATEGORIES.map((cat) => {
              const trades = ITI_TRADES.filter((t) => t.categorySlug === cat.slug);
              return (
                <div
                  key={cat.slug}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                        {trades.length} Trades
                      </span>
                      {cat.slug === "new-age-pm-setu" && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                          PM-SETU Track
                        </span>
                      )}
                    </div>
                    <h3 className="font-roboto font-black text-navy text-lg mb-1.5">{cat.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{cat.description}</p>
                  </div>

                  <div className="space-y-1.5 border-t border-slate-200 pt-3">
                    {trades.map((t) => (
                      <Link
                        key={t.slug}
                        href={`/services/${t.urlSlug}`}
                        className="flex items-center justify-between text-xs font-semibold text-slate-800 hover:text-sky-700 py-1 group"
                      >
                        <span>{t.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-600 group-hover:translate-x-0.5 transition" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <ItiFunnelActionSuite {...leadCtx} />
        </div>
      </section>

      {/* Priority State Hubs & Industrial Zones */}
      <section className="section-py bg-slate-50 border-y border-slate-200">
        <div className="container-acs space-y-10">
          <div className="max-w-3xl">
            <p className="section-label">Pan-India Geographic Coverage</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              State ITI Manpower Hubs &amp; Industrial Corridors
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Phase 1 Fortress dominance in West Bengal, Karnataka, and Maharashtra alongside Phase 2–3 industrial corridors across 18 states.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {statesSummary.map((st) => (
              <Link
                key={st.stateSlug}
                href={`/locations/${st.stateSlug}/iti-manpower`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-sky-400 hover:shadow-sm transition flex items-start justify-between gap-3"
              >
                <div>
                  <div className="font-roboto font-black text-navy text-base">{st.state} ITI Hub</div>
                  <div className="text-xs text-slate-500 mt-1">
                    {st.hubs.length} Industrial Clusters ({st.hubs.slice(0, 3).map((h) => h.cityDisplay).join(", ")})
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
              </Link>
            ))}
          </div>

          <div>
            <h3 className="font-roboto font-bold text-navy text-xl mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-sky-600" />
              Featured Dedicated Industrial Zone Pages (MIDC / KIADB / WBIDC)
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {zoneHubs.map((z) => (
                <Link
                  key={z.slug}
                  href={`/industrial-zones/${z.zoneHubSlug}-manpower`}
                  className="p-3.5 rounded-xl bg-white border border-slate-200 hover:border-sky-400 transition"
                >
                  <div className="font-bold text-navy text-xs sm:text-sm">{z.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{z.state}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Multi-State Skilled Minimum Wage Matrix */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-6">
          <div className="max-w-3xl">
            <p className="section-label">2026–27 Compliance Matrix</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              State Minimum Wage &amp; Statutory Governance Benchmarks
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="py-3.5 px-4">State</th>
                  <th className="py-3.5 px-4">Skilled Min Monthly</th>
                  <th className="py-3.5 px-4">Highly Skilled Min</th>
                  <th className="py-3.5 px-4">NCVT / State Board</th>
                  <th className="py-3.5 px-4">Statutory Period</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {wageBenchmarks.map((w) => (
                  <tr key={w.stateSlug} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-navy">
                      <Link href={`/locations/${w.stateSlug}/iti-manpower`} className="hover:underline">
                        {w.state}
                      </Link>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-emerald-700">₹{w.skilledMonthly.toLocaleString("en-IN")}</td>
                    <td className="py-3.5 px-4 font-bold text-sky-800">₹{w.highlySkilledMonthly.toLocaleString("en-IN")}</td>
                    <td className="py-3.5 px-4 text-slate-600">{w.itiBoardName}</td>
                    <td className="py-3.5 px-4 text-slate-500">{w.effectivePeriod}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* National Pillar FAQs */}
          <div className="pt-6 border-t border-slate-200">
            <h2 className="text-navy text-2xl font-roboto font-black mb-5">
              Enterprise Procurement &amp; PM-SETU Contracting FAQs
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {NATIONAL_FAQS.map((f) => (
                <details key={f.question} open className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
                  <summary className="list-none flex items-start justify-between gap-2 cursor-pointer font-roboto font-bold text-navy text-sm sm:text-base">
                    <span>{f.question}</span>
                    <ChevronDown className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
                  </summary>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
