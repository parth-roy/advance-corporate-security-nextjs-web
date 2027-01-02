// src/components/karnataka/KaIndustryMatrixView.tsx
// ============================================================
// ACS — Karnataka-Only Service × City × Industry Renderer (KA-03)
// Replaces West Bengal HeroIntentSection / LocalRiskProfile /
// DeploymentSLASection / InteractiveComplianceWidget / HyperLocalFAQ /
// StatutoryComplianceEngine strictly when `city.stateSlug === "karnataka"`.
//
// Zero WB wages, Zone A/B, unconditional Zone 1 amounts, or blocked guarding claims.
// ============================================================

import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbSchema, buildFaqSchema, serializeJsonLd } from "@/lib/schema";
import {
  KA_NEUTRAL_QUOTE_CATEGORIES,
  canPublishKaWageNumbers,
} from "@/lib/karnataka/publication";
import { GLOBAL_WHATSAPP_DIGITS, NATIONAL_PRIMARY_PHONE } from "@/lib/contactPolicy";
import { buildKaWhatsAppHref } from "@/lib/karnataka/analytics";
import { isKaBlockedGuardService } from "@/lib/karnataka/scope";

export interface KaIndustryMatrixViewProps {
  serviceSlug: string;
  serviceName: string;
  citySlug: string;
  cityName: string;
  districtName: string;
  industrySlug: string;
  industryName: string;
  nearbyHubs: string[];
  labourOffice: string;
}

function getServiceLinkTarget(serviceSlug: string): { href: string; label: string } {
  if (serviceSlug === "warehouse-manpower-supply") {
    return { href: "/bengaluru/warehouse-manpower", label: "Warehouse teams by shift" };
  }
  if (serviceSlug === "loading-unloading-hamali" || serviceSlug === "loading-unloading-labour") {
    return { href: "/bengaluru/loading-unloading-hamali", label: "Dock loading crews" };
  }
  if (serviceSlug === "industrial-factory-workers") {
    return { href: "/bengaluru/factory-manpower", label: "Production-line staffing" };
  }
  if (serviceSlug === "housekeeping" || serviceSlug === "janitorial") {
    return { href: "/bengaluru/housekeeping-services", label: "Recurring workplace cleaning" };
  }
  if (
    serviceSlug === "mep-maintenance" ||
    serviceSlug === "industrial-electrician-contractors" ||
    serviceSlug === "hvac-ac-maintenance-staffing"
  ) {
    return { href: "/bengaluru/mep-technicians", label: "Technician coverage" };
  }
  return {
    href: "/bengaluru-manpower-facility-management",
    label: "Bengaluru staffing and facilities",
  };
}

export default function KaIndustryMatrixView({
  serviceSlug,
  serviceName,
  citySlug,
  cityName,
  districtName,
  industrySlug,
  industryName,
  nearbyHubs,
  labourOffice,
}: KaIndustryMatrixViewProps) {
  const blocked = isKaBlockedGuardService(serviceSlug);
  const pageUrl = `${siteConfig.url}/services/${serviceSlug}/${citySlug}/${industrySlug}`;
  const target = getServiceLinkTarget(serviceSlug);
  const displayService = blocked ? "Industrial staffing and facility support" : serviceName;
  const showWages = canPublishKaWageNumbers();
  const waHref = buildKaWhatsAppHref({
    recipientDigits: GLOBAL_WHATSAPP_DIGITS,
    serviceLabel: displayService,
    localityLabel: cityName,
  });

  const scopeQuestions = [
    `Exact worksite locality in ${cityName} (${districtName} district) and entry gate timing`,
    `Daily ${industryName.toLowerCase()} tasks, station mix and handover between shifts`,
    `Equipment, uniforms, PPE, consumables or transport supplied by the buyer vs. ACS`,
    `Induction, safety authorisation and site supervisor sign-off requirements`,
  ];

  const faqs = [
    {
      question: `How does ACS scope ${displayService.toLowerCase()} for ${industryName.toLowerCase()} sites in ${cityName}?`,
      answer: `Share the site locality, daily work hours, task list and intended start window. We separate routine shift roles from peak cover, equipment and supervision so your team can review an itemised scope before deciding.`,
    },
    {
      question: `Are Karnataka statutory wage rates listed on this page?`,
      answer: showWages
        ? `Applicable Karnataka statutory slabs are confirmed against your exact ${cityName} site zone before invoicing, with worker pay shown separately from the service fee.`
        : `Because Karnataka wage notifications remain under review, this page avoids publishing unverified amounts. Your written quote separates base labour, applicable statutory contributions, relief cover, supervision and service fee for ${cityName}.`,
    },
    {
      question: `Can we compare vendors without an exact headcount?`,
      answer: `Yes. Describe daily volume, shift timings or floor area and ask for an estimate alongside the list of included and excluded items.`,
    },
    {
      question: `How are worker applications handled?`,
      answer: `This page is for employers and procurement teams. Job seekers should apply through /jobs or /careers so business enquiries stay separate.`,
    },
  ];

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Karnataka", url: `${siteConfig.url}/location/state/karnataka` },
    { name: cityName, url: `${siteConfig.url}/location/${citySlug}` },
    { name: `${displayService} — ${industryName}`, url: pageUrl },
  ];

  const faqSchema = buildFaqSchema(faqs);

  return (
    <main className="min-h-screen bg-[#fafbfc] text-slate-800 pb-20">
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

      {/* Hero */}
      <section className="bg-[#071429] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="container-acs max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {idx < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-sky transition-colors">
                        {crumb.name}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  ) : (
                    <span className="text-sky font-medium">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1 rounded bg-sky/15 text-sky-light text-xs font-semibold border border-sky/30">
              Karnataka Employer Scope
            </span>
            <span className="px-3 py-1 rounded bg-white/10 text-slate-200 text-xs">
              {cityName} · {districtName}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4 max-w-4xl">
            {displayService} for {industryName} in {cityName}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-7 font-light">
            Tell us what needs to happen on a normal shift at your {cityName}{" "}
            {industryName.toLowerCase()} site. We prepare a role-wise scope separating daily tasks,
            supervision, relief cover and statutory inclusions before you commit.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`${target.href}#instant-quote`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky hover:bg-sky-dark text-white font-medium text-sm transition-colors"
            >
              <span>Request a Site Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors"
            >
              <span>WhatsApp Karnataka Desk</span>
            </a>
            <a
              href={`tel:${NATIONAL_PRIMARY_PHONE.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-medium transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{NATIONAL_PRIMARY_PHONE}</span>
            </a>
            <Link
              href="/jobs"
              className="text-xs text-slate-300 underline underline-offset-2 hover:text-white ml-1"
            >
              I am looking for work
            </Link>
          </div>
        </div>
      </section>

      <div className="container-acs max-w-6xl mx-auto pt-12 space-y-10">
        {/* Scope Questions */}
        <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
          <div className="flex items-center gap-2.5 mb-4">
            <ClipboardList className="w-5 h-5 text-sky-dark" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Shift, Handover &amp; Site-Scope Checklist ({cityName})
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3.5">
            {scopeQuestions.map((q) => (
              <div
                key={q}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{q}</span>
              </div>
            ))}
          </div>
          {nearbyHubs.length > 0 && (
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs text-slate-600">
              <MapPin className="w-4 h-4 text-sky-dark shrink-0" />
              <span className="font-semibold text-slate-800">Nearby Karnataka areas:</span>
              {nearbyHubs.slice(0, 4).map((h) => (
                <span key={h} className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">
                  {h}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Neutral Itemised Comparison Table */}
        <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            What to Compare in a {cityName} Vendor Quote
          </h2>
          <p className="text-sm text-slate-600 mb-5">
            Use the same line items across suppliers so worker pay, supervision, relief cover and
            exclusions stay transparent. Jurisdictional reference: {labourOffice}.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="bg-slate-100 text-slate-800 uppercase text-[11px] tracking-wide">
                <tr>
                  <th className="py-2.5 px-4">Component</th>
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
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link
              href={target.href}
              className="inline-flex items-center gap-1.5 font-semibold text-sky-dark hover:underline"
            >
              <span>{target.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/location/state/karnataka"
              className="inline-flex items-center gap-1.5 font-semibold text-slate-700 hover:underline"
            >
              <span>All Karnataka locations</span>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white p-7 rounded-2xl border border-slate-200/90 shadow-xs">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.question} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="font-semibold text-slate-900 text-sm mb-1.5">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
