"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Scale, MapPin, ArrowRight, Radio, Building2, Wrench } from "lucide-react";
import { useCity } from "@/context/CityContext";

export default function ComplianceShieldAndCorridors() {
  const { currentCity, regionConfig } = useCity();

  const shieldPillars = [
    {
      code: "CLRA Sec 21(4) + EPF 7A",
      title: "100% Principal Employer Audit Shield",
      detail: `Line-item UAN ECR receipts, ESIC 3.25% medical cover, and NEFT salary UTR proofs submitted every month across ${currentCity.name} PSARA guards, housekeeping crews, factory operators & Hamali gangs.`,
      href: "/compliance",
    },
    {
      code: "Jan Vishwas Act 2026 Ready",
      title: "Zero Regulatory Blind Spots",
      detail: `Procedural PSARA administrative fines are now civil penalties — yet Principal Employer strict wage & EPF recovery liability stays 100% active across ${currentCity.state} outsourced manpower contracts.`,
      href: "/insights/jan-vishwas-act-impact-on-psara",
    },
    regionConfig.wageShield,
    {
      code: "GeM & CPPP Empanelled",
      title: "Audit-Verified Public & Private Scale",
      detail: `Pre-qualified under GeM SAC 998525, ISO 9001:2015, and multi-state PSARA licenses with full MSME/Udyam tender readiness and ${regionConfig.commandDeskTitle} oversight.`,
      href: "/tenders",
    },
  ];

  const competitiveAdvantages = [
    {
      competitor: "vs. Metro-Centric National Security Chains",
      headline: regionConfig.competitiveBeltHeadline,
      detail: regionConfig.competitiveBeltDetail,
    },
    {
      competitor: "vs. Fragmented FM & Unorganized Labour Brokers",
      headline: "Single-Vendor Security + IFM + Blue-Collar Manpower",
      detail:
        "Combine armed/unarmed guarding, mechanized housekeeping, warehouse loaders, factory helpers, HT/LT electricians, plumbers, and HVAC techs under one compliant invoice.",
    },
    {
      competitor: "vs. Legacy Conglomerates With Labor Code Friction",
      headline: "Direct Command Accountability & Transparent Margins",
      detail: `No buried HQ layers blocking ${currentCity.name} plant heads — direct SLA ownership through our 24×7 Integrated Command and Response Hub (${regionConfig.primaryPhone}).`,
    },
  ];

  const [spoke0, spoke1, spoke2, spoke3, spoke4] = regionConfig.svgSpokes;

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3: THE ACS COMPLIANCE SHIELD (WHY WE WIN TENDERS)
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="compliance-shield-heading"
        className="py-12 sm:py-16 bg-slate-900 text-white relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="container-acs relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
            <div className="max-w-3xl">
              <div suppressHydrationWarning className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky/15 border border-sky/30 text-sky-300 text-[11px] font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                The ACS Compliance Shield — {currentCity.name} ({currentCity.state})
              </div>
              <h2
                id="compliance-shield-heading"
                suppressHydrationWarning
                className="font-roboto font-extrabold text-2xl sm:text-3xl lg:text-[34px] text-white leading-tight"
              >
                Zero Vicarious Liability Across Security, Soft IFM &amp; Blue-Collar Manpower in {currentCity.name}
              </h2>
              <p suppressHydrationWarning className="text-slate-300 text-sm sm:text-[15px] mt-2.5 leading-relaxed">
                {regionConfig.psaraNote}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/procurement/monthly-compliance-pack-template"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#da1e25] hover:bg-[#c4161d] text-white font-bold text-xs sm:text-sm transition-colors shadow-md"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Inspect Monthly Compliance Pack</span>
              </Link>
              <Link
                href="/case-studies/overcoming-labor-code-friction-industrial-manpower"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
              >
                <Scale className="w-4 h-4 text-sky-300" />
                <span>Labor Code Case Study</span>
              </Link>
            </div>
          </div>

          {/* 4 Shield Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {shieldPillars.map((pillar) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group bg-white/[0.06] hover:bg-white/[0.11] border border-white/15 hover:border-sky-400/50 rounded-2xl p-5 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <span suppressHydrationWarning className="inline-block text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/25 px-2.5 py-0.5 rounded-md mb-3">
                    {pillar.code}
                  </span>
                  <h3 suppressHydrationWarning className="text-white font-bold text-base mb-2 group-hover:text-sky-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p suppressHydrationWarning className="text-slate-300 text-xs leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 group-hover:gap-2 transition-all">
                  <span>View Statutory Framework</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          {/* Competitive Differentiation Strip */}
          <div className="bg-slate-950/60 border border-white/10 rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-sky-300">
                Single-Vendor Industrial Advantage vs. National Chains &amp; Split Brokers
              </span>
              <Link href="/procurement/agency-comparison" className="text-xs font-bold text-white/90 hover:text-sky-300 transition-colors">
                Full Vendor Comparison Matrix →
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {competitiveAdvantages.map((item) => (
                <div key={item.competitor} className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                  <div className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                    {item.competitor}
                  </div>
                  <div suppressHydrationWarning className="text-sm font-bold text-white mb-1.5">{item.headline}</div>
                  <p suppressHydrationWarning className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4: RAPID MOBILIZATION INFRASTRUCTURE (DYNAMIC CORRIDOR MAP)
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="mobilization-map-heading"
        className="py-12 sm:py-16 bg-white border-b border-slate-200"
      >
        <div className="container-acs">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Visual Corridor Map & Command Hub Card */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-4 h-[2px] bg-[#da1e25] rounded-full" aria-hidden="true" />
                <span suppressHydrationWarning className="text-[10.5px] font-black tracking-[0.16em] uppercase text-[#0d2458]">
                  Rapid Mobilization Infrastructure • {currentCity.state}
                </span>
              </div>
              <h2
                id="mobilization-map-heading"
                suppressHydrationWarning
                className="text-2xl sm:text-[26px] font-extrabold text-[#0d2458] tracking-tight leading-snug font-roboto mb-3"
              >
                {regionConfig.corridorHeading}
              </h2>
              <p suppressHydrationWarning className="text-xs sm:text-[13px] text-slate-600 leading-relaxed mb-5">
                {regionConfig.corridorDescription}
              </p>

              {/* Corridor Schematic Diagram (Dynamic to Active Region) */}
              <div className="bg-[#0d2458] text-white rounded-xl p-4 sm:p-5 relative overflow-hidden">
                <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider text-sky-300 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                    <span suppressHydrationWarning>{regionConfig.commandDeskTitle}</span>
                  </span>
                  <span suppressHydrationWarning className="font-mono text-white shrink-0 ml-2">{regionConfig.primaryPhone}</span>
                </div>

                {/* Hub-and-Spoke Visual SVG */}
                <svg
                  viewBox="0 0 380 185"
                  className="w-full h-auto"
                  role="img"
                  aria-label={`ACS Rapid Mobilization Corridor Network centered on ${regionConfig.svgCenterHub}`}
                >
                  {/* Corridor Trunk Lines */}
                  <line x1="185" y1="95" x2="90" y2="52" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="185" y1="95" x2="35" y2="95" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="185" y1="95" x2="95" y2="145" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="185" y1="95" x2="310" y2="55" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="185" y1="95" x2="295" y2="140" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />

                  {/* Central Hub Node */}
                  <circle cx="185" cy="95" r="26" fill="#da1e25" stroke="#ffffff" strokeWidth="2.5" />
                  <text x="185" y="92" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="bold">
                    {regionConfig.svgCenterHub}
                  </text>
                  <text x="185" y="103" textAnchor="middle" fill="#fee2e2" fontSize="6.5" fontWeight="bold">
                    {regionConfig.svgCenterSub}
                  </text>

                  {/* Spoke 0: Top-Left */}
                  <circle cx="90" cy="52" r="14" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="90" y="30" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontWeight="bold">
                    {spoke0.label}
                  </text>
                  <text x="90" y="55" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
                    {spoke0.sla}
                  </text>

                  {/* Spoke 1: Mid-Left */}
                  <circle cx="35" cy="95" r="13" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="42" y="121" textAnchor="middle" fill="#e0f2fe" fontSize="7.5" fontWeight="bold">
                    {spoke1.label}
                  </text>
                  <text x="35" y="98" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
                    {spoke1.sla}
                  </text>

                  {/* Spoke 2: Bottom-Left */}
                  <circle cx="95" cy="145" r="14" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="95" y="172" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontWeight="bold">
                    {spoke2.label}
                  </text>
                  <text x="95" y="148" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
                    {spoke2.sla}
                  </text>

                  {/* Spoke 3: Top-Right */}
                  <circle cx="310" cy="55" r="16" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8" />
                  <text x="305" y="31" textAnchor="middle" fill="#fde68a" fontSize="8" fontWeight="bold">
                    {spoke3.label}
                  </text>
                  <text x="310" y="58" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
                    {spoke3.sla}
                  </text>

                  {/* Spoke 4: Bottom-Right */}
                  <circle cx="295" cy="140" r="14" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x="295" y="167" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontWeight="bold">
                    {spoke4.label}
                  </text>
                  <text x="295" y="143" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="bold">
                    {spoke4.sla}
                  </text>
                </svg>

                <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-sky-300" />
                    <span suppressHydrationWarning>Serving {currentCity.name} &amp; 850+ Cities</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-amber-300" /> Security + Blue-Collar Bench
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: 6 Live Regional Corridor Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {regionConfig.corridors.map((c) => (
                <Link
                  key={c.name}
                  href={c.href}
                  className="group bg-white hover:bg-slate-50 border border-slate-200 hover:border-[#0052cc] rounded-2xl p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span suppressHydrationWarning className="inline-flex items-center gap-1 text-[10.5px] font-bold text-[#0052cc] uppercase tracking-wide">
                        <MapPin className="w-3 h-3" />
                        {c.hub}
                      </span>
                      <span suppressHydrationWarning className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                        SLA: {c.sla}
                      </span>
                    </div>
                    <h3 suppressHydrationWarning className="text-sm sm:text-base font-bold text-[#0d2458] group-hover:text-[#0052cc] transition-colors mb-1.5">
                      {c.name}
                    </h3>
                    <p suppressHydrationWarning className="text-xs text-slate-600 leading-relaxed">{c.scope}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#0052cc] group-hover:gap-2 transition-all">
                    <span>Explore Corridor SLA &amp; Trades</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
