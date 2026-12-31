"use client";

// src/components/layout/Footer.tsx
// Full city grid — all 850+ cities grouped by state + real-time location-reactive footer
import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { siteConfig } from "@/lib/config";
import { ACS_CITIES, ACS_STATES } from "@/lib/cities";
import { ACS_SERVICES, ACS_SERVICE_CATEGORIES } from "@/lib/services";
import { useCity } from "@/context/CityContext";
import { buildCityServiceHref } from "@/lib/regionalExperience";

function isPsaraFooterAllowed(stateSlug?: string | null): boolean {
  const s = (stateSlug || "").toLowerCase().trim();
  return s === "west-bengal" || s === "jharkhand";
}

const footerLinks = [
  { label: "About Us", href: "/about" },
  { label: "Enterprise Case Studies", href: "/case-studies" },
  { label: "Enterprise Regulatory Insights", href: "/insights" },
  { label: "Agency Comparison Matrix", href: "/procurement/agency-comparison" },
  { label: "Statutory Credentials Vault", href: "/credentials" },
  { label: "Rate Card Calculator", href: "/rate-card-calculator" },
  { label: "Compliance & Indemnity", href: "/compliance" },
  { label: "Book Compliance Audit", href: "/request-audit" },
  { label: "Govt & PSU Procurement", href: "/procurement" },
  { label: "Tender Bids & Alerts", href: "/tenders" },
  { label: "Integrated Facility Mgmt", href: "/services/integrated-facility-management" },
  { label: "Get a Quote", href: "/quote" },
  { label: "Specialized Industry Sectors", href: "/sectors" },
  { label: "Our Clients", href: "/clients" },
  { label: "Pan-India Directory", href: "/location" },
  { label: "Verified Talent Database", href: "/talent-database" },
  { label: "HTML Sitemap Directory", href: "/sitemap" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  const { currentCity, regionConfig } = useCity();
  const showPsaraCopy = isPsaraFooterAllowed(currentCity?.stateSlug);

  // Prioritize active regional office first while always displaying both WB HQ & Bengaluru Regional Office
  const orderedOffices = useMemo(() => {
    const primary = siteConfig.offices.find((o) => o.id === regionConfig.primaryOfficeId);
    const others = siteConfig.offices.filter((o) => o.id !== regionConfig.primaryOfficeId);
    return primary ? [primary, ...others] : [...siteConfig.offices];
  }, [regionConfig.primaryOfficeId]);

  // Prioritize active state's cities first, followed by pan-India tier-1 & tier-2 hubs (max 50)
  const topCities = useMemo(() => {
    const activeStateCities = ACS_CITIES.filter(
      (c) => c.stateSlug === currentCity.stateSlug && c.tier <= 2
    );
    const otherCities = ACS_CITIES.filter(
      (c) => c.stateSlug !== currentCity.stateSlug && c.tier <= 2
    );
    const merged = [...activeStateCities, ...otherCities];
    const seen = new Set<string>();
    return merged
      .filter((c) => {
        if (seen.has(c.slug)) return false;
        seen.add(c.slug);
        return true;
      })
      .slice(0, 50);
  }, [currentCity.stateSlug]);

  const orderedStates = useMemo(() => {
    const active = ACS_STATES.filter((s) => s === currentCity.state);
    const rest = ACS_STATES.filter((s) => s !== currentCity.state);
    return [...active, ...rest].slice(0, 12);
  }, [currentCity.state]);

  return (
    <footer className="bg-[#f8f9fa] text-slate-800 border-t border-slate-200" role="contentinfo">
      {/* Main footer grid */}
      <div className="container-acs py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-slate-200">
        {/* Brand column */}
        <div className="lg:col-span-1">
          <Link href="/" className="inline-block mb-4 group focus:outline-none" aria-label="ACS Home">
            <div className="relative h-20 sm:h-24 md:h-26 w-56 sm:w-64 md:w-72 max-w-full transition-transform duration-200 group-hover:scale-[1.02]">
              <Image
                src="/images/acs-official-logo.avif"
                alt={`${siteConfig.name} Logo`}
                fill
                className="object-contain object-left"
                sizes="(max-width: 640px) 240px, 300px"
              />
            </div>
          </Link>
          <p suppressHydrationWarning className="text-slate-600 text-sm leading-relaxed mb-5">
            {showPsaraCopy ? (
              <>
                Advance Corporate Security is India&apos;s trusted <strong className="text-slate-900 font-semibold">security guard company</strong> and <strong className="text-slate-900 font-semibold">B2B blue-collar manpower &amp; facility management partner</strong>. Operating from our <strong className="text-slate-900 font-semibold">West Bengal Registered HQ (Barrackpore)</strong>, deploying PSARA-licensed <strong className="text-slate-900 font-semibold">security guards</strong>, warehouse loading crews, industrial MEP technicians, and certified <strong className="text-slate-900 font-semibold">ISO 9001:2015 facility management</strong> across {ACS_CITIES.length}+ cities since {siteConfig.foundedYear}.
              </>
            ) : (
              <>
                Advance Corporate Security (ACS) supplies industrial manpower, warehouse loaders, factory helpers, soft facility services, MEP technicians and direct placement to Karnataka and Pan-India businesses from its HSR Layout, Bengaluru office. Established {siteConfig.foundedYear}; ISO 9001:2015 certified.
              </>
            )}
          </p>
          <div className="space-y-2.5 text-sm">
            {regionConfig.phones.map((p) => (
              <a
                key={p}
                href={`tel:${p.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-2 text-slate-700 hover:text-sky font-medium transition-colors"
                aria-label={`Call ${p}`}
              >
                <svg className="w-4 h-4 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span suppressHydrationWarning>{p}</span>
              </a>
            ))}
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 text-slate-700 hover:text-sky font-medium transition-colors break-all">
              <svg className="w-4 h-4 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              {siteConfig.email}
            </a>
            <div className="space-y-2 pt-1">
              {orderedOffices.map((office, idx) => (
                <div
                  key={office.id}
                  className={`rounded-lg p-2.5 shadow-2xs border ${
                    idx === 0
                      ? "bg-white border-sky-300 ring-1 ring-sky-100"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5 mb-1">
                    <div className="flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-navy">
                        {office.label}
                      </span>
                    </div>
                    {idx === 0 && (
                      <span suppressHydrationWarning className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 shrink-0">
                        Nearest
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {office.fullAddress}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    {(() => {
                      const officePhone =
                        office.id === "west-bengal-hq"
                          ? regionConfig.isWestBengal
                            ? office.phone
                            : siteConfig.nationalPhone
                          : siteConfig.nationalPhone;
                      return (
                        <a
                          href={`tel:${officePhone.replace(/[^+\d]/g, "")}`}
                          suppressHydrationWarning
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 hover:text-navy transition-colors"
                        >
                          Direct Desk: {officePhone}
                        </a>
                      );
                    })()}
                    <a
                      href={office.gbpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${office.label} on Google Business Profile`}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 hover:text-navy transition-colors"
                    >
                      Google Profile &amp; Reviews →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Trust badges */}
          <div className="flex flex-wrap gap-2 mt-5">
            {showPsaraCopy && <span className="badge-sky text-xs">PSARA Licensed</span>}
            <span className="badge-gold text-xs">ISO 9001:2015</span>
            <span className="badge-sky text-xs">ISO Facility Management</span>
          </div>
        </div>

        {/* Services column */}
        <div>
          <h3 className="font-roboto font-bold text-navy text-sm uppercase tracking-wider mb-5 pb-2 border-b border-slate-200">
            Our Services
          </h3>
          <ul className="space-y-1">
            {ACS_SERVICE_CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/services/${cat.slug}`} className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                  <span className="text-sky font-bold text-xs">›</span>
                  {cat.name}
                </Link>
              </li>
            ))}
            <li className="pt-2 border-t border-slate-200 mt-2">
              <p suppressHydrationWarning className="text-xs text-slate-500 font-semibold mb-1 uppercase tracking-wide">
                ITI &amp; PM-SETU Trades in {currentCity.name}
              </p>
            </li>
            <li>
              <Link href="/iti-technical-manpower" className="text-sky-700 font-semibold text-sm hover:text-navy transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                ITI Technical Manpower India
              </Link>
            </li>
            <li>
              <Link href="/services/iti-electrician-manpower" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                ITI Electrician &amp; HT/LT Staff
              </Link>
            </li>
            <li>
              <Link href="/services/iti-cnc-operator-manpower" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                CNC / VMC &amp; Fitter Manpower
              </Link>
            </li>
            <li>
              <Link href="/locations/karnataka/iti-manpower" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                Karnataka &amp; Bengaluru ITI Hub
              </Link>
            </li>
            <li className="pt-2 border-t border-slate-200 mt-2">
              <p className="text-xs text-slate-500 font-semibold mb-1 uppercase tracking-wide">
                2027 Ex-Servicemen Vertical
              </p>
            </li>
            <li>
              <Link href="/services/ex-servicemen-manpower-india" className="text-sky-700 font-semibold text-sm hover:text-navy transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                Ex-Servicemen Manpower (India)
              </Link>
            </li>
            <li>
              <Link href="/bengaluru/ex-servicemen-manpower" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                Veteran Drivers &amp; Supervisors (BLR)
              </Link>
            </li>
            {showPsaraCopy && (
              <li>
                <Link href="/kolkata/ex-servicemen-security-guards" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                  <span className="text-sky font-bold text-xs">›</span>
                  Ex-Servicemen Guards (Kolkata &amp; WB)
                </Link>
              </li>
            )}
            <li>
              <Link href="/locations/maharashtra/iti-manpower" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                Maharashtra MIDC ITI Hub
              </Link>
            </li>
            <li>
              <Link href="/locations/west-bengal/iti-manpower" className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                <span className="text-sky font-bold text-xs">›</span>
                West Bengal ITI Manpower Hub
              </Link>
            </li>
            <li className="pt-2 border-t border-slate-200 mt-2">
              <p suppressHydrationWarning className="text-xs text-slate-500 font-semibold mb-1 uppercase tracking-wide">
                Blue-Collar &amp; Trades in {currentCity.name}
              </p>
            </li>
            {ACS_SERVICES.filter((s) =>
              [
                ...(showPsaraCopy ? ["security-guard"] : []),
                "loading-unloading-labour",
                "warehouse-manpower-supply",
                "industrial-factory-workers",
                "industrial-electrician-contractors",
                "commercial-plumbing-contractors",
                "hvac-ac-maintenance-staffing",
                "housekeeping",
                "commercial-shifting-relocation-labour",
              ].includes(s.slug)
            ).map((s) => (
              <li key={s.slug}>
                <Link href={buildCityServiceHref(s.slug, currentCity.slug)} className="text-slate-600 text-xs hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[28px] py-0.5 gap-1.5">
                  <span className="text-sky/80 text-xs">›</span>
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company column */}
        <div>
          <h3 className="font-roboto font-bold text-navy text-sm uppercase tracking-wider mb-5 pb-2 border-b border-slate-200">
            Company
          </h3>
          <ul className="space-y-1">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-slate-600 text-sm hover:text-navy hover:font-medium transition-colors inline-flex items-center min-h-[32px] py-1 gap-1.5">
                  <span className="text-sky font-bold text-xs">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* State hubs */}
          <div className="mt-8">
            <h4 className="font-roboto font-bold text-navy text-xs uppercase tracking-wider mb-3">
              States We Serve
            </h4>
            <div className="flex flex-wrap gap-2">
              {orderedStates.map((state) => {
                const stateSlug = ACS_CITIES.find((c) => c.state === state)?.stateSlug ?? state.toLowerCase().replace(/\s+/g, "-");
                const isActiveState = state === currentCity.state;
                return (
                  <Link
                    key={state}
                    href={`/location/state/${stateSlug}`}
                    className={`text-xs transition-colors border px-2.5 py-1.5 rounded shadow-xs min-h-[28px] inline-flex items-center ${
                      isActiveState
                        ? "bg-sky-50 text-sky-800 border-sky-300 font-semibold"
                        : "text-slate-700 hover:text-navy hover:border-sky/50 hover:bg-sky-50 bg-white border-slate-200"
                    }`}
                  >
                    {state}
                  </Link>
                );
              })}
              <Link href="/location" className="text-sky-dark font-medium text-xs hover:underline px-2.5 py-1.5 min-h-[28px] inline-flex items-center">+{ACS_STATES.length - 12} more →</Link>
            </div>
          </div>
        </div>

        {/* Cities column — compact preview grid + link to dedicated directory */}
        <div>
          <h3 className="font-roboto font-bold text-navy text-sm uppercase tracking-wider mb-4 pb-2 border-b border-slate-200">
            Cities We Serve ({ACS_CITIES.length}+)
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {topCities.map((city) => (
              <Link
                key={city.slug}
                href={`/location/${city.slug}`}
                className={`text-xs transition-colors hover:text-sky ${city.tier === 1 ? "text-slate-800 font-semibold" : "text-slate-600"}`}
              >
                {city.name}
                {city !== topCities[topCities.length - 1] && <span className="text-slate-300 ml-1">·</span>}
              </Link>
            ))}
          </div>
          <Link
            href="/location"
            className="inline-flex items-center gap-1.5 mt-3.5 text-sky-dark text-xs font-bold hover:underline transition-all group cursor-pointer"
          >
            <span>Show all {ACS_CITIES.length} cities</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* Enterprise Keywords & Popular Solutions Index */}
      <div className="container-acs py-8 border-b border-slate-200 text-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="shrink-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-gold"></span>
              <h4 suppressHydrationWarning className="font-roboto font-bold text-navy uppercase tracking-wider text-xs">
                Popular Enterprise Solutions in {currentCity.name} &amp; Industry Searches
              </h4>
            </div>
            <p suppressHydrationWarning className="text-slate-600 text-xs">
              Fast-track corporate procurement &amp; statutory facility operations for {currentCity.name === currentCity.state ? currentCity.name : `${currentCity.name}, ${currentCity.state}`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {showPsaraCopy && (
              <Link
                href={buildCityServiceHref("security-guard", currentCity.slug)}
                className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
              >
                Security Guards
              </Link>
            )}
            <Link
              href={buildCityServiceHref("facility-management", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              Facilities Management
            </Link>
            <Link
              href={`/location/${currentCity.slug}`}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              <span suppressHydrationWarning>
                {showPsaraCopy ? `Security Company in ${currentCity.name}` : `Manpower Company in ${currentCity.name}`}
              </span>
            </Link>
            <Link
              href={buildCityServiceHref("housekeeping", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              Facility Management Services
            </Link>
            <Link
              href={buildCityServiceHref("mep-maintenance", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              Building Maintenance Company
            </Link>
            {showPsaraCopy && (
              <Link
                href={buildCityServiceHref("industrial-security", currentCity.slug)}
                className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
              >
                Corporate Security
              </Link>
            )}
            <Link
              href={`/quote?city=${currentCity.slug}`}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              <span suppressHydrationWarning>Get {currentCity.name} Quote</span>
            </Link>
            <Link
              href="/compliance"
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              ISO Facility Management
            </Link>
            <Link
              href={buildCityServiceHref("loading-unloading-labour", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              Warehouse Hamali &amp; Loaders
            </Link>
            <Link
              href={buildCityServiceHref("industrial-electrician-contractors", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              Industrial Electricians
            </Link>
            <Link
              href={buildCityServiceHref("hvac-ac-maintenance-staffing", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              HVAC &amp; Chiller Techs
            </Link>
            <Link
              href={buildCityServiceHref("commercial-shifting-relocation-labour", currentCity.slug)}
              className="px-3 py-1.5 rounded-md bg-white hover:bg-gold/10 text-slate-700 hover:text-gold-dark border border-slate-200 hover:border-gold/50 shadow-xs transition-all font-medium"
            >
              Machinery &amp; Office Shifting
            </Link>
            <Link
              href="/iti-technical-manpower"
              className="px-3 py-1.5 rounded-md bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 shadow-xs transition-all font-semibold"
            >
              ITI &amp; PM-SETU Technical Staffing
            </Link>
            <Link
              href="/insights/india-iti-technical-manpower-wage-compliance-index-2026-27"
              className="px-3 py-1.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 shadow-xs transition-all font-semibold"
            >
              2026 ITI Wage &amp; Compliance Index
            </Link>
          </div>
        </div>

        {/* Dynamic Regional Industrial Corridors & Logistics Hubs Bar */}
        <div className="mt-6 pt-6 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="shrink-0">
            <h4 suppressHydrationWarning className="font-roboto font-bold text-navy uppercase tracking-wider text-xs">
              {regionConfig.footerBarHeading}
            </h4>
            <p suppressHydrationWarning className="text-slate-600 text-xs">
              {regionConfig.footerBarSubtext}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={regionConfig.footerStateBadge.href}
              className="px-2.5 py-1 rounded bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-300 text-xs font-semibold transition-colors shadow-xs"
            >
              <span suppressHydrationWarning>{regionConfig.footerStateBadge.label}</span>
            </Link>
            {regionConfig.footerLinks
              .filter((l) => l.variant === "corridor")
              .map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="px-2.5 py-1 rounded bg-white hover:bg-sky-50 text-slate-700 hover:text-sky-dark border border-slate-200 hover:border-sky-300 text-xs transition-colors shadow-xs"
                >
                  <span suppressHydrationWarning>{link.label}</span>
                </Link>
              ))}
            <span className="text-slate-300 hidden sm:inline">|</span>
            {regionConfig.footerLinks
              .filter((l) => l.variant === "park")
              .map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  className="px-2.5 py-1 rounded bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 hover:border-amber-300 text-xs transition-colors shadow-xs"
                >
                  <span suppressHydrationWarning>{link.label}</span>
                </Link>
              ))}
            <Link
              href="/location"
              className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-navy border border-slate-300 text-xs font-medium transition-colors"
            >
              All India Hubs →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-slate-100/90 border-t border-slate-200">
        <div className="container-acs py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
            <p suppressHydrationWarning>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
              {showPsaraCopy ? " · PSARA Licensed (WB & Jharkhand) · " : " · "}
              ISO 9001:2015 Certified
            </p>
            <span className="hidden sm:inline text-slate-300">|</span>
            <p>
              Developed by{" "}
              <a
                href="https://parthertech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-dark hover:text-gold font-semibold transition-colors underline-offset-2 hover:underline"
              >
                Parther Technologies Private Limited
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-navy transition-colors font-medium min-h-[32px] inline-flex items-center py-1">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-navy transition-colors font-medium min-h-[32px] inline-flex items-center py-1">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-navy transition-colors font-medium min-h-[32px] inline-flex items-center py-1">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}