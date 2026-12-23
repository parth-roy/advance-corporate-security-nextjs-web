import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import {
  WB_CURRENT_PERIOD,
  WB_WAGES_ZONE_A,
  WB_WAGES_ZONE_B,
  WB_LWF,
} from "@/lib/wb-wages";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
  serializeJsonLd,
} from "@/lib/schema";
import AcsFactSheet from "@/components/common/AcsFactSheet";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";

export const metadata: Metadata = {
  title: {
    absolute: "Kolkata Security, Manpower & IFM Hub | West Bengal HQ | ACS",
  },
  description:
    "Barrackpore & Kolkata HQ: PSARA Form-V security guards, Soft IFM housekeeping, Dankuni/Haldia warehouse loaders & ITI factory staffing. WB Zone A/B compliant.",
  keywords: [
    "security guard company Kolkata",
    "PSARA licensed security West Bengal",
    "manpower outsourcing Kolkata Dankuni",
    "warehouse loading unloading hamali Dankuni Uluberia",
    "facility management company Kolkata Salt Lake",
    "industrial staffing Haldia Durgapur Howrah",
    "Advance Corporate Security Barrackpore HQ",
  ],
  alternates: { canonical: `${siteConfig.url}/kolkata-security-manpower-services` },
  openGraph: {
    title: "Kolkata Security, Manpower & IFM Hub | West Bengal HQ | ACS",
    description:
      "PSARA Form-V licensed security guards, factory & warehouse manpower, Soft IFM housekeeping, and ITI trades across Kolkata, Dankuni, Haldia, Howrah & all 23 WB districts.",
    url: `${siteConfig.url}/kolkata-security-manpower-services`,
  },
};

const WB_CORRIDORS = [
  {
    name: "Greater Kolkata, Barrackpore & Salt Lake Sector V",
    scope: "Corporate PSARA guards, IT Park Soft IFM, office support, CCTV & HT/LT panel electricians",
    sla: "12–24 Hours",
    href: "/location/kolkata",
  },
  {
    name: "Dankuni, Uluberia & NH-16 3PL Logistics Belt",
    scope: "Bulk warehouse loaders (Hamali), pickers/packers, dock supervisors & gate sentries",
    sla: "12–24 Hours",
    href: "/location/dankuni",
  },
  {
    name: "Howrah, Liluah, Jalan & Domjur Foundry Belt",
    scope: "Factory helpers, CNC/lathe assistants, welders, riggers & shed maintenance crews",
    sla: "24 Hours",
    href: "/location/howrah",
  },
  {
    name: "Haldia Port, Petrochemical & Dock Complex",
    scope: "PSARA Form-V port guards, industrial cleaning, safety marshals & plant utilities",
    sla: "24–48 Hours",
    href: "/location/haldia",
  },
  {
    name: "Durgapur, Panagarh & Asansol Heavy Industry Belt",
    scope: "Steel/manufacturing plant manpower, fire safety, armed sentries & mechanized sweeping",
    sla: "24–48 Hours",
    href: "/location/durgapur",
  },
  {
    name: "Siliguri, Jalpaiguri & North Bengal Corridors",
    scope: "Tea estate/warehousing security, retail IFM, cold-storage helpers & fleet gate ops",
    sla: "24–48 Hours",
    href: "/location/siliguri",
  },
];

const KOLKATA_FAQS = [
  {
    question: "Is Advance Corporate Security PSARA-licensed in West Bengal?",
    answer:
      "Yes. ACS operates from our Registered Corporate HQ in Barrackpore (700120) with a valid West Bengal PSARA Form-V license issued by the Controlling Authority. All guards complete police verification, ID KYC, and fire-safety induction before deployment.",
  },
  {
    question: "Which West Bengal minimum wage zones apply in Kolkata, Dankuni, and Haldia?",
    answer:
      `Under the ${WB_CURRENT_PERIOD} West Bengal Gazette, Kolkata, Barrackpore, Howrah, Dankuni, Durgapur, Haldia, and municipal/industrial authorities fall under Zone A (Unskilled ₹${Math.round(WB_WAGES_ZONE_A.unskilled.monthly).toLocaleString("en-IN")}/mo), while rural Gram Panchayat pockets follow Zone B (Unskilled ₹${Math.round(WB_WAGES_ZONE_B.unskilled.monthly).toLocaleString("en-IN")}/mo).`,
  },
  {
    question: "How fast can ACS deploy guards or warehouse loaders in Dankuni and Kolkata?",
    answer:
      "For standard batches of 10 to 50 workers in Greater Kolkata, Salt Lake, Barrackpore, Dankuni, and Howrah, ACS mobilizes verified staff within 12–24 hours. Emergency reliever shifts can be dispatched within 4–12 hours from our Barrackpore control desk.",
  },
  {
    question: "What monthly statutory documents do clients receive?",
    answer:
      "Every monthly invoice includes UAN-linked EPF ECR challans with TRRN confirmation, ESIC contribution receipts (3.25% employer share), WB Labour Welfare Fund schedules, attendance muster rolls, and direct NEFT/RTGS salary bank proof.",
  },
];

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export default function KolkataHubPage() {
  const pageUrl = `${siteConfig.url}/kolkata-security-manpower-services`;
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Kolkata & Eastern India HQ", url: pageUrl },
  ];
  const faqSchema = buildFaqSchema(KOLKATA_FAQS);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "SecurityService", "EmploymentAgency"],
    "@id": `${pageUrl}/#localbusiness`,
    name: `${siteConfig.name} — Kolkata & West Bengal HQ`,
    url: pageUrl,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: `${siteConfig.url}/images/acs-official-logo.avif`,
    priceRange: "₹₹",
    address: siteConfig.address,
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.lat,
      longitude: siteConfig.geo.lng,
    },
    hasMap: siteConfig.gbp.westBengal,
    sameAs: [siteConfig.gbp.westBengal],
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "AdministrativeArea", name: "West Bengal" },
      { "@type": "AdministrativeArea", name: "Jharkhand" },
      { "@type": "AdministrativeArea", name: "Odisha" },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "PSARA Security, Industrial Manpower & Facility Management in Kolkata & West Bengal",
    serviceType: "Security Guard Services, Blue-Collar Manpower & Soft IFM",
    provider: { "@id": `${pageUrl}/#localbusiness` },
    areaServed: { "@type": "AdministrativeArea", name: "West Bengal" },
    description: metadata.description,
    url: pageUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildWebPageSchema({
              title: "Kolkata Security, Manpower & IFM Hub | West Bengal HQ | ACS",
              description: metadata.description as string,
              url: pageUrl,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16">
        <div className="container-acs">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-300">
              <li><Link href="/" className="hover:text-gold">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gold font-semibold" aria-current="page">Kolkata &amp; West Bengal HQ</li>
            </ol>
          </nav>
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold mb-3">
            Registered Corporate HQ • Barrackpore (700120) • Direct PSARA Form-V (WB &amp; Jharkhand)
          </span>
          <h1 className="font-roboto font-black text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4 max-w-4xl">
            PSARA Security, Industrial Manpower &amp; <span className="text-sky">IFM Services in Kolkata</span> &amp; West Bengal
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-3xl leading-relaxed mb-6">
            Headquartered in Barrackpore since 2000, Advance Corporate Security deploys police-verified PSARA Form-V security guards, armed sentries, mechanized Soft IFM housekeeping, Dankuni/Uluberia warehouse loaders, and ITI plant technicians across all 23 West Bengal districts.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              className="btn-primary text-xs sm:text-sm px-5 py-2.5"
            >
              Call Kolkata HQ: {siteConfig.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent("Hello ACS Kolkata HQ, I need a B2B quote for security / manpower / IFM in West Bengal.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              WhatsApp Kolkata Ops Desk
            </a>
            <a
              href={siteConfig.gbp.westBengal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
            >
              Verified Google Profile →
            </a>
          </div>
        </div>
      </section>

      {/* Callback Strip */}
      <section className="py-6 bg-sky-50 border-b border-sky-100">
        <div className="container-acs">
          <QuickCallbackStrip />
        </div>
      </section>

      {/* Corridors Grid */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="mb-8">
            <p className="section-label">Eastern India Operations</p>
            <h2 className="text-navy font-roboto font-black text-2xl sm:text-3xl">
              West Bengal &amp; Kolkata <span className="text-sky">Industrial Corridors</span>
            </h2>
            <div className="divider-sky" />
            <p className="text-slate-600 text-sm mt-2 max-w-3xl">
              Local supervisors operate out of Barrackpore, Kolkata, Dankuni, Howrah, Haldia, Durgapur, and Siliguri so shift replacements and statutory muster checks happen on time without pulling your plant team off production.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WB_CORRIDORS.map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 p-5 shadow-2xs transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800 bg-sky-100/70 px-2.5 py-0.5 rounded-full">
                    SLA: {c.sla}
                  </span>
                  <span className="text-xs font-bold text-slate-400 group-hover:text-sky-700">→</span>
                </div>
                <h3 className="font-roboto font-bold text-navy text-base mb-1.5 group-hover:text-sky-800">
                  {c.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{c.scope}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WB Minimum Wages Table */}
      <section className="section-py bg-slate-50 border-y border-slate-200">
        <div className="container-acs">
          <div className="mb-6">
            <p className="section-label">Statutory Compliance Ground Truth</p>
            <h2 className="text-navy font-roboto font-black text-2xl sm:text-3xl">
              West Bengal Minimum Wages ({WB_CURRENT_PERIOD})
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Every invoice is backed by EPF (13.00% employer share), ESIC (3.25%), Bonus (8.33%), and WB Labour Welfare Fund (Employee ₹{WB_LWF.employee} / Employer ₹{WB_LWF.employer} half-yearly).
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Skill Category</th>
                  <th className="px-4 py-3 font-bold">Zone A Monthly (Urban/Industrial)</th>
                  <th className="px-4 py-3 font-bold">Zone A Daily</th>
                  <th className="px-4 py-3 font-bold">Zone B Monthly (Rural)</th>
                  <th className="px-4 py-3 font-bold">Zone B Daily</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy">Unskilled</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.unskilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.unskilled.daily)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.unskilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.unskilled.daily)}</td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-navy">Semi-Skilled</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.semiSkilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.semiSkilled.daily)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.semiSkilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.semiSkilled.daily)}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-navy">Skilled</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.skilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.skilled.daily)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.skilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.skilled.daily)}</td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-navy">Highly Skilled</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.highlySkilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_A.highlySkilled.daily)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.highlySkilled.monthly)}</td>
                  <td className="px-4 py-3">{fmt(WB_WAGES_ZONE_B.highlySkilled.daily)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold">
            <Link href="/procurement/security-minimum-wages-west-bengal" className="text-sky-800 hover:underline">
              Full WB Wage Breakdown →
            </Link>
            <Link href="/rate-card-calculator" className="text-sky-800 hover:underline">
              Interactive Cost Calculator →
            </Link>
            <Link href="/location/state/west-bengal" className="text-sky-800 hover:underline">
              All 23 West Bengal Districts →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-py bg-white">
        <div className="container-acs max-w-4xl">
          <h2 className="text-navy font-roboto font-black text-2xl sm:text-3xl mb-6">
            Frequently Asked Questions — Kolkata &amp; West Bengal
          </h2>
          <div className="space-y-4">
            {KOLKATA_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-slate-200 p-5 bg-slate-50/60">
                <h3 className="font-roboto font-bold text-navy text-sm sm:text-base mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AcsFactSheet compact focusRegion="west-bengal" />
    </>
  );
}
