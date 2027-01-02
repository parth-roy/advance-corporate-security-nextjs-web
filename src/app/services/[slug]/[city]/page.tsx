// src/app/services/[slug]/[city]/page.tsx
// ============================================================
// ACS — Service × City PSEO Page
// Pan-India B2B, Enterprise, and B2G Landing Pages
// Integrates full B2B Keyword Matrix, GEO Fact Box, FAQPage JSON-LD
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { siteConfig, getRegionalPhone, getRegionalPhones } from "@/lib/config";
import { ACS_SERVICES, getServiceBySlug } from "@/lib/services";
import { ACS_CITIES, getCityBySlug } from "@/lib/cities";
import { ACS_INDUSTRIES } from "@/lib/industries";
import { generateServiceCityFaqs, getLocalDeploymentZones } from "@/lib/locationFaqHelper";
import { buildFaqSchema, buildBreadcrumbSchema, buildServiceSchema, buildCityLocalBusinessSchema, buildWBServiceAreaSchema, buildWBIndustrialHubSchema, buildMHServiceAreaSchema, buildMHIndustrialHubSchema, buildKAServiceAreaSchema, buildKAIndustrialHubSchema, buildBlueCollarServiceSchema, serializeJsonLd } from "@/lib/schema";
import { getWBHubsForCity, getWBWageZone } from "@/lib/wb-industrial-hubs";
import { getWBLocationProfile } from "@/lib/data/wb-zone-dictionary";
import { getWBMonthlyWage, WB_CURRENT_PERIOD } from "@/lib/wb-wages";
import { isWBCityIndexable } from "@/lib/wb-content-quality";
import { getMHHubsForCity, getMHWageZone } from "@/lib/mh-industrial-hubs";
import { getMHLocationProfile } from "@/lib/data/mh-zone-dictionary";
import { getMHMonthlyWage, MH_CURRENT_PERIOD } from "@/lib/mh-wages";
import { isMHCityIndexable } from "@/lib/mh-content-quality";
import { getKAHubsForCity, getKAWageZone } from "@/lib/ka-industrial-hubs";
import { getKALocationProfile } from "@/lib/data/ka-zone-dictionary";
import { getKAMonthlyWage, KA_CURRENT_PERIOD } from "@/lib/ka-wages";
import { isKACityIndexable } from "@/lib/ka-content-quality";
import { getKaFeatureFlags, isKaBlockedGuardService } from "@/lib/karnataka/scope";
import { kaMeta } from "@/lib/karnataka/metadata";
import CityMap from "@/components/common/CityMap";
import ClientMarquee from "@/components/common/ClientMarquee";
import EvidenceTrustEngine from "@/components/common/EvidenceTrustEngine";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";

interface Params {
  slug: string;
  city: string;
}

const HIGH_PRIORITY_HUBS = [
  "kolkata", "dankuni", "howrah", "barrackpore", "durgapur",
  "asansol", "haldia", "siliguri", "delhi", "noida",
  "gurgaon", "ranchi", "jamshedpur", "bhubaneswar", "guwahati",
  "patna", "mumbai", "pune", "chakan", "bhiwandi", "taloja", "navi-mumbai", "thane", "nagpur", "nashik",
  "bengaluru", "peenya", "bidadi", "hoskote", "whitefield", "electronic-city", "bommasandra", "tumkur", "mysore",
  "sri-city", "tada", "tirupati",
  "hyderabad", "chennai", "ahmedabad", "jaipur", "lucknow", "chandigarh",
];

export async function generateStaticParams(): Promise<Params[]> {
  // Prerender the top 25 high-priority commercial & industrial hubs across all services for fast ISR caching
  const params: Params[] = [];
  for (const service of ACS_SERVICES) {
    for (const city of HIGH_PRIORITY_HUBS) {
      params.push({ slug: service.slug, city });
    }
  }
  return params;
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug, city: citySlug } = await params;
  let service = getServiceBySlug(slug);
  if (!service) {
    const fallback = ACS_SERVICES.find(s => s.parentSlug === slug);
    if (fallback) return {}; // Let the page component handle the redirect
    return {};
  }
  const cityObj = getCityBySlug(citySlug) || ACS_CITIES.find((c) => c.slug === citySlug);
  if (!service || !cityObj) return {};

  const cityName = cityObj.name;
  const state = cityObj.state;

  const rawTitle = service.metaTitleTemplate
    ? service.metaTitleTemplate.replace(/\[City\]/g, cityName)
    : `Reliable ${service.name} in ${cityName}, ${state} | PSARA Licensed`;
  const title = rawTitle.replace(/\s*[|\-]\s*ACS\s*$/i, "").trim();


  const url = `${siteConfig.url}/services/${slug}/${citySlug}`;


  // State detection & statutory wage signals for B2B CTR lift
  const isWestBengal = cityObj.state === "West Bengal";
  const isMaharashtra = cityObj.state === "Maharashtra";
  const isKarnataka = cityObj.state === "Karnataka";

  if (isKarnataka && getKaFeatureFlags().kaAccuracy) {
    const kaBlocked = isKaBlockedGuardService(slug);
    const kaDisplayName = kaBlocked ? "Industrial Staffing & Facility Support" : service.name;
    const kaIndexable = !kaBlocked && isKACityIndexable(citySlug);
    return kaMeta({
      path: `/services/${slug}/${citySlug}`,
      title: `${kaDisplayName} in ${cityName}, Karnataka`,
      description: `Scope ${kaDisplayName.toLowerCase()} in ${cityName}, Karnataka. Compare roles, shift timings, supervision, inclusions and exclusions. Call ${getRegionalPhone("karnataka")}.`,
      robots: {
        index: kaIndexable,
        follow: true,
        googleBot: { index: kaIndexable, follow: true },
      },
      ogImage: service.heroImage || "/images/security-service-slider.jpg",
    });
  }

  const wbWageZone = isWestBengal ? getWBWageZone(citySlug) : null;
  const mhWageZone = isMaharashtra ? getMHWageZone(citySlug) : null;
  const kaWageZone = isKarnataka ? getKAWageZone(citySlug) : null;

  const baseKeywords = service.keywords
    ? service.keywords.map((k) => k.replace(/\[City\]/g, cityName))
    : [
        `${service.name} in ${cityName}`,
        `PSARA licensed security services in ${cityName}`,
        `corporate ${service.name.toLowerCase()} ${cityName}`,
        `facility management ${cityName}`,
        `contract labor in ${cityName}`,
      ];

  const wbKeywords = isWestBengal
    ? [
        `${service.name} in ${cityName} West Bengal`,
        `bulk ${service.shortName.toLowerCase()} contractor ${cityName}`,
        `CLRA EPF ESIC manpower agency ${cityName}`,
        `security agency in ${cityName} West Bengal`,
        `housekeeping services ${cityName}`,
        `manpower supply ${cityName} West Bengal`,
        `PSARA licensed security company West Bengal`,
        `contract labour ${cityName} West Bengal minimum wages`,
        wbWageZone ? `West Bengal Zone ${wbWageZone} minimum wage compliance ${cityName}` : "",
        `facility management company ${cityName} West Bengal`,
        `bouncers security ${cityName}`,
        `lady security guard ${cityName} West Bengal`,
      ].filter(Boolean)
    : [];

  const mhKeywords = isMaharashtra
    ? [
        `${service.name} in ${cityName} Maharashtra`,
        `bulk ${service.shortName.toLowerCase()} contractor ${cityName}`,
        `CLRA EPF ESIC manpower agency ${cityName}`,
        `security agency in ${cityName} Maharashtra`,
        `housekeeping services ${cityName} MIDC`,
        `manpower supply ${cityName} Maharashtra`,
        `PSARA licensed security company Maharashtra`,
        `contract labour ${cityName} Maharashtra minimum wages`,
        mhWageZone ? `Maharashtra Zone ${mhWageZone} minimum wage compliance ${cityName}` : "",
        `Mathadi dispute-free loading labour ${cityName}`,
        `MIDC industrial workforce supplier ${cityName}`,
        `facility management company ${cityName} Maharashtra`,
      ].filter(Boolean)
    : [];

  const kaKeywords = isKarnataka
    ? [
        `${service.name} in ${cityName} Karnataka`,
        `bulk ${service.shortName.toLowerCase()} contractor ${cityName}`,
        `CLRA EPF ESIC manpower agency ${cityName}`,
        `security agency in ${cityName} Karnataka`,
        `housekeeping services ${cityName} KIADB`,
        `manpower supply ${cityName} Karnataka`,
        `PSARA licensed security company Karnataka`,
        `contract labour ${cityName} Karnataka minimum wages`,
        kaWageZone ? `Karnataka Zone ${kaWageZone} minimum wage compliance ${cityName}` : "",
        `Peenya union-mitigated contract labour ${cityName}`,
        `KIADB industrial workforce supplier ${cityName}`,
        `facility management company ${cityName} Karnataka`,
      ].filter(Boolean)
    : [];

  const keywords = [...baseKeywords, ...wbKeywords, ...mhKeywords, ...kaKeywords];

  const wbProfile = isWestBengal ? getWBLocationProfile(citySlug) : null;
  const wbUnskilledWage = isWestBengal && wbWageZone
    ? getWBMonthlyWage(wbWageZone, "unskilled").toLocaleString("en-IN")
    : null;

  const mhProfile = isMaharashtra ? getMHLocationProfile(citySlug) : null;
  const mhUnskilledWage = isMaharashtra && mhWageZone
    ? getMHMonthlyWage(mhWageZone, "unskilled", "shopsAndCommercial").toLocaleString("en-IN")
    : null;

  const kaProfile = isKarnataka ? getKALocationProfile(citySlug) : null;
  const kaUnskilledWage = isKarnataka && kaWageZone
    ? getKAMonthlyWage(kaWageZone, "unskilled").toLocaleString("en-IN")
    : null;

  let description: string;
  if (isWestBengal && wbWageZone) {
    description = service.metaDescTemplate
      ? service.metaDescTemplate.replace(/\[City\]/g, cityName)
      : `Hire ${service.name.toLowerCase()} in ${cityName}, ${wbProfile?.district || "West Bengal"} — 100% WB Zone ${wbWageZone} (₹${wbUnskilledWage ?? "10,558"}+/mo), EPF 13%, ESIC 3.25% & LWF compliant. ${wbProfile?.deploymentSlaHours ?? 24}-hr mobilization from ${wbProfile?.nearestCommandHQ || "Kolkata HQ"}. Get a B2B quote.`;
  } else if (isMaharashtra && mhWageZone) {
    description = service.metaDescTemplate
      ? service.metaDescTemplate.replace(/\[City\]/g, cityName)
      : `Hire ${service.name.toLowerCase()} in ${cityName}, ${mhProfile?.district || "Maharashtra"} — 100% MH Zone ${mhWageZone} (₹${mhUnskilledWage ?? "14,155"}+/mo), EPF 13%, ESIC 3.25%, MLWF & Mathadi Section 5 compliant. ${mhProfile?.deploymentSlaHours ?? 24}-hr mobilization from ${mhProfile?.nearestCommandHQ || "Mumbai/Pune HQ"}. Get a B2B quote.`;
  } else if (isKarnataka && kaWageZone) {
    description = service.metaDescTemplate
      ? service.metaDescTemplate.replace(/\[City\]/g, cityName)
      : `Hire ${service.name.toLowerCase()} in ${cityName}, ${kaProfile?.district || "Karnataka"} — 100% KA Zone ${kaWageZone} (₹${kaUnskilledWage ?? "16,774"}+/mo), EPF 13%, ESIC 3.25%, KLWF & KIADB compliant. ${kaProfile?.deploymentSlaHours ?? 24}-hr mobilization from ${kaProfile?.nearestCommandHQ || "Bengaluru HQ"}. Call ${getRegionalPhone("karnataka")}.`;
  } else {
    description = service.metaDescTemplate
      ? service.metaDescTemplate.replace(/\[City\]/g, cityName)
      : `Looking for professional ${service.name.toLowerCase()} in ${cityName}, ${state}? Advance Corporate Security (ACS) provides PSARA-licensed, ISO 9001:2015 certified 24×7 workforce solutions. 25+ years experience. Get a free quote.`;
  }

  // Layer 4 Anti-Scaled-Content Quality Gate across WB, MH, KA:
  // Index verified industrial hubs with mapped estates & local corridors;
  // serve `noindex, follow` on peripheral Tier-3 commuter pockets to protect crawl equity.
  let shouldIndex = true;
  if (isWestBengal) {
    shouldIndex = isWBCityIndexable(citySlug);
  } else if (isMaharashtra) {
    shouldIndex = isMHCityIndexable(citySlug);
  } else if (isKarnataka) {
    shouldIndex = isKACityIndexable(citySlug);
  }

  const robotsMeta: Metadata['robots'] = {
    index: shouldIndex,
    follow: true,
    googleBot: { index: shouldIndex, follow: true },
  };

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: service.heroImage || "/images/security-service-slider.jpg", width: 1200, height: 630 }],
    },
    robots: robotsMeta,
  };
}

export default async function ServiceCityPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug, city: citySlug } = await params;
  let service = getServiceBySlug(slug);
  if (!service) {
    const fallback = ACS_SERVICES.find(s => s.parentSlug === slug);
    if (fallback) {
      redirect(`/services/${fallback.slug}/${citySlug}`);
    }
    notFound();
  }
  const cityObj = getCityBySlug(citySlug) || ACS_CITIES.find((c) => c.slug === citySlug);
  if (!service || !cityObj) notFound();
  if (cityObj.slug !== citySlug) {
    redirect(`/services/${service.slug}/${cityObj.slug}`);
  }

  const { name: cityName, state, stateSlug } = cityObj;
  const pageUrl = `${siteConfig.url}/services/${slug}/${citySlug}`;

  // State-specific enrichment: industrial hubs + wage zone + district DLC/SLA profile
  const isWestBengal = state === "West Bengal";
  const isMaharashtra = state === "Maharashtra";
  const isKarnataka = state === "Karnataka";

  const wbHubs = isWestBengal ? getWBHubsForCity(citySlug) : [];
  const wbWageZone = isWestBengal ? getWBWageZone(citySlug) : null;
  const wbProfile = isWestBengal ? getWBLocationProfile(citySlug) : null;

  const mhHubs = isMaharashtra ? getMHHubsForCity(citySlug) : [];
  const mhWageZone = isMaharashtra ? getMHWageZone(citySlug) : null;
  const mhProfile = isMaharashtra ? getMHLocationProfile(citySlug) : null;

  const kaHubs = isKarnataka ? getKAHubsForCity(citySlug) : [];
  const kaWageZone = isKarnataka ? getKAWageZone(citySlug) : null;
  const kaProfile = isKarnataka ? getKALocationProfile(citySlug) : null;

  const h1 = service.h1Template
    ? service.h1Template.replace(/\[City\]/g, cityName)
    : service.category === "security"
      ? `PSARA-Licensed ${service.name} in ${cityName}`
      : `CLRA & EPF-Compliant ${service.name} in ${cityName}`;

  const h2 = service.h2Template
    ? service.h2Template.replace(/\[City\]/g, cityName)
    : `24×7 Deployment & Statutory Compliant Solutions for ${cityName} Businesses`;

  // Dynamic FAQs matching the SEO Research Report
  const faqs = generateServiceCityFaqs({
    cityName,
    stateName: state,
    serviceSlug: service.slug,
    serviceName: service.name,
    serviceShortName: service.shortName,
    schemaType: service.schemaType,
  });

  const localZones = getLocalDeploymentZones(cityName, state);
  const faqSchema = buildFaqSchema(faqs);
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: service.name, url: `${siteConfig.url}/services/${slug}` },
    { name: cityName, url: pageUrl },
  ];

  const serviceSchema = buildServiceSchema({
    name: service.name,
    description: service.description,
    slug,
    cityName,
    citySlug,
    schemaType: service.schemaType,
  });

  const localBusinessSchema = buildCityLocalBusinessSchema({
    cityName,
    stateName: state,
    citySlug,
    serviceName: service.name,
    serviceSlug: slug,
  });

  // Nearby & related cities for SEO crawl graph
  const sameStateCities = ACS_CITIES
    .filter((c) => c.slug !== citySlug && c.state === state)
    .slice(0, 8);

  const displayCities = sameStateCities.length > 0
    ? sameStateCities
    : ACS_CITIES.filter((c) => c.slug !== citySlug && c.tier === 1).slice(0, 8);

  // Other related services
  const relatedServices = ACS_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  // State-specific SAB-model & industrial hub schemas
  const wbServiceAreaSchema = isWestBengal
    ? buildWBServiceAreaSchema({
        cityName,
        stateName: state,
        citySlug,
        serviceName: service.name,
        serviceSlug: slug,
        wageZone: wbWageZone ?? undefined,
      })
    : null;
  const wbHubSchema = isWestBengal && wbHubs.length > 0
    ? buildWBIndustrialHubSchema(wbHubs)
    : null;

  const mhServiceAreaSchema = isMaharashtra
    ? buildMHServiceAreaSchema({
        cityName,
        stateName: state,
        citySlug,
        serviceName: service.name,
        serviceSlug: slug,
        wageZone: mhWageZone ?? undefined,
      })
    : null;
  const mhHubSchema = isMaharashtra && mhHubs.length > 0
    ? buildMHIndustrialHubSchema(mhHubs)
    : null;

  const kaServiceAreaSchema = isKarnataka
    ? buildKAServiceAreaSchema({
        cityName,
        stateName: state,
        citySlug,
        serviceName: service.name,
        serviceSlug: slug,
        wageZone: kaWageZone ?? undefined,
      })
    : null;
  const kaHubSchema = isKarnataka && kaHubs.length > 0
    ? buildKAIndustrialHubSchema(kaHubs)
    : null;

  const isBlueCollarTrade = service.category === "manpower" || [
    "mep-maintenance",
    "industrial-electrician-contractors",
    "commercial-plumbing-contractors",
    "hvac-ac-maintenance-staffing",
    "office-support-peon-pantry-staff",
    "housekeeping",
    "janitorial",
  ].includes(service.slug);

  const skillTierForService: "unskilled" | "semiSkilled" | "skilled" =
    ["industrial-electrician-contractors", "commercial-plumbing-contractors", "hvac-ac-maintenance-staffing", "mep-maintenance"].includes(service.slug)
      ? "skilled"
      : ["warehouse-manpower-supply", "carpentry-painting-civil-labour", "commercial-shifting-relocation-labour"].includes(service.slug)
      ? "semiSkilled"
      : "unskilled";

  const indicativeFloor =
    isKarnataka && kaWageZone
      ? `KA Zone ${kaWageZone} Statutory Floor: ₹${getKAMonthlyWage(kaWageZone, skillTierForService).toLocaleString("en-IN")}/mo+`
      : isMaharashtra && mhWageZone
      ? `MH Zone ${mhWageZone} Statutory Floor: ₹${getMHMonthlyWage(mhWageZone, skillTierForService, "shopsAndCommercial").toLocaleString("en-IN")}/mo+`
      : isWestBengal && wbWageZone
      ? `WB Zone ${wbWageZone} Statutory Floor: ₹${getWBMonthlyWage(wbWageZone, skillTierForService).toLocaleString("en-IN")}/mo+`
      : `100% ${state} Gazette Minimum Wage Compliant`;

  const blueCollarSchema = isBlueCollarTrade
    ? buildBlueCollarServiceSchema({
        serviceName: service.name,
        serviceSlug: service.slug,
        description: service.description,
        cityName,
        stateName: state,
        citySlug,
        occupationalCategory: service.category === "facility" ? "Technical MEP & Facility Maintenance Trades" : "Bulk Blue-Collar & Industrial Manpower",
        skillTier: skillTierForService,
        wageZone: isWestBengal ? (wbWageZone ?? "A") : isMaharashtra ? (mhWageZone ?? "I") : isKarnataka ? String(kaWageZone ?? 1) : "A",
      })
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />}
      {/* State-specific SAB service area + industrial hub + blue-collar statutory wage signals */}
      {wbServiceAreaSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(wbServiceAreaSchema) }} />}
      {wbHubSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(wbHubSchema) }} />}
      {mhServiceAreaSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(mhServiceAreaSchema) }} />}
      {mhHubSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(mhHubSchema) }} />}
      {kaServiceAreaSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(kaServiceAreaSchema) }} />}
      {kaHubSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(kaHubSchema) }} />}
      {blueCollarSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(blueCollarSchema) }} />}

      {/* ── HERO BANNER — Authoritative B2B Enterprise Header ── */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "32px 32px" }} aria-hidden="true" />
        <div className="container-acs relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-gray-400">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-sky transition-colors">{crumb.name}</Link>
                      <span aria-hidden="true" className="text-gray-600">/</span>
                    </>
                  ) : (
                    <span className="text-sky font-medium">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-sky">{service.icon} {service.shortName}</span>
            <span className="badge-gold">📍 {cityName}, {state}</span>
            {service.category === 'security' ? (
              <span className="badge-navy border border-white/20">
                {["West Bengal", "Delhi", "Jharkhand"].includes(state)
                  ? "Direct PSARA Form-V"
                  : "PSARA Compliant Partner Network"}
              </span>
            ) : (
              <span className="badge-navy border border-white/20">100% Statutory Compliant</span>
            )}
            <span className="badge-navy border border-white/20">ISO 9001:2015</span>
          </div>

          <h1 className="text-white font-roboto font-black text-2xl sm:text-4xl lg:text-5xl leading-tight mb-3 max-w-4xl break-words">
            {h1}
          </h1>

          <h2 className="text-sky-300 font-roboto text-sm sm:text-lg md:text-xl font-normal mb-5 sm:mb-8 max-w-3xl leading-relaxed">
            {h2}
          </h2>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-6">
            <Link href={`/quote?service=${slug}&city=${citySlug}`} className="btn-primary text-xs sm:text-sm px-6 py-3 text-center justify-center">
              Get Quotation in {cityName}
              <svg className="w-4 h-4 ml-1 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </Link>
            <a href={`tel:${getRegionalPhone(cityObj.stateSlug).replace(/[^+\d]/g, "")}`} className="btn-secondary text-xs sm:text-sm px-5 py-3 text-center">
              📞 {getRegionalPhone(cityObj.stateSlug)}
            </a>
          </div>

          <QuickCallbackStrip
            defaultService={service.name}
            defaultCity={cityName}
            defaultState={state}
            rateFloorBadge={indicativeFloor}
            variant="dark"
            className="mb-8"
          />

          {/* Local Service Visual Showcase (Responsive aspect ratio, zero clipping) */}
          <div className="my-8 relative w-full rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900 group">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] md:aspect-[1920/500] w-full">
              <Image
                src={service.heroImage}
                alt={`${service.name} in ${cityName}, ${state} — Advance Corporate Security`}
                fill
                priority
                className="object-cover w-full h-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1140px"
              />
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/60 to-transparent py-2.5 px-4 flex items-center justify-between gap-2">
              <span className="text-white text-xs sm:text-sm font-semibold tracking-wide drop-shadow truncate">
                {service.name} — Deployed in {cityName}, {state}
              </span>
              <span className="text-gold font-bold text-[10px] sm:text-xs bg-navy-dark/80 px-2.5 py-0.5 rounded-full border border-gold/30 shrink-0">
                📍 {cityName} Service Hub
              </span>
            </div>
          </div>

          {/* Local Deployment SLA & Specification Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15 max-w-4xl">
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-gold font-bold text-sm mb-0.5">⚡ 24–48 Hours</div>
              <div className="text-slate-200 text-xs font-medium">Mobilization in {cityName}</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-sky font-bold text-sm mb-0.5">📋 100% Compliant</div>
              <div className="text-slate-200 text-xs font-medium">{state} Minimum Wages &amp; PF</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-white font-bold text-sm mb-0.5">👮 Police Verified</div>
              <div className="text-slate-200 text-xs font-medium">Trained &amp; Uniformed Staff</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-gold font-bold text-sm mb-0.5">🛡️ 24×7 Operations</div>
              <div className="text-slate-200 text-xs font-medium">Round-the-Clock Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GEO FACT BOX (AI Overview / GEO Bait) ── */}
      <section className="py-6 bg-sky-50 border-b border-sky-100" aria-label="Quick procurement specifications">
        <div className="container-acs">
          <div className="geo-fact-box">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <p className="text-xs font-bold text-sky-700 uppercase tracking-wider font-roboto">
                📋 ACS {service.shortName} in {cityName} — Corporate Procurement Fact Sheet
              </p>
              <span className="text-[11px] text-sky-800 bg-sky-100/80 px-2.5 py-0.5 rounded-full font-medium">
                Verified B2B / B2G Vendor
              </span>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
              {[
                service.category === "security"
                  ? {
                      label: "PSARA Compliance",
                      value: ["West Bengal", "Delhi", "Jharkhand"].includes(state)
                        ? "Direct Form-V Permit"
                        : "State-Compliant Framework",
                    }
                  : { label: "Contract Model", value: "Direct ACS Payroll & CLRA" },
                { label: "Quality Standards", value: "ISO 9001:2015" },
                { label: "Mobilization Time", value: "24–72 Hours" },
                { label: "Statutory Law", value: "100% PF & ESIC Compliant" },
                { label: "Operations Support", value: "24×7 Control Room" },
                { label: "Base Rate Benchmark", value: indicativeFloor.split(":")[1]?.trim() || "Gazette Compliant" },
              ].map((f) => (
                <div key={f.label} className="bg-white rounded-lg p-3 border border-sky-100 shadow-xs">
                  <div className="font-roboto font-black text-navy text-sm">{f.value}</div>
                  <div className="text-sky-600 text-[11px] font-medium mt-0.5">{f.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WB INDUSTRIAL CORRIDORS (West Bengal only — Anti-Doorway Enrichment) ── */}
      {isWestBengal && wbHubs.length > 0 && (
        <section className="py-6 bg-gradient-to-r from-[#f0f7ff] to-[#f8fafc] border-b border-sky-100" aria-label="West Bengal industrial deployment corridors">
          <div className="container-acs">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sky text-base">🏭</span>
              <p className="text-xs font-bold text-navy uppercase tracking-wider font-roboto">
                ACS {service.shortName} — Active Deployment in {cityName} Industrial Corridors
              </p>
              <span className="ml-auto text-[10px] text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full font-semibold shrink-0">West Bengal PSARA Zone</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {wbHubs.map((hub) => (
                <div key={hub.name} className="bg-white rounded-xl p-3.5 border border-sky-100 shadow-2xs hover:border-sky-300 transition-all">
                  <div className="flex items-start justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded">{hub.type}</span>
                    <span className="text-[10px] text-slate-400 font-medium shrink-0">📍 {hub.district}</span>
                  </div>
                  <h3 className="font-roboto font-bold text-navy text-xs leading-snug">{hub.name}</h3>
                  <p className="text-slate-500 text-[11px] mt-1">
                    24×7 statutory-compliant {service.shortName.toLowerCase()} coverage available
                    {wbWageZone && <> — WB Zone <strong>{wbWageZone}</strong> wages</>}.
                  </p>
                </div>
              ))}
            </div>
            {wbWageZone && (
              <div className="mt-3 border-t border-sky-100 pt-2.5 space-y-1.5 text-[11px] text-slate-600">
                <p>
                  ✅ All ACS personnel deployed in <strong>{cityName} ({wbProfile?.district || "West Bengal"})</strong> follow the <strong>West Bengal Minimum Wages Act — Zone {wbWageZone}</strong> ({WB_CURRENT_PERIOD}) schedule: Unskilled <strong>₹{getWBMonthlyWage(wbWageZone, "unskilled").toLocaleString("en-IN")}/mo</strong>, Semi-Skilled <strong>₹{getWBMonthlyWage(wbWageZone, "semiSkilled").toLocaleString("en-IN")}/mo</strong>, Skilled <strong>₹{getWBMonthlyWage(wbWageZone, "skilled").toLocaleString("en-IN")}/mo</strong>, plus 13% EPF, 3.25% ESIC, 8.33% Bonus &amp; WB LWF (₹3/₹30).
                </p>
                {wbProfile && (
                  <p className="text-slate-500">
                    🏛️ Jurisdiction: <strong>{wbProfile.policeJurisdiction}</strong> | ⚖️ Labour Office: <strong>{wbProfile.labourDepartmentOffice}</strong> | ⚡ Mobilization SLA: <strong>{wbProfile.deploymentSlaHours} hrs</strong> from <strong>{wbProfile.nearestCommandHQ}</strong> (West Bengal Registered HQ: 1st Floor, Port Plaza, Port Blair Lane, Shanti Bazar Lane, Barrackpore, WB 700120).
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── MH INDUSTRIAL CORRIDORS (Maharashtra only — Anti-Doorway Enrichment) ── */}
      {isMaharashtra && mhHubs.length > 0 && (
        <section className="py-6 bg-gradient-to-r from-[#f0f7ff] to-[#f8fafc] border-b border-sky-100" aria-label="Maharashtra MIDC industrial deployment corridors">
          <div className="container-acs">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sky text-base">🏭</span>
              <p className="text-xs font-bold text-navy uppercase tracking-wider font-roboto">
                ACS {service.shortName} — Active Deployment in {cityName} MIDC Industrial Corridors
              </p>
              <span className="ml-auto text-[10px] text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full font-semibold shrink-0">Maharashtra MIDC &amp; PSARA Belt</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {mhHubs.map((hub) => (
                <div key={hub.name} className="bg-white rounded-xl p-3.5 border border-sky-100 shadow-2xs hover:border-sky-300 transition-all">
                  <div className="flex items-start justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded">{hub.type}</span>
                    <span className="text-[10px] text-slate-400 font-medium shrink-0">📍 {hub.district} (Grp {hub.midcGroup})</span>
                  </div>
                  <h3 className="font-roboto font-bold text-navy text-xs leading-snug">{hub.name}</h3>
                  <p className="text-slate-500 text-[11px] mt-1">
                    24×7 statutory-compliant {service.shortName.toLowerCase()} coverage available
                    {mhWageZone && <> — MH Zone <strong>{mhWageZone}</strong> wages</>}.
                  </p>
                </div>
              ))}
            </div>
            {mhWageZone && (
              <div className="mt-3 border-t border-sky-100 pt-2.5 space-y-1.5 text-[11px] text-slate-600">
                <p>
                  ✅ All ACS personnel deployed in <strong>{cityName} ({mhProfile?.district || "Maharashtra"})</strong> adhere to the <strong>Maharashtra Minimum Wages Act — Zone {mhWageZone}</strong> ({MH_CURRENT_PERIOD}): Commercial/Shops Unskilled <strong>₹{getMHMonthlyWage(mhWageZone, "unskilled", "shopsAndCommercial").toLocaleString("en-IN")}/mo</strong> (Skilled <strong>₹{getMHMonthlyWage(mhWageZone, "skilled", "shopsAndCommercial").toLocaleString("en-IN")}/mo</strong>) | Engineering Industry Unskilled <strong>₹{getMHMonthlyWage(mhWageZone, "unskilled", "engineering").toLocaleString("en-IN")}/mo</strong> (Skilled <strong>₹{getMHMonthlyWage(mhWageZone, "skilled", "engineering").toLocaleString("en-IN")}/mo</strong>), plus 13% EPF, 3.25% ESIC, 8.33% Bonus, 4.81% Gratuity &amp; MLWF (₹25/₹75).
                </p>
                <p className="text-slate-600">
                  ⚖️ <strong>Mathadi Act Exemption:</strong> ACS mechanized warehouse material handling (reach trucks, forklifts, powered pallet trucks) operates with verified Section 5 &amp; 22 exemption, ensuring zero toli friction or unauthorized levies in MIDC clusters.
                </p>
                {mhProfile && (
                  <p className="text-slate-500">
                    🏛️ Jurisdiction: <strong>{mhProfile.policeJurisdiction}</strong> | ⚖️ Labour Office: <strong>{mhProfile.labourDepartmentOffice}</strong> | ⚡ Mobilization SLA: <strong>{mhProfile.deploymentSlaHours} hrs</strong> from <strong>{mhProfile.nearestCommandHQ}</strong>.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── KA INDUSTRIAL CORRIDORS (Karnataka only — Anti-Doorway Enrichment) ── */}
      {isKarnataka && kaHubs.length > 0 && (
        <section className="py-6 bg-gradient-to-r from-[#f0f7ff] to-[#f8fafc] border-b border-sky-100" aria-label="Karnataka KIADB industrial deployment corridors">
          <div className="container-acs">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sky text-base">🏭</span>
              <p className="text-xs font-bold text-navy uppercase tracking-wider font-roboto">
                ACS {service.shortName} — Active Deployment in {cityName} KIADB Industrial Belts
              </p>
              <span className="ml-auto text-[10px] text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full font-semibold shrink-0">Karnataka KIADB &amp; PSARA Belt</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {kaHubs.map((hub) => (
                <div key={hub.name} className="bg-white rounded-xl p-3.5 border border-sky-100 shadow-2xs hover:border-sky-300 transition-all">
                  <div className="flex items-start justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded">{hub.type}</span>
                    <span className="text-[10px] text-slate-400 font-medium shrink-0">📍 {hub.district} (Zone {hub.kiadbZone})</span>
                  </div>
                  <h3 className="font-roboto font-bold text-navy text-xs leading-snug">{hub.name}</h3>
                  <p className="text-slate-500 text-[11px] mt-1">
                    24×7 statutory-compliant {service.shortName.toLowerCase()} coverage available
                    {kaWageZone && <> — KA Zone <strong>{kaWageZone}</strong> wages</>}.
                  </p>
                </div>
              ))}
            </div>
            {kaWageZone && (
              <div className="mt-3 border-t border-sky-100 pt-2.5 space-y-1.5 text-[11px] text-slate-600">
                <p>
                  ✅ All ACS personnel deployed in <strong>{cityName} ({kaProfile?.district || "Karnataka"})</strong> adhere to the <strong>Karnataka Consolidated Minimum Wages Notification No. KAE 411 LWA 2023</strong> ({KA_CURRENT_PERIOD}): Zone {kaWageZone} Unskilled <strong>₹{getKAMonthlyWage(kaWageZone, "unskilled").toLocaleString("en-IN")}/mo</strong>, Semi-Skilled <strong>₹{getKAMonthlyWage(kaWageZone, "semiSkilled").toLocaleString("en-IN")}/mo</strong>, Skilled <strong>₹{getKAMonthlyWage(kaWageZone, "skilled").toLocaleString("en-IN")}/mo</strong>, plus 13% EPF, 3.25% ESIC (or Workmen Comp 2% for wages &gt; ₹21,000), 8.33% Bonus, 4.81% Gratuity &amp; KLWF (₹50/₹100).
                </p>
                <p className="text-slate-600">
                  🛡️ <strong>Single-Window &amp; Peenya Industrial Staffing:</strong> ACS deploys pre-verified industrial labor gangs with biometric gate access integrated into KIADB and electronic manufacturing clusters.
                </p>
                {kaProfile && (
                  <p className="text-slate-500">
                    🏛️ Jurisdiction: <strong>{kaProfile.policeJurisdiction}</strong> | ⚖️ Labour Office: <strong>{kaProfile.labourDepartmentOffice}</strong> | ⚡ Mobilization SLA: <strong>{kaProfile.deploymentSlaHours} hrs</strong> from <strong>{kaProfile.nearestCommandHQ}</strong> (Karnataka Regional Office: {siteConfig.bengaluruAddress.streetAddress}, {siteConfig.bengaluruAddress.addressLocality} — {siteConfig.bengaluruAddress.postalCode}).
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── MAIN CONTENT & FEATURES ── */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="section-label">Service Overview</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-bold mb-4">
                Enterprise {service.name} for {cityName} Organizations
              </h2>
              <div className="divider-sky" />
              <p className="text-gray-700 leading-relaxed mb-6">
                Advance Corporate Security provides end-to-end <strong>{service.name.toLowerCase()}</strong> tailored for corporate offices, commercial complexes, manufacturing units, hospitals, and government establishments in <strong>{cityName}, {state}</strong>.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8">
                {service.longDescription}
              </p>

              <h3 className="text-navy text-xl font-roboto font-bold mb-4">
                What&apos;s Included in {service.shortName} Deployment
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5 p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <span className="text-sky text-base shrink-0 mt-0.5">✓</span>
                    <span className="text-gray-800 text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-gradient-to-br from-[#f8fafc] to-[#f0f9ff] rounded-xl border border-sky-100">
                <h4 className="font-roboto font-bold text-navy text-base mb-2">
                  Zero Statutory Risk for {cityName} Employers
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We assume complete legal employer responsibility. All staff deployed across {cityName} receive monthly salaries per the {state} Minimum Wages Act, with digital receipts for EPF, ESIC, and statutory bonuses made available on audit demand.
                </p>
              </div>
            </div>

            {/* Sidebar / Client Types */}
            <div className="lg:col-span-5 space-y-6">
              <div className="card-acs p-6 border border-gray-100">
                <h3 className="font-roboto font-bold text-navy text-lg mb-3">
                  Sectors Served in {cityName}
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Customized protocols designed for specific operating environments:
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.clientTypes.map((type) => (
                    <span key={type} className="text-xs font-semibold px-3 py-1.5 rounded-md bg-sky-50 text-sky-800 border border-sky-100">
                      🏢 {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Consultation Card */}
              <div className="p-6 rounded-xl bg-navy text-white shadow-lg">
                <span className="badge-gold text-[10px] mb-3 inline-block">Free Site Survey</span>
                <h3 className="font-roboto font-bold text-white text-xl mb-2">
                  Need Staff in {cityName}?
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">
                  Schedule a complimentary on-site evaluation in {cityName}. We deliver itemized service quotes within 24 hours.
                </p>
                <Link href="/contact" className="btn-primary w-full justify-center text-center">
                  Request Free Quote
                </Link>
                <div className="mt-4 pt-4 border-t border-white/10 text-center">
                  <span className="text-xs text-gray-400">Direct Procurement Desk (24×7):</span>
                  <div className="mt-1 space-y-1">
                    {getRegionalPhones(cityObj.stateSlug).map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/[^+\d]/g, "")}`}
                        className="block text-sm font-bold text-sky hover:underline"
                        aria-label={`Call ${p}`}
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LOCAL COMMERCIAL & INDUSTRIAL HUBS (Anti-Doorway GEO Enrichment) ── */}
      <section className="py-12 bg-slate-50 border-t border-slate-200/80">
        <div className="container-acs">
          <div className="text-center mb-8">
            <p className="section-label">Local Deployment Corridors</p>
            <h2 className="text-navy text-xl sm:text-2xl font-roboto font-bold">
              Key Industrial Hubs &amp; Operational Belts in <span className="text-sky">{cityName}</span>
            </h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-600 text-xs sm:text-sm mt-2 max-w-xl mx-auto">
              ACS maintains active supervisor patrols and rapid-response manpower deployment across {cityName}&apos;s core commercial and manufacturing zones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {localZones.map((zone) => (
              <div
                key={zone.name}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:border-sky-300 hover:shadow-xs transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                    {zone.type}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">
                    📍 {zone.distance}
                  </span>
                </div>
                <h3 className="font-roboto font-bold text-slate-900 text-sm mb-1 leading-snug">
                  {zone.name}
                </h3>
                <p className="text-slate-500 text-xs">
                  24×7 statutory compliant {service.shortName.toLowerCase()} coverage with on-demand reserve staff.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DYNAMIC CITY DEPLOYMENT MAP (URL-Driven) ── */}
      <section className="section-py bg-white border-t border-gray-200/70" aria-label={`Operational footprint in ${cityName}`}>
        <div className="container-acs">
          <div className="text-center mb-10">
            <p className="section-label">Deployment Footprint</p>
            <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-bold">
              ACS {service.shortName} Deployment Base — <span className="text-sky">{cityName}</span>
            </h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-600 text-sm mt-3 max-w-xl mx-auto">
              Dynamic operational coverage across {cityName}, {state} and surrounding commercial parks, manufacturing zones, and logistics corridors.
            </p>
          </div>
          <CityMap cityName={cityName} stateName={state} serviceName={service.shortName} />
        </div>
      </section>

      {/* ── 15-PARAMETER ENTERPRISE TRUST & EVIDENCE ENGINE ── */}
      <EvidenceTrustEngine cityName={cityName} stateName={state} serviceName={service.name} />

      {/* ── CLIENTS & PARTNERS MARQUEE ── */}
      <ClientMarquee bgClass="bg-white" />

      {/* ── DYNAMIC FAQs (AEO / FAQPage Schema) ── */}
      <section className="section-py bg-off-white" aria-labelledby="faq-heading">
        <div className="container-acs max-w-4xl">
          <div className="text-center mb-10">
            <p className="section-label">Questions & Answers</p>
            <h2 id="faq-heading" className="text-navy text-2xl sm:text-3xl font-roboto font-bold">
              Frequently Asked Questions — {service.shortName} in {cityName}
            </h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-600 text-sm mt-3">
              Common procurement inquiries regarding licensing, deployment speed, pricing, and compliance.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="group border border-gray-200 rounded-xl overflow-hidden bg-white shadow-xs">
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-roboto font-bold text-navy hover:bg-sky-50/50 transition-colors list-none text-base">
                  <span className="leading-snug text-slate-900">{faq.question}</span>
                  <div className="w-8 h-8 rounded-full !bg-sky-100/80 !text-[#0284c7] group-open:!bg-[#0b1f3f] group-open:!text-white flex items-center justify-center shrink-0 transition-all duration-200 group-open:rotate-180">
                    <svg className="w-4 h-4 shrink-0 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTOR & INDUSTRY SOLUTIONS IN THIS CITY (3-Tier Internal Linking) ── */}
      {(isWestBengal || isMaharashtra || isKarnataka) && (
        <section className="section-py bg-slate-50 border-t border-gray-200" aria-label={`Industry solutions in ${cityName}`}>
          <div className="container-acs">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
              <div>
                <p className="section-label">Sector Specialization</p>
                <h2 className="text-navy text-xl sm:text-2xl font-roboto font-bold">
                  Industry-Specific {service.shortName} in {cityName}
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Tailored SOPs, compliance frameworks, and SLAs calibrated for {cityName} commercial and industrial sectors.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {ACS_INDUSTRIES.map((ind) => (
                <Link
                  key={ind.slug}
                  href={`/services/${slug}/${citySlug}/${ind.slug}`}
                  className="p-4 bg-white border border-gray-200 rounded-xl hover:border-sky-400 hover:shadow-md transition-all group block"
                >
                  <div className="text-2xl mb-2">{ind.icon}</div>
                  <h3 className="font-roboto font-bold text-navy text-sm group-hover:text-sky transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {ind.tagline}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-sky font-semibold mt-3 group-hover:translate-x-1 transition-transform">
                    View {cityName} Plan →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED SERVICES IN THIS CITY ── */}
      <section className="section-py bg-white border-t border-gray-100">
        <div className="container-acs">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <p className="section-label">Cross-Service Capability</p>
              <h2 className="text-navy text-xl sm:text-2xl font-roboto font-bold">
                Other Integrated Services Available in {cityName}
              </h2>
            </div>
            <Link href={`/location/${citySlug}`} className="text-sky text-sm font-semibold hover:underline mt-2 md:mt-0">
              View All Services in {cityName} →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}/${citySlug}`}
                className="p-5 border border-gray-200 rounded-xl hover:border-sky-300 hover:bg-sky-50/40 transition-all group block"
              >
                <div className="text-2xl mb-2.5">{svc.icon}</div>
                <h3 className="font-roboto font-bold text-navy text-sm group-hover:text-sky transition-colors">
                  {svc.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                  {svc.description}
                </p>
                <span className="inline-flex items-center gap-1 text-xs text-sky font-semibold mt-3 group-hover:translate-x-1 transition-transform">
                  Deploy in {cityName} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEARBY CITIES IN STATE (Internal Linking Matrix) ── */}
      <section className="py-10 bg-gray-50 border-t border-gray-200/70">
        <div className="container-acs">
          <h3 className="font-roboto font-bold text-navy text-sm uppercase tracking-wider mb-3">
            {service.shortName} in Nearby {state} Cities:
          </h3>
          <div className="flex flex-wrap gap-2">
            {displayCities.map((city) => (
              <Link
                key={city.slug}
                href={`/services/${slug}/${city.slug}`}
                className="text-xs px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 hover:border-sky hover:text-navy transition-all"
              >
                {service.shortName} in {city.name}
              </Link>
            ))}
            <Link
              href={`/location/state/${stateSlug}`}
              className="text-xs px-3 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 font-semibold hover:bg-sky-100 transition-colors"
            >
              All {state} Locations →
            </Link>
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-10 sm:py-14 text-center bg-navy text-white">
        <div className="container-acs max-w-2xl">
          <h2 className="text-white font-roboto font-black text-xl sm:text-2xl sm:text-3xl mb-3">
            Hire PSARA-Licensed {service.shortName} in {cityName}
          </h2>
          <p className="text-gray-300 mb-6 sm:mb-8 text-sm leading-relaxed">
            Get an instant commercial quote with transparent per-shift or monthly billing. ISO 9001:2015 certified operations with zero compliance friction.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/quote" className="btn-primary text-base px-8 py-3.5 text-center">
              Get Instant Quotation
            </Link>
            <a href={`tel:${getRegionalPhone(cityObj.stateSlug).replace(/[^+\d]/g, "")}`} className="btn-secondary text-base px-8 py-3.5 text-center">
              Call Support: {getRegionalPhone(cityObj.stateSlug)}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}