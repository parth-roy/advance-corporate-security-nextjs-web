import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { BENGALURU_SEO_CORRIDORS } from "@/lib/data/bengaluru-seo-corridors";
import SouthIndiaPageView from "@/components/south-india/SouthIndiaPageView";

const page = BENGALURU_SEO_CORRIDORS["bidadi-harohalli"];

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  keywords: page.keywords,
  alternates: { canonical: `${siteConfig.url}${page.path}` },
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url: `${siteConfig.url}${page.path}`,
  },
};

export default function Page() {
  return <SouthIndiaPageView page={page} />;
}
