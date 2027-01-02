// src/app/location/state/[state]/page.tsx
// State Hub PSEO pages — 28 routes
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, getRegionalPhone } from "@/lib/config";
import { ACS_CITIES } from "@/lib/cities";
import { ACS_SERVICES } from "@/lib/services";
import { getAllCorridors } from "@/lib/corridors";
import { getAllIndustrialParks } from "@/lib/industrialParks";
import { WB_ZONE_DICTIONARY } from "@/lib/data/wb-zone-dictionary";
import { KA_ZONE_DICTIONARY } from "@/lib/data/ka-zone-dictionary";
import { MH_ZONE_DICTIONARY } from "@/lib/data/mh-zone-dictionary";
import QuickCallbackStrip from "@/components/common/QuickCallbackStrip";
import {
  buildBreadcrumbSchema,
  buildKarnatakaStateHubGraphSchema,
  serializeJsonLd,
} from "@/lib/schema";
import { kaMeta } from "@/lib/karnataka/metadata";

interface Params { state: string; }

const STATE_NAMES: Record<string, string> = {
  "andaman-nicobar-islands": "Andaman & Nicobar Islands", "andhra-pradesh": "Andhra Pradesh", "assam": "Assam",
  "bihar": "Bihar", "chandigarh": "Chandigarh", "chhattisgarh": "Chhattisgarh", "delhi": "Delhi",
  "gujarat": "Gujarat", "haryana": "Haryana", "himachal-pradesh": "Himachal Pradesh",
  "jammu-and-kashmir": "Jammu & Kashmir", "jharkhand": "Jharkhand", "karnataka": "Karnataka",
  "kerala": "Kerala", "madhya-pradesh": "Madhya Pradesh", "maharashtra": "Maharashtra",
  "manipur": "Manipur", "meghalaya": "Meghalaya", "odisha": "Odisha", "puducherry": "Puducherry",
  "punjab": "Punjab", "rajasthan": "Rajasthan", "sikkim": "Sikkim", "tamil-nadu": "Tamil Nadu",
  "telangana": "Telangana", "tripura": "Tripura", "uttar-pradesh": "Uttar Pradesh",
  "uttarakhand": "Uttarakhand", "west-bengal": "West Bengal",
};

export async function generateStaticParams(): Promise<Params[]> {
  const stateSlugSet = new Set(ACS_CITIES.map((c) => c.stateSlug));
  return Array.from(stateSlugSet).map((state) => ({ state }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { state: stateSlug } = await params;
  const stateName = STATE_NAMES[stateSlug] ?? stateSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  if (stateSlug === "karnataka") {
    return kaMeta({
      path: "/location/state/karnataka",
      title: "Manpower & Industrial Staffing Agency in Karnataka",
      description:
        "Compare factory helpers, warehouse staffing, loading crews, recurring workplace housekeeping and MEP technicians across Karnataka districts. Direct helpline: +91 93314 88999.",
      keywords: [
        "manpower supply Karnataka",
        "labour contractor Bengaluru",
        "warehouse loading unloading labour Hoskote",
        "industrial electrician Peenya",
        "factory helpers Bidadi",
        "KIADB manpower agency",
        "Soft IFM housekeeping Bengaluru",
        "hamali contractor Bengaluru",
        "contract labour supplier Karnataka",
        "Advance Corporate Security Karnataka",
      ],
    });
  }

  if (stateSlug === "maharashtra") {
    return {
      title: "B2B Blue-Collar Manpower, MIDC Staffing & IFM in Maharashtra | ACS",
      description: "Hire 5 to 500+ verified factory helpers, Mathadi-compliant warehouse hamali, HT/LT electricians, Soft IFM housekeeping & security across Mumbai, Pune, Chakan, Bhiwandi, Taloja, Nashik & Nagpur. 100% CLRA & EPF compliant.",
      keywords: [
        "manpower supply Maharashtra",
        "labour contractor Pune Chakan",
        "warehouse hamali contractor Bhiwandi",
        "Mathadi exemption warehouse labour Mumbai",
        "MIDC industrial electrician contractor",
        "facility management company Mumbai Pune",
        "ITI technical staffing Maharashtra",
        "contract labour supplier Maharashtra",
      ],
      alternates: { canonical: `${siteConfig.url}/location/state/maharashtra` },
    };
  }

  if (stateSlug === "west-bengal") {
    return {
      title: "PSARA Security, Facility Management & Manpower Supply in West Bengal | ACS",
      description: "West Bengal HQ (Barrackpore & Kolkata): Deploy PSARA Form-V security guards, Soft IFM housekeeping, factory & warehouse manpower, and ITI technicians across all 23 West Bengal districts. Zone A/B compliant. Call +91 93399 88999.",
      keywords: [
        "security guard agency Kolkata",
        "PSARA licensed security West Bengal",
        "facility management company Kolkata",
        "manpower supply West Bengal",
        "warehouse hamali labour Dankuni Uluberia",
        "ITI manpower West Bengal",
      ],
      alternates: { canonical: `${siteConfig.url}/location/state/west-bengal` },
    };
  }

  const title = `Manpower Supply, IFM, ITI Staffing & Security in ${stateName} | ACS`;
  const description = `ACS provides direct blue-collar manpower, Integrated Facility Management (IFM), ITI technical staffing, and compliant security across all major hubs in ${stateName}. ISO 9001:2015 certified. Call ${getRegionalPhone(stateSlug)}.`;
  return {
    title, description,
    keywords: [`security services ${stateName}`, `facility management ${stateName}`, `manpower outsourcing ${stateName}`, `security guard agency ${stateName}`],
    alternates: { canonical: `${siteConfig.url}/location/state/${stateSlug}` },
  };
}

export default async function StateHubPage({ params }: { params: Promise<Params> }) {
  const { state: stateSlug } = await params;
  const stateName = STATE_NAMES[stateSlug];
  if (!stateName) notFound();
  const stateCities = ACS_CITIES.filter((c) => c.stateSlug === stateSlug);
  if (!stateCities.length) notFound();

  const breadcrumbs = [
    { name: "Home", url: siteConfig.url },
    { name: "Locations", url: `${siteConfig.url}/location` },
    { name: stateName, url: `${siteConfig.url}/location/state/${stateSlug}` },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildBreadcrumbSchema(breadcrumbs)) }} />
      {stateSlug === "karnataka" && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildKarnatakaStateHubGraphSchema()) }}
        />
      )}

      <section className="bg-gradient-to-br from-navy to-navy-light text-white py-16">
        <div className="container-acs">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-gray-400">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.url} className="flex items-center gap-1.5">
                  {i < breadcrumbs.length - 1 ? (
                    <><Link href={crumb.url} className="hover:text-sky-400">{crumb.name}</Link><span>/</span></>
                  ) : (
                    <span className="text-sky-400 font-medium">{crumb.name}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <span className="badge-sky mb-4 inline-block">
            {stateSlug === "karnataka"
              ? "🗺️ Karnataka — All 31 Districts & 80+ KIADB Clusters"
              : stateSlug === "maharashtra"
              ? "🗺️ Maharashtra — Mumbai MMR, Pune Chakan, Bhiwandi & All MIDC Clusters"
              : `🗺️ ${stateName}`}
          </span>
          <h1 className="text-white font-roboto font-black text-3xl sm:text-5xl leading-tight mb-4">
            {stateSlug === "karnataka"
              ? "B2B Blue-Collar Manpower, Industrial Staffing & IFM Partner in Karnataka"
              : stateSlug === "maharashtra"
              ? "B2B Blue-Collar Manpower, MIDC Staffing & IFM Partner in Maharashtra"
              : `Manpower Supply, Soft IFM, ITI Trades & Security in ${stateName}`}
          </h1>
          <p className="text-sky-200 text-lg mb-8 max-w-2xl">
            {stateSlug === "karnataka"
              ? `ACS deploys 5 to 500+ verified blue-collar manpower, warehouse loaders (hamali), factory staffing, Soft IFM/mechanized housekeeping, and MEP technicians across all 31 districts of Karnataka. 100% compliant with Notification No. KAE 411 LWA 2023, CLRA, EPF, and ESIC.`
              : stateSlug === "maharashtra"
              ? `ACS deploys 5 to 500+ verified MIDC factory helpers, Mathadi-compliant warehouse hamali teams, ITI technicians, Soft IFM housekeeping & compliant security across Mumbai, Pune, Chakan, Bhiwandi, Taloja, Nashik & Nagpur.`
              : `ACS delivers direct employer-of-record blue-collar manpower, Integrated Facility Management (IFM), ITI technical trades, and state-compliant security across ${stateCities.length}+ cities in ${stateName}.`}
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <Link href="/quote" className="btn-primary">Get Instant Quote</Link>
            {stateSlug === "karnataka" && (
              <>
                <Link href="/bengaluru-manpower-facility-management" className="btn-secondary">
                  Bengaluru staffing and facilities
                </Link>
                <Link href="/services/blue-collar-manpower-bengaluru" className="btn-secondary">
                  🏭 Blue-Collar Manpower Bengaluru
                </Link>
                <Link href="/services/industrial-housekeeping-bengaluru" className="btn-secondary">
                  🧹 Industrial Housekeeping Bengaluru
                </Link>
                <Link href="/services/warehouse-logistics-manpower-bengaluru" className="btn-secondary">
                  📦 Warehouse &amp; 3PL Staffing
                </Link>
                <Link href="/services/mep-utility-maintenance-bengaluru" className="btn-secondary">
                  ⚡ MEP &amp; Electricians Bengaluru
                </Link>
                <Link href="/services/contract-staffing-compliance-karnataka" className="btn-secondary">
                  🛡️ CLRA &amp; PF/ESIC Compliance
                </Link>
                <Link href="/procurement/minimum-wages-karnataka" className="btn-secondary">
                  📊 Karnataka Minimum Wages 2026–27
                </Link>
                <Link href="/locations/karnataka/iti-manpower" className="btn-secondary">
                  🔧 Karnataka ITI Manpower
                </Link>
              </>
            )}
            {stateSlug === "maharashtra" && (
              <>
                <Link href="/procurement/security-minimum-wages-maharashtra" className="btn-secondary">
                  📊 Maharashtra Wages &amp; Mathadi Guide
                </Link>
                <Link href="/locations/maharashtra/iti-manpower" className="btn-secondary">
                  🔧 Maharashtra ITI Manpower
                </Link>
              </>
            )}
            {stateSlug === "west-bengal" && (
              <>
                <Link href="/procurement/security-minimum-wages-west-bengal" className="btn-secondary">
                  📊 West Bengal Wages (Zone A/B)
                </Link>
                <Link href="/locations/west-bengal/iti-manpower" className="btn-secondary">
                  🔧 West Bengal ITI Manpower
                </Link>
              </>
            )}
          </div>
          <QuickCallbackStrip
            defaultState={stateName}
            defaultCity={stateCities[0]?.name || stateName}
            variant="dark"
            className="mt-7"
          />
        </div>
      </section>

      <section className="section-py bg-white">
        <div className="container-acs">
          <div className="text-center mb-10">
            <p className="section-label">Cities We Serve</p>
            <h2 className="text-navy">ACS Services Across <span className="text-sky">{stateName}</span></h2>
            <div className="divider-sky mx-auto" />
            <p className="text-gray-500 mt-3 text-sm">{stateCities.length} cities served across {stateName}</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {stateCities.sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name)).map((city) => (
              <Link
                key={city.slug}
                href={`/location/${city.slug}`}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all hover:shadow-md ${
                  city.tier === 1
                    ? "bg-navy text-white border-navy hover:bg-navy-light"
                    : city.tier === 2
                    ? "bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100"
                    : "bg-white text-gray-700 border-gray-200 hover:border-sky-300 hover:text-sky-700"
                }`}
              >
                {city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {stateSlug === "west-bengal" && (() => {
        const wbProfiles = Object.values(WB_ZONE_DICTIONARY);
        const districtMap = new Map<string, typeof wbProfiles>();
        for (const prof of wbProfiles) {
          const arr = districtMap.get(prof.district) || [];
          arr.push(prof);
          districtMap.set(prof.district, arr);
        }
        const districts = Array.from(districtMap.entries()).sort(([a], [b]) => a.localeCompare(b));
        const wbCorridors = getAllCorridors().filter((c) => c.state === "West Bengal");
        const wbParks = getAllIndustrialParks();
        const blueCollarServices = ACS_SERVICES.filter((s) =>
          [
            "loading-unloading-labour",
            "warehouse-manpower-supply",
            "industrial-factory-workers",
            "industrial-electrician-contractors",
            "commercial-plumbing-contractors",
            "hvac-ac-maintenance-staffing",
            "carpentry-painting-civil-labour",
            "office-support-peon-pantry-staff",
            "commercial-shifting-relocation-labour",
          ].includes(s.slug)
        );

        return (
          <>
            {/* West Bengal Registered HQ & Regional Command Banner */}
            <section className="bg-sky-50 border-y border-sky-100 py-8">
              <div className="container-acs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {siteConfig.offices.map((office) => (
                    <div
                      key={office.id}
                      className={`rounded-2xl p-5 border shadow-2xs ${
                        office.id === "west-bengal-hq"
                          ? "bg-white border-sky-300 ring-1 ring-sky-200"
                          : "bg-white/80 border-slate-200"
                      }`}
                    >
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-navy text-white mb-2">
                        {office.badge}
                      </span>
                      <h3 className="font-roboto font-bold text-navy text-sm sm:text-base mb-1">
                        {office.label}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {office.fullAddress}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="section-py bg-slate-50 border-t border-slate-200">
              <div className="container-acs">
                <div className="text-center mb-10">
                  <p className="section-label">All {districts.length} Districts Covered</p>
                  <h2 className="text-navy">West Bengal District-by-District Manpower &amp; Security Clusters</h2>
                  <div className="divider-sky mx-auto" />
                  <p className="text-gray-600 mt-3 text-sm max-w-2xl mx-auto">
                    Direct hub access across all {districts.length} West Bengal districts with WB Gazette Zone A/B wages and 24–48 hr deployment.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {districts.map(([district, hubs]) => (
                    <div key={district} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                        <h3 className="font-roboto font-bold text-navy text-base">{district}</h3>
                        <span className="text-xs font-mono bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full">
                          {hubs.length} {hubs.length === 1 ? "Hub" : "Hubs"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {hubs.map((h) => (
                          <Link
                            key={h.slug}
                            href={`/location/${h.slug}`}
                            className="text-xs px-2.5 py-1 rounded-md bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 transition-colors"
                          >
                            {h.name} (Z-{h.wageZone})
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="section-py bg-white border-t border-slate-200">
              <div className="container-acs">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div>
                    <p className="section-label">B2B Blue-Collar &amp; MEP Verticals</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">West Bengal Trade Verticals</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {blueCollarServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="p-3.5 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 transition-all block"
                        >
                          <div className="font-bold text-sm text-navy">{svc.icon} {svc.shortName}</div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{svc.description}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="section-label">WBIIDC Parks, SEZs &amp; Highways</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">WB Corridors &amp; Industrial Parks</h2>
                    <div className="space-y-3">
                      {wbCorridors.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/corridors/${c.slug}`}
                          className="block p-3.5 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50 transition-colors"
                        >
                          <div className="font-bold text-sm text-navy">🛣️ {c.name}</div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{c.description}</p>
                        </Link>
                      ))}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {wbParks.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/industrial-parks/${p.slug}`}
                            className="p-3 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/30 transition-colors"
                          >
                            <div className="font-bold text-xs text-navy">🏭 {p.name}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{p.location}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      })()}

      {stateSlug === "maharashtra" && (() => {
        const mhProfiles = Object.values(MH_ZONE_DICTIONARY);
        const districtMap = new Map<string, typeof mhProfiles>();
        for (const prof of mhProfiles) {
          const arr = districtMap.get(prof.district) || [];
          arr.push(prof);
          districtMap.set(prof.district, arr);
        }
        const districts = Array.from(districtMap.entries()).sort(([a], [b]) => a.localeCompare(b));
        const mhCorridors = getAllCorridors().filter((c) => c.state === "Maharashtra");
        const mhParks = getAllIndustrialParks().filter((p) => p.location.includes("Maharashtra"));
        const blueCollarServices = ACS_SERVICES.filter((s) =>
          [
            "loading-unloading-labour",
            "warehouse-manpower-supply",
            "industrial-factory-workers",
            "industrial-electrician-contractors",
            "commercial-plumbing-contractors",
            "hvac-ac-maintenance-staffing",
            "carpentry-painting-civil-labour",
            "office-support-peon-pantry-staff",
            "commercial-shifting-relocation-labour",
            "security-guard",
          ].includes(s.slug)
        );

        return (
          <>
            {/* Maharashtra Statutory & Mathadi Compliance Shield Banner */}
            <section className="bg-sky-50 border-y border-sky-100 py-8">
              <div className="container-acs">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <span className="badge-sky mb-2 inline-block">⚖️ Maharashtra MIDC &amp; Mathadi Shield</span>
                    <h2 className="text-navy font-roboto font-bold text-xl sm:text-2xl">
                      100% Compliant with Maharashtra Minimum Wages Zone I/II/III &amp; Mathadi Act Sec 5/22
                    </h2>
                    <p className="text-slate-600 text-sm mt-1 max-w-3xl">
                      Full Shops &amp; Engineering Industry wage parity (Jul–Dec 2026), MLWF (₹25/₹75), EPF (13%), ESIC (3.25%), and dispute-free mechanized warehouse handling across Mumbai MMR, Bhiwandi, Chakan, Taloja, JNPT, Nashik &amp; Nagpur.
                    </p>
                  </div>
                  <Link
                    href="/procurement/security-minimum-wages-maharashtra"
                    className="btn-primary text-xs shrink-0 whitespace-nowrap"
                  >
                    View Maharashtra Rate Card →
                  </Link>
                </div>
              </div>
            </section>

            {/* Districts & MIDC Hubs Grid */}
            <section className="section-py bg-slate-50 border-t border-slate-200">
              <div className="container-acs">
                <div className="text-center mb-10">
                  <p className="section-label">All {districts.length} Maharashtra Regions Covered</p>
                  <h2 className="text-navy">Maharashtra District &amp; MIDC Industrial Cluster Network</h2>
                  <div className="divider-sky mx-auto" />
                  <p className="text-gray-600 mt-3 text-sm max-w-2xl mx-auto">
                    Active blue-collar manpower, Soft IFM, ITI staffing &amp; security deployment across {mhProfiles.length} Maharashtra hubs and MIDC belts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {districts.map(([district, hubs]) => (
                    <div key={district} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                        <h3 className="font-roboto font-bold text-navy text-base">{district}</h3>
                        <span className="text-xs font-mono bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full">
                          {hubs.length} {hubs.length === 1 ? "Hub" : "Hubs"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {hubs.map((h) => (
                          <Link
                            key={h.slug}
                            href={`/location/${h.slug}`}
                            className="text-xs px-2.5 py-1 rounded-md bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 transition-colors"
                          >
                            {h.name} (Z-{h.wageZone})
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Blue-Collar & Industrial Trades + Corridors */}
            <section className="section-py bg-white border-t border-slate-200">
              <div className="container-acs">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div>
                    <p className="section-label">10 Blue-Collar &amp; Facility Pillars</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">Maharashtra Trade Verticals</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {blueCollarServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="p-3.5 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 transition-all block"
                        >
                          <div className="font-bold text-sm text-navy">{svc.icon} {svc.shortName}</div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{svc.description}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="section-label">MIDC Auto Belts, 3PL Parks &amp; JNPT</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">Maharashtra Corridors &amp; Industrial Parks</h2>
                    <div className="space-y-3">
                      {mhCorridors.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/corridors/${c.slug}`}
                          className="block p-3.5 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50 transition-colors"
                        >
                          <div className="font-bold text-sm text-navy">🛣️ {c.name}</div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{c.description}</p>
                        </Link>
                      ))}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {mhParks.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/industrial-parks/${p.slug}`}
                            className="p-3 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/30 transition-colors"
                          >
                            <div className="font-bold text-xs text-navy">🏭 {p.name}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{p.location}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      })()}

      {stateSlug === "karnataka" && (() => {
        const kaProfiles = Object.values(KA_ZONE_DICTIONARY);
        const districtMap = new Map<string, typeof kaProfiles>();
        for (const prof of kaProfiles) {
          const arr = districtMap.get(prof.district) || [];
          arr.push(prof);
          districtMap.set(prof.district, arr);
        }
        const districts = Array.from(districtMap.entries()).sort(([a], [b]) => a.localeCompare(b));
        const kaCorridors = getAllCorridors().filter((c) => c.state === "Karnataka");
        const kaParks = getAllIndustrialParks().filter((p) => p.location.includes("Karnataka"));
        const blueCollarServices = ACS_SERVICES.filter((s) =>
          [
            "loading-unloading-labour",
            "warehouse-manpower-supply",
            "industrial-factory-workers",
            "industrial-electrician-contractors",
            "commercial-plumbing-contractors",
            "hvac-ac-maintenance-staffing",
            "carpentry-painting-civil-labour",
            "office-support-peon-pantry-staff",
            "commercial-shifting-relocation-labour",
            "security-guard",
          ].includes(s.slug)
        );

        return (
          <>
            {/* Karnataka Regional Office & Registered HQ Banner */}
            <section className="bg-white border-t border-slate-200 py-8">
              <div className="container-acs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[siteConfig.offices[1], siteConfig.offices[0]].map((office) => (
                    <div
                      key={office.id}
                      className={`rounded-2xl p-5 border shadow-2xs ${
                        office.id === "karnataka-bengaluru"
                          ? "bg-sky-50/70 border-sky-300 ring-1 ring-sky-200"
                          : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-navy text-white mb-2">
                        {office.badge}
                      </span>
                      <h3 className="font-roboto font-bold text-navy text-sm sm:text-base mb-1">
                        {office.label}
                      </h3>
                      <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                        {office.fullAddress}
                      </p>
                      {office.phone && (
                        <p className="mt-1.5 text-xs font-bold text-navy">
                          Direct Desk:{" "}
                          <a href={`tel:${office.phone.replace(/[^+\d]/g, "")}`} className="text-sky-700 hover:underline">
                            {office.phone}
                          </a>
                        </p>
                      )}
                      <a
                        href={office.gbpUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-sky-dark hover:underline"
                      >
                        <span>Verified Google Business Profile &amp; Directions →</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Karnataka Statutory Compliance Shield Banner */}
            <section className="bg-sky-50 border-y border-sky-100 py-8">
              <div className="container-acs">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <span className="badge-sky mb-2 inline-block">⚖️ Karnataka Statutory Compliance Shield</span>
                    <h2 className="text-navy font-roboto font-bold text-xl sm:text-2xl">
                      100% Compliant with Karnataka Labour Department Notification No. KAE 411 LWA 2023
                    </h2>
                    <p className="text-slate-600 text-sm mt-1 max-w-3xl">
                      Unified wage framework across Zone 1 (BBMP/Greater Bengaluru), Zone 2 (City Corporations &amp; District HQs), and Zone 3 (Taluks). Complete EPF (13%), ESIC (3.25%), KLWF (₹50/₹100), and CLRA Form V verification.
                    </p>
                  </div>
                  <Link
                    href="/procurement/minimum-wages-karnataka"
                    className="btn-primary text-xs shrink-0 whitespace-nowrap"
                  >
                    View Karnataka Wage Rate Card →
                  </Link>
                </div>
              </div>
            </section>

            {/* 31 Districts Grid */}
            <section className="section-py bg-slate-50 border-t border-slate-200">
              <div className="container-acs">
                <div className="text-center mb-10">
                  <p className="section-label">All {districts.length} Districts Covered</p>
                  <h2 className="text-navy">Karnataka District-by-District Industrial Manpower &amp; Security Network</h2>
                  <div className="divider-sky mx-auto" />
                  <p className="text-gray-600 mt-3 text-sm max-w-2xl mx-auto">
                    Active B2B workforce deployment across all {districts.length} districts of Karnataka covering 80+ KIADB/KSSIDC industrial estates with 12–24h mobilization SLAs.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {districts.map(([district, hubs]) => (
                    <div key={district} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                        <h3 className="font-roboto font-bold text-navy text-base">{district}</h3>
                        <span className="text-xs font-mono bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full">
                          {hubs.length} {hubs.length === 1 ? "Hub" : "Hubs"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {hubs.map((h) => (
                          <Link
                            key={h.slug}
                            href={`/location/${h.slug}`}
                            className="text-xs px-2.5 py-1 rounded-md bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 transition-colors"
                          >
                            {h.name} (Zone {h.wageZone})
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Blue-Collar & Industrial Trades */}
            <section className="section-py bg-white border-t border-slate-200">
              <div className="container-acs">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div>
                    <p className="section-label">10 Blue-Collar &amp; Facility Pillars</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">Karnataka Trade Verticals</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {blueCollarServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="p-3.5 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 transition-all block"
                        >
                          <div className="font-bold text-sm text-navy">{svc.icon} {svc.shortName}</div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{svc.description}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="section-label">KIADB Mega Parks, SEZs &amp; Highways</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">Karnataka Corridors &amp; Industrial Parks</h2>
                    <div className="space-y-3">
                      {kaCorridors.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/corridors/${c.slug}`}
                          className="block p-3.5 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50 transition-colors"
                        >
                          <div className="font-bold text-sm text-navy">🛣️ {c.name}</div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{c.description}</p>
                        </Link>
                      ))}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {kaParks.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/industrial-parks/${p.slug}`}
                            className="p-3 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/30 transition-colors"
                          >
                            <div className="font-bold text-xs text-navy">🏭 {p.name}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{p.location}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      })()}

      {stateSlug === "maharashtra" && (() => {
        const mhProfiles = Object.values(MH_ZONE_DICTIONARY);
        const districtMap = new Map<string, typeof mhProfiles>();
        for (const prof of mhProfiles) {
          const arr = districtMap.get(prof.district) || [];
          arr.push(prof);
          districtMap.set(prof.district, arr);
        }
        const districts = Array.from(districtMap.entries()).sort(([a], [b]) => a.localeCompare(b));
        const mhCorridors = getAllCorridors().filter((c) => c.state === "Maharashtra");
        const mhParks = getAllIndustrialParks().filter((p) => p.location.includes("Maharashtra"));
        const blueCollarServices = ACS_SERVICES.filter((s) =>
          [
            "loading-unloading-labour",
            "warehouse-manpower-supply",
            "industrial-factory-workers",
            "industrial-electrician-contractors",
            "commercial-plumbing-contractors",
            "hvac-ac-maintenance-staffing",
            "carpentry-painting-civil-labour",
            "office-support-peon-pantry-staff",
            "commercial-shifting-relocation-labour",
            "security-guard",
          ].includes(s.slug)
        );

        return (
          <>
            {/* Maharashtra Statutory & Mathadi Compliance Shield Banner */}
            <section className="bg-sky-50 border-y border-sky-100 py-8">
              <div className="container-acs">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <span className="badge-sky mb-2 inline-block">⚖️ Maharashtra MIDC &amp; Mathadi Shield</span>
                    <h2 className="text-navy font-roboto font-bold text-xl sm:text-2xl">
                      100% Compliant with Maharashtra Minimum Wages Zone I/II/III &amp; Mathadi Act Sec 5/22
                    </h2>
                    <p className="text-slate-600 text-sm mt-1 max-w-3xl">
                      Full Shops &amp; Engineering Industry wage parity (Jul–Dec 2026), MLWF (₹25/₹75), EPF (13%), ESIC (3.25%), and dispute-free mechanized warehouse handling across Mumbai MMR, Bhiwandi, Chakan, Taloja, JNPT, Nashik &amp; Nagpur.
                    </p>
                  </div>
                  <Link
                    href="/procurement/security-minimum-wages-maharashtra"
                    className="btn-primary text-xs shrink-0 whitespace-nowrap"
                  >
                    View Maharashtra Rate Card →
                  </Link>
                </div>
              </div>
            </section>

            {/* Districts & MIDC Hubs Grid */}
            <section className="section-py bg-slate-50 border-t border-slate-200">
              <div className="container-acs">
                <div className="text-center mb-10">
                  <p className="section-label">All {districts.length} Maharashtra Regions Covered</p>
                  <h2 className="text-navy">Maharashtra District &amp; MIDC Industrial Cluster Network</h2>
                  <div className="divider-sky mx-auto" />
                  <p className="text-gray-600 mt-3 text-sm max-w-2xl mx-auto">
                    Active blue-collar manpower, Soft IFM, ITI staffing &amp; security deployment across {mhProfiles.length} Maharashtra hubs and MIDC belts.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {districts.map(([district, hubs]) => (
                    <div key={district} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                        <h3 className="font-roboto font-bold text-navy text-base">{district}</h3>
                        <span className="text-xs font-mono bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full">
                          {hubs.length} {hubs.length === 1 ? "Hub" : "Hubs"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {hubs.map((h) => (
                          <Link
                            key={h.slug}
                            href={`/location/${h.slug}`}
                            className="text-xs px-2.5 py-1 rounded-md bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border border-slate-200 hover:border-sky-300 transition-colors"
                          >
                            {h.name} (Z-{h.wageZone})
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Blue-Collar & Industrial Trades + Corridors */}
            <section className="section-py bg-white border-t border-slate-200">
              <div className="container-acs">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div>
                    <p className="section-label">10 Blue-Collar &amp; Facility Pillars</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">Maharashtra Trade Verticals</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {blueCollarServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="p-3.5 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/40 transition-all block"
                        >
                          <div className="font-bold text-sm text-navy">{svc.icon} {svc.shortName}</div>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">{svc.description}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="section-label">MIDC Auto Belts, 3PL Parks &amp; JNPT</p>
                    <h2 className="text-navy text-2xl font-roboto font-bold mb-4">Maharashtra Corridors &amp; Industrial Parks</h2>
                    <div className="space-y-3">
                      {mhCorridors.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/corridors/${c.slug}`}
                          className="block p-3.5 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50 transition-colors"
                        >
                          <div className="font-bold text-sm text-navy">🛣️ {c.name}</div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{c.description}</p>
                        </Link>
                      ))}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {mhParks.map((p) => (
                          <Link
                            key={p.slug}
                            href={`/industrial-parks/${p.slug}`}
                            className="p-3 rounded-xl border border-slate-200 hover:border-sky-400 hover:bg-sky-50/30 transition-colors"
                          >
                            <div className="font-bold text-xs text-navy">🏭 {p.name}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{p.location}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      })()}

      <section className="py-10 bg-navy text-white text-center">
        <div className="container-acs">
          <h2 className="text-white font-roboto font-bold text-2xl mb-3">Need ACS Services in {stateName}?</h2>
          <p className="text-gray-300 mb-6 text-sm max-w-lg mx-auto">
            {stateSlug === "karnataka"
              ? "ISO 9001:2015 · 25+ years · Itemised staffing & facility scopes · Direct Karnataka desk"
              : "PSARA licensed · ISO 9001:2015 · 25+ years · Full statutory compliance · 24-72 hour deployment"}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-primary">Get Free Consultation</Link>
            <a href={`tel:${getRegionalPhone(stateSlug).replace(/[^+\d]/g, "")}`} className="btn-secondary">📞 {getRegionalPhone(stateSlug)}</a>
          </div>
        </div>
      </section>
    </>
  );
}