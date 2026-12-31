import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbSchema, buildFaqSchema, serializeJsonLd } from "@/lib/schema";
import HeroSection from "@/components/home/HeroSection";
import AcsFactSheet from "@/components/common/AcsFactSheet";
import CoreServicesAccordionGrid from "@/components/home/CoreServicesAccordionGrid";
import IntegratedSolutionsSection from "@/components/home/IntegratedSolutionsSection";
import EnterpriseTrustStrip from "@/components/home/EnterpriseTrustStrip";
import ComplianceShieldAndCorridors from "@/components/home/ComplianceShieldAndCorridors";
import CorporateTrustSuite from "@/components/home/CorporateTrustSuite";
import DynamicHomeFaqs from "@/components/home/DynamicHomeFaqs";
import ClientMarquee from "@/components/common/ClientMarquee";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";

export const metadata: Metadata = {
  title: {
    absolute: "Manpower, IFM & Staffing | Bengaluru, Chennai, Hyd | ACS",
  },
  description:
    "25+ yrs trusted by HAL, IAF, ICMR & 500+ clients. ISO 9001:2015, 100% PF/ESIC factory manpower, Soft IFM & warehouse staffing across South & East India.",
  keywords: [
    "manpower outsourcing India",
    "industrial staffing agency Bengaluru",
    "factory manpower Chennai Sri City",
    "IFM facility management Hyderabad",
    "warehouse loading unloading hamali contractor",
    "blue collar manpower agency South India",
    "ITI technical manpower supply",
    "Kolkata security manpower services",
    "Advance Corporate Security",
  ],
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: "Manpower Outsourcing, IFM & Staffing | Bengaluru, Chennai, Hyderabad & India | ACS",
    description:
      "25+ yrs trusted by HAL, IAF, ICMR & 500+ clients. ISO 9001:2015, 100% PF/ESIC compliant factory manpower, Soft IFM & warehouse staffing across South & East India.",
    url: siteConfig.url,
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
  },
};

const homeFaqs = [
  {
    question: "What services does Advance Corporate Security provide?",
    answer:
      "Advance Corporate Security (ACS) provides PSARA-licensed Security & Safety Services (security guards, armed guards, CCTV surveillance, night patrolling, fire fighting), Facility Management (corporate housekeeping, pest control, MEP maintenance, facade cleaning), Manpower Outsourcing & Placement Services, Payroll Compliance Management, and Horticulture & Landscaping — all delivered across pan India with full PF, ESIC, and labour law compliance.",
  },
  {
    question: "Is Advance Corporate Security PSARA licensed?",
    answer:
      "Advance Corporate Security holds direct PSARA Form-V licenses issued by the State Controlling Authorities in West Bengal (Head Office) and Jharkhand. All deployed security personnel undergo rigorous background checks, police verification, and structured training aligned with Ministry of Home Affairs standards.",
  },
  {
    question: "Is ACS ISO 9001:2015 certified?",
    answer:
      "Yes. Advance Corporate Security is ISO 9001:2015 certified, ensuring internationally recognized quality management standards in all our service deliveries — from security guard deployment to corporate housekeeping and manpower outsourcing.",
  },
  {
    question: "Does ACS provide blue-collar manpower, facility management, and ITI staffing directly in Karnataka, Maharashtra & Pan-India?",
    answer:
      "Yes. ACS operates directly as an employer-of-record for blue-collar factory & warehouse manpower, loading/unloading (Hamali), Integrated Facility Management (IFM), housekeeping, MEP maintenance, and NCVT/SCVT ITI technical trades across Karnataka (Bengaluru HSR Regional Office, Peenya, Bidadi, Hoskote, Mysuru), Maharashtra (Mumbai, Pune, Chakan, Bhiwandi, Taloja, Nagpur), West Bengal, Delhi NCR & 850+ cities with 100% EPF, ESIC, LWF, and state minimum wage compliance.",
  },
  {
    question: "Who are the major clients of Advance Corporate Security?",
    answer:
      "ACS proudly serves government organizations (Indian Air Force, BSF, Ministry of Defence, CPCB), PSUs (Indian Oil, HAL Barrackpore), hospitals (ESI Hospital, BMRC), educational institutions (Kendriya Vidyalaya, NIELIT), and major corporate and industrial clients across pan India.",
  },
  {
    question: "Does ACS handle PF, ESIC, and labour law compliance?",
    answer:
      "Absolutely. ACS assumes complete employer-of-record responsibility for all outsourced personnel. We handle timely monthly PF deposits, ESIC contributions, state-notified Minimum Wages Act compliance, Professional Tax, and statutory Bonus. Clients receive auditable monthly compliance dossiers (ECR challans, payment bank statements, and wage registers) with complete contractual indemnification.",
  },
];





export default function HomePage() {
  const breadcrumbs = [{ name: "Home", url: siteConfig.url }];
  const faqSchema = buildFaqSchema(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}

      {/* ===== NEW HERO SECTION (replaces HeroSlider) ===== */}
      <HeroSection />

      {/* ===== ENTERPRISE TRUST BANNER (Static High-Contrast Grayscale Logos) ===== */}
      <EnterpriseTrustStrip />

      {/* ===== FAST 30-SEC CALLBACK & REGIONAL HUB CRAWL STRIP ===== */}
      <section className="py-6 bg-sky-50/70 border-b border-sky-100" aria-label="Fast callback and regional hubs">
        <div className="container-acs space-y-4">
          <QuickCallbackStrip />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-navy">Explore Dedicated Regional Hubs:</span>
            <div className="flex flex-wrap gap-2">
              <Link href="/bengaluru-manpower-facility-management" className="px-3 py-1 rounded-full bg-white border border-sky-300 hover:border-sky-500 font-semibold text-sky-800 transition">
                Bengaluru &amp; Karnataka Hub
              </Link>
              <Link href="/chennai-sri-city-industrial-manpower" className="px-3 py-1 rounded-full bg-white border border-sky-300 hover:border-sky-500 font-semibold text-sky-800 transition">
                Chennai &amp; Sri City Hub
              </Link>
              <Link href="/hyderabad-manpower-facility-management" className="px-3 py-1 rounded-full bg-white border border-sky-300 hover:border-sky-500 font-semibold text-sky-800 transition">
                Hyderabad &amp; Telangana Hub
              </Link>
              <Link href="/kolkata-security-manpower-services" className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-sky-400 font-semibold text-navy transition">
                Kolkata &amp; East India HQ
              </Link>
              <Link href="/jobs" className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 hover:border-emerald-500 font-bold text-emerald-800 transition">
                Active Job Openings (/jobs)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2027 LAUNCH: EX-SERVICEMEN & DEFENCE VETERAN VERTICAL ===== */}
      <section
        className="py-8 bg-navy text-white border-b-2 border-gold/70"
        aria-labelledby="veteran-2027-heading"
      >
        <div className="container-acs">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[11px] font-bold uppercase tracking-wider mb-2.5">
                2027 Launch · Ex-Servicemen &amp; Defence Veteran Vertical
              </span>
              <h2
                id="veteran-2027-heading"
                className="text-xl sm:text-2xl font-roboto font-black text-white leading-snug"
              >
                Verified Indian Army, Navy, Air Force &amp; Ex-CAPF Talent From January 2027
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-200 leading-relaxed">
                Dedicated, jurisdiction-compliant deployment tracks — PSARA-licensed security
                guarding strictly in West Bengal &amp; Jharkhand, and veteran drivers, Soft IFM
                supervisors, logistics leads &amp; direct placement in Bengaluru &amp; Pan-India.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
              <Link
                href="/kolkata/ex-servicemen-security-guards"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-gold hover:bg-amber-400 text-navy font-bold text-xs sm:text-sm text-center transition shadow-sm"
              >
                Kolkata &amp; WB: Armed / Unarmed Ex-Servicemen Guards
              </Link>
              <Link
                href="/bengaluru/ex-servicemen-manpower"
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs sm:text-sm text-center border border-sky-400/50 transition shadow-sm"
              >
                Bengaluru &amp; India: Veteran Drivers, Supervisors &amp; Placement
              </Link>
            </div>
          </div>
          <div className="mt-3 text-right">
            <Link
              href="/services/ex-servicemen-manpower-india"
              className="text-xs font-semibold text-sky-200 hover:text-gold underline underline-offset-2 transition"
            >
              View Pan-India Veteran Manpower Overview →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CORE SERVICES ACCORDION GRID (Restored All-Rounder Pillars) ===== */}
      <CoreServicesAccordionGrid />

      {/* ===== INTEGRATED SOLUTIONS SECTION (4-Card SLA Grid) ===== */}
      <IntegratedSolutionsSection />

      {/* ===== SECTION 3 & 4: COMPLIANCE SHIELD + RAPID MOBILIZATION CORRIDORS ===== */}
      <ComplianceShieldAndCorridors />

      {/* ===== CORPORATE TRUST & SOLUTIONS SUITE ===== */}
      <CorporateTrustSuite />

      {/* ===== QUOTABLE ENTERPRISE & GEO FACT SHEET ===== */}
      <AcsFactSheet compact />

      {/* ===== ABOUT STRIP (Commented out per user request) ===== */}
      {/*
      <section className="section-py bg-off-white" aria-labelledby="about-heading">
        <div className="container-acs">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-center">
            <div>
              <p className="section-label">Who We Are</p>
              <h2 id="about-heading" className="text-navy mb-2.5">
                India&apos;s Trusted <span className="text-sky">Security Guard Company</span> &amp; Facility Management Company
              </h2>
              <div className="divider-sky" />
              <p className="text-gray-700 mt-2.5 leading-relaxed text-sm sm:text-base">
                Advance Corporate Security (ACS) is a professionally managed, <strong>PSARA-licensed</strong> and <strong>ISO 9001:2015 certified</strong> Facility Management and Manpower Outsourcing company. From humble beginnings in Barrackpore, Kolkata, we have grown into one of Eastern India&apos;s most trusted names — delivering trained, disciplined, and reliable workforce solutions to corporates, industries, malls, hospitals, educational institutions, and government offices.
              </p>
              <p className="text-gray-700 mt-2 leading-relaxed text-sm sm:text-base">
                With over <strong>25 years of operational excellence</strong>, a verified multi-state presence and thousands of dedicated professionals deployed across multiple sectors, ACS stands for one promise — <strong className="text-navy">Quality Placement, 24/7.</strong>
              </p>
              <div className="mt-4 flex gap-3 flex-wrap">
                <Link href="/about" className="btn-primary">Know More About Us</Link>
                <Link href="/clients" className="btn-navy">Our Clients</Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                <Image
                  src="/images/welcome-to-our-website.jpg"
                  alt="About Advance Corporate Security — 25 years of security and facility management service"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-3 -left-3 bg-gold text-navy-dark font-roboto font-900 px-5 py-3 rounded-xl shadow-lg">
                <div className="text-2xl font-black">25+</div>
                <div className="text-[10px] uppercase tracking-wider font-bold">Years of Excellence</div>
              </div>
              <div className="absolute -top-2.5 -right-2.5 bg-navy text-white font-roboto text-xs px-3 py-1.5 rounded-xl shadow-lg border border-white/20 text-center">
                <div className="font-bold text-sky-400 text-xs">ISO 9001:2015</div>
                <div className="text-gold text-[10px]">Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      */}



      {/* ===== CLIENTS MARQUEE (Moved right after Industries We Serve per user request) ===== */}
      {/* <ClientMarquee /> */}

      {/* ===== DYNAMIC FAQ SECTION (Hyper-local to Selected City) ===== */}
      <DynamicHomeFaqs />


    </>
  );
}