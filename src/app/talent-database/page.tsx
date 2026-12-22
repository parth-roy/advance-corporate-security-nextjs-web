import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import TalentDatabaseClient from "@/components/talent/TalentDatabaseClient";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Talent Database — Verified Workforce & Manpower Directory | Advance Corporate Security",
  description:
    "Browse Advance Corporate Security's privacy-protected, verified workforce and manpower talent directory across India. Filter by state, city, trade, and verification status.",
  alternates: {
    canonical: `${siteConfig.url}/talent-database`,
  },
  openGraph: {
    title: "Verified Workforce Talent Database | Advance Corporate Security",
    description:
      "Search deduplicated, verified security guards, technicians, housekeeping, and industrial manpower across India.",
    url: `${siteConfig.url}/talent-database`,
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function fetchInitial() {
  try {
    const [listRes, facetsRes] = await Promise.all([
      fetch(`${siteConfig.apiUrl}/api/talent?page=1&limit=18`, { next: { revalidate: 3600 } }),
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

export default async function TalentDatabasePage() {
  const { initialData, initialFacets } = await fetchInitial();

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
        ],
      },
      {
        "@type": "EmploymentAgency",
        name: siteConfig.name,
        url: `${siteConfig.url}/talent-database`,
        areaServed: "India",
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
            <span className="text-white">Talent Database</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Verified Talent Database
          </h1>
          <p className="text-slate-200 mt-2 max-w-2xl text-sm sm:text-base">
            Explore our active, deduplicated workforce pool across security, facility management, housekeeping, and skilled industrial trades. Candidate phone numbers remain masked for privacy.
          </p>
        </div>
      </section>
      <TalentDatabaseClient initialData={initialData} initialFacets={initialFacets} />
    </main>
  );
}
