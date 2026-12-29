// src/app/location/page.tsx
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { ACS_CITIES, ACS_STATES } from "@/lib/cities";
import LocationDirectoryClient from "@/components/location/LocationDirectoryClient";

export const metadata: Metadata = {
  title: "Pan-India Manpower, IFM, ITI Technical & Security Directory (850+ Cities) | ACS",
  description:
    "Explore ACS's pan-India workforce directory across 850+ cities: Direct Blue-Collar & Factory Manpower, Integrated Facility Management (IFM) & ITI Technical Staffing in Karnataka, Maharashtra, West Bengal & Delhi NCR (PSARA Security in WB & Jharkhand).",
  alternates: { canonical: `${siteConfig.url}/location` },
  openGraph: {
    title: "Pan-India Manpower, IFM, ITI Technical & Security Directory (850+ Cities) | ACS",
    description:
      "Blue-collar factory & warehouse manpower, Soft IFM, and ITI technical staffing across West Bengal, Karnataka, Maharashtra, Delhi NCR & 850+ cities (PSARA Security in WB & Jharkhand).",
    url: `${siteConfig.url}/location`,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function LocationHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Pan-India Directory",
        item: `${siteConfig.url}/location`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <LocationDirectoryClient
        allCities={ACS_CITIES}
        allStates={ACS_STATES}
      />
    </>
  );
}