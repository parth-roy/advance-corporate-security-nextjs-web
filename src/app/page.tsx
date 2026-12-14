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
  title: "PSARA Security, IFM & Blue-Collar Manpower | Kolkata, WB & India",
  description:
    "Advance Corporate Security (ACS) — ISO 9001:2015 certified & multi-state PSARA licensed workforce partner headquartered in Kolkata, West Bengal. Deploy PSARA security guards, corporate housekeeping (Soft IFM), factory & warehouse manpower, and ITI technicians across Kolkata, Dankuni, Haldia, Bengaluru, Mumbai/Pune, Delhi NCR & 850+ cities.",
  keywords: [
    "security guard company in Kolkata",
    "PSARA licensed security West Bengal",
    "facility management services Kolkata",
    "manpower outsourcing India",
    "blue collar manpower agency",
    "warehouse loading unloading hamali contractor",
    "integrated facility management IFM",
    "ITI technical manpower supply",
    "manpower agency Bengaluru Karnataka",
    "MIDC manpower contractor Maharashtra",
    "Advance Corporate Security",
  ],
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: "Advance Corporate Security | PSARA Security, IFM & Manpower (Kolkata, WB & India)",
    description: "25+ years deploying PSARA security guards, Soft IFM corporate housekeeping, blue-collar factory & warehouse workers, and ITI technicians across Kolkata, West Bengal, Karnataka, Maharashtra & Pan-India.",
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
      "Yes. Advance Corporate Security holds valid PSARA Form-V licenses issued by the State Controlling Authorities in West Bengal (Head Office), Delhi NCR (Licensing Unit), and Jharkhand. All deployed security personnel undergo rigorous background checks, police verification, and structured training aligned with Ministry of Home Affairs standards. For nationwide requirements, ACS operates through verified, fully compliant statutory partner frameworks.",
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
            <span className="font-bold uppercase tracking-wider text-navy">Active Regional Hubs &amp; Verticals:</span>
            <div className="flex flex-wrap gap-2">
              <Link href="/location/state/west-bengal" className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-sky-400 font-semibold text-navy transition">
                West Bengal HQ Hubs
              </Link>
              <Link href="/location/state/karnataka" className="px-3 py-1 rounded-full bg-white border border-sky-300 hover:border-sky-500 font-semibold text-sky-800 transition">
                Karnataka &amp; Bengaluru (+91 93314 88999)
              </Link>
              <Link href="/services/blue-collar-manpower-bengaluru" className="px-3 py-1 rounded-full bg-white border border-sky-300 hover:border-sky-500 font-semibold text-sky-800 transition">
                Blue-Collar Manpower Bengaluru
              </Link>
              <Link href="/location/state/maharashtra" className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-sky-400 font-semibold text-navy transition">
                Maharashtra MIDC (Mumbai / Pune / Bhiwandi)
              </Link>
              <Link href="/iti-technical-manpower" className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 hover:border-amber-400 font-semibold text-amber-900 transition">
                ITI &amp; PM-SETU Technical Staffing
              </Link>
              <Link href="/services/integrated-facility-management" className="px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-sky-400 font-semibold text-navy transition">
                Soft IFM &amp; Housekeeping
              </Link>
            </div>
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