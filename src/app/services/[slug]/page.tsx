import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { ACS_SERVICES, getServiceBySlug } from "@/lib/services";
import { getEnterpriseServiceDetails } from "@/lib/serviceDetails";
import { ACS_CITIES } from "@/lib/cities";
import { buildBreadcrumbSchema, buildServiceSchema, buildFaqSchema, serializeJsonLd } from "@/lib/schema";
import { notFound } from "next/navigation";
import RegionalContextBanner from "@/components/common/RegionalContextBanner";
import { ITI_TRADES, getItiTradeByUrlSlug } from "@/lib/data/iti-trades";
import { buildTradeHubContent } from "@/lib/data/iti-content-engine";
import ItiTradeHubView from "@/components/iti/ItiTradeHubView";
import {
  BENGALURU_MONEY_PAGE_SLUGS,
  getBengaluruMoneyPageBySlug,
} from "@/lib/data/bengaluru-money-pages";
import BengaluruMoneyPageView from "@/components/services/BengaluruMoneyPageView";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import AcsFactSheet from "@/components/common/AcsFactSheet";
import { RegionalPhoneLink } from "@/components/common/RegionalPhoneLink";

const SECURITY_DEPLOYMENT_PHOTOS = [
  {
    src: "/images/deployments/hng-plant-security-parade.jpg",
    title: "Plant Security Parade (HNG Site)",
    caption: "Officer-led uniformed guard squad march-past at client plant.",
  },
  {
    src: "/images/deployments/industrial-shift-briefing-inspection.jpg",
    title: "Shift Briefing & Turnout Audit",
    caption: "Daily pre-shift SOP briefing and supervisor turnout check.",
  },
  {
    src: "/images/deployments/security-drill-parade-deployment.jpg",
    title: "Campus Drill & Parade Readiness",
    caption: "Disciplined industrial campus guard squad formation drill.",
  },
  {
    src: "/images/deployments/industrial-guard-muster-formation.jpg",
    title: "Industrial Yard Squad Muster",
    caption: "Multi-post team inspection and PPE compliance line-up.",
  },
] as const;

// Fallback parent category definitions
const categoryData: Record<string, { title: string; shortName: string; heroImage: string; description: string; longDescription: string; features: string[]; faqs: { question: string; answer: string }[] }> = {
  "security-safety": {
    title: "Security & Safety Services",
    shortName: "Security Services",
    heroImage: "/images/deployments/hng-plant-security-parade.jpg",
    description: "Advance Corporate Security provides professional security guard services, 24×7 surveillance, CCTV monitoring, night patrolling, and fire fighting services across pan India.",
    longDescription: "Digital and manual safety and security are a matter of grave concern today in all organizations, industries, corporate houses, educational institutes, commercial complexes, malls, and government offices. ACS provides battle-tested, PSARA-licensed security guards for offices, factories, hospitals, banks, and government buildings across India.",
    features: [
      "Armed & Unarmed Security Guards",
      "24×7 CCTV Surveillance & Monitoring",
      "Night Patrolling Services",
      "Fire Fighting & Emergency Response",
      "Metal Detector & Boom Barrier Operation",
      "Event Security Management",
      "VIP Protection & Escort Services",
      "Industrial Security Solutions",
    ],
    faqs: [
      { question: "What types of security guards does ACS provide?", answer: "ACS provides armed guards, unarmed guards, CISF-trained personnel, retired defence personnel, female security guards, and fire fighting staff — all trained and certified for client environments." },
      { question: "Does ACS provide security services to government offices?", answer: "Yes. ACS is empanelled with Central & State Government bodies and provides security to Indian Air Force, BSF, Defence Ministry, CBEC, and multiple government hospitals." },
      { question: "How quickly can ACS deploy security personnel?", answer: "ACS maintains a trained reserve workforce for rapid deployment. We can typically deploy security staff within 24-48 hours of signing a contract." },
    ],
  },
  "facility-management": {
    title: "Facility Management Services",
    shortName: "Facility Management",
    heroImage: "/images/facility-management-image.jpg",
    description: "ACS provides comprehensive hard and soft facility management services including housekeeping, janitorial, building maintenance, and infrastructure management across pan India.",
    longDescription: "Advance Corporate Security provides facility management services that ensure the comfort, functionality, efficiency, and safety of buildings, grounds, real estate, and infrastructure. We cover both Hard Facility Management (structural and mechanical maintenance) and Soft Facility Management (housekeeping, janitorial, and support services).",
    features: [
      "Professional Housekeeping & Cleaning",
      "Janitorial & Deep Cleaning Services",
      "MEP (Mechanical, Electrical, Plumbing) Maintenance",
      "Pest Control & Sanitation Services",
      "Facade & High-Rise Glass Cleaning",
      "Waste Management & Recycling Solutions",
      "Hospital & Clinical Facility Management",
      "Industrial Facility Upkeep",
    ],
    faqs: [
      { question: "What is the difference between hard and soft facility management?", answer: "Hard facility management covers the physical structure — electrical, plumbing, HVAC, and building fabric. Soft facility management includes housekeeping, janitorial services, pest control, and landscaping." },
      { question: "Can ACS manage large hospital or industrial facilities?", answer: "Yes. ACS has extensive experience managing hospitals, industrial plants, government offices, and large commercial complexes with dedicated teams for each facility type." },
      { question: "Does ACS provide housekeeping staff on a contract basis?", answer: "Yes. ACS provides housekeeping personnel on monthly or annual contract basis, fully trained and supervised by our experienced managers." },
    ],
  },
  "placement-services": {
    title: "Placement & Manpower Outsourcing Services",
    shortName: "Placement Services",
    heroImage: "/images/placement-servicesw.jpg",
    description: "ACS provides expert manpower outsourcing and placement services — connecting qualified candidates with corporates, industries, and government organizations across pan India.",
    longDescription: "Manpower is of primary importance in managing an organization. Advance Corporate Security plays an integral role in ensuring employers find the best person for the job. We supply skilled, semi-skilled, and unskilled contract manpower for industrial, logistics, and corporate operations with full PF and ESIC compliance.",
    features: [
      "Skilled & Semi-Skilled Manpower Supply",
      "Blue Collar & White Collar Staffing",
      "Temporary & Permanent Placement",
      "Government Sector Manpower",
      "Hospital & Healthcare Staffing",
      "Industrial Labour Supply",
      "Background Verification & Onboarding",
      "Complete Payroll & Statutory EPF/ESI Management",
    ],
    faqs: [
      { question: "What industries does ACS provide placement services to?", answer: "ACS provides manpower to Government offices, Defence establishments, Hospitals, Industries, IT companies, Educational institutions, and Warehouses across India." },
      { question: "Does ACS handle EPF and ESI for deployed manpower?", answer: "Yes. ACS handles all statutory compliance including EPF, ESI, Provident Fund contributions, and labour law requirements for all deployed personnel." },
      { question: "Can ACS provide manpower for short-term or project-based work?", answer: "Absolutely. ACS offers flexible deployment models — from short-term project staffing to long-term contractual placement, with full compliance management." },
    ],
  },
  horticulture: {
    title: "Horticulture Services",
    shortName: "Horticulture",
    heroImage: "/images/horticulture.jpg",
    description: "ACS provides professional landscaping, garden and lawn design, grounds keeping, and farm development services for corporates, hospitals, and institutions across India.",
    longDescription: "Advance Corporate Security provides professional horticulture services designed to enhance the aesthetic value, functionality, and sustainability of outdoor spaces. Our skilled team delivers comprehensive landscaping, grounds management, and garden design to corporate campuses, hospitals, and government establishments across India.",
    features: [
      "Landscape & Garden Design",
      "Lawn Development & Maintenance",
      "Indoor Plant Care & Maintenance",
      "Tree Pruning & Grounds Keeping",
      "Irrigation & Sprinkler Setup",
      "Roof Garden & Vertical Garden",
      "Organic Composting & Soil Management",
    ],
    faqs: [
      { question: "Does ACS provide horticulture services to corporate campuses?", answer: "Yes. ACS provides complete grounds keeping and landscaping services to corporate campuses, hospitals, government buildings, and industrial facilities across India." },
      { question: "Can ACS design a new garden or lawn from scratch?", answer: "Yes. ACS provides end-to-end horticulture services from initial space planning and design to implementation and ongoing maintenance." },
    ],
  },
};

export async function generateStaticParams() {
  const categorySlugs = Object.keys(categoryData);
  const subServiceSlugs = ACS_SERVICES.map(s => s.slug);
  const itiSlugs = ITI_TRADES.map(t => t.urlSlug);
  const allSlugs = Array.from(
    new Set([
      ...categorySlugs,
      ...subServiceSlugs,
      ...itiSlugs,
      ...BENGALURU_MONEY_PAGE_SLUGS,
    ])
  );
  return allSlugs.map(slug => ({ slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bengaluruMoneyPage = getBengaluruMoneyPageBySlug(slug);
  if (bengaluruMoneyPage) {
    const url = `${siteConfig.url}/services/${bengaluruMoneyPage.slug}`;
    return {
      title: bengaluruMoneyPage.metaTitle,
      description: bengaluruMoneyPage.metaDescription,
      keywords: bengaluruMoneyPage.keywords,
      alternates: { canonical: url },
      openGraph: {
        title: bengaluruMoneyPage.metaTitle,
        description: bengaluruMoneyPage.metaDescription,
        url,
        images: [{ url: "/images/placement-servicesw.jpg", width: 1200, height: 630 }],
      },
    };
  }

  const itiTrade = getItiTradeByUrlSlug(slug);
  if (itiTrade) {
    const { metaTitle, metaDescription } = buildTradeHubContent(itiTrade);
    const url = `${siteConfig.url}/services/${itiTrade.urlSlug}`;
    return {
      title: metaTitle,
      description: metaDescription,
      keywords: [
        `${itiTrade.name} manpower agency India`,
        `contract ${itiTrade.name} outsourcing`,
        `NCVT verified ${itiTrade.shortName} staffing`,
        `PM-SETU aligned technical workforce`,
        ...itiTrade.targetIndustries.map((ind) => `${itiTrade.shortName} staffing ${ind}`),
      ],
      alternates: { canonical: url },
      openGraph: {
        title: metaTitle,
        description: metaDescription,
        url,
        images: [{ url: "/images/placement-servicesw.jpg", width: 1200, height: 630 }],
      },
    };
  }

  const subService = getServiceBySlug(slug);
  const category = categoryData[slug];

  const title = subService
    ? subService.name
    : category
    ? category.title
    : "Corporate Security & Facility Management";

  const description = subService?.description || category?.description || siteConfig.description;
  const heroImage = subService?.heroImage || category?.heroImage || "/images/security-service-slider.jpg";
  const url = `${siteConfig.url}/services/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: heroImage, width: 1200, height: 630 }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bengaluruMoneyPage = getBengaluruMoneyPageBySlug(slug);
  if (bengaluruMoneyPage) {
    return <BengaluruMoneyPageView page={bengaluruMoneyPage} />;
  }

  const itiTrade = getItiTradeByUrlSlug(slug);
  if (itiTrade) {
    return <ItiTradeHubView trade={itiTrade} />;
  }

  const subService = getServiceBySlug(slug);
  const category = categoryData[slug];

  if (!subService && !category) notFound();

  const title = subService ? subService.name : category.title;
  const shortName = subService ? subService.shortName : category.shortName;
  const description = subService ? subService.description : category.description;
  const longDescription = subService ? subService.longDescription : category.longDescription;
  const heroImage = subService ? subService.heroImage : category.heroImage;
  const features = subService ? subService.features : category.features;
  const enterpriseDetail = getEnterpriseServiceDetails(slug);
  const faqs = enterpriseDetail?.faqs
    ? enterpriseDetail.faqs
    : subService
    ? [
        {
          question: `Is ACS licensed and certified for ${title}?`,
          answer: `Yes. Advance Corporate Security is PSARA licensed (for security services) and ISO 9001:2015 certified across all operations. We have 25+ years of operational excellence.`,
        },
        {
          question: `How quickly can ${shortName} be deployed?`,
          answer: `We can deploy trained and verified personnel within 24 to 72 hours across major Indian cities through our pan-India network.`,
        },
        {
          question: `Does ACS handle statutory compliance for ${shortName}?`,
          answer: `Yes. ACS takes 100% employer-of-record responsibility including PF, ESIC, Minimum Wages, and Professional Tax compliance.`,
        },
      ]
    : category.faqs;

  const pageUrl = `${siteConfig.url}/services/${slug}`;
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: title, url: pageUrl },
  ];

  const faqSchema = buildFaqSchema(faqs);
  const serviceSchema = buildServiceSchema({
    name: title,
    description,
    slug,
    schemaType: subService?.schemaType,
  });

  // Key metro and industrial deployment hubs to feature for this service
  const keyHubSlugs = [
    "kolkata", "barrackpore", "howrah", "mumbai", "pune", "delhi", "bengaluru", "hyderabad",
    "chennai", "ahmedabad", "surat", "jaipur", "lucknow", "kanpur", "patna", "ranchi",
    "bhubaneswar", "bhopal", "indore", "chandigarh", "ludhiana", "dehradun", "guwahati",
    "raipur", "nagpur", "vadodara", "visakhapatnam", "kochi", "coimbatore", "varanasi",
    "agra", "noida", "gurgaon", "faridabad", "ghaziabad", "jamshedpur"
  ];
  const featuredCities = keyHubSlugs
    .map((s) => ACS_CITIES.find((c) => c.slug === s))
    .filter((c): c is (typeof ACS_CITIES)[0] => Boolean(c));

  // Distinct states for complete internal crawl equity
  const stateList = Array.from(new Set(ACS_CITIES.map((c) => c.stateSlug)))
    .map((sSlug) => {
      const city = ACS_CITIES.find((c) => c.stateSlug === sSlug);
      return { slug: sSlug, name: city?.state || sSlug };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  // Dynamic Blueprint-aligned Primary CTA based on service slug (Section 4)
  const getPrimaryCta = (serviceSlug: string) => {
    switch (serviceSlug) {
      case "security-guard":
        return { label: "Request Guarding Quote →", href: "/quote?service=security-guard" };
      case "industrial-security":
        return { label: "Survey Security Requirements →", href: "/quote?service=industrial-security" };
      case "housekeeping":
        return { label: "Request Staffing Quote →", href: "/quote?service=housekeeping" };
      case "manpower-outsourcing":
        return { label: "Request Workers & Staffing →", href: "/quote?service=manpower-outsourcing" };
      case "surveillance-cctv":
        return { label: "Request CCTV Surveillance Survey →", href: "/quote?service=surveillance-cctv" };
      case "armed-guard":
        return { label: "Request Armed Guard Proposal →", href: "/quote?service=armed-guard" };
      case "facility-management":
        return { label: "Book Facility Assessment →", href: "/services/integrated-facility-management" };
      default:
        return { label: "Request Scoped Quotation →", href: `/quote?service=${serviceSlug}` };
    }
  };

  const primaryCta = getPrimaryCta(slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />}

      {/* Hero Section — Authoritative B2B Enterprise Header */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16 relative overflow-hidden">
        {/* Subtle decorative glow & background grid */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "32px 32px" }} aria-hidden="true" />

        <div className="container-acs relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-gray-400">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-gold transition-colors">{crumb.name}</Link>
                      <span className="text-gray-600">/</span>
                    </>
                  ) : (
                    <span className="text-sky font-medium">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-sky">🛡️ PSARA Licensed</span>
            <span className="badge-gold">✅ ISO 9001:2015</span>
            <span className="badge-navy border border-white/20">🏆 25+ Years Experience</span>
            <span className="badge-navy border border-white/20">🏛️ Pan-India Deployment</span>
          </div>

          <h1 className="text-white font-roboto font-black text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4 max-w-4xl">
            {title}
          </h1>

          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-3xl font-normal">
            {description}
          </p>

          {/* Action Buttons — Enterprise Buyer First (Section 4) */}
          <div className="flex flex-wrap gap-3 items-center mb-8">
            <Link href={primaryCta.href} className="btn-primary text-xs sm:text-sm px-6 py-3 shadow-lg">
              {primaryCta.label}
            </Link>
            <a
              href="/downloads/ACS-Company-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white text-navy hover:bg-slate-100 font-bold text-xs sm:text-sm px-5 py-3 shadow-md transition-colors"
            >
              📄 Corporate Profile (PDF)
            </a>
            <RegionalPhoneLink
              prefix="📞 Direct Operations: "
              className="btn-secondary text-xs sm:text-sm px-5 py-3"
            />
          </div>

          <QuickCallbackStrip
            defaultService={title}
            variant="dark"
            className="mb-8"
          />

          {/* Hero Visual Showcase — Authentic Service Photography (Balanced framing for on-ground photos) */}
          <div className="my-8 relative w-full rounded-2xl overflow-hidden shadow-2xl border border-white/20 bg-slate-900 group">
            <div className="relative aspect-[16/10] sm:aspect-[16/8] md:aspect-[16/7] w-full">
              <Image
                src={heroImage}
                alt={`${title} — Advance Corporate Security Pan-India Deployment`}
                fill
                priority
                className="object-cover object-[center_22%] w-full h-full"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1140px"
              />
            </div>
            {/* Subtle bottom gradient & info banner */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/60 to-transparent py-2.5 px-4 flex items-center justify-between gap-2">
              <span className="text-white text-xs sm:text-sm font-semibold tracking-wide drop-shadow truncate">
                {title} — Pan-India Professional Deployment
              </span>
              <span className="text-sky font-bold text-[10px] sm:text-xs bg-navy-dark/80 px-2.5 py-0.5 rounded-full border border-sky/30 shrink-0">
                ⚡ Rapid 24–48h SLA
              </span>
            </div>
          </div>

          {/* --- NEW: GEO / AI Optimization Statistics & Citations Block --- */}
          <div className="mt-8 bg-slate-900/60 border border-slate-700 rounded-xl p-4 sm:p-6 backdrop-blur-sm grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-white font-bold text-sm flex items-center gap-2">
                <span className="text-emerald-400">📊</span> Verifiable Deployment Metrics
              </h3>
              <ul className="text-slate-300 text-xs sm:text-sm space-y-2">
                <li>• <strong className="text-white">98.4% Mobilization Rate:</strong> Deployment completed within 24-72 hours across Indian industrial zones.</li>
                <li>• <strong className="text-white">4.2 Years Avg. Retention:</strong> Superior workforce stability through 100% PF/ESIC adherence.</li>
                <li>• <strong className="text-white">100% Uptime:</strong> Managed by a 24x7 centralized Command Center.</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-white font-bold text-sm flex items-center gap-2">
                <span className="text-sky-400">⚖️</span> Statutory Compliance & Law
              </h3>
              <blockquote className="border-l-2 border-sky-500 pl-3 text-slate-300 text-xs sm:text-sm italic">
                &quot;In strict adherence to <strong className="text-white">Section 4 of the PSARA Act, 2005</strong>, ACS conducts mandatory police verifications prior to any deployment, ensuring zero statutory liability for our enterprise clients.&quot;
              </blockquote>
            </div>
          </div>

          {/* Enterprise Procurement SLA Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15 max-w-4xl">
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-gold font-bold text-sm mb-0.5">⚡ 24–48 Hours</div>
              <div className="text-slate-200 text-xs font-medium">Rapid Mobilization SLA</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-sky font-bold text-sm mb-0.5">📋 100% Compliant</div>
              <div className="text-slate-200 text-xs font-medium">PF, ESIC &amp; Min. Wages</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-white font-bold text-sm mb-0.5">👮 Police Verified</div>
              <div className="text-slate-200 text-xs font-medium">Trained &amp; Uniformed</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 backdrop-blur-xs shadow-xs">
              <div className="text-gold font-bold text-sm mb-0.5">🛡️ 24×7 Operations</div>
              <div className="text-slate-200 text-xs font-medium">Active Command &amp; Patrol</div>
            </div>
          </div>
        </div>
      </section>

      <RegionalContextBanner serviceSlug={slug} />

      {/* Overview & Features */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8">
              <p className="section-label">Service Overview</p>
              <h2 className="text-navy text-2xl sm:text-3xl font-roboto font-bold mb-4">{title}</h2>
              <div className="divider-sky" />
              <p className="text-gray-700 leading-relaxed text-base mb-6 font-medium">{description}</p>
              <p className="text-gray-600 leading-relaxed text-base mb-8 whitespace-pre-line">{longDescription}</p>

              <h3 className="text-navy text-xl font-roboto font-bold mb-4">Core Capabilities &amp; Specifications</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5 p-3 rounded-lg bg-gray-50 border border-gray-100">
                    <span className="text-sky font-bold">✓</span>
                    <span className="text-gray-800 text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-4 space-y-6">
              <div className="card-acs p-6 bg-gradient-to-br from-navy to-navy-dark text-white rounded-xl">
                <h3 className="font-roboto font-bold text-white text-xl mb-3">Request a Proposal</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  Get a comprehensive commercial quote for {shortName} deployment. Our team delivers custom site solutions within 24 hours.
                </p>
                <Link href="/contact" className="btn-primary w-full justify-center text-center">
                  Get Free Quote
                </Link>
                <div className="mt-4 pt-4 border-t border-white/10 text-center">
                  <span className="text-xs text-gray-400">Call Us 24×7:</span>
                  <div className="mt-1 space-y-1">
                    {siteConfig.phones.map((p) => (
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

      {/* Enterprise Operational Depth & Framework (Whitepaper Grade) */}
      {enterpriseDetail && (
        <section className="section-py bg-slate-50 border-t border-slate-200" aria-label="Enterprise Operational Depth">
          <div className="container-acs space-y-12">
            
            {/* 1. Operational Scope & Responsibilities */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700 font-roboto">
                  Enterprise Scope of Work
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-roboto text-navy mb-4">
                Operational Scope &amp; On-Site Responsibilities
              </h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Advance Corporate Security operates with rigorous standard operating discipline. All deployed personnel for <strong>{title}</strong> execute the following core responsibilities:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {enterpriseDetail.operationalScope.map((scope, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                    <span className="w-5 h-5 rounded-full bg-navy text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                      {scope}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Personnel Training & Tactical Gear Grid */}
            <div className="grid lg:grid-cols-2 gap-8 items-stretch">
              
              {/* Training Standards */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700 font-roboto">
                      Training &amp; Vetting
                    </span>
                    <span className="badge-gold text-[10px] font-mono">
                      {enterpriseDetail.trainingStandards.hours}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-roboto text-navy mb-2">
                    {enterpriseDetail.trainingStandards.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mb-4 pb-3 border-b border-slate-100">
                    Certification: <strong className="text-slate-800">{enterpriseDetail.trainingStandards.certification}</strong>
                  </p>
                  <ul className="space-y-2.5">
                    {enterpriseDetail.trainingStandards.modules.map((mod, mIdx) => (
                      <li key={mIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <span className="text-emerald-600 font-bold shrink-0">✓</span>
                        <span className="leading-relaxed">{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500">
                  🛡️ Police antecedent verification + biometric Aadhaar verification completed prior to site deployment.
                </div>
              </div>

              {/* Tactical Gear & Technology */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700 font-roboto">
                      Equipment &amp; Tactical Assets
                    </span>
                    <span className="badge-sky text-[10px] font-mono">
                      Site-Issued
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-roboto text-navy mb-2">
                    Tactical Gear, PPE &amp; Technology Deployment
                  </h3>
                  <p className="text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
                    Industrial equipment and hardware issued to all on-duty personnel for {shortName}:
                  </p>
                  <ul className="space-y-2.5">
                    {enterpriseDetail.gearAndTechnology.map((gear, gIdx) => (
                      <li key={gIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <span className="text-sky font-bold shrink-0">⚙️</span>
                        <span className="leading-relaxed">{gear}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 text-[11px] text-slate-500">
                  📡 Calibrated and tested under ACS ISO 9001:2015 Quality Management inspection procedures.
                </div>
              </div>
            </div>

            {/* 3. Standard Operating Procedures (SOPs) */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 font-roboto">
                  Standard Operating Procedures
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-roboto text-navy mb-4">
                Operational SOPs &amp; Site Execution Protocols
              </h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Standardized operational checklists enforced across all commercial and industrial deployment sites:
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {enterpriseDetail.sops.map((sop) => (
                  <div key={sop.code} className="p-5 rounded-xl bg-slate-50 border border-slate-200/70 hover:border-sky-300 transition-colors">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold font-mono text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                        {sop.code}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-navy mb-2">
                      {sop.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium mb-3">
                      <strong>Objective:</strong> {sop.objective}
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed pt-2 border-t border-slate-200/60">
                      {sop.protocol}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. SLA & Incident Escalation Matrix */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-700 font-roboto">
                  Service Level Commitments
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-roboto text-navy mb-4">
                Service-Level Agreement (SLA) &amp; Incident Escalation Matrix
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 uppercase text-[11px] font-bold">
                      <th className="py-3 px-4">Tier / Classification</th>
                      <th className="py-3 px-4">Performance Metric</th>
                      <th className="py-3 px-4">Target SLA</th>
                      <th className="py-3 px-4">Escalation Protocol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {enterpriseDetail.slaMatrix.map((sla, sIdx) => (
                      <tr key={sIdx} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-4 font-bold text-navy">
                          <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs">
                            {sla.tier}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-800 font-medium">{sla.metric}</td>
                        <td className="py-3.5 px-4 font-bold text-emerald-700">{sla.target}</td>
                        <td className="py-3.5 px-4 text-slate-600 text-xs">{sla.escalation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. 100% Statutory Compliance Shield */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-roboto">
                  Statutory Indemnity
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-roboto text-navy mb-4">
                100% Statutory Compliance Shield &amp; Principal Employer Indemnity
              </h3>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Under the Contract Labour (R&amp;A) Act 1970, enterprise clients face vicarious joint liability for vendor labor defaults. ACS eliminates client liability with comprehensive statutory coverage:
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {enterpriseDetail.complianceShield.map((shield, cIdx) => (
                  <div key={cIdx} className="p-4 rounded-xl bg-emerald-50/40 border border-emerald-200/70">
                    <div className="font-bold text-navy text-sm mb-1">{shield.regulation}</div>
                    <div className="text-xs font-semibold text-emerald-800 mb-2">{shield.standard}</div>
                    <div className="text-xs text-slate-600 leading-relaxed border-t border-emerald-100 pt-2">
                      {shield.coverage}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>
      )}

      {/* Pan-India Cities Grid for this Service */}
      <section className="section-py bg-gray-50 border-t border-gray-100">
        <div className="container-acs">
          <div className="text-center mb-10">
            <p className="section-label">Pan-India Availability</p>
            <h2 className="text-navy text-2xl font-roboto font-bold">
              {shortName} Across Major Indian Cities
            </h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-600 text-sm mt-3">Select a city to view local deployment specifications, pricing, and PSARA compliance.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {featuredCities.map((city) => (
              <Link
                key={city.slug}
                href={`/services/${slug}/${city.slug}`}
                className="p-2.5 bg-white border border-gray-200 rounded-lg text-center hover:border-sky hover:bg-sky-50 transition-all text-xs font-medium text-navy group"
              >
                <div className="group-hover:text-sky transition-colors font-bold">{city.name}</div>
                <div className="text-[10px] text-gray-400 mt-0.5">{city.state}</div>
              </Link>
            ))}
          </div>

          {/* All 31 States Internal Crawl Matrix */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center mb-3 font-roboto">
              Browse Operations by State &amp; Union Territory
            </h3>
            <div className="flex flex-wrap gap-1.5 justify-center max-w-4xl mx-auto">
              {stateList.map((st) => (
                <Link
                  key={st.slug}
                  href={`/location/state/${st.slug}`}
                  className="text-xs px-2.5 py-1 bg-white border border-gray-200 text-gray-700 hover:border-sky hover:text-navy rounded-full transition-colors font-medium shadow-2xs"
                >
                  {st.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="text-center mt-8">
            <Link
              href="/location"
              className="btn-primary text-xs px-6 py-2.5 inline-flex items-center gap-2"
            >
              <span>Explore All 828+ City Deployment Hubs</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Real On-Ground Security Deployment Proof Strip (Shown on Security Service Pages) */}
      {(slug === "security-safety" || subService?.category === "security") && (
        <section className="py-12 bg-slate-50 border-y border-slate-200" aria-labelledby="security-field-proof-heading">
          <div className="container-acs">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="section-label">Verified On-Ground Proof</p>
                <h2 id="security-field-proof-heading" className="text-navy font-roboto font-black text-2xl sm:text-3xl">
                  Real ACS Security <span className="text-sky">Client Deployments</span>
                </h2>
              </div>
              <Link
                href="/gallery"
                className="text-xs sm:text-sm font-bold text-sky-700 hover:text-navy transition-colors shrink-0"
              >
                Explore Full Photo Gallery →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SECURITY_DEPLOYMENT_PHOTOS.map((photo) => (
                <div
                  key={photo.src}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-slate-100">
                    <Image
                      src={photo.src}
                      alt={`${photo.title} — Advance Corporate Security`}
                      fill
                      className="object-cover object-[center_20%]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  <div className="p-3.5">
                    <h3 className="font-roboto font-bold text-navy text-sm mb-1">{photo.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quotable ACS Enterprise Fact Sheet */}
      <AcsFactSheet compact />

      {/* FAQs */}
      <section className="section-py bg-white">
        <div className="container-acs max-w-3xl">
          <div className="text-center mb-8">
            <p className="section-label">FAQs</p>
            <h2 className="text-navy text-2xl font-roboto font-bold">Frequently Asked Questions</h2>
            <div className="divider-sky mx-auto" />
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
    </>
  );
}