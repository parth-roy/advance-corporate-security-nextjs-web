import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import {
  KA_CURRENT_PERIOD,
  KA_WAGES_ZONE_1,
  KA_WAGES_ZONE_2,
  KA_WAGES_ZONE_3,
  KA_WAGE_COURT_NOTE,
  KA_LWF,
} from "@/lib/ka-wages";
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

const PAGE_PATH = "/bengaluru/ex-servicemen-manpower";
const PAGE_URL = `${siteConfig.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Hire Ex-Servicemen Drivers, Supervisors & Veteran Manpower in Bengaluru & India | ACS",
  },
  description:
    "Deploy disciplined Ex-Servicemen across Bengaluru, Karnataka & India from Jan 2027—executive drivers, facility supervisors, logistics leads & direct veteran placement by ACS.",
  keywords: [
    "ex-servicemen manpower Bengaluru",
    "ex-servicemen drivers Bangalore",
    "veteran facility supervisors Karnataka",
    "direct ex-servicemen placement Bengaluru",
    "defence veteran warehouse leads Bangalore",
    "EHS fire safety marshals Bengaluru",
    "veteran staffing agency HSR Layout",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Hire Ex-Servicemen Drivers, Supervisors & Veteran Manpower in Bengaluru & India | ACS",
    description:
      "Starting January 2027, deploy verified Ex-Servicemen across Bengaluru & Karnataka — executive drivers, Soft IFM facility supervisors, fleet/logistics leads, EHS marshals & direct corporate placement.",
    url: PAGE_URL,
  },
};

const CORE_ROLES = [
  {
    title: "Ex-Servicemen Executive Drivers & Corporate Chauffeurs",
    description:
      "Punctual, defensive-driving veterans assigned to CXOs, visiting overseas plant heads, leadership sedans, and multi-site executive commutes across Bengaluru ORR, HSR Layout, Whitefield, Electronic City, and Kempegowda Airport corridors.",
    highlights: [
      "Discharge book & commercial/LMV licence check",
      "Clean driving record & medical fitness",
      "Corporate civilian attire & route etiquette",
    ],
  },
  {
    title: "Facility, Admin & Estate Supervisors (Soft IFM)",
    description:
      "Experienced former NCOs and JCOs leading housekeeping crews, pantry teams, vendor sign-ins, shift handovers, asset checklists, and daily SLA audits across Bengaluru IT parks, GCCs, campuses, and residential estates.",
    highlights: [
      "Daily shift rostering & SLA compliance",
      "Vendor coordination & material register audits",
      "Zero-attrition floor discipline",
    ],
  },
  {
    title: "Warehouse, Logistics & Fleet Operations Leads",
    description:
      "Disciplined logistics-background veterans supervising dock scheduling, inbound/outbound manifests, fleet dispatch timing, 3PL loading teams, and inventory shrinkage controls across Peenya, Nelamangala, Hoskote, and Malur.",
    highlights: [
      "Dispatch & dock turnaround tracking",
      "Fleet route & fuel-log accountability",
      "Loading/unloading crew supervision",
    ],
  },
  {
    title: "Industrial Plant Discipline & EHS / Fire-Safety Marshals",
    description:
      "Defence-trained safety marshals and floor coordinators enforcing PPE usage, toolbox talks, hot-work permits, evacuation drills, and emergency first-response readiness on manufacturing shopfloors and aerospace/EV parks.",
    highlights: [
      "PPE & shopfloor safety audits",
      "Fire-hydrant & mock-drill coordination",
      "OSH Code & Factories Act floor readiness",
    ],
  },
  {
    title: "Direct Ex-Servicemen Placement (Permanent Payroll Hiring)",
    description:
      "Permanent direct-payroll recruitment of verified veterans for corporate admin managers, fleet leads, transport coordinators, maintenance supervisors, and plant operations roles — screened end-to-end by ACS before final interview.",
    highlights: [
      "Pre-screened shortlists in 5–7 business days",
      "Discharge book & background verification",
      "Permanent corporate onboarding across Karnataka",
    ],
  },
];

const COMPARISON_ROWS = [
  {
    role: "Executive Driver / Corporate Chauffeur",
    verification:
      "Discharge Book / ESM ID, valid LMV/HMV licence, Aadhaar, bank KYC, medical/vision check & local police verification",
    locations:
      "HSR Layout, ORR, Bellandur, Whitefield, Electronic City, Indiranagar & KIA Airport corridor",
    compliance:
      "EPF (13%), ESIC / WC-GPA cover, Bonus (8.33%), Gratuity (4.81%), KLWF & KA Zone 1 wage parity",
  },
  {
    role: "Facility, Admin & Estate Supervisor (IFM)",
    verification:
      "Service record & supervisory pedigree, reference checks, Aadhaar & local address verification",
    locations:
      "Bengaluru IT Parks, GCCs, Commercial Towers, HSR Layout, Whitefield & Mysuru campuses",
    compliance:
      "OSH Code compliant staffing, monthly UAN-linked EPF ECR, ESIC/WC, KLWF & documented SLA checklists",
  },
  {
    role: "Warehouse, Logistics & Fleet Lead",
    verification:
      "ESM ID / transport-corps or supply-corps record, dispatch & spreadsheet readiness, KYC check",
    locations:
      "Peenya, Nelamangala, Dobbaspet, Hoskote, Malur, Bommasandra & Jigani 3PL belts",
    compliance:
      "Direct ACS employer-of-record payroll, full statutory wage & overtime registers, OSH Code aligned",
  },
  {
    role: "Plant Discipline & EHS / Fire-Safety Marshal",
    verification:
      "Defence fire/safety training proof, first-aid familiarity, police verification & site induction",
    locations:
      "Devanahalli KIADB Aerospace, Bidadi, Harohalli, Doddaballapur, Bommasandra & Narasapura",
    compliance:
      "OSH Code safety compliance, EPF (13%), WC & GPA insurance above ₹21k gross, statutory bonus",
  },
  {
    role: "Direct Ex-Servicemen Placement",
    verification:
      "Full credential audit, role-fit interview, unit conduct sheet review & salary/notice verification",
    locations:
      "Bengaluru, Mysuru, Tumakuru, Hubballi-Dharwad, Mangaluru, Belagavi & Pan-India plants",
    compliance:
      "Transparent one-time placement terms for direct corporate payroll onboarding (zero candidate fee)",
  },
];

const KA_CORRIDORS = [
  {
    name: "HSR Layout, ORR & Bellandur",
    detail: "Executive chauffeurs, GCC admin leads & Soft IFM floor supervisors",
    href: "/bengaluru/hsr-layout-orr-bellandur",
  },
  {
    name: "Peenya, Nelamangala & Dobbaspet",
    detail: "Fleet/dispatch leads, plant coordinators & EHS/fire-safety marshals",
    href: "/bengaluru/peenya-nelamangala",
  },
  {
    name: "Whitefield, Hoskote & Malur",
    detail: "3PL warehouse supervisors, auto-belt admin leads & transport coordinators",
    href: "/bengaluru/whitefield-hoskote-malur",
  },
  {
    name: "Bommasandra, Jigani & Chandapura",
    detail: "Biopharma/manufacturing shopfloor discipline & Soft IFM supervisors",
    href: "/bengaluru/bommasandra-jigani-chandapura",
  },
  {
    name: "Electronic City & Bommanahalli",
    detail: "IT campus estate supervisors, executive drivers & utility shift coordinators",
    href: "/bengaluru/electronic-city-bommanahalli",
  },
  {
    name: "Devanahalli KIADB Aerospace SEZ",
    detail: "Defence/aerospace-background logistics leads, EHS marshals & admin supervisors",
    href: "/bengaluru/devanahalli-kiadb-aerospace",
  },
  {
    name: "Bidadi & Harohalli Industrial Belt",
    detail: "Auto-cluster dispatch leads, fire-safety marshals & plant shift coordinators",
    href: "/bengaluru/bidadi-harohalli",
  },
];

const FAQS = [
  {
    question: "How does ACS verify Ex-Servicemen credentials before onboarding in Bengaluru?",
    answer:
      "Every veteran candidate passes Discharge Book or Ex-Servicemen ID verification, clean conduct sheet review, Aadhaar and bank KYC, local address/police verification, and previous unit or employer reference checks. Drivers additionally clear commercial/LMV licence verification, driving history screening, and medical fitness checks before assignment.",
  },
  {
    question: "Which Bengaluru and Karnataka industrial hubs are covered from January 2027?",
    answer:
      "From January 2027, veteran staffing covers HSR Layout, ORR, Bellandur, Electronic City, Whitefield, Hoskote, Malur, Peenya, Nelamangala, Dobbaspet, Bommasandra, Jigani, Chandapura, Bidadi, Harohalli, and Devanahalli KIADB Aerospace Park — extending across Mysuru, Tumakuru, Hubballi-Dharwad, Belagavi, and Mangaluru.",
  },
  {
    question: "What veteran roles can companies hire through ACS in Bengaluru and Karnataka?",
    answer:
      "In Karnataka, ACS supplies verified veteran operations manpower and direct corporate placements: Ex-Servicemen executive drivers and corporate chauffeurs, Soft IFM facility/admin/estate supervisors, warehouse and fleet operations leads, industrial plant discipline and EHS/fire-safety marshals, and permanent direct-payroll placements for factories and GCCs.",
  },
  {
    question: "How quickly can veteran drivers, supervisors, or logistics leads be mobilised?",
    answer:
      "Pre-screened veteran drivers and facility/admin supervisors in Bengaluru typically mobilise within 24–48 hours for urgent replacements and 3–7 business days for multi-site team launches. Direct permanent placements usually receive a vetted shortlist within 5–7 business days.",
  },
  {
    question: "Are EPF, ESIC, and Karnataka statutory compliances included?",
    answer:
      "Yes. Contracted veterans operate on direct ACS payroll with EPF (13%), ESIC (3.25% up to ₹21,000 gross) or Workmen's Compensation & GPA cover above ₹21,000, Statutory Bonus (8.33%), Gratuity (4.81%), Karnataka Labour Welfare Fund (₹50 employee / ₹100 employer annually), and OSH Code compliant documentation.",
  },
];

export default function BengaluruExServicemenManpowerPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    {
      name: "Bengaluru & Karnataka Hub",
      url: `${siteConfig.url}/bengaluru-manpower-facility-management`,
    },
    { name: "Ex-Servicemen Manpower (Bengaluru)", url: PAGE_URL },
  ];

  const faqSchema = buildFaqSchema(FAQS);
  const webPageSchema = buildWebPageSchema({
    title: "Ex-Servicemen & Defence Veteran Manpower in Bengaluru, Karnataka & Pan-India",
    description:
      "Deploy verified Ex-Servicemen across Bengaluru & Karnataka from January 2027 — executive drivers, facility/admin supervisors, warehouse & fleet leads, EHS/fire-safety marshals & direct veteran placement.",
    url: PAGE_URL,
  });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ex-Servicemen Drivers, Facility Supervisors & Veteran Manpower (Bengaluru & Karnataka)",
    serviceType: "Veteran Manpower Outsourcing & Direct Placement",
    provider: {
      "@type": "LocalBusiness",
      name: "Advance Corporate Security — Bengaluru Regional Office",
      telephone: NATIONAL_PRIMARY_PHONE,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.bengaluruAddress.streetAddress,
        addressLocality: siteConfig.bengaluruAddress.addressLocality,
        addressRegion: siteConfig.bengaluruAddress.addressRegion,
        postalCode: siteConfig.bengaluruAddress.postalCode,
        addressCountry: siteConfig.bengaluruAddress.addressCountry,
      },
    },
    areaServed: [
      { "@type": "City", name: "Bengaluru" },
      { "@type": "AdministrativeArea", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
    description:
      "Verified Ex-Servicemen executive drivers, Soft IFM facility/admin supervisors, warehouse & fleet operations leads, EHS/fire-safety marshals, and direct corporate veteran placement across Bengaluru and Karnataka from January 2027.",
  };

  const waHref = `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    "Hi ACS Bengaluru Desk, we need verified Ex-Servicemen manpower (drivers / facility supervisors / fleet leads / direct placement) from Jan 2027. Location & Headcount:"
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
      <section className="bg-navy text-white py-14 sm:py-18 border-b-4 border-sky-400">
        <div className="container-acs max-w-5xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-sky-200 mb-4">
            <Link href="/" className="hover:text-white underline-offset-2 hover:underline">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/bengaluru-manpower-facility-management"
              className="hover:text-white underline-offset-2 hover:underline"
            >
              Bengaluru &amp; Karnataka Hub
            </Link>
            <span>/</span>
            <span className="text-sky-300 font-semibold">Ex-Servicemen Manpower</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-400/15 border border-sky-300/40 text-sky-200 text-xs font-bold uppercase tracking-wider mb-4">
            January 2027 Launch · Veteran Manpower &amp; Direct Corporate Placement
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-roboto font-black leading-tight text-white">
            Ex-Servicemen &amp; Defence Veteran Manpower in Bengaluru, Karnataka &amp; Pan-India
          </h1>

          {/* GEO Answer Block directly below H1 */}
          <div className="mt-6 rounded-xl bg-white/10 border border-white/20 p-5 sm:p-6 backdrop-blur-xs">
            <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
              Starting January 2027, Advance Corporate Security (ACS) supplies verified
              Ex-Servicemen and defence-background professionals across Bengaluru, Karnataka, and
              major Indian industrial hubs. Sourced through dedicated veteran resettlement networks
              across Karnataka and West Bengal—including professionals with prior experience in
              major defence, aerospace, and PSU ecosystems—ACS provides veteran executive drivers,
              facility/admin supervisors, warehouse leads, and direct corporate placements with full
              EPF, ESIC, and statutory compliance.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-amber-400 text-navy font-bold text-sm transition shadow-sm"
            >
              Call Bengaluru Desk: {NATIONAL_PRIMARY_PHONE}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition shadow-sm"
            >
              WhatsApp: {NATIONAL_PRIMARY_PHONE}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition"
            >
              {siteConfig.email}
            </a>
          </div>
          <p className="mt-3 text-xs text-sky-200/90">
            Coordinated from our HSR Layout Sector 6, Bengaluru Regional Office (560102). Need
            multi-state coverage outside Karnataka?{" "}
            <Link
              href="/services/ex-servicemen-manpower-india"
              className="text-gold underline hover:text-amber-300 font-semibold"
            >
              Explore Pan-India Veteran Manpower →
            </Link>
          </p>
        </div>
      </section>

      {/* QUICK CALLBACK */}
      <section className="py-5 bg-sky-50 border-b border-sky-100">
        <div className="container-acs max-w-5xl">
          <QuickCallbackStrip />
        </div>
      </section>

      {/* CORE ROLES */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-acs max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
            5 Core Veteran Staffing &amp; Placement Tracks
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-3">
            Veteran Operations, Logistics, IFM &amp; Direct Hiring Roles
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mb-8">
            All deployed veterans report in corporate or civilian attire aligned to client campus
            standards — never military camouflage uniforms.
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            {CORE_ROLES.map((role, idx) => (
              <div
                key={role.title}
                className={`rounded-2xl border border-slate-200 bg-slate-50/70 p-6 hover:border-sky-300 transition ${
                  idx === 4 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-sky-300 font-black text-sm">
                    {idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-navy leading-snug">{role.title}</h3>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4">{role.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {role.highlights.map((h) => (
                    <li
                      key={h}
                      className="text-xs font-medium text-sky-900 bg-sky-100/80 border border-sky-200 rounded-full px-3 py-1"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GEO COMPARISON TABLE */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="container-acs max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
            Structured Procurement Summary
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-6">
            Role, Verification, Coverage &amp; Compliance Matrix
          </h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm border-collapse min-w-[720px]">
              <thead className="bg-navy text-white text-xs uppercase tracking-wide">
                <tr>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Verification &amp; Credentials</th>
                  <th className="py-3.5 px-4">Deployment Locations</th>
                  <th className="py-3.5 px-4">Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.role} className="hover:bg-sky-50/40">
                    <td className="py-3.5 px-4 font-bold text-navy align-top">{row.role}</td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">{row.verification}</td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">{row.locations}</td>
                    <td className="py-3.5 px-4 text-slate-700 align-top">{row.compliance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BENGALURU CORRIDORS & KA WAGE TABLE */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-acs max-w-5xl grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
              Greater Bengaluru Industrial Belts
            </p>
            <h2 className="text-2xl font-roboto font-black text-navy mb-5">
              Corridors Covered From HSR Layout Regional HQ
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {KA_CORRIDORS.map((corridor) => (
                <Link
                  key={corridor.name}
                  href={corridor.href}
                  className="rounded-xl border border-slate-200 p-4 bg-slate-50/60 hover:border-sky-400 hover:bg-sky-50/40 transition block"
                >
                  <h3 className="font-bold text-navy text-sm mb-1">{corridor.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{corridor.detail}</p>
                  <span className="inline-block mt-2 text-[11px] font-bold text-sky-700">
                    View corridor details →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 h-full">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1">
                Statutory Wage Benchmark
              </p>
              <h3 className="text-lg font-black text-navy mb-2">
                Karnataka Wages ({KA_CURRENT_PERIOD})
              </h3>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">{KA_WAGE_COURT_NOTE}</p>
              <table className="w-full text-xs border-collapse bg-white rounded-lg overflow-hidden border border-slate-200">
                <thead className="bg-slate-100 text-navy font-bold">
                  <tr>
                    <th className="py-2 px-2.5 text-left">Tier</th>
                    <th className="py-2 px-2 text-right">Zone 1</th>
                    <th className="py-2 px-2 text-right">Zone 2</th>
                    <th className="py-2 px-2 text-right">Zone 3</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2 px-2.5 font-medium">Unskilled</td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_1.unskilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_2.unskilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_3.unskilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 font-medium">Semi-Skilled</td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_1.semiSkilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_2.semiSkilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_3.semiSkilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 font-medium">Skilled</td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_1.skilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_2.skilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_3.skilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 font-medium">Highly Skilled</td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_1.highlySkilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_2.highlySkilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-2 text-right">
                      ₹{KA_WAGES_ZONE_3.highlySkilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
                Statutory additions: EPF 13%, ESIC 3.25% (or WC &amp; GPA 2% above ₹21k gross),
                Bonus 8.33%, Gratuity 4.81%, KLWF (₹{KA_LWF.employee} employee / ₹{KA_LWF.employer}{" "}
                employer annual). OSH Code 50-worker threshold applied for contract compliance.
              </p>
              <Link
                href="/procurement/minimum-wages-karnataka"
                className="inline-block mt-3 text-xs font-bold text-sky-700 hover:underline"
              >
                Read full Karnataka wage &amp; OSH Code guide →
              </Link>
            </div>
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
            Frequently Asked Questions — Veteran Manpower in Bengaluru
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
            Book January 2027 Veteran Manpower in Bengaluru
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            Share your role mix (executive drivers, IFM supervisors, warehouse leads, EHS marshals,
            or permanent placement) to receive pre-screened profiles and a transparent CTC sheet.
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
