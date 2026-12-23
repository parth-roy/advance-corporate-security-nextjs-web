import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { getSouthIndiaJobBySlug } from "@/lib/data/south-india-jobs";
import SouthIndiaJobView from "@/components/jobs/SouthIndiaJobView";

const job = getSouthIndiaJobBySlug("iti-electrician-hvac-mep-technician-south-india")!;

export const metadata: Metadata = {
  title: { absolute: job.metaTitle },
  description: job.metaDescription,
  alternates: { canonical: `${siteConfig.url}${job.path}` },
  openGraph: { title: job.metaTitle, description: job.metaDescription, url: `${siteConfig.url}${job.path}` },
};

export default function Page() {
  return <SouthIndiaJobView job={job} />;
}
