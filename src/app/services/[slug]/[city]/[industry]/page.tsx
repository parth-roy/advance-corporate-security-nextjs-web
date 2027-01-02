// ============================================================
// ACS — Service × City × Industry 3-Tier/4-Tier PSEO Page
// Hyper-Local West Bengal B2B Enterprise & Institutional Matrix
// Integrates 8 Thick Content Modules, FAQ Schema & Localized SLAs
// ============================================================

import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { siteConfig, getRegionalPhone } from '@/lib/config';
import { ACS_SERVICES, getServiceBySlug } from '@/lib/services';
import { ACS_CITIES } from '@/lib/cities';
import { ACS_INDUSTRIES, getIndustryBySlug } from '@/lib/industries';
import { getWBLocationProfile } from '@/lib/data/wb-zone-dictionary';
import { getKALocationProfile } from '@/lib/data/ka-zone-dictionary';
import { getMHLocationProfile } from '@/lib/data/mh-zone-dictionary';
import { getRegionalExperience } from '@/lib/regionalExperience';
import { getIndustryRiskProfile } from '@/lib/data/industry-painpoints';
import { getServiceBlueprint } from '@/lib/data/service-blueprints';
import { BuyerIntentType, generatePageMetadata } from '@/lib/data/buyer-intents';
import { getWBHubsForCity } from '@/lib/wb-industrial-hubs';
import { isWBIndustryComboIndexable } from '@/lib/wb-content-quality';
import { isMHIndustryComboIndexable } from '@/lib/mh-content-quality';
import { isKAIndustryComboIndexable } from '@/lib/ka-content-quality';
import {
  getKaFeatureFlags,
  isKaBlockedGuardService,
  isKaCityRecord,
} from '@/lib/karnataka/scope';
import { kaMeta } from '@/lib/karnataka/metadata';
import KaIndustryMatrixView from '@/components/karnataka/KaIndustryMatrixView';

// Common search & industry aliases mapped to canonical database slugs
const INDUSTRY_ALIASES: Record<string, string> = {
  // Manufacturing & Industrial
  manufacturing: 'industrial-zones',
  factories: 'industrial-zones',
  factory: 'industrial-zones',
  industrial: 'industrial-zones',
  industry: 'industrial-zones',
  'heavy-industry': 'industrial-zones',
  'steel-plants': 'industrial-zones',
  petrochemicals: 'industrial-zones',
  chemical: 'industrial-zones',
  textile: 'industrial-zones',

  // Corporate & IT Parks
  'it-parks': 'corporate',
  'it-park': 'corporate',
  'tech-parks': 'corporate',
  'tech-park': 'corporate',
  offices: 'corporate',
  office: 'corporate',
  'it-companies': 'corporate',
  commercial: 'corporate',
  bpo: 'corporate',
  software: 'corporate',

  // Warehouses & Logistics
  logistics: 'warehouses',
  'supply-chain': 'warehouses',
  'cold-storage': 'cold-storage',
  'cold-chain': 'cold-storage',
  'cold-chains': 'cold-storage',
  'reefer-storage': 'cold-storage',
  godown: 'warehouses',
  godowns: 'warehouses',
  fulfillment: 'warehouses',
  'logistics-parks': 'warehouses',

  // MSMEs & Karkhanas
  karkhana: 'msme-karkhanas',
  karkhanas: 'msme-karkhanas',
  msme: 'msme-karkhanas',
  msmes: 'msme-karkhanas',
  workshop: 'msme-karkhanas',
  foundry: 'msme-karkhanas',

  // Healthcare
  healthcare: 'hospitals',
  clinics: 'hospitals',
  clinic: 'hospitals',
  'nursing-homes': 'hospitals',
  medical: 'hospitals',

  // Hospitality
  hospitality: 'hotels',
  resorts: 'hotels',
  resort: 'hotels',
  banquets: 'hotels',
  restaurants: 'hotels',

  // Residential
  apartments: 'residential',
  'housing-societies': 'residential',
  societies: 'residential',
  'gated-communities': 'residential',
  townships: 'residential',
  condos: 'residential',

  // Retail & Commercial Malls
  'shopping-malls': 'malls',
  retail: 'malls',
  supermarkets: 'malls',
  showrooms: 'malls',

  // Educational Institutions
  schools: 'educational-institutions',
  colleges: 'educational-institutions',
  universities: 'educational-institutions',
  campus: 'educational-institutions',
  education: 'educational-institutions',

  // Infrastructure & Construction
  builders: 'construction',
  'real-estate': 'construction',
  infrastructure: 'construction',
  contractors: 'construction',
};

const SERVICE_ALIASES: Record<string, string> = {
  'facility-management': 'housekeeping',
  'security-safety': 'security-guard',
  security: 'security-guard',
  guards: 'security-guard',
  guard: 'security-guard',
  manpower: 'manpower-outsourcing',
  staffing: 'manpower-outsourcing',
  placement: 'placement-services',
  cctv: 'surveillance-cctv',
  cleaning: 'housekeeping',
  housekeeper: 'housekeeping',
  hamali: 'loading-unloading-labour',
  'loading-unloading': 'loading-unloading-labour',
  electricians: 'industrial-electrician-contractors',
  electrician: 'industrial-electrician-contractors',
  plumbers: 'commercial-plumbing-contractors',
  plumber: 'commercial-plumbing-contractors',
  hvac: 'hvac-ac-maintenance-staffing',
  carpenter: 'carpentry-painting-civil-labour',
  painters: 'carpentry-painting-civil-labour',
  peon: 'office-support-peon-pantry-staff',
  'office-boy': 'office-support-peon-pantry-staff',
  shifting: 'commercial-shifting-relocation-labour',
  relocation: 'commercial-shifting-relocation-labour',
};

const CITY_ALIASES: Record<string, string> = {
  calcutta: 'kolkata',
  haora: 'howrah',
  barrackpur: 'barrackpore',
  darjiling: 'darjeeling',
  khardah: 'khardaha',
  berhampore: 'baharampur',
  dumdum: 'dum-dum',
  gurgaon: 'gurugram',
};

// Modular Components
import HeroIntentSection from '@/components/matrix/HeroIntentSection';
import LocalRiskProfile from '@/components/matrix/LocalRiskProfile';
import StatutoryComplianceEngine from '@/components/matrix/StatutoryComplianceEngine';
import ServiceBlueprintSOP from '@/components/matrix/ServiceBlueprintSOP';
import DeploymentSLASection from '@/components/matrix/DeploymentSLASection';
import LocalCaseEvidence from '@/components/matrix/LocalCaseEvidence';
import InteractiveComplianceWidget from '@/components/matrix/InteractiveComplianceWidget';
import HyperLocalFAQ from '@/components/matrix/HyperLocalFAQ';
import ClientMarquee from '@/components/common/ClientMarquee';

interface Params {
  slug: string;
  city: string;
  industry: string;
}

export async function generateStaticParams(): Promise<Params[]> {
  // Pre-render West Bengal major industrial and commercial hubs at build time
  const priorityCities = [
    'kolkata',
    'howrah',
    'dankuni',
    'durgapur',
    'asansol',
    'siliguri',
    'haldia',
    'salt-lake',
    'new-town',
    'barrackpore',
    'kharagpur',
    'dhulagarh',
    'panagarh',
    'kalyani',
    'uluberia',
    'burdwan',
  ];

  const params: Params[] = [];
  for (const city of priorityCities) {
    for (const service of ACS_SERVICES) {
      for (const industry of ACS_INDUSTRIES) {
        params.push({
          slug: service.slug,
          city,
          industry: industry.slug,
        });
      }
    }
  }

  // Also pre-render top Karnataka & Maharashtra industrial hubs on core all-rounder verticals
  const priorityKaMhCities = [
    'bengaluru',
    'peenya',
    'bidadi',
    'hoskote',
    'mumbai',
    'pune',
    'chakan',
    'bhiwandi',
  ];
  const coreAllRounderSlugs = new Set([
    'security-guard',
    'housekeeping',
    'warehouse-manpower-supply',
    'industrial-factory-workers',
    'loading-unloading-labour',
    'industrial-electrician-contractors',
  ]);
  for (const city of priorityKaMhCities) {
    for (const service of ACS_SERVICES.filter((s) => coreAllRounderSlugs.has(s.slug))) {
      for (const industry of ACS_INDUSTRIES) {
        params.push({
          slug: service.slug,
          city,
          industry: industry.slug,
        });
      }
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
  const { slug, city: citySlug, industry: industrySlug } = await params;

  const resolvedSlug = SERVICE_ALIASES[slug] || slug;
  const resolvedCity = CITY_ALIASES[citySlug] || citySlug;
  const resolvedIndustry = INDUSTRY_ALIASES[industrySlug] || industrySlug;

  const service = getServiceBySlug(resolvedSlug);
  const cityObj = ACS_CITIES.find((c) => c.slug === resolvedCity);
  const industry = getIndustryBySlug(resolvedIndustry);

  if (!service || !cityObj || !industry) return {};

  const wbProfile = getWBLocationProfile(resolvedCity);
  const kaProfile = getKALocationProfile(resolvedCity);
  const mhProfile = getMHLocationProfile(resolvedCity);
  const districtName = wbProfile?.district || kaProfile?.district || mhProfile?.district || cityObj.state;
  const wageZone = wbProfile ? wbProfile.wageZone : 'A';

  const meta = generatePageMetadata({
    serviceName: service.name,
    cityName: cityObj.name,
    stateName: cityObj.state,
    districtName,
    industryName: industry.name,
    wageZone,
    intent: 'transactional',
  });

  const pageUrl = `${siteConfig.url}/services/${resolvedSlug}/${resolvedCity}/${resolvedIndustry}`;
  const isWestBengal = cityObj.state === 'West Bengal';
  const isMaharashtra = cityObj.state === 'Maharashtra';
  const isKarnataka = cityObj.state === 'Karnataka';
  const shouldIndex = isWestBengal
    ? isWBIndustryComboIndexable(resolvedCity)
    : isMaharashtra
    ? isMHIndustryComboIndexable(resolvedCity)
    : isKarnataka
    ? isKAIndustryComboIndexable(resolvedCity)
    : false;

  if (isKarnataka && getKaFeatureFlags().kaAccuracy && isKaCityRecord(cityObj)) {
    const displayService = isKaBlockedGuardService(resolvedSlug)
      ? 'Industrial staffing and facility support'
      : service.name;
    return kaMeta({
      path: `/services/${resolvedSlug}/${resolvedCity}/${resolvedIndustry}`,
      title: `${displayService} for ${industry.name} in ${cityObj.name}`,
      description: `Scope ${displayService.toLowerCase()} for ${industry.name.toLowerCase()} sites in ${cityObj.name}, ${districtName}, Karnataka. Compare roles, shifts, supervision and exclusions.`,
      robots: {
        index: shouldIndex && !isKaBlockedGuardService(resolvedSlug),
        follow: true,
        googleBot: { index: shouldIndex && !isKaBlockedGuardService(resolvedSlug), follow: true },
      },
    });
  }

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: shouldIndex,
      follow: true,
      googleBot: { index: shouldIndex, follow: true },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function ServiceCityIndustryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug, city: citySlug, industry: industrySlug } = await params;

  const resolvedSlug = SERVICE_ALIASES[slug] || slug;
  const resolvedCity = CITY_ALIASES[citySlug] || citySlug;
  const resolvedIndustry = INDUSTRY_ALIASES[industrySlug] || industrySlug;

  // Seamless 308 redirect from aliases (e.g. /manufacturing -> /industrial-zones, /it-parks -> /corporate)
  if (resolvedSlug !== slug || resolvedCity !== citySlug || resolvedIndustry !== industrySlug) {
    permanentRedirect(`/services/${resolvedSlug}/${resolvedCity}/${resolvedIndustry}`);
  }

  const service = getServiceBySlug(resolvedSlug);
  const cityObj = ACS_CITIES.find((c) => c.slug === resolvedCity);
  const industry = getIndustryBySlug(resolvedIndustry);

  if (!service || !cityObj || !industry) {
    notFound();
  }

  // Multi-state localized data resolution (WB, KA, MH, NCR & Pan-India)
  const wbProfile = cityObj.state === 'West Bengal' ? getWBLocationProfile(resolvedCity) : null;
  const kaProfile = cityObj.state === 'Karnataka' ? getKALocationProfile(resolvedCity) : null;
  const mhProfile = cityObj.state === 'Maharashtra' ? getMHLocationProfile(resolvedCity) : null;
  const regionExp = getRegionalExperience(cityObj);

  const districtName = wbProfile
    ? wbProfile.district
    : kaProfile
    ? kaProfile.district
    : mhProfile
    ? mhProfile.district
    : cityObj.state;
  const wageZone = wbProfile ? wbProfile.wageZone : 'A';
  const nearestHQ = wbProfile
    ? wbProfile.nearestCommandHQ
    : kaProfile
    ? kaProfile.nearestCommandHQ
    : mhProfile
    ? mhProfile.nearestCommandHQ
    : regionExp.commandDeskTitle;
  const slaHours = wbProfile
    ? wbProfile.deploymentSlaHours
    : kaProfile
    ? kaProfile.deploymentSlaHours
    : mhProfile
    ? mhProfile.deploymentSlaHours
    : 24;
  const policeJurisdiction = wbProfile
    ? wbProfile.policeJurisdiction
    : kaProfile
    ? kaProfile.policeJurisdiction
    : mhProfile
    ? mhProfile.policeJurisdiction
    : `${cityObj.state} State Police Administration`;
  const labourOffice = wbProfile
    ? wbProfile.labourDepartmentOffice
    : kaProfile
    ? kaProfile.labourDepartmentOffice
    : mhProfile
    ? mhProfile.labourDepartmentOffice
    : regionExp.regionalLabourOffice;
  const labourWelfareRule = wbProfile
    ? wbProfile.labourWelfareFundRule
    : kaProfile
    ? kaProfile.labourWelfareFundRule
    : mhProfile
    ? mhProfile.labourWelfareFundRule
    : `${cityObj.state} Labour Welfare Fund / EPF & ESIC Statutory Compliance`;

  const industryProfile = getIndustryRiskProfile(resolvedIndustry);
  const serviceBlueprint = getServiceBlueprint(resolvedSlug);

  const rawHubs = cityObj.state === 'West Bengal' ? getWBHubsForCity(resolvedCity) : [];
  const nearbyHubs =
    rawHubs.length > 0
      ? rawHubs.map((h) => `${h.name} (${h.type})`)
      : regionExp.corridors.slice(0, 4).map((c) => `${c.name} (${c.hub})`);

  if (getKaFeatureFlags().kaAccuracy && isKaCityRecord(cityObj)) {
    return (
      <KaIndustryMatrixView
        serviceSlug={resolvedSlug}
        serviceName={service.name}
        citySlug={resolvedCity}
        cityName={cityObj.name}
        districtName={districtName}
        industrySlug={resolvedIndustry}
        industryName={industry.name}
        nearbyHubs={nearbyHubs}
        labourOffice={labourOffice}
      />
    );
  }

  const intentId: BuyerIntentType = 'transactional';
  const meta = generatePageMetadata({
    serviceName: service.name,
    cityName: cityObj.name,
    stateName: cityObj.state,
    districtName,
    industryName: industry.name,
    wageZone,
    intent: intentId,
  });

  // Breadcrumbs schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${siteConfig.url}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.name,
        item: `${siteConfig.url}/services/${slug}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: `${service.name} in ${cityObj.name}`,
        item: `${siteConfig.url}/services/${slug}/${citySlug}`,
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: industry.name,
        item: `${siteConfig.url}/services/${slug}/${citySlug}/${industrySlug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Module 1: The Intent-Optimized Hero Section */}
      <HeroIntentSection
        serviceName={service.name}
        serviceSlug={slug}
        serviceCategory={service.category}
        cityName={cityObj.name}
        citySlug={citySlug}
        districtName={districtName}
        stateName={cityObj.state}
        primaryPhone={getRegionalPhone(cityObj.stateSlug)}
        industryName={industry.name}
        industrySlug={industrySlug}
        wageZone={wageZone}
        nearestHQ={nearestHQ}
        slaHours={slaHours}
        intentId={intentId}
        h1={meta.h1}
        nearbyHubs={nearbyHubs}
      />

      {/* Module 2: Local Industrial Risk Profile */}
      {industryProfile && (
        <LocalRiskProfile
          cityName={cityObj.name}
          districtName={districtName}
          industryName={industry.name}
          wbRiskContext={industryProfile.wbRiskContext}
          criticalLiabilities={industryProfile.criticalLiabilities}
          statutoryRegulations={industryProfile.statutoryRegulations}
          nearbyHubs={nearbyHubs}
        />
      )}

      {/* Module 3: Statutory & Regulatory Compliance Engine */}
      <StatutoryComplianceEngine
        cityName={cityObj.name}
        stateName={cityObj.state}
        districtName={districtName}
        wageZone={wageZone}
        labourOffice={labourOffice}
        labourWelfareRule={labourWelfareRule}
      />

      {/* Module 4: The Service Blueprint (SOPs & Equipment) */}
      {serviceBlueprint && (
        <ServiceBlueprintSOP
          serviceName={service.name}
          industryName={industry.name}
          sopSteps={serviceBlueprint.sopSteps}
          deployedEquipment={serviceBlueprint.deployedEquipment}
          personnelProfiles={serviceBlueprint.personnelProfiles}
          complianceGuarantees={serviceBlueprint.complianceGuarantees}
          reportingCadence={serviceBlueprint.reportingCadence}
        />
      )}

      {/* Module 5: Deployment Capability & Guaranteed SLAs */}
      <DeploymentSLASection
        cityName={cityObj.name}
        districtName={districtName}
        nearestHQ={nearestHQ}
        deploymentSlaHours={slaHours}
        policeJurisdiction={policeJurisdiction}
        phone={getRegionalPhone(cityObj.stateSlug)}
      />

      {/* Module 6: Local Case Evidence & KPIs */}
      {industryProfile && (
        <LocalCaseEvidence
          cityName={cityObj.name}
          districtName={districtName}
          industryName={industry.name}
          kpisGuaranteed={industryProfile.kpisGuaranteed}
          caseStudy={industry.caseStudy}
          procurementChecklist={industryProfile.procurementChecklist}
        />
      )}

      {/* Module 7: Interactive Compliance & Wage Estimator Widget */}
      <InteractiveComplianceWidget
        cityName={cityObj.name}
        serviceName={service.name}
        industryName={industry.name}
        serviceSlug={resolvedSlug}
        citySlug={resolvedCity}
        industrySlug={resolvedIndustry}
        defaultZone={wageZone}
      />

      {/* Module 8: Hyper-Local FAQs with FAQPage JSON-LD */}
      <HyperLocalFAQ
        serviceName={service.name}
        cityName={cityObj.name}
        districtName={districtName}
        industryName={industry.name}
        wageZone={wageZone}
        nearestHQ={nearestHQ}
        slaHours={slaHours}
      />

      {/* Trust Badges Marquee */}
      <div className="py-12 bg-white">
        <ClientMarquee />
      </div>
    </main>
  );
}
