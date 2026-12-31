import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import {
  GLOBAL_WHATSAPP_DIGITS,
  NATIONAL_PRIMARY_PHONE,
} from "@/lib/contactPolicy";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
  serializeJsonLd,
} from "@/lib/schema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";

const PAGE_PATH = "/services/ex-servicemen-manpower-india";
const PAGE_URL = `${siteConfig.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Ex-Servicemen Manpower Outsourcing & Veteran Placement India | ACS",
  },
  description:
    "Pan-India Ex-Servicemen & defence veteran staffing from Jan 2027 — executive drivers, Soft IFM facility supervisors, fleet/logistics leads, EHS marshals & direct corporate placement.",
  keywords: [
    "ex-servicemen manpower India",
    "veteran staffing agency India",
    "hire ex-servicemen drivers India",
    "defence veteran direct placement corporate",
    "ex-servicemen facility supervisor Chennai Hyderabad Pune",
    "veteran logistics operations lead India",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Ex-Servicemen Manpower Outsourcing & Veteran Placement India | ACS",
    description:
      "Pan-India deployment of verified defence veterans for executive driving, facility & admin supervision, fleet/3PL leads, EHS marshals & permanent payroll hiring.",
    url: PAGE_URL,
  },
};

const REGIONAL_DESKS = [
  {
    region: "Karnataka & Bengaluru",
    hubs: "Bengaluru (HSR Layout HQ), Peenya, Whitefield, Electronic City, Devanahalli, Bidadi, Mysuru, Tumakuru",
    focus: "Executive drivers, GCC facility supervisors, aerospace/auto EHS marshals & 3PL leads",
    href: "/bengaluru/ex-servicemen-manpower",
    linkLabel: "Bengaluru Veteran Hub →",
  },
  {
    region: "Tamil Nadu & Sri City (AP)",
    hubs: "Chennai, Oragadam, Sriperumbudur, Hosur, Gummidipoondi, Sri City & Tada",
    focus: "Plant shift coordinators, dispatch/fleet leads, fire-safety marshals & Soft IFM supervisors",
    href: "/chennai-sri-city-industrial-manpower",
    linkLabel: "Chennai & Sri City Hub →",
  },
  {
    region: "Telangana & Hyderabad",
    hubs: "HITEC City, Gachibowli, Genome Valley, Patancheru, Shamshabad & Medchal",
    focus: "Corporate chauffeurs, estate/admin leads, pharma campus discipline & logistics supervisors",
    href: "/hyderabad-manpower-facility-management",
    linkLabel: "Hyderabad Hub →",
  },
  {
    region: "Maharashtra",
    hubs: "Mumbai, Navi Mumbai, Thane, Bhiwandi, Pune, Chakan, Talegaon, Nagpur & Nashik",
    focus: "Fleet/yard operations leads, engineering plant coordinators, EHS marshals & direct placement",
    href: "/location/state/maharashtra",
    linkLabel: "Maharashtra Footprint →",
  },
  {
    region: "Delhi NCR & North India",
    hubs: "Gurugram, Noida, Greater Noida, Faridabad, Ghaziabad, Manesar & Bhiwadi",
    focus: "Executive drivers, corporate admin supervisors, warehouse shift leads & permanent veteran hiring",
    href: "/location/state/delhi",
    linkLabel: "Delhi NCR Footprint →",
  },
];

const COMPARISON_ROWS = [
  {
    track: "Executive Drivers & Chauffeurs",
    hubs: "Bengaluru, Hyderabad, Chennai, Mumbai, Pune, Delhi NCR",
    verification: "Discharge book / ESM ID, valid LMV/HMV licence, police verification & medical check",
    engagement: "Managed ACS payroll or direct corporate placement · EPF/ESIC & state minimum wage parity",
  },
  {
    track: "Facility, Admin & Estate Supervisors (IFM)",
    hubs: "IT Parks, GCCs, Hospitals, Universities & Industrial Campuses Pan-India",
    verification: "Supervisory service record, vendor-management check, Aadhaar & background audit",
    engagement: "Monthly SLA contract · OSH Code compliant · UAN-linked ECR dossiers",
  },
  {
    track: "Warehouse, Logistics & Fleet Leads",
    hubs: "3PL Hubs, Auto Belts, Port-Linked Depots & E-Commerce Sortation Parks",
    verification: "Supply/transport-corps pedigree, dispatch & stock-ledger proficiency check",
    engagement: "Contract staffing or temp-to-perm conversion · Zero candidate joining fee",
  },
  {
    track: "Plant Discipline & EHS / Fire-Safety Marshals",
    hubs: "Aerospace, EV, Pharma, Engineering, Steel & Chemical Manufacturing Plants",
    verification: "Defence safety/fire drill credentials, PPE protocol check & site induction",
    engagement: "Shift-based managed payroll · Factories Act & OSH Code readiness",
  },
  {
    track: "Direct Veteran Placement (Permanent Hiring)",
    hubs: "Pan-India Corporate HQs, Regional Offices & Greenfield Plants",
    verification: "Multi-stage credential, conduct-sheet & culture-fit screening by ACS",
    engagement: "One-time placement model directly onto client permanent rolls",
  },
];

const FAQS = [
  {
    question: "How is ACS's Pan-India Ex-Servicemen vertical structured from January 2027?",
    answer:
      "ACS operates a nationwide veteran staffing and direct-placement program connecting honorably discharged Army, Navy, and Air Force personnel with corporate, manufacturing, and logistics employers across India. Roles focus on executive driving, Soft IFM facility/admin supervision, warehouse and fleet operations leadership, plant EHS/fire-safety coordination, and permanent corporate placements.",
  },
  {
    question: "How does ACS verify Ex-Servicemen candidates across different states?",
    answer:
      "Every candidate passes original Discharge Book or Ex-Servicemen ID verification, clean conduct sheet checks, Aadhaar and bank KYC, local police verification, and reference validation from prior units or employers. Commercial drivers additionally clear licence and medical fitness checks before mobilization.",
  },
  {
    question: "Which cities and industrial corridors are live from January 2027?",
    answer:
      "Priority launch desks cover Bengaluru, Mysuru, Chennai, Sri City, Hyderabad, Mumbai, Pune, Chakan, Bhiwandi, Nagpur, and Delhi NCR (Gurugram, Noida, Manesar), with extended mobilization across 850+ cities through ACS's national employer-of-record payroll infrastructure.",
  },
  {
    question: "Can companies choose between outsourced ACS payroll and permanent direct hiring?",
    answer:
      "Yes. Employers can deploy veterans on ACS's fully compliant third-party payroll (handling monthly salaries, EPF, ESIC/WC, Bonus, Gratuity, LWF, and OSH Code filings) or engage ACS for permanent direct-payroll recruitment with vetted shortlists delivered within 5–7 business days.",
  },
  {
    question: "What mobilization timeline applies for bulk veteran teams?",
    answer:
      "Individual executive drivers and facility supervisors in metro hubs typically join within 24–48 hours for urgent needs or 3–7 business days for structured onboarding. Multi-site launches across 10+ locations are phased over 7–14 days to ensure complete credential audits and site induction.",
  },
];

export default function ExServicemenManpowerIndiaPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: "Ex-Servicemen Manpower India", url: PAGE_URL },
  ];

  const faqSchema = buildFaqSchema(FAQS);
  const webPageSchema = buildWebPageSchema({
    title: "Ex-Servicemen Manpower Outsourcing & Veteran Placement India",
    description:
      "Pan-India Ex-Servicemen staffing from January 2027 — executive drivers, Soft IFM facility supervisors, fleet/logistics leads, EHS marshals & direct corporate veteran placement.",
    url: PAGE_URL,
  });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Pan-India Ex-Servicemen Manpower & Direct Veteran Placement",
    serviceType: "Veteran Manpower Outsourcing & Direct Placement",
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: NATIONAL_PRIMARY_PHONE,
      email: siteConfig.email,
    },
    areaServed: { "@type": "Country", name: "India" },
    description:
      "Nationwide deployment of verified Ex-Servicemen for executive driving, facility and admin supervision, warehouse and fleet leadership, plant EHS/fire-safety marshals, and direct permanent placement.",
  };

  const waHref = `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    "Hi ACS, we are looking for Pan-India Ex-Servicemen manpower (drivers / supervisors / logistics leads / permanent placement) for January 2027. Cities & Headcount:"
  )}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(webPageSchema) }}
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

      {/* HERO */}
      <section className="bg-navy text-white py-14 sm:py-18 border-b-4 border-gold">
        <div className="container-acs max-w-5xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-sky-200 mb-4">
            <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white underline-offset-2 hover:underline">
              Services
            </Link>
            <span>/</span>
            <span className="text-gold font-semibold">Ex-Servicemen Manpower India</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold uppercase tracking-wider mb-4">
            January 2027 National Launch · 850+ Cities
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-roboto font-black leading-tight text-white">
            Pan-India Ex-Servicemen Manpower Outsourcing &amp; Direct Veteran Placement
          </h1>

          {/* GEO Answer Block */}
          <div className="mt-6 rounded-xl bg-white/10 border border-white/20 p-5 sm:p-6 backdrop-blur-xs">
            <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
              Starting January 2027, Advance Corporate Security (ACS) partners with corporates,
              manufacturers, GCCs, and 3PL logistics networks across India to deploy verified
              Ex-Servicemen (Indian Army, Navy, and Air Force) into high-trust operational roles —
              executive drivers, Soft IFM facility and admin supervisors, warehouse and fleet
              leads, EHS/fire-safety marshals, and permanent direct-payroll hires — backed by
              transparent EPF, ESIC, and OSH Code statutory compliance.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-amber-400 text-navy font-bold text-sm transition shadow-sm"
            >
              Call National Desk: {NATIONAL_PRIMARY_PHONE}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition shadow-sm"
            >
              WhatsApp: {NATIONAL_PRIMARY_PHONE}
            </a>
            <Link
              href="/bengaluru/ex-servicemen-manpower"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition"
            >
              Bengaluru &amp; Karnataka Hub
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK CALLBACK */}
      <section className="py-5 bg-sky-50 border-b border-sky-100">
        <div className="container-acs max-w-5xl">
          <QuickCallbackStrip />
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-acs max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
            Two Flexible Hiring Models
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-6">
            Managed Veteran Payroll vs. Direct Permanent Placement
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-100 px-3 py-1 rounded-full mb-3">
                Model 1 · Third-Party Payroll
              </span>
              <h3 className="text-xl font-black text-navy mb-2">
                Contract Veteran Manpower Outsourcing
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                Ideal for multi-site drivers, facility/estate supervisors, 3PL warehouse leads, and
                EHS marshals where HR wants single-invoice billing, instant replacement SLAs, and
                full employer-of-record statutory compliance.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li>• ACS handles salary, EPF (13%), ESIC / WC-GPA, Bonus, Gratuity &amp; LWF</li>
                <li>• Monthly auditable ECR challans &amp; wage registers</li>
                <li>• 24–48 hr metro replacement backing from veteran reserves</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full mb-3">
                Model 2 · Permanent Hiring
              </span>
              <h3 className="text-xl font-black text-navy mb-2">
                Direct Ex-Servicemen Corporate Placement
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                Designed for enterprises building long-term internal admin, fleet, estate, or plant
                supervision teams on their own payroll without investing months in verification and
                resettlement outreach.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li>• Pre-screened, conduct-verified shortlists in 5–7 business days</li>
                <li>• Discharge book, KYC &amp; reference dossier handed over</li>
                <li>• Strict zero-fee ethical hiring policy for defence veterans</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="container-acs max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
            Structured Procurement Summary
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-6">
            Pan-India Veteran Role &amp; Compliance Matrix
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm border-collapse min-w-[720px]">
              <thead className="bg-navy text-white text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-3.5 px-4">Veteran Role Track</th>
                  <th className="py-3.5 px-4">Multi-State Hubs</th>
                  <th className="py-3.5 px-4">Verification Standard</th>
                  <th className="py-3.5 px-4">Engagement &amp; Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.track} className="hover:bg-sky-50/40">
                    <td className="py-3.5 px-4 font-bold text-navy align-top">{row.track}</td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">{row.hubs}</td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">{row.verification}</td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">{row.engagement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* REGIONAL DESKS */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-acs max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
            National Veteran Deployment Network
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-6">
            Regional Desks Going Live From January 2027
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REGIONAL_DESKS.map((desk) => (
              <Link
                key={desk.region}
                href={desk.href}
                className="rounded-2xl border border-slate-200 p-5 bg-slate-50/60 hover:border-sky-400 hover:bg-sky-50/30 transition flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-black text-navy mb-2">{desk.region}</h3>
                  <p className="text-xs text-slate-600 mb-2.5 leading-relaxed">
                    <strong className="text-slate-800">Key hubs:</strong> {desk.hubs}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">Focus:</strong> {desk.focus}
                  </p>
                </div>
                <span className="mt-4 text-xs font-bold text-sky-700">{desk.linkLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="container-acs max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
            Procurement FAQs
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-6">
            Frequently Asked Questions — Ex-Servicemen Manpower India
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-slate-200 bg-white p-5 open:border-sky-300"
                open
              >
                <summary className="cursor-pointer font-bold text-navy text-sm sm:text-base list-none flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-sky-600 text-lg shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-slate-700 text-sm leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-12 bg-navy text-white">
        <div className="container-acs max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">
            Partner With ACS for Verified Defence Veteran Talent in 2027
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            Single-point national coordination across Bengaluru, Chennai/Sri City, Hyderabad,
            Pune/Mumbai, and Delhi NCR.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
              className="px-6 py-3 rounded-xl bg-gold hover:bg-amber-400 text-navy font-bold text-sm transition"
            >
              Call: {NATIONAL_PRIMARY_PHONE}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
            >
              WhatsApp: {NATIONAL_PRIMARY_PHONE}
            </a>
            <Link
              href="/quote"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition"
            >
              Request Written Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
