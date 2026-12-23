import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { SOUTH_INDIA_PAGES } from "@/lib/data/south-india-hubs";
import SouthIndiaPageView from "@/components/south-india/SouthIndiaPageView";

const page = SOUTH_INDIA_PAGES["chennai-sri-city-hub"];

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: `${siteConfig.url}${page.path}` },
  openGraph: { title: page.metaTitle, description: page.metaDescription, url: `${siteConfig.url}${page.path}` },
};

export default function Page() {
  return <SouthIndiaPageView page={page} />;
}
