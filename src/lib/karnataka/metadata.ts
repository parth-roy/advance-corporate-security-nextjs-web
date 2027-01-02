// src/lib/karnataka/metadata.ts
// ============================================================
// ACS — Karnataka Typed Metadata Helper (KA-09)
// Ensures ONE final "| ACS" suffix via `title.absolute`, clean canonical
// derived from `siteConfig.url`, matching OG/Twitter fields, and zero mutation
// of root `src/app/layout.tsx`.
// ============================================================

import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { normalizeCanonicalPath } from "./scope";

export interface KaMetaInput {
  /** Resolved canonical path (e.g. "/bengaluru/warehouse-manpower"). */
  path: string;
  /** Page title WITH OR WITHOUT a trailing "| ACS" / "| Advance Corporate Security" suffix. */
  title: string;
  description: string;
  keywords?: string[];
  robots?: Metadata["robots"];
  ogImage?: string;
}

const TERMINAL_ACS_SUFFIX =
  /(?:\s*\|\s*(?:ACS|Advance Corporate Security))+\s*$/i;

/**
 * Strips ONLY repeated terminal brand suffixes (`| ACS`, `| Advance Corporate Security`)
 * while preserving intentional internal separators such as "Pickers & packers".
 */
export function stripTerminalAcsSuffix(rawTitle: string): string {
  return (rawTitle || "").trim().replace(TERMINAL_ACS_SUFFIX, "").trim();
}

/**
 * Builds absolute single-suffix Metadata for Karnataka pages so the root layout's
 * `template: "%s | ACS"` cannot append a second `| ACS`.
 */
export function kaMeta(input: KaMetaInput): Metadata {
  const normPath = normalizeCanonicalPath(input.path) || "/";
  const url = new URL(normPath, siteConfig.url).href;
  const cleanTitle = stripTerminalAcsSuffix(input.title);
  const label = `${cleanTitle} | ACS`;
  const ogImg = input.ogImage || "/images/og-default.jpg";

  return {
    title: { absolute: label },
    description: input.description.trim(),
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords } : {}),
    alternates: { canonical: url },
    ...(input.robots ? { robots: input.robots } : {}),
    openGraph: {
      title: label,
      description: input.description.trim(),
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImg, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: label,
      description: input.description.trim(),
      images: [ogImg],
    },
  };
}
