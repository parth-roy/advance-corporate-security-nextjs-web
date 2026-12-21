import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { buildBreadcrumbSchema, serializeJsonLd } from "@/lib/schema";
import CityMap from "@/components/common/CityMap";
import ContactForm from "@/components/contact/ContactForm";
import BrochureDownloadButton from "@/components/contact/BrochureDownloadButton";
import { RegionalPhoneLink } from "@/components/common/RegionalPhoneLink";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Quote for Security & Facility Management",
  description: "Contact Advance Corporate Security (ACS) for professional security guard services, facility management, and manpower outsourcing. Get a free consultation today.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Contact Us", url: `${siteConfig.url}/contact` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }} />

      {/* Hero */}
      <section className="bg-navy text-white py-12 md:py-16 relative overflow-hidden">
        <div className="container-acs relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="mb-4">
                <ol className="flex items-center gap-2 text-sm text-gray-400" role="list">
                  <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
                  <li aria-hidden="true"><span>/</span></li>
                  <li className="text-gold" aria-current="page">Contact Us</li>
                </ol>
              </nav>
              <h1 className="font-roboto font-900 text-white text-3xl md:text-5xl mb-4 leading-tight">
                Contact <span className="text-gold">Us</span>
              </h1>
              <p className="text-gray-300 max-w-xl text-sm sm:text-base leading-relaxed mb-6">
                Reach out to our team for a free consultation and customised security or facility management solution for your organisation.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs text-sky-200 font-medium">
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  24×7 Operations Desk
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  PSARA &amp; ISO 9001:2015
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                  Pan-India Mobilization
                </span>
              </div>
            </div>

            {/* Exact Same High-Converting Brochure Card as Contact Details */}
            <div className="lg:col-span-5">
              <BrochureDownloadButton variant="card" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div id="contact-form">
              <p className="section-label">Send a Message</p>
              <h2 className="text-navy mb-6">Get a <span className="text-gold">Free Quote</span></h2>
              <div className="divider-gold mb-8" />
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <p className="section-label">Get in Touch</p>
              <h2 className="text-navy mb-6">Our <span className="text-gold">Contact Details</span></h2>
              <div className="divider-gold mb-8" />

              {/* Featured Corporate Brochure Card */}
              <BrochureDownloadButton variant="card" className="mb-6" />

              <div className="space-y-6">
                {siteConfig.offices.map((office) => (
                  <div key={office.id} className="flex items-start gap-4 p-5 bg-off-white rounded-lg border border-slate-200/80">
                    <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-navy-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy text-white">
                          {office.badge}
                        </span>
                      </div>
                      <h3 className="font-roboto font-bold text-navy text-sm mb-1">{office.label}</h3>
                      <address className="not-italic text-gray-600 text-sm leading-relaxed">
                        {office.streetAddress},<br />
                        {office.addressLocality}, {office.addressRegion} — {office.postalCode}
                      </address>
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                        <a
                          href={office.gbpUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-navy font-bold hover:text-gold transition-colors inline-flex items-center gap-1"
                        >
                          <span>Verified Google Business Profile &amp; Directions</span>
                          <span aria-hidden="true">→</span>
                        </a>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500 font-medium">{office.serviceCoverage}</span>
                        {office.phone && (
                          <>
                            <span className="text-gray-300">•</span>
                            <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="text-sky-700 font-bold hover:text-navy transition-colors">
                              Direct Desk: {office.phone}
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4 p-5 bg-off-white rounded-lg">
                  <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-navy-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-roboto font-bold text-navy text-sm mb-1.5">Phone Numbers</h3>
                    <RegionalPhoneLink
                      variant="list"
                      className="text-gray-600 text-sm hover:text-gold transition-colors font-medium"
                    />
                    <p className="text-gray-500 text-xs mt-2">Available 24×7 for Security & Facility Support</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 bg-off-white rounded-lg">
                  <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-navy-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-roboto font-bold text-navy text-sm mb-1">Email</h3>
                    <a href={`mailto:${siteConfig.email}`} className="text-gray-600 text-sm hover:text-gold transition-colors">{siteConfig.email}</a>
                    <p className="text-gray-500 text-xs mt-1">Response within 24 hours</p>
                  </div>
                </div>
              </div>

              {/* Dynamic Interactive Regional Deployment Map */}
              <div className="mt-8">
                <CityMap />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
