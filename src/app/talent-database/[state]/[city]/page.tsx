import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import TalentDatabaseClient from "@/components/talent/TalentDatabaseClient";

export const revalidate = 3600;

function slugToTitle(slug: string) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

async function fetchCityTalent(state: string, city: string) {
  try {
    const [listRes, facetsRes] = await Promise.all([
      fetch(
        `${siteConfig.apiUrl}/api/talent?state=${encodeURIComponent(state)}&city=${encodeURIComponent(city)}&page=1&limit=18`,
        { next: { revalidate: 3600 } }
      ),
      fetch(`${siteConfig.apiUrl}/api/talent/facets`, { next: { revalidate: 3600 } }),
    ]);
    const listJson = listRes.ok ? await listRes.json() : null;
    const facetsJson = facetsRes.ok ? await facetsRes.json() : null;
    return {
      initialData: listJson?.success ? listJson.data : undefined,
      initialFacets: facetsJson?.success ? facetsJson.data : undefined,
    };
  } catch {
    return { initialData: undefined, initialFacets: undefined };
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state, city } = await params;
  const cityLabel = slugToTitle(city);
  const stateLabel = slugToTitle(state);
  const { initialData } = await fetchCityTalent(state, city);
  const isIndexable = Boolean(initialData?.indexable);
  const canonicalUrl = `${siteConfig.url}/talent-database/${state}/${city}`;

  return {
    title: `Verified Workforce & Talent Database in ${cityLabel}, ${stateLabel} | ACS`,
    description: `Explore privacy-protected, verified security, facility, and industrial manpower profiles in ${cityLabel}, ${stateLabel}. Request direct deployment callbacks.`,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `Talent Database — ${cityLabel}, ${stateLabel} | Advance Corporate Security`,
      description: `Browse verified workforce availability in ${cityLabel}, ${stateLabel}.`,
      url: canonicalUrl,
      type: "website",
    },
    robots: {
      index: isIndexable,
      follow: true,
    },
  };
}

export default async function CityTalentDatabasePage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const cityLabel = slugToTitle(city);
  const stateLabel = slugToTitle(state);
  const { initialData, initialFacets } = await fetchCityTalent(state, city);
  const canonicalUrl = `${siteConfig.url}/talent-database/${state}/${city}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Talent Database",
            item: `${siteConfig.url}/talent-database`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${cityLabel}, ${stateLabel}`,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: `Verified Workforce & Manpower Supply in ${cityLabel}`,
        areaServed: `${cityLabel}, ${stateLabel}`,
        provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <nav className="text-xs text-sky-200 mb-3 flex items-center gap-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/talent-database" className="hover:underline">Talent Database</Link>
            <span>/</span>
            <span className="text-white">{cityLabel}, {stateLabel}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Talent Database — {cityLabel}, {stateLabel}
          </h1>
          <p className="text-slate-200 mt-2 max-w-2xl text-sm sm:text-base">
            Privacy-protected profiles of active workers and skilled technicians in {cityLabel}. Request a callback for verified deployment.
          </p>
        </div>
      </section>
      <TalentDatabaseClient
        initialState={state}
        initialCity={city}
        initialData={initialData}
        initialFacets={initialFacets}
      />
    </main>
  );
}
