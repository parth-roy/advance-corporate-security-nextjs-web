// src/components/iti/ItiServicePageTemplate.tsx
// ============================================================
// ACS — Human-Grade 10-Section B2B ITI Technical Manpower Template
// Server Component wrapper hydrating only lightweight interactive lead funnels
// Renders full semantic HTML (750–1,200+ words) for Google & AI Overviews
// ============================================================

import Link from "next/link";
import {
  CheckCircle2,
  ShieldCheck,
  Award,
  MapPin,
  Cpu,
  Wrench,
  Layers,
  Clock,
  ArrowRight,
  ChevronDown,
  Building2,
  FileSpreadsheet,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import type { ItiTrade } from "@/lib/data/iti-trades";
import type { ItiLocationNode } from "@/lib/data/iti-locations";
import {
  buildItiPageContent,
  buildMultiAreaDeploymentCards,
} from "@/lib/data/iti-content-engine";
import { buildItiTechnicalPageSchema, serializeJsonLd, type BreadcrumbItem } from "@/lib/schema";
import RegionalContextBanner from "@/components/common/RegionalContextBanner";
import { ItiQuickQuoteForm, ItiFunnelActionSuite } from "./ItiLeadFunnels";

interface ItiServicePageTemplateProps {
  trade: ItiTrade;
  location: ItiLocationNode;
  relatedTrades: ItiTrade[];
  nearbyLocations: ItiLocationNode[];
  pageUrl: string;
}

export default function ItiServicePageTemplate({
  trade,
  location,
  relatedTrades,
  nearbyLocations,
  pageUrl,
}: ItiServicePageTemplateProps) {
  const content = buildItiPageContent(trade, location);
  const multiAreaCards = buildMultiAreaDeploymentCards(location, trade.name);
  const { wageBreakdown } = content;
  const { benchmark } = wageBreakdown;
  const primaryZone = location.industrialZones[0] || location.cityDisplay;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: siteConfig.url },
    { name: "ITI Technical Manpower", url: `${siteConfig.url}/iti-technical-manpower` },
    { name: `${location.state} ITI Hub`, url: `${siteConfig.url}/locations/${location.stateSlug}/iti-manpower` },
    { name: `${trade.shortName} in ${location.cityDisplay}`, url: pageUrl },
  ];

  const graphSchema = buildItiTechnicalPageSchema({
    pageUrl,
    serviceName: `${trade.name} Manpower Supply in ${location.cityDisplay}`,
    cityName: location.cityDisplay,
    stateName: location.state,
    industrialZones: location.industrialZones,
    description: content.metaDescription,
    breadcrumbs,
    faqs: content.faqs,
  });

  const leadCtx = {
    tradeName: trade.name,
    cityName: location.cityDisplay,
    stateName: location.state,
    industrialZone: primaryZone,
    skilledMonthly: benchmark.skilledMonthly,
    highlySkilledMonthly: benchmark.highlySkilledMonthly,
    authorityName: benchmark.authorityName,
    effectivePeriod: benchmark.effectivePeriod,
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(graphSchema) }}
      />

      {/* ── SECTION 1: Above-the-Fold Hero + Instant 4-Field Lead Form ─────────── */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-10 md:py-14 relative overflow-hidden">
        <div className="container-acs relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url.replace(siteConfig.url, "") || "/"} className="hover:text-sky-300 transition">
                        {crumb.name}
                      </Link>
                      <span>/</span>
                    </>
                  ) : (
                    <span className="text-gold font-semibold">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-sky text-xs font-bold">
                  {trade.isPmSetuNewAge ? "⚡ PM-SETU High-Growth Track" : `🔧 ${trade.category}`}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-emerald-300">
                  {location.state} • {location.phaseLabel}
                </span>
              </div>

              <h1 className="text-white font-roboto font-black text-3xl sm:text-4xl lg:text-5xl leading-tight">
                {content.h1}
              </h1>

              {/* 3-Bullet Trust Strip */}
              <ul className="space-y-2 pt-1">
                {content.trustStripBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base text-sky-100 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {content.operationalMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200 mb-0.5">
                      {m.label}
                    </div>
                    <div className="text-xs font-bold text-white leading-snug">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5" id="instant-quote">
              <ItiQuickQuoteForm {...leadCtx} />
            </div>
          </div>
        </div>
      </section>

      <RegionalContextBanner serviceSlug={trade.urlSlug} compact />

      {/* ── SECTION 2: Direct Answer / AI-Overview Summary Block (Inverted Pyramid) ─ */}
      <section className="py-6 bg-sky-50/80 border-b border-sky-200/80">
        <div className="container-acs">
          <div className="bg-white rounded-2xl border border-sky-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center gap-4">
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-white text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-gold" /> Procurement Summary
              </span>
            </div>
            <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
              {content.directAnswerBlock}
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Localized Industrial & Demand Context ───────────────────── */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-5">
              <p className="section-label">Localized Cluster Intelligence</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black leading-snug">
                {content.h2s[0]}
              </h2>
              <div className="divider-sky" />

              {content.localDemandParagraphs.map((para, idx) => (
                <p key={idx} className="text-slate-700 text-base leading-relaxed">
                  {para}
                </p>
              ))}

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-700">
                <strong className="text-navy">Regional Operations Note:</strong> {location.localPowerAndShiftNote}{" "}
                <span className="text-slate-600">{location.statutoryHook}</span>
              </div>

              {/* Multi-Area Micro-Zones & Corridor Deployment Grid */}
              <div className="pt-2 space-y-3">
                <h3 className="font-roboto font-bold text-navy text-lg">
                  Multi-Area Coverage Zones Across {location.cityDisplay} &amp; Surrounding Belts
                </h3>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {multiAreaCards.map((area) => (
                    <div
                      key={area.areaName}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 transition space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                          {area.sectorType}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-500">
                          📍 {area.distanceLabel}
                        </span>
                      </div>
                      <div className="font-roboto font-bold text-navy text-sm leading-snug">
                        {area.areaName}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {area.tradeCoverageDetail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="flex items-center gap-2 text-navy font-bold text-sm">
                  <MapPin className="w-4 h-4 text-sky-600" />
                  Covered Estates &amp; Corridors
                </div>
                <div className="flex flex-wrap gap-2">
                  {location.industrialZones.map((zone) => (
                    <span
                      key={zone}
                      className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-200">
                  <div className="text-xs font-bold text-navy mb-1.5">Nearest ITI Sourcing Hubs</div>
                  <ul className="text-xs text-slate-600 space-y-1">
                    {location.nearestItis.map((iti) => (
                      <li key={iti} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        {iti}
                      </li>
                    ))}
                  </ul>
                </div>
                {location.zoneHubSlug && (
                  <Link
                    href={`/industrial-zones/${location.zoneHubSlug}-manpower`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-navy pt-1"
                  >
                    Explore {location.name} Dedicated Zone Page <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: Scope of Work & Technical Capabilities Table ────────────── */}
      <section className="section-py bg-slate-50 border-y border-slate-200/80">
        <div className="container-acs">
          <div className="max-w-3xl mb-8">
            <p className="section-label">Technical Trade Scope</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              {content.h2s[1]}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Every candidate undergoes trade-specific practical bay screening matching industrial machinery, switchgear, and facility automation standards.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 sm:px-6 font-bold">Trade Sub-Role</th>
                  <th className="py-3.5 px-4 sm:px-6 font-bold">Core Equipment &amp; Skills Handled</th>
                  <th className="py-3.5 px-4 sm:px-6 font-bold">Verification / Certification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {trade.equipmentTable.map((row) => (
                  <tr key={row.role} className="hover:bg-sky-50/40 transition">
                    <td className="py-4 px-4 sm:px-6 font-bold text-navy whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <Wrench className="w-4 h-4 text-sky-600 shrink-0" />
                        {row.role}
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-slate-700 leading-relaxed">
                      {row.equipmentAndSkills}
                    </td>
                    <td className="py-4 px-4 sm:px-6 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {row.certificationLevel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: ACS Compliance & Risk-Free Outsourcing Checklist ────────── */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-3xl">
              <p className="section-label">Zero-Liability Outsourcing</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
                {content.h2s[2]}
              </h2>
            </div>
            <div className="text-xs font-semibold text-slate-600">
              Audit Readiness: GeM • ISO 9001:2015 • PSARA • CLRA Act 1970
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {content.complianceChecklist.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:border-sky-300 transition"
              >
                <div className="flex items-start gap-2.5 mb-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <h3 className="font-roboto font-bold text-navy text-base">{item.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>

          <ItiFunnelActionSuite {...leadCtx} />
        </div>
      </section>

      {/* ── SECTION 6: Transparent Wage & Statutory Rate Benchmark Box ─────────── */}
      <section className="section-py bg-gradient-to-b from-slate-50 to-white border-y border-slate-200/80">
        <div className="container-acs">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="section-label">Statutory Transparency</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
                {content.h2s[3]}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Authority: <strong>{benchmark.authorityName}</strong> ({benchmark.effectivePeriod}).{" "}
                {benchmark.zoneLabel}. Below are minimum statutory base+VDA benchmarks prior to shift allowances and enterprise site supervision:
              </p>

              <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200 shadow-xs">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-100 text-navy font-bold">
                    <tr>
                      <th className="py-3 px-4">Skill Slab</th>
                      <th className="py-3 px-4">Min Monthly (Base+VDA)</th>
                      <th className="py-3 px-4">Daily Rate</th>
                      <th className="py-3 px-4">Statutory Loading</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-navy">Skilled ITI Category</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-700">
                        ₹{benchmark.skilledMonthly.toLocaleString("en-IN")}/mo
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">₹{benchmark.skilledDaily}/day</td>
                      <td className="py-3.5 px-4 text-slate-600">EPF 13% + ESIC 3.25% + Bonus 8.33%</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-bold text-navy">Highly Skilled / Specialised</td>
                      <td className="py-3.5 px-4 font-bold text-emerald-700">
                        ₹{benchmark.highlySkilledMonthly.toLocaleString("en-IN")}/mo
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">₹{benchmark.highlySkilledDaily}/day</td>
                      <td className="py-3.5 px-4 text-slate-600">
                        EPF 13% + {benchmark.highlySkilledMonthly > 21000 ? "WC/GPA 2%" : "ESIC 3.25%"} + Bonus 8.33%
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500">
                * {benchmark.lwfNote}. Indicative statutory floor for active role tier: ₹
                {wageBreakdown.statutorySubtotal.toLocaleString("en-IN")}/mo excluding PPE, shift allowances &amp; supervision fee.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-navy text-white p-6 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-wider">
                  <FileSpreadsheet className="w-4 h-4" />
                  Enterprise Estimator Tool
                </div>
                <h3 className="text-white font-roboto font-bold text-xl">
                  Calculate Full Employer CTC for {location.state}
                </h3>
                <p className="text-sky-100 text-xs sm:text-sm leading-relaxed">
                  Benchmark exact shift headcount, statutory EPF/ESIC/Bonus breakups, and multi-trade budgets for {location.cityDisplay}.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/rate-card-calculator"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold hover:bg-amber-400 text-navy font-extrabold text-xs transition"
                  >
                    Open Rate Calculator <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/procurement/how-to-read-a-manpower-cost-sheet"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/15 transition"
                  >
                    Cost Sheet Guide
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: 4-Step Deployment Workflow ──────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="section-label">Mobilization Architecture</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              4-Step Contract Deployment Workflow
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.deploymentSteps.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col gap-2"
              >
                <span className="text-2xl font-roboto font-black text-sky-600">{s.step}</span>
                <h3 className="font-roboto font-bold text-navy text-base">{s.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: PM-SETU, Skill India & New-Age Trade Readiness ──────────── */}
      <section className="section-py bg-navy text-white">
        <div className="container-acs">
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold mb-2">
              <Cpu className="w-4 h-4" /> PM-SETU &amp; Industry 4.0 Pipeline
            </span>
            <h2 className="text-white font-roboto font-black text-2xl sm:text-3xl mb-3">
              {content.pmSetuReadiness.heading}
            </h2>
            <p className="text-sky-100 text-sm sm:text-base leading-relaxed">
              {content.pmSetuReadiness.lead}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {content.pmSetuReadiness.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs space-y-2"
              >
                <h3 className="text-gold font-roboto font-bold text-base">{pillar.title}</h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 9: Proof, SLA Accountability & Local Deployment Snapshot ───── */}
      <section className="section-py bg-slate-50 border-b border-slate-200">
        <div className="container-acs">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  <Clock className="w-3.5 h-3.5" /> {content.proofSnapshot.badge}
                </span>
                <h2 className="text-navy font-roboto font-black text-2xl">
                  {content.proofSnapshot.headline}
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {content.proofSnapshot.narrative}
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                {content.proofSnapshot.stats.map((st) => (
                  <div key={st.label} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-bold text-slate-500 uppercase">{st.label}</div>
                    <div className="text-sm font-black text-navy mt-1">{st.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Hyper-Targeted Local FAQ + Lateral Link Widgets ────────── */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-12">
          <div>
            <div className="max-w-3xl mb-6">
              <p className="section-label">Buyer &amp; Procurement FAQs</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
                {content.h2s[4]}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {content.faqs.map((faq) => (
                <details
                  key={faq.question}
                  open
                  className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
                >
                  <summary className="list-none flex items-start justify-between gap-3 cursor-pointer font-roboto font-bold text-navy text-sm sm:text-base">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
                  </summary>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Two Compact Lateral Internal Linking Widgets (Zero Orphan Pages) */}
          <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 font-roboto font-bold text-navy text-base mb-3">
                <Layers className="w-4 h-4 text-sky-600" />
                Other ITI Trades in {location.cityDisplay}
              </div>
              <div className="flex flex-wrap gap-2">
                {relatedTrades.map((rt) => (
                  <Link
                    key={rt.slug}
                    href={`/${location.slug}/${rt.urlSlug}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-sky-400 hover:text-navy transition"
                  >
                    {rt.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 font-roboto font-bold text-navy text-base mb-3">
                <Building2 className="w-4 h-4 text-sky-600" />
                {trade.name} Manpower in Nearby Hubs
              </div>
              <div className="flex flex-wrap gap-2">
                {nearbyLocations.map((nl) => (
                  <Link
                    key={nl.slug}
                    href={`/${nl.slug}/${trade.urlSlug}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-sky-400 hover:text-navy transition"
                  >
                    {nl.cityDisplay}
                  </Link>
                ))}
                <Link
                  href={`/locations/${location.stateSlug}/iti-manpower`}
                  className="text-xs font-bold px-3 py-1.5 rounded-lg bg-navy text-white hover:bg-navy-light transition"
                >
                  All {location.state} Hubs →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
