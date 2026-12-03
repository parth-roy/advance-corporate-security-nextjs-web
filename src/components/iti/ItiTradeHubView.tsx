// src/components/iti/ItiTradeHubView.tsx
// ============================================================
// ACS — Tier 2 Dedicated Trade Hub Component (/services/iti-[trade]-manpower)
// 1,200–1,600 words national trade authority page with Equipment Table,
// Multi-State Wage Comparison, PM-SETU Readiness & City × Trade Hub Directory
// ============================================================

import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Award,
  Wrench,
  Cpu,
  MapPin,
  ArrowRight,
  ChevronDown,
  Layers,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ITI_TRADES, getRelatedItiTrades, type ItiTrade } from "@/lib/data/iti-trades";
import { ITI_LOCATIONS } from "@/lib/data/iti-locations";
import { buildTradeHubContent } from "@/lib/data/iti-content-engine";
import { buildItiTechnicalPageSchema, serializeJsonLd, type BreadcrumbItem } from "@/lib/schema";
import { ItiQuickQuoteForm, ItiFunnelActionSuite } from "./ItiLeadFunnels";

export default function ItiTradeHubView({ trade }: { trade: ItiTrade }) {
  const { h1, metaDescription, nationalBenchmarks, faqs } = buildTradeHubContent(trade);
  const relatedTrades = getRelatedItiTrades(trade, 8);
  const priorityLocations = ITI_LOCATIONS.filter((l) => l.wave <= 2).slice(0, 24);
  const pageUrl = `${siteConfig.url}/services/${trade.urlSlug}`;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: siteConfig.url },
    { name: "ITI Technical Manpower", url: `${siteConfig.url}/iti-technical-manpower` },
    { name: trade.name, url: pageUrl },
  ];

  const graphSchema = buildItiTechnicalPageSchema({
    pageUrl,
    serviceName: `${trade.name} Contract Manpower Supply India`,
    description: metaDescription,
    breadcrumbs,
    faqs,
  });

  const defaultWb = nationalBenchmarks[0];
  const leadCtx = {
    tradeName: trade.name,
    cityName: "Pan-India Industrial Hubs",
    stateName: "West Bengal / Karnataka / Maharashtra",
    industrialZone: "MIDC / KIADB / WBIDC Estates",
    skilledMonthly: defaultWb.benchmark.skilledMonthly,
    highlySkilledMonthly: defaultWb.benchmark.highlySkilledMonthly,
    authorityName: "State Notified Skilled Minimum Wages (2026)",
    effectivePeriod: defaultWb.benchmark.effectivePeriod,
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graphSchema) }}
      />

      {/* Hero + Instant Quote */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16">
        <div className="container-acs">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
              {breadcrumbs.map((c, idx) => (
                <li key={c.url} className="flex items-center gap-1.5">
                  {idx < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={c.url.replace(siteConfig.url, "") || "/"} className="hover:text-sky-300">
                        {c.name}
                      </Link>
                      <span>/</span>
                    </>
                  ) : (
                    <span className="text-gold font-semibold">{c.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="badge-sky text-xs font-bold">
                {trade.isPmSetuNewAge ? "⚡ PM-SETU / NCVT High-Growth Trade Hub" : `🛠️ ${trade.category}`}
              </span>
              <h1 className="text-white font-roboto font-black text-3xl sm:text-4xl lg:text-5xl leading-tight">
                {h1}
              </h1>
              <p className="text-sky-100 text-base sm:text-lg leading-relaxed max-w-2xl">
                {trade.directAnswerSummary}
              </p>

              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{trade.certificationBadge}</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% EPF (13%), ESIC (3.25%), Bonus (8.33%) &amp; CLRA Principal Employer Indemnity</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Deployment SLA: {trade.deploymentSlaHours} Hrs | Batch Scale: {trade.minHeadcount} to 500+ Technicians</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {trade.targetIndustries.map((ind) => (
                  <span key={ind} className="px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold">
                    {ind}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <ItiQuickQuoteForm {...leadCtx} />
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Role Scope Table */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-6">
          <div className="max-w-3xl">
            <p className="section-label">Technical Verification Matrix</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              Scope of Work &amp; Equipment Handled by {trade.name} Cohorts
            </h2>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-navy text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-5 font-bold">Role Classification</th>
                  <th className="py-3.5 px-5 font-bold">Industrial Equipment, Systems &amp; SOPs</th>
                  <th className="py-3.5 px-5 font-bold">Required Certification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {trade.equipmentTable.map((row) => (
                  <tr key={row.role} className="hover:bg-slate-50">
                    <td className="py-4 px-5 font-bold text-navy whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-sky-600 shrink-0" />
                        {row.role}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-slate-700">{row.equipmentAndSkills}</td>
                    <td className="py-4 px-5 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                        {row.certificationLevel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-navy font-bold text-sm">
                <Cpu className="w-4 h-4 text-sky-600" />
                PM-SETU &amp; Plant Floor Readiness Screening
              </div>
              <p className="text-xs sm:text-sm text-slate-700">{trade.pmSetuReadinessNote}</p>
            </div>
          </div>

          <ItiFunnelActionSuite {...leadCtx} />
        </div>
      </section>

      {/* Multi-State Wage Comparison */}
      <section className="section-py bg-slate-50 border-y border-slate-200">
        <div className="container-acs space-y-6">
          <div className="max-w-3xl">
            <p className="section-label">Statutory Wage Parity</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              2026–27 State Skilled Wage Benchmarks for {trade.name}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1">
              Indicative Base + VDA statutory benchmarks prior to EPF (13%), ESIC (3.25% / WC 2%), Statutory Bonus (8.33%), Gratuity (4.81%), and shift allowances.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-navy font-bold">
                <tr>
                  <th className="py-3.5 px-4">State</th>
                  <th className="py-3.5 px-4">Skilled Min Monthly</th>
                  <th className="py-3.5 px-4">Highly Skilled Min Monthly</th>
                  <th className="py-3.5 px-4">NCVT / State Board</th>
                  <th className="py-3.5 px-4">State Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {nationalBenchmarks.map((item) => (
                  <tr key={item.benchmark.stateSlug} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4 font-bold text-navy">{item.benchmark.state}</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-700">
                      ₹{item.benchmark.skilledMonthly.toLocaleString("en-IN")}/mo
                    </td>
                    <td className="py-3.5 px-4 font-bold text-sky-800">
                      ₹{item.benchmark.highlySkilledMonthly.toLocaleString("en-IN")}/mo
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{item.benchmark.itiBoardName}</td>
                    <td className="py-3.5 px-4">
                      <Link
                        href={`/locations/${item.benchmark.stateSlug}/iti-manpower`}
                        className="text-sky-700 font-bold hover:underline inline-flex items-center gap-1"
                      >
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* City × Trade Deployment Directory */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-sky-600" />
              <h2 className="text-navy text-2xl font-roboto font-black">
                Deploy {trade.name} Manpower Across Industrial Hubs
              </h2>
            </div>
            <p className="text-slate-600 text-sm mb-5">
              Select a priority manufacturing belt, KIADB zone, MIDC cluster, or IT corridor for localized statutory wages and deployment SLAs:
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {priorityLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/${loc.slug}/${trade.urlSlug}`}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-400 hover:shadow-xs transition flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-bold text-navy text-xs sm:text-sm">{loc.cityDisplay}</div>
                    <div className="text-[11px] text-slate-500">{loc.state}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-4 border-t border-slate-200">
            <h2 className="text-navy text-2xl font-roboto font-black mb-5">
              {trade.name} B2B Contracting FAQs
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <details key={faq.question} open className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                  <summary className="list-none flex items-start justify-between gap-2 cursor-pointer font-roboto font-bold text-navy text-sm sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
                  </summary>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Related Trades */}
          <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2 font-roboto font-bold text-navy text-base mb-3">
              <Layers className="w-4 h-4 text-sky-600" />
              Related NCVT / SCVT &amp; PM-SETU Technical Trades
            </div>
            <div className="flex flex-wrap gap-2">
              {relatedTrades.map((rt) => (
                <Link
                  key={rt.slug}
                  href={`/services/${rt.urlSlug}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-sky-400 hover:text-navy transition"
                >
                  {rt.name}
                </Link>
              ))}
              <Link
                href="/iti-technical-manpower"
                className="text-xs font-bold px-3 py-1.5 rounded-lg bg-navy text-white hover:bg-navy-light transition"
              >
                All {ITI_TRADES.length} ITI Trades →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
