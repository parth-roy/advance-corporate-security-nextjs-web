// src/components/karnataka/KaParkView.tsx
// ============================================================
// ACS — Karnataka-Only Industrial Park Renderer (KA-02)
// Replaces West Bengal Zone A/B, Dankuni/Uluberia, and unverified
// guarding/licence claims strictly for the 8 KARNATAKA_INDUSTRIAL_PARKS.
// Reuses existing Tailwind layout tokens; never touches WB/MH/AP parks.
// ============================================================

import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Compass,
  ArrowRight,
  Phone,
  ClipboardCheck,
  Users,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import type { IndustrialParkData } from "@/lib/industrialParks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  serializeJsonLd,
} from "@/lib/schema";
import {
  KA_NEUTRAL_QUOTE_CATEGORIES,
  canPublishKaWageNumbers,
} from "@/lib/karnataka/publication";
import { KA_WAGES_ZONE_1, KA_WAGES_ZONE_2, KA_WAGES_ZONE_3, KA_CURRENT_PERIOD, KA_WAGE_COURT_NOTE } from "@/lib/ka-wages";
import { buildKaWhatsAppHref } from "@/lib/karnataka/analytics";
import { GLOBAL_WHATSAPP_DIGITS, NATIONAL_PRIMARY_PHONE } from "@/lib/contactPolicy";

const KA_PARK_BRIEFS: Record<string, { focus: string; primaryHref: string; primaryLabel: string; checklist: string[] }> = {
  "peenya-industrial-area": {
    focus: "Machine helpers, skilled operators and shift supervision",
    primaryHref: "/bengaluru/factory-manpower",
    primaryLabel: "Production-line staffing",
    checklist: ["Station-by-station role list", "Shift timing & handover overlap", "Induction & PPE responsibilities"],
  },
  "bidadi-industrial-area": {
    focus: "Auto suppliers, line support, transport and shift cut-offs",
    primaryHref: "/bengaluru/factory-manpower",
    primaryLabel: "Production-line staffing",
    checklist: ["Shift start & bus pickup cut-offs", "Line ramp-up dates", "Attendance & absence cover terms"],
  },
  "devanahalli-aerospace-park": {
    focus: "Technical roles and client onboarding checks",
    primaryHref: "/bengaluru/mep-technicians",
    primaryLabel: "Technician coverage",
    checklist: ["Trade qualifications & approvals", "Non-airside site onboarding steps", "Shift supervisor sign-off"],
  },
  "vasanthanarasapura-industrial-park": {
    focus: "Machine-shop skill matrix and shifts",
    primaryHref: "/bengaluru/factory-manpower",
    primaryLabel: "Production-line staffing",
    checklist: ["Required machine-shop trades", "Daily transport feasibility", "Multi-shift relief structure"],
  },
  "bommasandra-jigani-complex": {
    focus: "Packaging lines and attendance cover",
    primaryHref: "/bengaluru/factory-manpower",
    primaryLabel: "Production-line staffing",
    checklist: ["Packaging line start date", "Protective gear & induction slots", "Backup attendance cover"],
  },
  "narasapura-industrial-area": {
    focus: "Receiving, packing and dispatch hand-offs",
    primaryHref: "/bengaluru/warehouse-manpower",
    primaryLabel: "Warehouse teams by shift",
    checklist: ["Inbound truck schedule", "Packing & dispatch cut-offs", "Equipment & scanner handover"],
  },
  "dharwad-bmic-mega-cluster": {
    focus: "Factory skills, travel and start-date feasibility",
    primaryHref: "/bengaluru/manpower-supply",
    primaryLabel: "General staffing",
    checklist: ["Trade & helper skill mix", "Commute radius & transport", "Phased start-date feasibility"],
  },
  "baikampady-industrial-area": {
    focus: "Loading scope and site-access requirements",
    primaryHref: "/bengaluru/loading-unloading-hamali",
    primaryLabel: "Dock loading crews",
    checklist: ["Cargo type & handling gear", "Site entry permit workflow", "Per-truck vs. monthly basis"],
  },
};

interface KaParkViewProps {
  park: IndustrialParkData;
  otherKaParks: IndustrialParkData[];
}

export default function KaParkView({ park, otherKaParks }: KaParkViewProps) {
  const brief = KA_PARK_BRIEFS[park.slug] || {
    focus: "Industrial manpower, warehouse crews and recurring workplace housekeeping",
    primaryHref: "/bengaluru-manpower-facility-management",
    primaryLabel: "Bengaluru staffing and facilities",
    checklist: ["Exact worksite locality", "Shift pattern & duties", "Target start window"],
  };

  const pageUrl = `${siteConfig.url}/industrial-parks/${park.slug}`;
  const showWages = canPublishKaWageNumbers();
  const waHref = buildKaWhatsAppHref({
    recipientDigits: GLOBAL_WHATSAPP_DIGITS,
    serviceLabel: brief.primaryLabel,
    localityLabel: park.name,
  });

  const safeFaqs = [
    {
      question: `What staffing and facility roles can businesses scope at ${park.name}?`,
      answer: `Focus areas at ${park.name} include ${brief.focus.toLowerCase()}. Share the shift hours, roles and exact site locality to receive an itemised, non-binding estimate.`,
    },
    {
      question: `How are statutory wages handled for ${park.name}, Karnataka?`,
      answer: showWages
        ? `${park.statutoryCompliance.minimumWageZone}. ${KA_WAGE_COURT_NOTE}`
        : `ACS scopes ${park.name} quotes using itemised role, shift and applicable statutory components confirmed for your exact Karnataka site zone at quotation time, keeping worker pay separate from the management fee.`,
    },
    {
      question: `What details speed up a quote for ${park.name}?`,
      answer: `Share the site unit/block, shift timings, role counts (or “help me estimate”), handling equipment or housekeeping area, and intended start or supplier-review date.`,
    },
  ];

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Karnataka", url: `${siteConfig.url}/location/state/karnataka` },
    { name: park.name, url: pageUrl },
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Industrial Manpower & Facility Services — ${park.name}`,
    serviceType: brief.focus,
    provider: { "@id": siteConfig.entityId },
    areaServed: { "@type": "Place", name: `${park.name}, ${park.district}, Karnataka` },
    url: pageUrl,
  };

  const faqSchema = buildFaqSchema(safeFaqs);

  return (
    <article className="min-h-screen bg-[#fafbfc] text-slate-800 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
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
      <section className="relative overflow-hidden bg-[#071429] text-white pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-slate-800">
        <div className="container-acs relative z-10 max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
              <li>
                <Link href="/" className="hover:text-sky transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/location/state/karnataka" className="hover:text-sky transition-colors">
                  Karnataka
                </Link>
              </li>
              <li>/</li>
              <li className="text-sky font-medium truncate max-w-xs">{park.name}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-sky/15 text-sky-light text-xs font-semibold tracking-wide uppercase border border-sky/30">
              <Building2 className="w-3.5 h-3.5 text-sky" />
              {park.parkDeveloper}
            </span>
            <span className="px-3 py-1 rounded bg-amber-400/20 text-amber-300 text-xs font-semibold">
              Karnataka Industrial Site Scope
            </span>
            <span className="px-3 py-1 rounded bg-white/10 text-slate-300 text-xs font-medium">
              {park.district}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-5 leading-[1.15] max-w-4xl">
            {park.name} — {brief.focus}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8 font-light">
            Scope industrial staffing, warehouse support, recurring housekeeping, or planned MEP
            technicians for sites inside {park.name} ({park.location}). Share your shift pattern
            and start window for an itemised proposal aligned to Karnataka requirements.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <Link
              href={`${brief.primaryHref}#instant-quote`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-sky hover:bg-sky-dark text-white font-medium text-sm transition-colors"
            >
              <span>Request a Scope Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors"
            >
              <span>WhatsApp Karnataka Desk</span>
            </a>
            <Link
              href={brief.primaryHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium text-sm transition-colors border border-white/15"
            >
              <span>{brief.primaryLabel}</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="container-acs max-w-6xl mx-auto pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Local Scope Priorities */}
            <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-5 h-5 text-sky-dark" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Local Scope Checklist — {park.name}
                </h2>
              </div>
              <p className="text-sm text-slate-600 mb-5 leading-relaxed">
                Priority focus: <strong className="text-slate-900">{brief.focus}</strong>. Prepare
                these details before your supplier review so every quote compares the same shifts
                and exclusions.
              </p>
              <div className="grid sm:grid-cols-3 gap-3">
                {brief.checklist.map((item) => (
                  <div
                    key={item}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-sm text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Proximities (park-specific from KARNATAKA_INDUSTRIAL_PARKS) */}
            <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <Compass className="w-5 h-5 text-sky-dark" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Transit &amp; Corridor Connectivity
                </h2>
              </div>
              <div className="space-y-3">
                {park.proximities.map((prox, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm"
                  >
                    <div>
                      <span className="font-bold text-slate-900 block">{prox.destination}</span>
                      <span className="text-slate-600 text-xs">{prox.significance}</span>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <span className="font-bold text-sky-dark font-mono block">{prox.distance}</span>
                      <span className="text-[11px] text-slate-500">~ {prox.travelTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Publication-Gated Karnataka Statutory Guidance */}
            <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <ClipboardCheck className="w-5 h-5 text-sky-dark" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Itemised Quote Structure &amp; Karnataka Statutory Guidance
                </h2>
              </div>

              {showWages ? (
                <div className="text-xs sm:text-sm text-slate-700 space-y-3">
                  <p>{KA_WAGE_COURT_NOTE}</p>
                  <p className="text-slate-500">
                    Reference ({KA_CURRENT_PERIOD}): Zone 1 ₹{KA_WAGES_ZONE_1.unskilled.monthly.toLocaleString("en-IN")} | Zone 2 ₹{KA_WAGES_ZONE_2.unskilled.monthly.toLocaleString("en-IN")} | Zone 3 ₹{KA_WAGES_ZONE_3.unskilled.monthly.toLocaleString("en-IN")} (Unskilled base).
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                    Because Karnataka&apos;s published wage notifications are subject to active
                    review, live statutory amounts are confirmed per site zone inside your written
                    proposal. Compare vendors using the same nine line items below.
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                      <thead className="bg-slate-100 text-slate-800 uppercase text-[11px] tracking-wide">
                        <tr>
                          <th className="py-2.5 px-4">Quote Line Item</th>
                          <th className="py-2.5 px-4">What to Confirm</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {KA_NEUTRAL_QUOTE_CATEGORIES.map((row) => (
                          <tr key={row.component}>
                            <td className="py-2.5 px-4 font-semibold text-slate-900">{row.component}</td>
                            <td className="py-2.5 px-4 text-slate-600">{row.whatToCheck}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>

            {/* FAQs (visible text matches FAQPage JSON-LD 1-to-1) */}
            <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
                Buyer Questions — {park.name}
              </h2>
              <div className="space-y-3">
                {safeFaqs.map((faq) => (
                  <div key={faq.question} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 className="font-semibold text-slate-900 text-sm mb-1.5">{faq.question}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-2xl sticky top-24 shadow-lg border border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-sky block mb-2">
                Karnataka Desk
              </span>
              <h3 className="text-lg font-bold text-white mb-3">
                Plan Staffing at {park.name}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-5">
                Share the worksite unit, roles, shift hours and intended start date. Confirm
                supervisor coverage and induction needs before onboarding.
              </p>
              <a
                href={`tel:${NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2 text-sm text-sky-300 font-semibold hover:text-white mb-5"
              >
                <Phone className="w-4 h-4" />
                <span>{NATIONAL_PRIMARY_PHONE}</span>
              </a>
              <Link
                href={`${brief.primaryHref}#instant-quote`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky hover:bg-sky-dark text-white font-medium text-xs transition-colors mb-2.5"
              >
                <span>Request Itemised Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bengaluru-manpower-facility-management"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 text-xs font-medium transition-colors"
              >
                <span>Bengaluru staffing and facilities</span>
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Other Karnataka Industrial Parks
              </h4>
              <div className="space-y-2 text-xs">
                {otherKaParks.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/industrial-parks/${p.slug}`}
                    className="block p-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                  >
                    <span className="font-semibold text-slate-900 block">{p.name}</span>
                    <span className="text-[11px] text-slate-500">{p.district}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
