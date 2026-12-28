import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { BENGALURU_SEO_SERVICES } from "@/lib/data/bengaluru-seo-services";
import SouthIndiaPageView from "@/components/south-india/SouthIndiaPageView";

const page = BENGALURU_SEO_SERVICES["loading-unloading-hamali"];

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
