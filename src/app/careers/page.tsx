import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbSchema, buildWebPageSchema, serializeJsonLd } from "@/lib/schema";
import { SRI_CITY_URGENT_JOBS } from "@/lib/anshJobsSeed";
import CareersForm from "@/components/careers/CareersForm";
import CareersJobList from "@/components/careers/CareersJobList";

export const metadata: Metadata = {
  title: "Urgent Hiring: Sri City Female Packing Workers (100 Posts) & Site Supervisor | ACS",
  description:
    "Direct Factory Hiring by Advance Corporate Security (ACS) at Sri City Industrial Park (Satyavedu / Tada), Tirupati Dist., AP. 100 Urgent Female Packing Worker vacancies (₹13,608 Net + OT ₹63/hr, PF + ESIC, Canteen, Zero Fees) & Site Supervisor / Field Mobilizer (₹15,000 Fixed + ₹200/Joinee + Petrol). Call/WhatsApp +91 93314 88999.",
  keywords: [
    "Sri City urgent hiring 2026",
    "female packing workers job Sri City Tada",
    "Sri City Industrial Park factory jobs",
    "packing jobs Sullurupeta Satyavedu Varadaiahpalem Gummidipoondi",
    "site supervisor field mobilizer Sri City AP",
    "Advance Corporate Security Sri City recruitment",
    "free factory joining jobs Tirupati district",
  ],
  alternates: { canonical: `${siteConfig.url}/careers` },
  openGraph: {
    title: "Urgent Hiring at Sri City Industrial Park (100+ Openings) | ACS",
    description:
      "Female Packing Workers (₹13,608 Net + OT ₹63/hr) & Site Supervisor (₹15,000 Fixed + ₹200/Joinee + Petrol) at Sri City, Tada, Satyavedu & Sullurupeta. 100% Free Joining.",
    url: `${siteConfig.url}/careers`,
    images: [{ url: "/images/careers/sri-city-female-packing-workers.jpg", width: 960, height: 1280 }],
  },
};

const PERKS = [
  {
    icon: "💰",
    title: "100% On-Time Salary",
    desc: "Fixed monthly salary credited directly to your bank account with complete transparency.",
  },
  {
    icon: "🛡️",
    title: "Full Statutory Benefits",
    desc: "100% EPF (Provident Fund), ESIC medical cover, gratuity, statutory bonus & paid leaves.",
  },
  {
    icon: "👔",
    title: "Free Uniform & Gear",
    desc: "High-grade tactical uniforms, boots, belts, badges, lanyards & safety gear provided free.",
  },
  {
    icon: "🏥",
    title: "Accidental Insurance",
    desc: "Group accidental insurance coverage provided from Day 1 of deployment for your family's safety.",
  },
  {
    icon: "🎖️",
    title: "Ex-Servicemen Privilege",
    desc: "Higher starting grade, supervisory tracks, and priority posting for Defence & CAPF veterans.",
  },
  {
    icon: "📈",
    title: "Fast Career Promotion",
    desc: "Dedicated internal promotions from Security Guard to Head Guard, Supervisor, and Area Field Officer.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Profile Registration",
    desc: "Submit your basic details online or send your bio-data directly to our recruitment team via WhatsApp.",
  },
  {
    step: "02",
    title: "Document & Background Verification",
    desc: "Physical verification, police background verification, and identity documentation review.",
  },
  {
    step: "03",
    title: "PSARA Training & Conditioning",
    desc: "Undergo professional fire safety, emergency response, unarmed combat, and hospitality etiquette drills.",
  },
  {
    step: "04",
    title: "Client Site Deployment",
    desc: "Receive uniform, equipment kit, and official deployment letter upon contract onboarding.",
  },
];

export default function CareersPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Careers", url: `${siteConfig.url}/careers` },
  ];

  const webPageSchema = buildWebPageSchema({
    title: "Urgent Hiring at Sri City & Pan-India Careers | Advance Corporate Security",
    description: metadata.description as string,
    url: `${siteConfig.url}/careers`,
  });

  const jobPostingSchemas = SRI_CITY_URGENT_JOBS.map((job) => ({
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: "2026-12-18",
    validThrough: "2027-03-31T23:59:59+05:30",
    employmentType: "FULL_TIME",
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
        streetAddress: "Sri City Industrial Park (Satyavedu / Tada)",
        addressLocality: "Sri City, Tirupati District",
        addressRegion: "Andhra Pradesh",
        postalCode: "517646",
        addressCountry: "IN",
      },
    },
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: {
        "@type": "QuantitativeValue",
        value: job.salaryMin,
        unitText: "MONTH",
      },
    },
    directApply: true,
    totalJobOpenings: job._id.endsWith("201") ? 100 : 5,
    applicantLocationRequirements: {
      "@type": "Country",
      name: "IN",
    },
  }));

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
      {jobPostingSchemas.map((schemaObj, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(schemaObj) }}
        />
      ))}

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-navy via-navy to-navy-light text-white py-12 md:py-16 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="container-acs relative z-10">
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-gray-400" role="list">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li aria-hidden="true"><span>/</span></li>
              <li className="text-gold font-medium" aria-current="page">Careers</li>
            </ol>
          </nav>
          <div className="inline-flex items-center gap-2 badge-gold mb-3">
            <span>🚨</span>
            <span>URGENT DIRECT FACTORY HIRING — SRI CITY, ANDHRA PRADESH</span>
          </div>
          <h1 className="font-roboto font-black text-white text-3xl sm:text-4xl md:text-5xl leading-tight mb-3">
            Urgent Hiring: <span className="text-sky">Sri City Industrial Park</span> &amp; Pan-India Careers
          </h1>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed mb-5">
            Immediate openings at Sri City SEZ (Satyavedu / Tada, Tirupati Dist., AP) for <strong className="text-white">100 Female Packing Workers</strong> (₹13,608/mo Net + OT ₹63/hr) and <strong className="text-white">Site Supervisor &amp; Field Mobilizer</strong> (₹15,000 Fixed + ₹200/Joinee + Petrol). 100% Free Joining, PF &amp; ESIC covered.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+919331488999"
              className="btn-primary text-xs sm:text-sm px-5 py-2.5 shadow-lg"
            >
              📞 Spot Interview Call: +91 93314 88999
            </a>
            <a
              href={`https://wa.me/919331488999?text=${encodeURIComponent("Hello ACS Recruitment Team, I want to apply for Urgent Hiring at Sri City Industrial Park.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-colors"
            >
              💬 WhatsApp Now: +91 93314 88999
            </a>
            <Link
              href="/industrial-parks/sri-city-industrial-park"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors"
            >
              Sri City Industrial Hub Details →
            </Link>
          </div>
        </div>
      </section>

      {/* Official Sri City Urgent Hiring Posters & Catchment Hubs */}
      <section className="py-10 bg-white border-b border-slate-200" aria-labelledby="sri-city-posters-heading">
        <div className="container-acs">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="section-label">Active Recruitment Drive • December 2026</p>
              <h2 id="sri-city-posters-heading" className="text-navy font-roboto font-black text-2xl sm:text-3xl">
                Sri City Industrial Park — <span className="text-sky">Direct Factory &amp; Field Hiring</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Zero agency fee, zero security deposit, spot selection with Aadhaar, Bank Passbook &amp; 2 Photos.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 text-xs">
              {[
                { label: "Sri City", href: "/location/sri-city" },
                { label: "Tada", href: "/location/tada" },
                { label: "Sullurupeta", href: "/location/sullurupeta" },
                { label: "Satyavedu", href: "/location/satyavedu" },
                { label: "Varadaiahpalem", href: "/location/varadaiahpalem" },
                { label: "Gummidipoondi", href: "/location/gummidipoondi" },
              ].map((hub) => (
                <Link
                  key={hub.label}
                  href={hub.href}
                  className="px-2.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 hover:bg-navy hover:text-white font-bold transition-colors"
                >
                  📍 {hub.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Poster 1 Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-xs flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-56 aspect-[3/4] shrink-0 bg-navy-dark">
                <Image
                  src="/images/careers/sri-city-female-packing-workers.jpg"
                  alt="ACS Urgent Hiring 100 Female Packing Workers Sri City Industrial Park Tada Satyavedu"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 224px"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3">
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600 text-white mb-2">
                    Urgent Hiring — 100 Vacancies
                  </span>
                  <h3 className="font-roboto font-black text-navy text-lg leading-snug">
                    Female Packing Workers
                  </h3>
                  <p className="text-xs font-semibold text-sky-800 mt-1">
                    Sri City Industrial Park (Satyavedu / Tada), Tirupati Dist., AP
                  </p>
                  <div className="mt-2.5 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                    <div className="text-sm font-black text-emerald-800">₹13,608 / Month Net In-Hand</div>
                    <div className="text-[11px] font-semibold text-emerald-700">+ OT ₹63/hr • PF + ESIC + Canteen • Zero Fees</div>
                  </div>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    <strong>Eligibility:</strong> Women (18–35 Yrs) • Freshers Welcome • Spot Selection (Aadhaar, Bank Passbook &amp; 2 Photos). Ideal for Sullurupeta, Tada, Satyavedu, Varadaiahpalem &amp; Gummidipoondi.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href="tel:+919331488999" className="btn-primary text-xs px-3.5 py-2">
                    📞 Call +91 93314 88999
                  </a>
                  <a
                    href={`https://wa.me/919331488999?text=${encodeURIComponent("Hello ACS, I want to apply for Female Packing Workers (Sri City Industrial Park).")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                  >
                    💬 WhatsApp Apply
                  </a>
                </div>
              </div>
            </div>

            {/* Poster 2 Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-xs flex flex-col sm:flex-row">
              <div className="relative w-full sm:w-56 aspect-[3/4] shrink-0 bg-navy-dark">
                <Image
                  src="/images/careers/sri-city-site-supervisor-mobilizer.jpg"
                  alt="ACS Urgent Local Hiring Site Supervisor and Field Mobilizer Sri City Tada Sullurupeta"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 224px"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3">
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-600 text-white mb-2">
                    Immediate Joining — Sri City Site
                  </span>
                  <h3 className="font-roboto font-black text-navy text-lg leading-snug">
                    Site Supervisor &amp; Field Mobilizer
                  </h3>
                  <p className="text-xs font-semibold text-sky-800 mt-1">
                    Sri City Industrial Park (Tada / Satyavedu / Sullurupeta), AP
                  </p>
                  <div className="mt-2.5 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                    <div className="text-sm font-black text-emerald-800">₹15,000 Fixed / Month</div>
                    <div className="text-[11px] font-semibold text-emerald-700">+ ₹200 / Joinee (15 Days) + Petrol • Direct Payroll</div>
                  </div>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                    <strong>Eligibility:</strong> Male (21–35 Yrs) • Fluent Telugu + Basic English/Hindi • Own Bike Preferred • Growth to Area Manager. Daily sourcing, attendance &amp; plant coordination.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href="tel:+919331488999" className="btn-primary text-xs px-3.5 py-2">
                    📞 Call +91 93314 88999
                  </a>
                  <a
                    href={`https://wa.me/919331488999?text=${encodeURIComponent("Hello ACS, I want to apply for Site Supervisor & Field Mobilizer at Sri City.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                  >
                    💬 WhatsApp Apply
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Verified Job Openings List & Modal Application Engine */}
      <CareersJobList />

      {/* Why Work with ACS */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="text-center mb-10">
            <p className="section-label">Employee Welfare</p>
            <h2 className="text-navy font-roboto font-black text-2xl sm:text-3xl md:text-4xl">
              Why Work With <span className="text-sky">Advance Corporate Security?</span>
            </h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-600 max-w-2xl mx-auto text-xs sm:text-sm">
              We treat our guards and field staff as our frontline ambassadors with industry-leading benefits, dignifying work conditions, and complete statutory protection.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PERKS.map((perk) => (
              <div
                key={perk.title}
                className="bg-off-white rounded-2xl p-6 border border-gray-200/80 hover:border-sky/40 hover:shadow-md transition-all duration-300"
              >
                <div className="text-3xl mb-3">{perk.icon}</div>
                <h3 className="font-roboto font-bold text-navy text-lg mb-2">
                  {perk.title}
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Talent Registration Form & HR Helplines */}
      <section id="profile-form" className="section-py bg-off-white">
        <div className="container-acs">
          <div className="text-center mb-10">
            <p className="section-label">Talent Pipeline</p>
            <h2 className="text-navy font-roboto font-black text-2xl sm:text-3xl md:text-4xl">
              Register for <span className="text-sky">Future Deployments</span>
            </h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-600 max-w-2xl mx-auto text-xs sm:text-sm">
              Submit your credentials to our recruitment database. Our HR team will reach out directly when openings arise in your region.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <CareersForm />
            </div>

            {/* Recruitment Helplines */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs">
                <h4 className="font-roboto font-bold text-navy text-lg mb-3">
                  Direct HR Recruitment Cell
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-5">
                  Have questions about upcoming recruitment drives or eligibility criteria? Contact our recruitment officers directly.
                </p>

                <div className="space-y-3 text-sm">
                  <a
                    href="tel:+919331488999"
                    className="flex items-center gap-2.5 text-sky-700 hover:text-navy font-extrabold transition-colors"
                  >
                    <svg className="w-4 h-4 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    +91 93314 88999 (Sri City &amp; South Hiring)
                  </a>
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="flex items-center gap-2.5 text-navy hover:text-sky font-semibold transition-colors"
                    >
                      <svg className="w-4 h-4 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {phone}
                    </a>
                  ))}
                  <a
                    href={`https://wa.me/919331488999?text=${encodeURIComponent("Hello ACS HR, I want to inquire about urgent job openings at Sri City / ACS.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-emerald-700 hover:text-emerald-800 font-semibold transition-colors"
                  >
                    <span>💬</span> WhatsApp Sri City HR: +91 93314 88999
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2.5 text-gray-600 hover:text-sky text-xs transition-colors break-all"
                  >
                    <svg className="w-4 h-4 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              {/* Ex-Servicemen Privilege Card */}
              <div className="bg-gradient-to-br from-navy to-navy-dark rounded-2xl p-6 text-white border border-white/10 shadow-md">
                <div className="flex items-center gap-2 text-gold font-bold text-sm mb-2">
                  <span>🎖️</span> Special Veteran Track
                </div>
                <h4 className="font-roboto font-bold text-white text-base mb-2">
                  Ex-Servicemen & Defence Personnel
                </h4>
                <p className="text-gray-300 text-xs leading-relaxed mb-4">
                  Army, Navy, Air Force, and Paramilitary veterans receive priority supervisory placement, enhanced allowances, and choice of central government / PSU postings.
                </p>
                <div className="text-xs text-sky font-semibold">
                  Direct Veteran Desk: +91 93399 88999
                </div>
              </div>
            </div>
          </div>

          {/* Recruitment Process */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-sm text-navy">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="badge-gold text-xs mb-2 inline-block">Standard Onboarding</span>
              <h3 className="font-roboto font-black text-2xl sm:text-3xl text-navy">
                Our 4-Step Onboarding Process
              </h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/80 hover:border-sky-300 hover:bg-white hover:shadow-xs transition-all duration-200">
                  <div className="text-gold font-roboto font-black text-2xl mb-2">
                    {s.step}
                  </div>
                  <h4 className="font-roboto font-bold text-navy text-base mb-2">
                    {s.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
