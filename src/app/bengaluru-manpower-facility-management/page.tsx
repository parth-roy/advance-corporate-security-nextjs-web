import type { Metadata } from "next";
import { buildSouthIndiaOrKaMetadata } from "@/lib/karnataka/page-meta";
import { siteConfig } from "@/lib/config";
import { serializeJsonLd } from "@/lib/schema";
import { SOUTH_INDIA_PAGES } from "@/lib/data/south-india-hubs";
import SouthIndiaPageView from "@/components/south-india/SouthIndiaPageView";

const page = SOUTH_INDIA_PAGES["bengaluru-hub"];

export const metadata: Metadata = buildSouthIndiaOrKaMetadata(page);

const hubGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": siteConfig.entityId,
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/acs-official-logo.avif`,
      foundingDate: String(siteConfig.foundedYear),
    },
    {
      "@type": "EmploymentAgency",
      "@id": `${siteConfig.url}/#localbusiness-bengaluru`,
      name: "Advance Corporate Security, Bengaluru Regional Office",
      parentOrganization: { "@id": siteConfig.entityId },
      url: `${siteConfig.url}/bengaluru-manpower-facility-management`,
      image: `${siteConfig.url}/images/og-default.jpg`,
      telephone: "+919331488999",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector, HSR Layout",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560102",
        addressCountry: "IN",
      },
      areaServed: [
        "Bengaluru",
        "Peenya",
        "Nelamangala",
        "Dobbaspet",
        "Bommasandra",
        "Jigani",
        "Electronic City",
        "Whitefield",
        "Hoskote",
        "Devanahalli",
        "Bidadi",
      ],
      knowsAbout: [
        "Industrial manpower outsourcing",
        "Karnataka minimum wages",
        "EPF and ESIC documentation",
        "Contract labour under the OSH Code",
      ],
      sameAs: [siteConfig.gbp.karnataka],
    },
    {
      "@type": "Service",
      "@id": `${siteConfig.url}/bengaluru-manpower-facility-management#service`,
      url: `${siteConfig.url}/bengaluru-manpower-facility-management`,
      name: "Industrial manpower and facility services in Bengaluru",
      provider: {
        "@id": `${siteConfig.url}/#localbusiness-bengaluru`,
      },
      areaServed: { "@type": "City", name: "Bengaluru" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Karnataka services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Industrial manpower outsourcing" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Warehouse loaders and helpers" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Factory helpers" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Soft facility management and housekeeping" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "MEP technicians" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Direct placement" } },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://advancecorporatesecurity.com/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Bengaluru",
          item: "https://advancecorporatesecurity.com/bengaluru-manpower-facility-management",
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(hubGraphJsonLd) }}
      />
      <SouthIndiaPageView page={page} skipDefaultGraph />
    </>
  );
}
