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
  GLOBAL_WHATSAPP_DIGITS,
  GLOBAL_WHATSAPP_PHONE,
  WB_PRIMARY_PHONE,
} from "@/lib/contactPolicy";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
  serializeJsonLd,
} from "@/lib/schema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";

const PAGE_PATH = "/kolkata/ex-servicemen-security-guards";
const PAGE_URL = `${siteConfig.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Ex-Servicemen Armed & Unarmed Security Guards in Kolkata & WB | ACS",
  },
  description:
    "Hire verified Ex-Servicemen & Ex-CAPF armed/unarmed security guards, PSOs & bodyguards in Kolkata, Barrackpore, Hooghly & West Bengal. PSARA-licensed deployment by ACS (2027).",
  keywords: [
    "ex-servicemen security guards Kolkata",
    "armed security guards West Bengal",
    "ex-CAPF guards Barrackpore Hooghly",
    "executive bodyguard PSO Kolkata",
    "PSARA licensed ex-servicemen gunmen WB",
    "industrial security supervisor Kolkata Dankuni",
    "defence veteran security agency West Bengal",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Ex-Servicemen Armed & Unarmed Security Guards in Kolkata & WB | ACS",
    description:
      "From January 2027, deploy PSARA-licensed Ex-Servicemen (Army, Navy, Air Force) & Ex-CAPF armed/unarmed guards, PSOs, and industrial supervisors across Kolkata & West Bengal.",
    url: PAGE_URL,
  },
};

const CORE_ROLES = [
  {
    title: "Armed Ex-Servicemen / Ex-CAPF Guards (Gunmen)",
    description:
      "Honorably discharged defence and paramilitary veterans holding valid individual arms licences endorsed for West Bengal jurisdiction. Suited for banks, bullion vaults, high-value warehouses, power substations, and sensitive industrial perimeters.",
    highlights: [
      "Discharge book & arms licence verification",
      "Safe weapon-clearing & range-drill compliance",
      "PSARA Form-V deployment (WB & Jharkhand)",
    ],
  },
  {
    title: "Unarmed Veteran Security Guards & Gate Supervisors",
    description:
      "Disciplined former service personnel stationed at main gates, weighbridges, dispatch bays, corporate lobbies, and institutional campuses where strict access control and visitor log integrity matter.",
    highlights: [
      "Vehicle & material gate-pass auditing",
      "Shift-change briefing & handover discipline",
      "Aadhaar, police & background verification",
    ],
  },
  {
    title: "Executive Bodyguards / Personal Security Officers (PSOs)",
    description:
      "Discreet close-protection professionals in corporate or civilian attire for promoters, visiting plant executives, board members, and high-risk transit schedules across Kolkata and adjoining districts.",
    highlights: [
      "Route reconnaissance & advance checks",
      "Civilian corporate dress code & etiquette",
      "Armed or unarmed PSO options under WB PSARA",
    ],
  },
  {
    title: "Defence-Background Industrial & Plant Security Supervisors",
    description:
      "Former JCOs, NCOs, and CAPF sub-inspectors overseeing multi-gate rosters, contractor entry compliance, anti-pilferage checks, and daily incident reporting for manufacturing plants and 3PL parks.",
    highlights: [
      "Multi-shift roster & surprise night audits",
      "CCTV control-room & QRT escalation",
      "Bilingual reporting (English, Hindi, Bengali)",
    ],
  },
  {
    title: "Ex-Servicemen Drivers & Fleet Escorts",
    description:
      "Defensive-driving veterans assigned to executive sedans, night-shift convoy escorts, and high-value cargo movement along NH-16, NH-19, Kalyani Expressway, and Haldia Port corridors.",
    highlights: [
      "Valid commercial/LMV licence verification",
      "Highway incident & route discipline",
      "Clean driving record & medical fitness check",
    ],
  },
];

const COMPARISON_ROWS = [
  {
    role: "Armed Ex-Servicemen / Ex-CAPF Guard",
    verification:
      "Original Discharge Book / ESM ID, valid individual arms licence, police verification, Aadhaar & bank KYC",
    locations:
      "Kolkata, Barrackpore, Howrah, Dankuni, Haldia, Durgapur, Asansol & Siliguri (plus Jharkhand hubs)",
    compliance:
      "WB/JH PSARA Form-V, Arms Act endorsement, EPF (13%), ESIC (3.25%), Bonus (8.33%), WB Zone A/B wages",
  },
  {
    role: "Unarmed Veteran Guard & Gate Supervisor",
    verification:
      "ESM / Ex-CAPF service record, local police verification, Aadhaar, address & biometric onboarding",
    locations:
      "Salt Lake Sector V, New Town, Kolkata CBD, Hooghly, Dankuni, Kalyani & North 24 Parganas",
    compliance:
      "WB/JH PSARA Form-V, OSH Code compliance, monthly UAN-linked EPF ECR & ESIC challans",
  },
  {
    role: "Executive Bodyguard / PSO",
    verification:
      "Clean conduct sheet (Exemplary/Very Good), defence close-protection pedigree, police clearance & arms licence (if armed)",
    locations:
      "Kolkata, Alipore, Ballygunge, New Town, Rajarhat, Barrackpore & executive inter-district travel",
    compliance:
      "WB/JH PSARA Form-V, civilian corporate attire protocol, full statutory payroll & indemnity",
  },
  {
    role: "Industrial & Plant Security Supervisor",
    verification:
      "JCO/NCO or CAPF supervisory service proof, emergency drill training, reference & police verification",
    locations:
      "Dankuni 3PL Parks, Uluberia, Panagarh, Haldia Dock Belt, Kharagpur & Barjora",
    compliance:
      "WB Zone A/B Skilled/Highly Skilled parity, EPF/ESIC, WB LWF, documented SOP & incident logs",
  },
  {
    role: "Ex-Servicemen Driver & Fleet Escort",
    verification:
      "Discharge book, valid LMV/HMV licence, vision & medical check, police verification & route assessment",
    locations:
      "Greater Kolkata, NH-16/NH-19 Freight Belt, Haldia Port Link, Siliguri & Kalyani",
    compliance:
      "Motor Vehicles Act checks, EPF/ESIC, WB Minimum Wages Act (Skilled tier), accident-free SOP",
  },
];

const WB_HUBS = [
  {
    name: "Kolkata & Salt Lake Sector V / New Town",
    detail: "Corporate offices, IT parks, banks, hospitals, consulates & executive PSO coverage",
    sla: "24–48 Hours",
  },
  {
    name: "Barrackpore HQ & North 24 Parganas",
    detail: "Defence-adjacent plant gates, PSU campuses, Kalyani & Dum Dum transit hubs",
    sla: "24 Hours",
  },
  {
    name: "Howrah, Dankuni & Hooghly Belt",
    detail: "3PL warehouses, weighbridges, foundries, NH-16/NH-19 armed escorts & gate supervisors",
    sla: "24–48 Hours",
  },
  {
    name: "Haldia, Kharagpur & Paschim Medinipur",
    detail: "Port-adjacent storage, chemical/petrochemical perimeters & plant safety shifts",
    sla: "48–72 Hours",
  },
  {
    name: "Durgapur, Panagarh & Asansol",
    detail: "Steel, coal-belt ancillary, heavy engineering & industrial estate supervision",
    sla: "48–72 Hours",
  },
  {
    name: "Siliguri & North Bengal Corridors",
    detail: "Cross-border logistics depots, FMCG cold chains & regional executive transit",
    sla: "48–72 Hours",
  },
];

const FAQS = [
  {
    question: "How does ACS verify Ex-Servicemen and Ex-CAPF credentials before deployment?",
    answer:
      "Every veteran candidate undergoes multi-stage verification: original Discharge Book or Ex-Servicemen ID check, clean conduct sheet review, Aadhaar and bank KYC, local police verification, and previous employer/unit reference checks. For armed guards and armed PSOs in West Bengal and Jharkhand, we additionally verify the individual arms licence validity, District Magistrate/Police endorsement, and safe weapon-handling readiness prior to site posting.",
  },
  {
    question: "Which cities in West Bengal are covered from January 2027?",
    answer:
      "Deployment starts January 2027 across Kolkata, Barrackpore, Salt Lake Sector V, New Town, Howrah, Dankuni, Hooghly, Uluberia, Kalyani, Haldia, Kharagpur, Durgapur, Panagarh, Asansol, and Siliguri, with extended PSARA-licensed coverage across Jharkhand industrial hubs including Jamshedpur and Ranchi.",
  },
  {
    question: "What Ex-Servicemen roles are available in Kolkata and West Bengal?",
    answer:
      "In West Bengal and Jharkhand, ACS deploys PSARA-licensed Armed Ex-Servicemen/Ex-CAPF guards (gunmen), unarmed veteran security guards and gate supervisors, executive bodyguards/PSOs in corporate attire, defence-background industrial plant security supervisors, and Ex-Servicemen drivers and fleet escorts.",
  },
  {
    question: "How quickly can veteran manpower and armed guards be mobilised?",
    answer:
      "Standard unarmed veteran guards and gate supervisors in Greater Kolkata, Barrackpore, Howrah, and Dankuni are typically mobilised within 24–48 hours. Armed Ex-Servicemen, executive PSOs, and multi-shift plant supervisors generally require 3–7 business days to complete arms licence checks, police endorsements, and site-specific orientation.",
  },
  {
    question: "Are EPF, ESIC, and West Bengal statutory compliances included?",
    answer:
      "Yes. All deployed personnel are on ACS direct payroll with full employer-of-record responsibility — covering West Bengal Zone A/B minimum wages (July–December 2026 gazette), EPF (13%), ESIC (3.25% up to ₹21,000 gross), Statutory Bonus (8.33%), WB Labour Welfare Fund, and monthly auditable ECR/challan dossiers alongside valid WB & Jharkhand PSARA Form-V licensing.",
  },
];

export default function KolkataExServicemenSecurityPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Kolkata & West Bengal HQ", url: `${siteConfig.url}/kolkata-security-manpower-services` },
    { name: "Ex-Servicemen Security Guards (WB)", url: PAGE_URL },
  ];

  const faqSchema = buildFaqSchema(FAQS);
  const webPageSchema = buildWebPageSchema({
    title: "Ex-Servicemen Armed & Unarmed Security Guards in Kolkata & West Bengal",
    description:
      "Hire verified Ex-Servicemen & Ex-CAPF armed/unarmed security guards, PSOs & bodyguards in Kolkata, Barrackpore, Hooghly & West Bengal. PSARA-licensed deployment by ACS from January 2027.",
    url: PAGE_URL,
  });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Ex-Servicemen Armed & Unarmed Security Guards (West Bengal & Jharkhand)",
    serviceType: "Ex-Servicemen Security Guarding & Executive Protection",
    provider: {
      "@type": "LocalBusiness",
      name: "Advance Corporate Security — West Bengal Registered HQ",
      telephone: WB_PRIMARY_PHONE,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.streetAddress,
        addressLocality: siteConfig.address.addressLocality,
        addressRegion: siteConfig.address.addressRegion,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.addressCountry,
      },
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "West Bengal" },
      { "@type": "AdministrativeArea", name: "Jharkhand" },
      { "@type": "City", name: "Kolkata" },
      { "@type": "City", name: "Barrackpore" },
      { "@type": "City", name: "Howrah" },
      { "@type": "City", name: "Dankuni" },
      { "@type": "City", name: "Haldia" },
      { "@type": "City", name: "Durgapur" },
    ],
    description:
      "PSARA Form-V licensed deployment of verified Ex-Servicemen (Army, Navy, Air Force) and Ex-CAPF armed guards, unarmed guards, executive PSOs, industrial security supervisors, and fleet escort drivers across West Bengal from January 2027.",
  };

  const waHref = `https://wa.me/${GLOBAL_WHATSAPP_DIGITS}?text=${encodeURIComponent(
    "Hi ACS, we need verified Ex-Servicemen Security Guards / PSOs in Kolkata or West Bengal (Jan 2027 deployment). Role & Headcount:"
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
            <Link
              href="/kolkata-security-manpower-services"
              className="hover:text-white underline-offset-2 hover:underline"
            >
              Kolkata &amp; West Bengal HQ
            </Link>
            <span>/</span>
            <span className="text-gold font-semibold">Ex-Servicemen Security Guards</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold uppercase tracking-wider mb-4">
            January 2027 Launch · West Bengal &amp; Jharkhand PSARA Form-V
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-roboto font-black leading-tight text-white">
            Ex-Servicemen Armed &amp; Unarmed Security Guards in Kolkata &amp; West Bengal
          </h1>

          {/* GEO Answer Block directly below H1 */}
          <div className="mt-6 rounded-xl bg-white/10 border border-white/20 p-5 sm:p-6 backdrop-blur-xs">
            <p className="text-slate-100 text-sm sm:text-base leading-relaxed">
              From January 2027, Advance Corporate Security (ACS) deploys verified Ex-Servicemen
              (Indian Army, Navy, Air Force) and Ex-CAPF personnel across Kolkata, Barrackpore,
              Hooghly, Howrah, Dankuni, and West Bengal. Backed by active outreach across
              ex-servicemen resettlement networks, ACS provides PSARA-licensed armed guards,
              unarmed guards, executive bodyguards (PSOs), and industrial security supervisors with
              disciplined defence backgrounds.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${WB_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gold hover:bg-amber-400 text-navy font-bold text-sm transition shadow-sm"
            >
              Call WB Desk: {WB_PRIMARY_PHONE}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition shadow-sm"
            >
              WhatsApp: {GLOBAL_WHATSAPP_PHONE}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition"
            >
              {siteConfig.email}
            </a>
          </div>
          <p className="mt-3 text-xs text-sky-200/90">
            Jurisdiction note: Armed/unarmed security guarding and PSO services under this page
            operate strictly under ACS&apos;s West Bengal &amp; Jharkhand PSARA Form-V licenses.
            Looking for non-guarding veteran drivers, supervisors, or direct corporate placement in
            Bengaluru &amp; Pan-India?{" "}
            <Link
              href="/services/ex-servicemen-manpower-india"
              className="text-gold underline hover:text-amber-300 font-semibold"
            >
              View Veteran Manpower India
            </Link>
            .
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
            5 Core Veteran Guarding Tracks (WB &amp; JH)
          </p>
          <h2 className="text-2xl sm:text-3xl font-roboto font-black text-navy mb-3">
            Verified Ex-Servicemen &amp; Ex-CAPF Security Roles
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl mb-8">
            Personnel wear corporate/civilian attire (for executive PSOs) or ACS-branded industrial
            uniforms — never military or CAPF camouflage uniforms.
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
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-gold font-black text-sm">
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

      {/* WB CORRIDORS & STATUTORY WAGES */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container-acs max-w-5xl grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-2">
              West Bengal Dispatch Coverage
            </p>
            <h2 className="text-2xl font-roboto font-black text-navy mb-5">
              Industrial Belts &amp; Executive Hubs Covered
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {WB_HUBS.map((hub) => (
                <div key={hub.name} className="rounded-xl border border-slate-200 p-4 bg-slate-50/60">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-navy text-sm">{hub.name}</h3>
                    <span className="shrink-0 text-[10px] font-bold uppercase bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">
                      {hub.sla}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{hub.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 h-full">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-1">
                Statutory Wage Floor
              </p>
              <h3 className="text-lg font-black text-navy mb-2">
                WB Minimum Wages ({WB_CURRENT_PERIOD})
              </h3>
              <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                Base statutory floor before veteran skill/risk allowances, arms allowance (if
                applicable), EPF (13%), ESIC (3.25%), Bonus (8.33%) &amp; WB LWF (Employee ₹
                {WB_LWF.employee} / Employer ₹{WB_LWF.employer} half-yearly).
              </p>
              <table className="w-full text-xs border-collapse bg-white rounded-lg overflow-hidden border border-slate-200">
                <thead className="bg-slate-100 text-navy font-bold">
                  <tr>
                    <th className="py-2 px-3 text-left">Category</th>
                    <th className="py-2 px-3 text-right">Zone A</th>
                    <th className="py-2 px-3 text-right">Zone B</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-2 px-3 font-medium">Unskilled</td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_A.unskilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_B.unskilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium">Semi-Skilled</td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_A.semiSkilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_B.semiSkilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium">Skilled</td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_A.skilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_B.skilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-medium">Highly Skilled</td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_A.highlySkilled.monthly.toLocaleString("en-IN")}
                    </td>
                    <td className="py-2 px-3 text-right">
                      ₹{WB_WAGES_ZONE_B.highlySkilled.monthly.toLocaleString("en-IN")}
                    </td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
                Ex-Servicemen armed guards, PSOs, and JCO-grade supervisors are billed above floor
                wages based on shift hours, weapon endorsement, and site risk tier.
              </p>
              <Link
                href="/procurement/security-minimum-wages-west-bengal"
                className="inline-block mt-3 text-xs font-bold text-sky-700 hover:underline"
              >
                Read full WB minimum wage breakdown →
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
            Frequently Asked Questions — Ex-Servicemen Security (WB)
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
            Reserve January 2027 Ex-Servicemen Deployment in West Bengal
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto mb-6">
            Share your site location, shift pattern, and armed/unarmed headcount to receive a
            verified compliance docket and cost sheet from our Barrackpore HQ desk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${WB_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
              className="px-6 py-3 rounded-xl bg-gold hover:bg-amber-400 text-navy font-bold text-sm transition"
            >
              Call WB Desk: {WB_PRIMARY_PHONE}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
            >
              WhatsApp: {GLOBAL_WHATSAPP_PHONE}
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
