import type { Metadata } from "next";
import { buildSouthIndiaOrKaMetadata } from "@/lib/karnataka/page-meta";
import { BENGALURU_SEO_CORRIDORS } from "@/lib/data/bengaluru-seo-corridors";
import SouthIndiaPageView from "@/components/south-india/SouthIndiaPageView";

const page = BENGALURU_SEO_CORRIDORS["devanahalli-kiadb-aerospace"];

export const metadata: Metadata = buildSouthIndiaOrKaMetadata(page);

export default function Page() {
  return <SouthIndiaPageView page={page} />;
}
