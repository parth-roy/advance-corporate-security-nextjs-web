// src/app/[city]/[itiSlug]/page.tsx
// ============================================================
// ACS — Tier 3 City × ITI Trade Programmatic SEO Page
// Matches clean flat PDF URL spec: /[city]/iti-[trade]-manpower
// Strictly validates both city hub & iti-*-manpower trade slug
// Pre-renders Wave-1 priority combinations + supports full dynamicParams ISR
// ============================================================

import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { siteConfig } from "@/lib/config";
import {
  ITI_TRADES,
  getItiTradeByUrlSlug,
  getRelatedItiTrades,
} from "@/lib/data/iti-trades";
import {
  ITI_LOCATIONS,
  getItiLocationBySlug,
  getNearbyItiLocations,
} from "@/lib/data/iti-locations";
import { buildItiPageContent } from "@/lib/data/iti-content-engine";
import ItiServicePageTemplate from "@/components/iti/ItiServicePageTemplate";

interface Params {
  city: string;
  itiSlug: string;
}

export const dynamicParams = true;

export async function generateStaticParams(): Promise<Params[]> {
  const wave1Locations = ITI_LOCATIONS.filter((l) => l.wave === 1);
  const wave1Trades = ITI_TRADES.filter((t) => t.isWave1Priority);

  const params: Params[] = [];
  for (const loc of wave1Locations) {
    for (const trade of wave1Trades) {
      params.push({ city: loc.slug, itiSlug: trade.urlSlug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { city, itiSlug } = await params;
  const location = getItiLocationBySlug(city);
  const trade = getItiTradeByUrlSlug(itiSlug);
  if (!location || !trade) return {};

  const content = buildItiPageContent(trade, location);
  const canonicalUrl = `${siteConfig.url}/${location.slug}/${trade.urlSlug}`;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: canonicalUrl,
      images: [{ url: "/images/placement-servicesw.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function CityItiTradePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { city, itiSlug } = await params;

  const location = getItiLocationBySlug(city);
  const trade = getItiTradeByUrlSlug(itiSlug);
  if (!location || !trade) notFound();

  // Consolidate aliases permanently to canonical slug
  if (location.slug !== city || trade.urlSlug !== itiSlug) {
    permanentRedirect(`/${location.slug}/${trade.urlSlug}`);
  }

  const relatedTrades = getRelatedItiTrades(trade, 8);
  const nearbyLocations = getNearbyItiLocations(location, 5);
  const pageUrl = `${siteConfig.url}/${location.slug}/${trade.urlSlug}`;

  return (
    <ItiServicePageTemplate
      trade={trade}
      location={location}
      relatedTrades={relatedTrades}
      nearbyLocations={nearbyLocations}
      pageUrl={pageUrl}
    />
  );
}
