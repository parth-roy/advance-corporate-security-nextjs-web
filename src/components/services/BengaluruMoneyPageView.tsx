import Link from "next/link";
import { siteConfig } from "@/lib/config";
import type { BengaluruMoneyPageData } from "@/lib/data/bengaluru-money-pages";
import { buildBreadcrumbSchema, buildFaqSchema, serializeJsonLd } from "@/lib/schema";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import AcsFactSheet from "@/components/common/AcsFactSheet";

export default function BengaluruMoneyPageView({
  page,
}: {
  page: BengaluruMoneyPageData;
}) {
  const pageUrl = `${siteConfig.url}/services/${page.slug}`;
  const kaPhone = siteConfig.karnatakaPhone;
  const kaTel = kaPhone.replace(/[^+\d]/g, "");

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: "Karnataka & Bengaluru", url: `${siteConfig.url}/location/state/karnataka` },
    { name: page.shortName, url: pageUrl },
  ];

  const serviceAndFaqGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        serviceType: page.schemaServiceType,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: `${siteConfig.url}/`,
          telephone: "+91-93314-88999",
        },
        areaServed: page.areaServed,
        description: page.schemaDescription,
        url: pageUrl,
      },
      ...(buildFaqSchema(page.faqs)
        ? [
            {
              "@type": "FAQPage",
              mainEntity: page.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceAndFaqGraph) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />
        <div className="container-acs relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-gray-300">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-gold transition-colors">
                        {crumb.name}
                      </Link>
                      <span className="text-gray-500">/</span>
                    </>
                  ) : (
                    <span className="text-sky-300 font-semibold">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="badge-gold">{page.badgeLabel}</span>
            <span className="badge-sky">ISO 9001:2015 Certified</span>
            <span className="badge-navy border border-white/20">GeM Empanelled (SAC 998525)</span>
            <span className="badge-navy border border-white/20">100% EPF &amp; ESIC</span>
          </div>

          <h1 className="text-white font-roboto font-black text-2xl sm:text-4xl lg:text-5xl leading-tight mb-4 max-w-4xl">
            {page.h1}
          </h1>

          <p className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed mb-7 max-w-4xl">
            {page.introParagraph}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Link
              href={`/quote?city=bengaluru&service=${page.quoteServiceParam}`}
              className="btn-primary text-xs sm:text-sm px-6 py-3 shadow-lg"
            >
              Get a 24-Hour Manpower Quote →
            </Link>
            <a
              href="/downloads/ACS-Company-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white text-navy hover:bg-slate-100 font-bold text-xs sm:text-sm px-5 py-3 shadow-md transition-colors"
            >
              📄 Download Corporate &amp; Compliance Profile (PDF)
            </a>
            <a
              href={`tel:${kaTel}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 transition-colors"
            >
              📞 Bengaluru Desk: {kaPhone}
            </a>
          </div>

          <QuickCallbackStrip
            defaultCity="Bengaluru"
            defaultState="Karnataka"
            defaultService={page.quickCallbackService}
            rateFloorBadge="Direct CLRA Payroll • Monthly EPF ECR + TRRN • HSR Layout Supervision"
            heading="Instant 3-Field Bengaluru Quote Request"
            subheading={`Connect with our HSR Layout Operations Desk (${kaPhone}) for verified rates within 24 hours.`}
            variant="dark"
          />
        </div>
      </section>

      {/* Workforce Categories */}
      <section className="section-py bg-white" aria-labelledby="categories-heading">
        <div className="container-acs">
          <div className="max-w-3xl mb-8">
            <p className="section-label">Scope of Deployment</p>
            <h2 id="categories-heading" className="text-navy font-roboto font-black text-2xl sm:text-3xl">
              {page.categoriesHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {page.categories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 hover:border-sky-300 transition-colors"
              >
                <h3 className="font-roboto font-bold text-navy text-lg mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-4">
                  {cat.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.roles.map((role) => (
                    <span
                      key={role}
                      className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-800"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industrial Corridors */}
      <section className="py-10 bg-sky-50/70 border-y border-sky-100" aria-labelledby="corridors-heading">
        <div className="container-acs">
          <h2 id="corridors-heading" className="text-navy font-roboto font-black text-xl sm:text-2xl mb-2">
            {page.corridorsHeading}
          </h2>
          <p className="text-sm text-slate-700 mb-4">{page.corridorsNote}</p>
          <div className="flex flex-wrap gap-2.5">
            {page.corridors.map((chip) => (
              <Link
                key={chip.label}
                href={chip.href}
                className="px-3.5 py-2 rounded-xl bg-white border border-sky-200 hover:border-navy hover:bg-navy hover:text-white text-navy font-bold text-xs sm:text-sm transition-colors shadow-2xs"
              >
                {chip.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Shield */}
      <section className="section-py bg-white" aria-labelledby="compliance-heading">
        <div className="container-acs">
          <div className="max-w-3xl mb-8">
            <p className="section-label">Principal Employer Protection</p>
            <h2 id="compliance-heading" className="text-navy font-roboto font-black text-2xl sm:text-3xl">
              {page.complianceHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.compliancePoints.map((pt) => (
              <div
                key={pt.title}
                className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-6"
              >
                <h3 className="font-roboto font-bold text-navy text-base mb-2">
                  ✅ {pt.title}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {pt.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/procurement/security-minimum-wages-karnataka"
              className="text-xs sm:text-sm font-bold text-sky-700 hover:text-navy underline"
            >
              View Karnataka Minimum Wages &amp; Compliance Calculator →
            </Link>
            <span className="text-slate-300">|</span>
            <Link
              href="/insights/karnataka-minimum-wages-pf-esic-factory-cost-breakdown-2026"
              className="text-xs sm:text-sm font-bold text-sky-700 hover:text-navy underline"
            >
              Read 2026 Karnataka Factory Manpower Cost &amp; PF/ESIC Breakdown →
            </Link>
          </div>
        </div>
      </section>

      {/* Quotable ACS Fact Sheet */}
      <AcsFactSheet compact focusRegion="karnataka" />

      {/* B2B Procurement FAQs */}
      <section className="section-py bg-white" aria-labelledby="faq-heading">
        <div className="container-acs max-w-4xl">
          <p className="section-label">Procurement FAQs</p>
          <h2 id="faq-heading" className="text-navy font-roboto font-black text-2xl sm:text-3xl mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {page.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <h3 className="font-roboto font-bold text-navy text-base mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
