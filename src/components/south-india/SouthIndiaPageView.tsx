import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
  serializeJsonLd,
} from "@/lib/schema";
import type { SouthIndiaPageData } from "@/lib/data/south-india-hubs";
import RateCardLeadMagnet from "./RateCardLeadMagnet";
import SouthIndiaQuoteForm from "./SouthIndiaQuoteForm";

interface SouthIndiaPageViewProps {
  page: SouthIndiaPageData;
}

export default function SouthIndiaPageView({ page }: SouthIndiaPageViewProps) {
  const pageUrl = `${siteConfig.url}${page.path}`;
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    ...(page.parentHub
      ? [{ name: page.parentHub.label, url: `${siteConfig.url}${page.parentHub.path}` }]
      : []),
    { name: page.breadcrumbLabel, url: pageUrl },
  ];

  const faqSchema = buildFaqSchema(page.faqs);

  const isBengaluru = page.region === "karnataka";
  const localBusinessSchema = isBengaluru
    ? {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "EmploymentAgency"],
        "@id": `${siteConfig.url}/#localbusiness-bengaluru`,
        name: `${siteConfig.name} — Bengaluru Regional Office`,
        url: pageUrl,
        telephone: siteConfig.karnatakaPhone,
        email: siteConfig.email,
        image: `${siteConfig.url}/images/acs-official-logo.avif`,
        priceRange: "₹₹",
        address: siteConfig.bengaluruAddress,
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.bengaluruGeo.lat,
          longitude: siteConfig.bengaluruGeo.lng,
        },
        hasMap: siteConfig.gbp.karnataka,
        sameAs: [siteConfig.gbp.karnataka],
        areaServed: page.corridors.map((c) => ({ "@type": "Place", name: c })),
      }
    : null;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: page.serviceType,
    provider: isBengaluru
      ? { "@id": `${siteConfig.url}/#localbusiness-bengaluru` }
      : { "@id": siteConfig.entityId },
    areaServed: page.corridors.map((c) => ({ "@type": "Place", name: c })),
    description: page.metaDescription,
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
              title: page.metaTitle,
              description: page.metaDescription,
              url: pageUrl,
            })
          ),
        }}
      />
      {localBusinessSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }}
        />
      )}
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
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-gold transition-colors">
                        {crumb.name}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  ) : (
                    <span className="text-gold font-semibold" aria-current="page">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold mb-3">
            {page.eyebrow}
          </span>
          <h1 className="font-roboto font-black text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-4 max-w-4xl">
            {page.h1}
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-3xl leading-relaxed mb-6">
            {page.heroSubtitle}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${siteConfig.karnatakaPhone.replace(/[^+\d]/g, "")}`}
              className="btn-primary text-xs sm:text-sm px-5 py-2.5"
            >
              Call South Desk: {siteConfig.karnatakaPhone}
            </a>
            <a
              href="#rate-card"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy-dark font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              Download 2026 Rate Card (PDF)
            </a>
            {isBengaluru && (
              <a
                href={siteConfig.gbp.karnataka}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
              >
                Verified Bengaluru GBP →
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Sector-Matched Brochure Client Strip */}
      <section className="py-5 bg-slate-50 border-b border-slate-200">
        <div className="container-acs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 shrink-0">
              Trusted Since 2000 By Sector Peers:
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {page.clientLogos.map((client) => (
                <div
                  key={client.name}
                  className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5 shadow-2xs"
                >
                  {client.logo ? (
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={28}
                      height={28}
                      className="h-6 w-6 object-contain"
                    />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-navy shrink-0" />
                  )}
                  <span className="text-xs font-bold text-navy whitespace-nowrap">{client.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Quote Sidebar */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 space-y-10">
              {/* Target Corridors */}
              <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-5">
                <h2 className="font-roboto font-bold text-navy text-sm uppercase tracking-wider mb-3">
                  Industrial Parks, SEZs &amp; Corridors Covered
                </h2>
                <div className="flex flex-wrap gap-2">
                  {page.corridors.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 rounded-full bg-white border border-sky-200 text-xs font-semibold text-navy"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Long-form Grounded B2B Sections */}
              {page.sections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h2 className="font-roboto font-black text-navy text-2xl leading-snug">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-slate-700 text-sm sm:text-[15px] leading-relaxed">
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="grid sm:grid-cols-2 gap-2.5 pt-2">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700"
                        >
                          <span className="text-emerald-600 font-bold shrink-0">✓</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Child Clusters (on Hub Pages) */}
              {page.clusterLinks && page.clusterLinks.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-roboto font-black text-navy text-2xl">
                    Specialized Service Clusters in {page.hubDisplayName}
                  </h2>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {page.clusterLinks.map((cluster) => (
                      <Link
                        key={cluster.href}
                        href={cluster.href}
                        className="group rounded-2xl border border-slate-200 hover:border-sky-400 bg-slate-50/70 hover:bg-white p-4 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <h3 className="font-roboto font-bold text-navy text-sm mb-1.5 group-hover:text-sky-700">
                            {cluster.title}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">{cluster.desc}</p>
                        </div>
                        <span className="mt-3 text-xs font-bold text-sky-700">
                          Explore Details →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* 2026 Compliance & Wage Table */}
              <div className="space-y-3">
                <h2 className="font-roboto font-black text-navy text-2xl">
                  {page.wageTable.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">{page.wageTable.note}</p>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-navy text-white">
                      <tr>
                        {page.wageTable.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {page.wageTable.rows.map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 1 ? "bg-slate-50/60" : "bg-white"}>
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-4 py-3 ${ci === 0 ? "font-semibold text-navy" : "text-slate-700"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-4">
                <h2 className="font-roboto font-black text-navy text-2xl">
                  Procurement &amp; Operations FAQs
                </h2>
                <div className="space-y-3">
                  {page.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                      <h3 className="font-roboto font-bold text-navy text-sm sm:text-base mb-1.5">
                        {faq.question}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cross-Links */}
              {page.relatedLinks && page.relatedLinks.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-roboto font-bold text-navy text-sm uppercase tracking-wider mb-3">
                    Related Regional Resources
                  </h3>
                  <div className="flex flex-wrap gap-2.5 text-xs font-bold">
                    {page.relatedLinks.map((rl) => (
                      <Link
                        key={rl.href}
                        href={rl.href}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-sky-400 text-navy transition-colors"
                      >
                        {rl.label} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-5">
              <SouthIndiaQuoteForm
                hubName={page.hubDisplayName}
                defaultService={page.defaultService}
                phone={siteConfig.karnatakaPhone}
              />

              {isBengaluru && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs text-slate-700">
                  <p className="font-black text-navy uppercase tracking-wider text-[10px]">
                    Karnataka Regional Office
                  </p>
                  <p className="leading-relaxed">
                    {siteConfig.bengaluruAddress.streetAddress}, {siteConfig.bengaluruAddress.addressLocality} — {siteConfig.bengaluruAddress.postalCode}
                  </p>
                  <a
                    href={siteConfig.gbp.karnataka}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-bold text-emerald-700 hover:underline pt-1"
                  >
                    Verified Google Business Profile →
                  </a>
                </div>
              )}
            </aside>
          </div>

          {/* Gated Rate Card Lead Magnet */}
          <div className="mt-14">
            <RateCardLeadMagnet
              regionLabel={page.rateCard.regionLabel}
              pdfUrl={page.rateCard.pdfUrl}
              pdfFileName={page.rateCard.pdfFileName}
              hubName={page.hubDisplayName}
              phone={siteConfig.karnatakaPhone}
            />
          </div>
        </div>
      </section>
    </>
  );
}
