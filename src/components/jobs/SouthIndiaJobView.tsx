import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbSchema, serializeJsonLd } from "@/lib/schema";
import type { SouthIndiaJobData } from "@/lib/data/south-india-jobs";
import JobWhatsAppApplyBar, { WorkerWhatsAppButton } from "./JobWhatsAppApplyBar";

export default function SouthIndiaJobView({ job }: { job: SouthIndiaJobData }) {
  const pageUrl = `${siteConfig.url}${job.path}`;
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Jobs", url: `${siteConfig.url}/jobs` },
    { name: `${job.roleName} (${job.cityLabel})`, url: pageUrl },
  ];

  const jobPostingSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: `${job.roleName} — ${job.cityLabel}`,
    description: `${job.metaDescription}\n\nResponsibilities:\n- ${job.responsibilities.join("\n- ")}\n\nEligibility: ${job.eligibilityText}\nZero Joining Fee • Direct Company Payroll • PF & ESIC Provided.`,
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    employmentType: job.employmentType,
    directApply: true,
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
      logo: `${siteConfig.url}/images/acs-official-logo.avif`,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: job.streetAddress,
        addressLocality: job.addressLocality,
        addressRegion: job.addressRegion,
        postalCode: job.postalCode,
        addressCountry: "IN",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value:
        job.salaryMax > job.salaryMin
          ? {
              "@type": "QuantitativeValue",
              minValue: job.salaryMin,
              maxValue: job.salaryMax,
              unitText: "MONTH",
            }
          : {
              "@type": "QuantitativeValue",
              value: job.salaryMin,
              unitText: "MONTH",
            },
    },
    applicantLocationRequirements: {
      "@type": "Country",
      name: "IN",
    },
    ...(job.slug === "sri-city-female-packing-worker"
      ? { totalJobOpenings: 100 }
      : job.slug === "bengaluru-loader-unloader-warehouse"
      ? { totalJobOpenings: 28 }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jobPostingSchema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-10 md:py-14">
        <div className="container-acs">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-gray-300">
              {breadcrumbs.map((b, i) => (
                <li key={b.url} className="flex items-center gap-2">
                  {i < breadcrumbs.length - 1 ? (
                    <>
                      <Link href={b.url} className="hover:text-gold">
                        {b.name}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  ) : (
                    <span className="text-gold font-semibold" aria-current="page">
                      {b.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <span className="inline-block px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wider mb-3">
            {job.badge}
          </span>
          <h1 className="font-roboto font-black text-white text-2xl sm:text-4xl leading-tight mb-2">
            {job.roleName} — <span className="text-sky">{job.cityLabel}</span>
          </h1>
          <p className="text-emerald-300 font-black text-lg sm:text-2xl mb-4">
            {job.salaryDisplay}
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-2 mb-6 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200">
              ✓ Zero Joining Fee
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200">
              ✓ Direct Company Payroll
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200">
              ✓ PF &amp; ESIC Provided
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <WorkerWhatsAppButton
              roleName={job.roleName}
              cityLabel={job.cityLabel}
              phone={siteConfig.karnatakaPhone}
              source="job_hero_wa"
              label="1-Click WhatsApp Apply (No Resume Needed)"
            />
            <a
              href={`tel:${siteConfig.karnatakaPhone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm px-5 py-3 transition-colors"
            >
              📞 Call HR: {siteConfig.karnatakaPhone}
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-py bg-slate-50 pb-24 sm:pb-14">
        <div className="container-acs max-w-5xl space-y-8">
          {/* Quick Info Grid */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-4">
              <div className="text-[11px] font-bold uppercase text-slate-500">Location</div>
              <div className="text-sm font-bold text-navy mt-1">{job.streetAddress}</div>
              <div className="text-xs text-slate-600">
                {job.addressLocality}, {job.addressRegion} — {job.postalCode}
              </div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4">
              <div className="text-[11px] font-bold uppercase text-slate-500">Shift &amp; Schedule</div>
              <div className="text-sm font-bold text-navy mt-1">{job.shiftText}</div>
              <div className="text-xs text-slate-600">{job.vacancyText}</div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4">
              <div className="text-[11px] font-bold uppercase text-slate-500">Eligibility</div>
              <div className="text-sm font-bold text-navy mt-1">{job.eligibilityText}</div>
              <div className="text-xs text-emerald-700 font-semibold mt-0.5">Direct ACS Payroll</div>
            </div>
          </div>

          {/* Poster + Highlights */}
          <div className="grid md:grid-cols-12 gap-6 items-start">
            {job.posterImage && (
              <div className="md:col-span-5 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={job.posterImage}
                    alt={`${job.roleName} in ${job.cityLabel} — ACS Official Hiring Poster`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
              </div>
            )}
            <div className={`${job.posterImage ? "md:col-span-7" : "md:col-span-12"} space-y-5`}>
              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                <h2 className="font-roboto font-black text-navy text-lg">
                  Why Apply Directly With ACS?
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold shrink-0">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                <h2 className="font-roboto font-black text-navy text-lg">
                  Work Responsibilities
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <span className="text-sky-600 font-bold shrink-0">•</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 space-y-2.5">
                <h2 className="font-roboto font-black text-navy text-base">
                  Documents to Carry for Joining
                </h2>
                <ul className="space-y-1.5 text-sm text-slate-800">
                  {job.documentsRequired.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="text-emerald-700 font-bold">✓</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-600 pt-1">
                  <strong>Best for candidates near:</strong> {job.catchmentAreas.join(" • ")}
                </p>
              </div>
            </div>
          </div>

          {/* Native-Script Multilingual Summary Blocks */}
          <div className="space-y-4">
            <h2 className="font-roboto font-black text-navy text-xl sm:text-2xl">
              Job Summary in Your Language
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {job.multilingualBlocks.map((block) => (
                <div
                  key={block.langLabel}
                  lang={block.scriptCode}
                  className="rounded-2xl bg-white border border-sky-200 p-5 shadow-2xs space-y-2"
                >
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900">
                    {block.langLabel}
                  </span>
                  <h3 className="font-bold text-navy text-base leading-snug">
                    {block.heading}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {block.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Actions & Clear B2B Separation */}
          <div className="rounded-2xl bg-navy text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-roboto font-black text-lg text-white">
                Ready for Quick Joining?
              </h3>
              <p className="text-xs sm:text-sm text-sky-200">
                No resume upload needed. Tap WhatsApp and send your Name, Age &amp; Aadhaar status.
              </p>
            </div>
            <WorkerWhatsAppButton
              roleName={job.roleName}
              cityLabel={job.cityLabel}
              phone={siteConfig.karnatakaPhone}
              source="job_footer_wa"
              label="Apply on WhatsApp →"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-2 border-t border-slate-200">
            <Link href="/jobs" className="font-bold text-sky-800 hover:underline">
              ← View All Active Jobs
            </Link>
            <Link href={job.relatedB2BLink.href} className="font-semibold text-slate-600 hover:text-navy">
              {job.relatedB2BLink.label} →
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Bottom Bar */}
      <JobWhatsAppApplyBar
        roleName={job.roleName}
        cityLabel={job.cityLabel}
        phone={siteConfig.karnatakaPhone}
      />
    </>
  );
}
