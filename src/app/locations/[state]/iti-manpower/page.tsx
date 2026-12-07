// src/app/locations/[state]/iti-manpower/page.tsx
// ============================================================
// ACS — Tier 2 State ITI Manpower Hub (/locations/[state]/iti-manpower)
// 1,200–1,600 words covering every industrial cluster, local ITI ecosystem,
// State Skilled Wage Table, and Trade × City deployment links
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  MapPin,
  ArrowRight,
  Building2,
  Cpu,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ITI_CATEGORIES, ITI_TRADES } from "@/lib/data/iti-trades";
import {
  getItiLocationsByState,
  getItiStatesSummary,
} from "@/lib/data/iti-locations";
import { computeItiIndicativeRate } from "@/lib/data/iti-state-wages";
import { buildItiTechnicalPageSchema, serializeJsonLd, type BreadcrumbItem } from "@/lib/schema";
import { getLocalDeploymentZones } from "@/lib/locationFaqHelper";
import RegionalContextBanner from "@/components/common/RegionalContextBanner";
import { ItiQuickQuoteForm, ItiFunnelActionSuite } from "@/components/iti/ItiLeadFunnels";

interface Params {
  state: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return getItiStatesSummary().map((s) => ({ state: s.stateSlug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const hubs = getItiLocationsByState(stateSlug);
  if (!hubs.length) return {};

  const stateName = hubs[0].state;
  const topCities = hubs.slice(0, 3).map((h) => h.cityDisplay).join(", ");
  const title = `ITI Technical Manpower Supply in ${stateName} | ACS`.slice(0, 60);
  const description =
    stateSlug === "karnataka"
      ? `Hire NCVT/SCVT certified ITI electricians, HVAC chiller operators, CNC machinists & EV staff across ${topCities} (Karnataka). Call +91 93314 88999.`
      : `Hire NCVT/SCVT certified ITI electricians, HVAC chiller operators, CNC machinists, welders & EV staff across ${topCities} (${stateName}). 100% EPF/ESIC/CLRA compliant.`;

  return {
    title,
    description,
    keywords: [
      `ITI technical manpower agency ${stateName}`,
      `contract ITI technicians outsourcing ${stateName}`,
      `CLRA compliant factory staffing ${stateName}`,
      `PM-SETU aligned technical workforce ${stateName}`,
      ...hubs.slice(0, 4).map((h) => `ITI manpower supplier ${h.cityDisplay}`),
    ],
    alternates: { canonical: `${siteConfig.url}/locations/${stateSlug}/iti-manpower` },
  };
}

export default async function StateItiManpowerHubPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { state: stateSlug } = await params;
  const hubs = getItiLocationsByState(stateSlug);
  if (!hubs.length) notFound();

  const stateName = hubs[0].state;
  const skilledRate = computeItiIndicativeRate(stateSlug, "skilled");
  const highlySkilledRate = computeItiIndicativeRate(stateSlug, "highlySkilled");
  const { benchmark } = skilledRate;

  const primaryHub = hubs[0];
  const zoneList = Array.from(new Set(hubs.flatMap((h) => h.industrialZones))).slice(0, 8);
  const itiList = Array.from(new Set(hubs.flatMap((h) => h.nearestItis))).slice(0, 8);
  const pageUrl = `${siteConfig.url}/locations/${stateSlug}/iti-manpower`;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: siteConfig.url },
    { name: "ITI Technical Manpower", url: `${siteConfig.url}/iti-technical-manpower` },
    { name: `${stateName} ITI Manpower`, url: pageUrl },
  ];

  const faqs = [
    {
      question: `Which industrial estates in ${stateName} does ACS cover for ITI manpower?`,
      answer: `ACS operates active supervisor and recruitment coverage across ${hubs.map((h) => h.cityDisplay).join(", ")} covering major belts including ${zoneList.slice(0, 5).join(", ")}.`,
    },
    {
      question: `What are the statutory skilled minimum wage norms ACS follows in ${stateName}?`,
      answer: `Payroll strictly follows ${benchmark.authorityName} (${benchmark.effectivePeriod}): Skilled Base+VDA ₹${benchmark.skilledMonthly.toLocaleString("en-IN")}/mo and Highly Skilled ₹${benchmark.highlySkilledMonthly.toLocaleString("en-IN")}/mo, plus 13% EPF, 3.25% ESIC (or 2% WC), 8.33% Bonus, 4.81% Gratuity, and ${benchmark.lwfNote}.`,
    },
    {
      question: `How does ACS verify NCVT/SCVT ITI credentials in ${stateName}?`,
      answer: `Certificates are verified against DGT NCVT MIS records and ${benchmark.itiBoardName}, paired with police/Aadhaar KYC checks and hands-on equipment assessments before gate mobilization.`,
    },
    {
      question: `What is the mobilization turnaround time in ${stateName}?`,
      answer: `Standard mobilization from ${primaryHub.commandHq} ranges between ${primaryHub.deploymentSlaHours}–72 hours for 5 to 100+ verified tradesmen depending on permit/clearances.`,
    },
  ];

  const schema = buildItiTechnicalPageSchema({
    pageUrl,
    serviceName: `Contract ITI Technical Manpower Agency in ${stateName}`,
    stateName,
    industrialZones: zoneList,
    description: `100% EPF, ESIC & CLRA compliant ITI technical staffing across ${stateName} industrial hubs.`,
    breadcrumbs,
    faqs,
  });

  const leadCtx = {
    tradeName: `All ITI Trades (${stateName})`,
    cityName: primaryHub.cityDisplay,
    stateName,
    industrialZone: zoneList[0] || stateName,
    skilledMonthly: benchmark.skilledMonthly,
    highlySkilledMonthly: benchmark.highlySkilledMonthly,
    authorityName: benchmark.authorityName,
    effectivePeriod: benchmark.effectivePeriod,
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />

      {/* State Hero */}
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
                🗺️ {stateName} — {hubs.length} Verified Industrial Clusters
              </span>
              <h1 className="text-white font-roboto font-black text-3xl sm:text-5xl leading-tight">
                Contract ITI &amp; PM-SETU Technical Manpower in <span className="text-gold">{stateName}</span>
              </h1>
              <p className="text-sky-100 text-base sm:text-lg leading-relaxed">
                Deploy verified {benchmark.itiBoardName} technicians across{" "}
                <strong>{hubs.map((h) => h.cityDisplay).slice(0, 6).join(", ")}</strong> under full CLRA principal-employer protection.
              </p>

              <ul className="space-y-2 text-sm text-emerald-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{benchmark.authorityCode}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ITI Pipeline Integration: {itiList.slice(0, 3).join(", ")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Active Command Desk: {primaryHub.commandHq}</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <ItiQuickQuoteForm {...leadCtx} />
            </div>
          </div>
        </div>
      </section>

      <RegionalContextBanner serviceSlug="iti-electrician-manpower" compact />

      {/* Industrial Cities & Clusters Matrix */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-8">
          <div className="max-w-3xl">
            <p className="section-label">Industrial Clusters &amp; Corridors</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-black">
              Explore {stateName} Industrial Hubs × Top ITI Trades
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Click any hub and trade combination below for local industrial estate intelligence, nearest ITIs, and exact wage sheets:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {hubs.map((hub) => (
              <div
                key={hub.slug}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-roboto font-black text-navy text-lg flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                      {hub.cityDisplay}
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-100 text-sky-900">
                      {hub.deploymentSlaHours}h SLA
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{hub.industrialZones.join(" • ")}</p>
                  <p className="text-[11px] text-slate-500">
                    ITIs: {hub.nearestItis.slice(0, 2).join(", ")} • {getLocalDeploymentZones(hub.slug, hub.state)[0]?.type || hub.economyProfile.replace(/_/g, " ")}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-200">
                  <div className="text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Popular Trades in {hub.cityDisplay}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ITI_TRADES.filter((t) => t.isWave1Priority)
                      .slice(0, 6)
                      .map((t) => (
                        <Link
                          key={t.slug}
                          href={`/${hub.slug}/${t.urlSlug}`}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-800 hover:border-sky-400 hover:text-navy transition"
                        >
                          {t.shortName}
                        </Link>
                      ))}
                  </div>
                  {hub.zoneHubSlug && (
                    <Link
                      href={`/industrial-zones/${hub.zoneHubSlug}-manpower`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline pt-2"
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      Dedicated Zone Guide <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          <ItiFunnelActionSuite {...leadCtx} />
        </div>
      </section>

      {/* State Wage Table & Trade Taxonomy */}
      <section className="section-py bg-slate-50 border-y border-slate-200">
        <div className="container-acs space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center gap-2 text-navy font-roboto font-black text-xl">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              {stateName} Statutory Wage &amp; Employer Loading ({benchmark.effectivePeriod})
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              {benchmark.authorityName} — {benchmark.zoneLabel}. {benchmark.lwfNote}.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold uppercase text-slate-500">Skilled ITI Category</div>
                <div className="text-2xl font-black text-navy mt-1">
                  ₹{benchmark.skilledMonthly.toLocaleString("en-IN")}/mo
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Indicative Statutory Floor w/ PF, ESIC, Bonus &amp; Gratuity: ₹
                  {skilledRate.statutorySubtotal.toLocaleString("en-IN")}/mo
                </div>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold uppercase text-slate-500">Highly Skilled / PM-SETU</div>
                <div className="text-2xl font-black text-navy mt-1">
                  ₹{benchmark.highlySkilledMonthly.toLocaleString("en-IN")}/mo
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Indicative Statutory Floor w/ PF, {highlySkilledRate.usesWcFallback ? "WC 2%" : "ESIC 3.25%"}, Bonus &amp; Gratuity: ₹
                  {highlySkilledRate.statutorySubtotal.toLocaleString("en-IN")}/mo
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-navy text-xl font-roboto font-black mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-sky-600" />
              All {ITI_TRADES.length} Contract ITI Trades Available in {stateName}
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {ITI_CATEGORIES.flatMap((c) =>
                ITI_TRADES.filter((t) => t.categorySlug === c.slug)
              ).map((trade) => (
                <Link
                  key={trade.slug}
                  href={`/${primaryHub.slug}/${trade.urlSlug}`}
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:border-sky-400 hover:text-navy flex items-center justify-between transition"
                >
                  <span>{trade.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-4">
            <h2 className="text-navy text-2xl font-roboto font-black mb-4">
              {stateName} Technical Manpower Contracting FAQs
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <details key={faq.question} open className="rounded-2xl border border-slate-200 bg-white p-5">
                  <summary className="list-none flex items-start justify-between gap-2 cursor-pointer font-roboto font-bold text-navy text-sm">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  </summary>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
