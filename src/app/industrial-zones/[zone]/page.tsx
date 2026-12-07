// src/app/industrial-zones/[zone]/page.tsx
// ============================================================
// ACS — Tier 3 Dedicated Industrial Zone ITI Manpower Page
// Matches clean PDF spec: /industrial-zones/[zone-slug]-manpower
// e.g. /industrial-zones/peenya-bengaluru-iti-manpower
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Cpu,
  Wrench,
  Building2,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { ITI_TRADES } from "@/lib/data/iti-trades";
import {
  getItiLocationByZoneParam,
  getItiZoneHubs,
  getNearbyItiLocations,
} from "@/lib/data/iti-locations";
import { computeItiIndicativeRate } from "@/lib/data/iti-state-wages";
import { buildMultiAreaDeploymentCards } from "@/lib/data/iti-content-engine";
import { buildItiTechnicalPageSchema, serializeJsonLd, type BreadcrumbItem } from "@/lib/schema";
import RegionalContextBanner from "@/components/common/RegionalContextBanner";
import { ItiQuickQuoteForm, ItiFunnelActionSuite } from "@/components/iti/ItiLeadFunnels";

interface Params {
  zone: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  return getItiZoneHubs().map((loc) => ({ zone: `${loc.zoneHubSlug}-manpower` }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { zone } = await params;
  const loc = getItiLocationByZoneParam(zone);
  if (!loc) return {};

  const title = `ITI Technical Manpower in ${loc.name} | ACS`.slice(0, 60);
  const description =
    loc.stateSlug === "karnataka"
      ? `Deploy NCVT/SCVT certified ITI electricians, CNC machinists, HVAC & MHE technicians in ${loc.name}, Karnataka. Call +91 93314 88999.`
      : `Deploy NCVT/SCVT certified ITI electricians, CNC machinists, HVAC & MHE technicians in ${loc.name}, ${loc.state}. 100% EPF/ESIC/CLRA compliance.`;

  return {
    title,
    description,
    keywords: [
      `skilled blue-collar manpower provider ${loc.name}`,
      `ITI technical manpower agency ${loc.name}`,
      `24x7 shift technician manpower ${loc.name}`,
      `CLRA compliant factory staffing ${loc.state}`,
    ],
    alternates: { canonical: `${siteConfig.url}/industrial-zones/${zone}` },
  };
}

export default async function IndustrialZoneItiPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { zone } = await params;
  const loc = getItiLocationByZoneParam(zone);
  if (!loc) notFound();

  const skilledRate = computeItiIndicativeRate(loc.stateSlug, "skilled");
  const highRate = computeItiIndicativeRate(loc.stateSlug, "highlySkilled");
  const nearbyLocs = getNearbyItiLocations(loc, 5);
  const multiAreaCards = buildMultiAreaDeploymentCards(loc, "ITI Technical Workforce");
  const pageUrl = `${siteConfig.url}/industrial-zones/${zone}`;

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "Home", url: siteConfig.url },
    { name: "ITI Technical Manpower", url: `${siteConfig.url}/iti-technical-manpower` },
    { name: `${loc.state} ITI Hub`, url: `${siteConfig.url}/locations/${loc.stateSlug}/iti-manpower` },
    { name: loc.name, url: pageUrl },
  ];

  const faqs = [
    {
      question: `Which core sectors inside ${loc.name} does ACS staff with ITI technicians?`,
      answer: `ACS supplies 3-shift technical crews across ${loc.industrialZones.join(", ")} covering core plant maintenance, electrical HT/LT panels, chiller/HVAC utilities, CNC lines, and automated logistics hubs.`,
    },
    {
      question: `How quickly can ACS mobilize 10 to 100+ ITI workers inside ${loc.name}?`,
      answer: `Operating from ${loc.commandHq} and recruitment feeders around ${loc.nearestItis.join(" & ")}, ACS guarantees initial batch mobilization within ${loc.deploymentSlaHours} hours.`,
    },
    {
      question: `Does ACS manage ${loc.state} statutory wages and CLRA licensing for ${loc.name} units?`,
      answer: `Yes. ${loc.statutoryHook} All personnel carry verified UAN EPF accounts, ESIC/WC coverage, and NCVT/SCVT credential validation.`,
    },
  ];

  const schema = buildItiTechnicalPageSchema({
    pageUrl,
    serviceName: `ITI Technical Manpower Supply in ${loc.name}`,
    cityName: loc.cityDisplay,
    stateName: loc.state,
    industrialZones: loc.industrialZones,
    description: `Dedicated B2B contract ITI manpower across ${loc.name}, ${loc.state}.`,
    breadcrumbs,
    faqs,
  });

  const leadCtx = {
    tradeName: `Industrial Zone Multi-Trade (${loc.name})`,
    cityName: loc.cityDisplay,
    stateName: loc.state,
    industrialZone: loc.name,
    skilledMonthly: skilledRate.benchmark.skilledMonthly,
    highlySkilledMonthly: highRate.benchmark.highlySkilledMonthly,
    authorityName: skilledRate.benchmark.authorityName,
    effectivePeriod: skilledRate.benchmark.effectivePeriod,
  };

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />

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
                🏭 Industrial Corridor Command Node • {loc.state}
              </span>
              <h1 className="text-white font-roboto font-black text-3xl sm:text-5xl leading-tight">
                Contract ITI Technical Manpower in <span className="text-gold">{loc.name}</span>
              </h1>
              <p className="text-sky-100 text-base sm:text-lg leading-relaxed">
                {loc.localPowerAndShiftNote} {loc.statutoryHook}
              </p>

              <ul className="space-y-2 text-sm text-emerald-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Estates Covered: {loc.industrialZones.join(" • ")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Local ITI Ecosystem: {loc.nearestItis.join(" • ")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{loc.deploymentSlaHours}-Hour Bench Deployment via {loc.commandHq}</span>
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

      <section className="section-py bg-white">
        <div className="container-acs space-y-10">
          {/* Multi-Area Industrial Zone Cards */}
          <div>
            <h2 className="text-navy text-2xl font-roboto font-black mb-4">
              Multi-Area Industrial Zones &amp; Corridor Footprint in {loc.name}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {multiAreaCards.map((area) => (
                <div key={area.areaName} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200">
                      {area.sectorType}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500">📍 {area.distanceLabel}</span>
                  </div>
                  <div className="font-roboto font-bold text-navy text-sm">{area.areaName}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{area.tradeCoverageDetail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 font-roboto font-black text-navy text-lg">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                {loc.state} Skilled Wage Slab ({skilledRate.benchmark.effectivePeriod})
              </div>
              <p className="text-xs sm:text-sm text-slate-600">{skilledRate.benchmark.authorityName}</p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500">Skilled Base+VDA</div>
                  <div className="text-lg font-black text-navy">
                    ₹{skilledRate.baseMonthly.toLocaleString("en-IN")}/mo
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500">Highly Skilled</div>
                  <div className="text-lg font-black text-navy">
                    ₹{highRate.baseMonthly.toLocaleString("en-IN")}/mo
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 font-roboto font-black text-navy text-lg">
                <MapPin className="w-5 h-5 text-sky-600" />
                Nearby Industrial Corridors
              </div>
              <div className="flex flex-wrap gap-2">
                {nearbyLocs.map((n) => (
                  <Link
                    key={n.slug}
                    href={`/${n.slug}/iti-electrician-manpower`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-800 hover:border-sky-400"
                  >
                    {n.cityDisplay}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-navy text-2xl font-roboto font-black mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-sky-600" />
              Deploy Specific ITI Trades in {loc.name}
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {ITI_TRADES.map((t) => (
                <Link
                  key={t.slug}
                  href={`/${loc.slug}/${t.urlSlug}`}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-400 transition flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-bold text-navy text-xs sm:text-sm">{t.name}</div>
                    <div className="text-[11px] text-slate-500">{t.category}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sky-600 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <ItiFunnelActionSuite {...leadCtx} />

          <div className="pt-4 border-t border-slate-200">
            <h2 className="text-navy text-2xl font-roboto font-black mb-4">
              {loc.name} Contracting FAQs
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <details key={faq.question} open className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                  <summary className="list-none flex items-start justify-between gap-2 cursor-pointer font-roboto font-bold text-navy text-sm">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-sky-600 shrink-0" />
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
