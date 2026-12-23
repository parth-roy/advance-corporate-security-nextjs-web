import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { SOUTH_INDIA_JOBS } from "@/lib/data/south-india-jobs";
import { buildBreadcrumbSchema, serializeJsonLd } from "@/lib/schema";
import { WorkerWhatsAppButton } from "@/components/jobs/JobWhatsAppApplyBar";

export const metadata: Metadata = {
  title: { absolute: "Urgent Factory, Packing & Warehouse Jobs (South India) | ACS" },
  description:
    "Direct company payroll jobs in Sri City, Bengaluru, Chennai & Hyderabad. Female packing, loader/unloader, factory helper & ITI electrician/HVAC openings. Zero joining fee, PF/ESIC.",
  keywords: [
    "Sri City female packing jobs",
    "Bengaluru Chandapura loader unloader job",
    "Chennai Oragadam factory helper job",
    "Hyderabad pharma housekeeping job",
    "ITI electrician HVAC technician job South India",
    "free direct factory jobs ACS",
  ],
  alternates: { canonical: `${siteConfig.url}/jobs` },
  openGraph: {
    title: "Active South India Factory, Packing & Technical Jobs | ACS",
    description:
      "Zero Joining Fee • Direct Company Payroll • PF & ESIC Provided. Apply in 1 click on WhatsApp (+91 93314 88999).",
    url: `${siteConfig.url}/jobs`,
  },
};

export default function JobsHubPage() {
  const pageUrl = `${siteConfig.url}/jobs`;
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Jobs", url: pageUrl },
  ];

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ACS Active Direct Payroll Jobs — South India",
    itemListElement: SOUTH_INDIA_JOBS.map((job, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${siteConfig.url}${job.path}`,
      name: `${job.roleName} — ${job.cityLabel}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(listSchema) }}
      />

      <section className="bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white py-12 md:py-16">
        <div className="container-acs">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex items-center gap-2 text-xs text-gray-300">
              <li><Link href="/" className="hover:text-gold">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-gold font-semibold" aria-current="page">Jobs</li>
            </ol>
          </nav>
          <span className="inline-block px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wider mb-3">
            Direct Payroll Hiring • December 2026
          </span>
          <h1 className="font-roboto font-black text-white text-3xl sm:text-4xl lg:text-5xl leading-tight mb-3">
            Urgent Factory, Warehouse &amp; Technical <span className="text-sky">Jobs in South India</span>
          </h1>
          <p className="text-gray-200 text-sm sm:text-base max-w-2xl leading-relaxed mb-5">
            Fast mobile-friendly hiring across Sri City, Bengaluru, Chennai, and Hyderabad. No long form or resume upload needed—tap WhatsApp and share your Name, Age &amp; Aadhaar status.
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-bold">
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
        </div>
      </section>

      <section className="section-py bg-slate-50">
        <div className="container-acs space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SOUTH_INDIA_JOBS.map((job) => (
              <div
                key={job.slug}
                className="rounded-2xl bg-white border border-slate-200 hover:border-sky-400 p-5 shadow-xs flex flex-col justify-between gap-4 transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                      {job.badge}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{job.stateLabel}</span>
                  </div>
                  <h2 className="font-roboto font-black text-navy text-lg leading-snug">
                    <Link href={job.path} className="hover:text-sky-700">
                      {job.roleName}
                    </Link>
                  </h2>
                  <p className="text-xs font-semibold text-slate-600">
                    📍 {job.cityLabel}
                  </p>
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm font-black text-emerald-800">
                    {job.salaryDisplay}
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>Eligibility:</strong> {job.eligibilityText}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.multilingualBlocks.map((m) => (
                      <span
                        key={m.langLabel}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-100"
                      >
                        {m.langLabel.split(" ")[0]}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-100">
                  <Link
                    href={job.path}
                    className="block w-full text-center rounded-xl bg-navy hover:bg-navy-dark text-white font-bold text-xs py-2.5 transition-colors"
                  >
                    View Job Details &amp; Regional Language →
                  </Link>
                  <WorkerWhatsAppButton
                    roleName={job.roleName}
                    cityLabel={job.cityLabel}
                    phone={siteConfig.karnatakaPhone}
                    source="jobs_hub_card_wa"
                    label="1-Click WhatsApp Apply"
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 transition-colors"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
            <p className="text-slate-700">
              Looking for Pan-India vacancies, job application forms, or ex-servicemen security roles?
            </p>
            <Link href="/careers" className="font-bold text-sky-800 hover:underline shrink-0">
              Visit Full Careers Portal →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
