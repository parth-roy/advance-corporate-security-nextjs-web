// src/lib/karnataka/page-meta.ts
// Single immutable model selector for Karnataka dedicated page Metadata (KA-01 + KA-08 + KA-09)
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import type { SouthIndiaPageData } from "@/lib/data/south-india-hubs";
import { getKaCopyOverride } from "./appendix-copy";
import { kaMeta } from "./metadata";

export function buildSouthIndiaOrKaMetadata(page: SouthIndiaPageData): Metadata {
  const override = getKaCopyOverride(page.key, page.path, page.region);
  if (override) {
    return kaMeta({
      path: page.path,
      title: override.metaTitle,
      description: override.metaDescription,
      keywords: page.keywords,
    });
  }

  return {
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
}
