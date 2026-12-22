import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/config";

export const revalidate = 3600;

export async function GET() {
  const today = new Date().toISOString().split("T")[0];
  const urls: string[] = [`${siteConfig.url}/talent-database`];

  try {
    const resp = await fetch(`${siteConfig.apiUrl}/api/talent/sitemap-data`, {
      next: { revalidate: 3600 },
    });
    if (resp.ok) {
      const json = await resp.json();
      const cities: Array<{ stateSlug: string; citySlug: string }> =
        json?.data?.cities || [];
      for (const c of cities) {
        urls.push(`${siteConfig.url}/talent-database/${c.stateSlug}/${c.citySlug}`);
      }
    }
  } catch {
    // Emit hub URL even if API is temporarily unreachable during build
  }

  const uniqueUrls = Array.from(new Set(urls));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
