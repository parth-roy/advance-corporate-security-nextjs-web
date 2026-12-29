import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Award, MapPin, ShieldCheck } from "lucide-react";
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
  skipDefaultGraph?: boolean;
}

export default function SouthIndiaPageView({ page, skipDefaultGraph = false }: SouthIndiaPageViewProps) {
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

  const primaryCorridor = page.corridors.slice(0, 3).join(", ");
  const operationalMetrics = [
    {
      label: "Mobilization SLA",
      value: "24–48 Hours",
    },
    {
      label: "Statutory Shield",
      value: "EPF 13% • ESIC / WC",
    },
    {
      label: "Batch Scale",
      value: "5 to 500+ Staff",
    },
    {
      label: "South Desk",
      value: siteConfig.karnatakaPhone,
    },
  ];

  const trustBullets = [
    `100% OSH Code, EPF (13%), ESIC (3.25% / WC) & ${page.rateCard.regionLabel} Minimum Wage compliance with monthly ECR proof`,
    `Local field supervisors & standby reliever bench covering ${primaryCorridor}`,
    "Direct employer-of-record payroll — zero agency fee or deposit charged to workers",
  ];

  return (
    <div className="pb-16">
      {!skipDefaultGraph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
        />
      )}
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
      {!skipDefaultGraph && localBusinessSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }}
        />
      )}
      {!skipDefaultGraph && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      )}

      {/* ── SECTION 1: Above-the-Fold Hero + Instant 4-Field Lead Form (ITI pSEO Clone) ── */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-10 md:py-14 relative overflow-hidden">
        <div className="container-acs relative z-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.url} className="hover:text-sky-300 transition">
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

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-sky text-xs font-bold">
                  {page.rateCard.regionLabel} • Direct B2B Staffing
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 border border-white/15 text-emerald-300">
                  {page.eyebrow}
                </span>
              </div>

              <h1 className="text-white font-roboto font-black text-3xl sm:text-4xl lg:text-5xl leading-tight">
                {page.h1}
              </h1>

              {/* 3-Bullet Trust Strip */}
              <ul className="space-y-2 pt-1">
                {trustBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-sm sm:text-base text-sky-100 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* 4 Operational Metric Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {operationalMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-sky-200 mb-0.5">
                      {m.label}
                    </div>
                    <div className="text-xs font-bold text-white leading-snug">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Instant 4-Field Quote Form Right Above the Fold */}
            <div className="lg:col-span-5" id="instant-quote">
              <SouthIndiaQuoteForm
                hubName={page.hubDisplayName}
                defaultService={page.defaultService}
                corridorLabel={primaryCorridor}
                phone={siteConfig.karnatakaPhone}
                rateCardPdfUrl={page.rateCard.pdfUrl}
                rateCardPdfName={page.rateCard.pdfFileName}
                rateCardRegionLabel={page.rateCard.regionLabel}
                variant="hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: Direct Procurement Summary / AI-Overview Block ── */}
      <section className="py-6 bg-sky-50/80 border-b border-sky-200/80">
        <div className="container-acs">
          <div className="bg-white rounded-2xl border border-sky-200 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center gap-4">
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-white text-xs font-bold">
                <Award className="w-3.5 h-3.5 text-gold" /> Procurement Summary
              </span>
            </div>
            <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
              {page.heroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: Sector-Matched Brochure Client Strip ── */}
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

      {/* ── SECTION 4: Main Content & Compliance Matrix ── */}
      <section className="section-py bg-white">
        <div className="container-acs space-y-12">
          {/* Multi-Area Industrial Park Deployment Cards */}
          <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-sky-700" />
              <h2 className="font-roboto font-black text-navy text-lg sm:text-xl">
                Industrial Parks, SEZs &amp; Corridors Covered
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {page.corridors.map((c) => (
                <span
                  key={c}
                  className="px-3 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-semibold text-navy shadow-2xs"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <article className="lg:col-span-8 space-y-10">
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
                          Instant Quote Page →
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
            </article>

            {/* Right Sticky Verification & Cross-Link Column */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2 font-black text-emerald-800 text-sm">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Direct Compliance Guarantee</span>
                </div>
                <p className="leading-relaxed">
                  Every monthly billing pack includes UAN-linked EPF ECR challans, TRRN proof, ESIC / WC receipts, and bank salary transfers.
                </p>
                <a
                  href="#instant-quote"
                  className="inline-flex items-center gap-1 font-bold text-navy hover:text-sky-700 pt-1"
                >
                  Jump to Instant Quote Form ↑
                </a>
              </div>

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

              {page.relatedLinks && page.relatedLinks.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-roboto font-bold text-navy text-xs uppercase tracking-wider mb-3">
                    Related Regional Resources
                  </h3>
                  <div className="flex flex-col gap-2 text-xs font-bold">
                    {page.relatedLinks.map((rl) => (
                      <Link
                        key={rl.href}
                        href={rl.href}
                        className="px-3 py-2 rounded-lg bg-white border border-slate-200 hover:border-sky-400 text-navy transition-colors"
                      >
                        {rl.label} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* Gated Rate Card Lead Magnet */}
          <RateCardLeadMagnet
            regionLabel={page.rateCard.regionLabel}
            pdfUrl={page.rateCard.pdfUrl}
            pdfFileName={page.rateCard.pdfFileName}
            hubName={page.hubDisplayName}
            phone={siteConfig.karnatakaPhone}
          />

          {/* Separate Candidate Utility Link (Kept Strictly Below B2B Funnels) */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              This page is for B2B employers, plant heads &amp; procurement teams.
            </span>
            <Link href="/jobs" className="font-semibold text-slate-700 hover:text-navy underline">
              Job seeker? View direct-payroll openings at /jobs →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
