import type { Metadata } from "next";
import { buildSouthIndiaOrKaMetadata } from "@/lib/karnataka/page-meta";
import { BENGALURU_SEO_SERVICES } from "@/lib/data/bengaluru-seo-services";
import SouthIndiaPageView from "@/components/south-india/SouthIndiaPageView";

const page = BENGALURU_SEO_SERVICES["loading-unloading-hamali"];

export const metadata: Metadata = buildSouthIndiaOrKaMetadata(page);

export default function Page() {
  return <SouthIndiaPageView page={page} />;
}
