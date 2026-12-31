import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ACS_CITIES } from "../src/lib/cities.ts";
import { ACS_SERVICES } from "../src/lib/services.ts";
import { ACS_INDUSTRIES } from "../src/lib/industries.ts";
import { getAllCorridors } from "../src/lib/corridors.ts";
import { getAllIndustrialParks } from "../src/lib/industrialParks.ts";
import { getAllInsights } from "../src/lib/insights.ts";
import { getAllCaseStudies } from "../src/lib/caseStudies.ts";
import {
  isWBCityIndexable,
  isWBIndustryComboIndexable,
} from "../src/lib/wb-content-quality.ts";
import {
  isMHCityIndexable,
  isMHIndustryComboIndexable,
} from "../src/lib/mh-content-quality.ts";
import {
  isKACityIndexable,
  isKAIndustryComboIndexable,
} from "../src/lib/ka-content-quality.ts";
import { ITI_TRADES } from "../src/lib/data/iti-trades.ts";
import {
  ITI_LOCATIONS,
  getItiStatesSummary,
  getItiZoneHubs,
} from "../src/lib/data/iti-locations.ts";
import { BENGALURU_MONEY_PAGE_SLUGS } from "../src/lib/data/bengaluru-money-pages.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "../public");
const BASE_URL = "https://advancecorporatesecurity.com";
const TODAY = new Date().toISOString().split("T")[0];

/**
 * Core West Bengal B2B Blue-Collar & MEP trades partitioned into
 * dedicated `sitemap-manpower-combos.xml` (excluded from category-level
 * facility/manpower sitemaps to avoid duplicate child-sitemap URLs).
 */
const BLUE_COLLAR_COMBO_SLUGS = new Set([
  "loading-unloading-labour",
  "warehouse-manpower-supply",
  "industrial-factory-workers",
  "industrial-electrician-contractors",
  "commercial-plumbing-contractors",
  "hvac-ac-maintenance-staffing",
  "carpentry-painting-civil-labour",
  "office-support-peon-pantry-staff",
  "commercial-shifting-relocation-labour",
]);

function generateUrlXml(
  entries: Array<{ loc: string; lastmod?: string; changefreq?: string; priority?: string }>
) {
  const items = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ""}
    <changefreq>${e.changefreq || "monthly"}</changefreq>
    <priority>${e.priority || "0.8"}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>`;
}

async function generateIndexXml(sitemaps: string[]) {
  const items = await Promise.all(
    sitemaps.map(async (s) => {
      let lastmod = TODAY;
      try {
        const stat = await fs.stat(path.join(PUBLIC_DIR, s));
        lastmod = stat.mtime.toISOString().split("T")[0];
      } catch {
        // Dynamic sitemap route (e.g. sitemap-talent.xml) served at runtime
      }
      return `  <sitemap>
    <loc>${BASE_URL}/${s}</loc>
    <lastmod>${lastmod}</lastmod>
  </sitemap>`;
    })
  );

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items.join("\n")}
</sitemapindex>`;
}

async function main() {
  console.log("Generating segmented XML sitemaps for ACS...");

  const corridors = getAllCorridors();
  const parks = getAllIndustrialParks();
  const wbCities = ACS_CITIES.filter((c) => c.state === "West Bengal");
  const indexableWbCities = wbCities.filter((c) => isWBCityIndexable(c.slug));
  const coreIndustrialWbCities = wbCities.filter((c) => isWBIndustryComboIndexable(c.slug));

  const mhCities = ACS_CITIES.filter((c) => c.state === "Maharashtra");
  const indexableMhCities = mhCities.filter((c) => isMHCityIndexable(c.slug));
  const coreIndustrialMhCities = mhCities.filter((c) => isMHIndustryComboIndexable(c.slug));

  const kaCities = ACS_CITIES.filter((c) => c.state === "Karnataka");
  const indexableKaCities = kaCities.filter((c) => isKACityIndexable(c.slug));
  const coreIndustrialKaCities = kaCities.filter((c) => isKAIndustryComboIndexable(c.slug));

  const insights = getAllInsights();
  const caseStudies = getAllCaseStudies();

  // 1. Core pages, Procurement & Industry Sector hubs
  const coreUrls = [
    { loc: `${BASE_URL}/`, priority: "1.0", changefreq: "weekly" },
    { loc: `${BASE_URL}/about`, priority: "0.8" },
    { loc: `${BASE_URL}/services`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/procurement`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/procurement/agency-comparison`, priority: "0.95", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/gem-security-tender-checklist`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/monthly-compliance-pack-template`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/psara-license-verification-checklist`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/how-to-read-a-manpower-cost-sheet`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/security-minimum-wages-west-bengal`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/security-minimum-wages-maharashtra`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/minimum-wages-karnataka`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/procurement/workforce-capacity-and-payroll-model`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/sitemap`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/lp/industrial-security`, priority: "0.85", changefreq: "monthly" },
    { loc: `${BASE_URL}/insights`, priority: "0.95", changefreq: "weekly" },
    ...insights.map((article) => ({
      loc: `${BASE_URL}/insights/${article.slug}`,
      priority: "0.90",
      changefreq: "monthly",
    })),
    { loc: `${BASE_URL}/case-studies`, priority: "0.95", changefreq: "weekly" },
    ...caseStudies.map((cs) => ({
      loc: `${BASE_URL}/case-studies/${cs.slug}`,
      priority: "0.90",
      changefreq: "monthly",
    })),
    { loc: `${BASE_URL}/sectors`, priority: "0.9", changefreq: "weekly" },
    { loc: `${BASE_URL}/tenders`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/compliance`, priority: "0.85", changefreq: "monthly" },
    { loc: `${BASE_URL}/rate-card-calculator`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/request-audit`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/credentials`, priority: "0.90", changefreq: "monthly" },
    { loc: `${BASE_URL}/services/integrated-facility-management`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/services/ex-servicemen-manpower-india`, priority: "0.92", changefreq: "weekly" },
    { loc: `${BASE_URL}/quote`, priority: "0.95", changefreq: "weekly" },
    ...ACS_INDUSTRIES.map((ind) => ({
      loc: `${BASE_URL}/sectors/${ind.slug}`,
      priority: "0.85",
      changefreq: "monthly",
    })),
    { loc: `${BASE_URL}/contact`, priority: "0.8" },
    { loc: `${BASE_URL}/clients`, priority: "0.7" },
    { loc: `${BASE_URL}/careers`, priority: "0.7", changefreq: "weekly" },
    { loc: `${BASE_URL}/gallery`, priority: "0.6" },
    { loc: `${BASE_URL}/location`, priority: "0.90", changefreq: "weekly" },
  ];
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-core.xml"), generateUrlXml(coreUrls), "utf8");
  console.log(`✅ sitemap-core.xml generated (${coreUrls.length} URLs)`);

  // 2. Industrial Corridors
  const corridorUrls = corridors.map((c) => ({
    loc: `${BASE_URL}/corridors/${c.slug}`,
    priority: c.state === "West Bengal" ? "0.95" : "0.90",
    changefreq: "weekly",
  }));
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-corridors.xml"), generateUrlXml(corridorUrls), "utf8");
  console.log(`✅ sitemap-corridors.xml generated (${corridorUrls.length} URLs)`);

  // 3. Grade-A Industrial Parks & SEZs
  const parkUrls = parks.map((p) => ({
    loc: `${BASE_URL}/industrial-parks/${p.slug}`,
    priority: "0.95",
    changefreq: "weekly",
  }));
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-industrial-parks.xml"), generateUrlXml(parkUrls), "utf8");
  console.log(`✅ sitemap-industrial-parks.xml generated (${parkUrls.length} URLs)`);

  // 4. States (Pan-India state hubs; West Bengal priority boosted)
  const uniqueStateSlugs = Array.from(new Set(ACS_CITIES.map((c) => c.stateSlug)));
  const stateUrls = uniqueStateSlugs.map((slug) => ({
    loc: `${BASE_URL}/location/state/${slug}`,
    priority: slug === "west-bengal" ? "0.95" : "0.75",
    changefreq: slug === "west-bengal" ? "weekly" : "monthly",
  }));
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-states.xml"), generateUrlXml(stateUrls), "utf8");
  console.log(`✅ sitemap-states.xml generated (${stateUrls.length} URLs)`);

  // 5. City deployment hubs (Pan-India excluding WB/MH/KA which live in their dedicated state sitemaps)
  const dedicatedStateSet = new Set(["West Bengal", "Maharashtra", "Karnataka"]);
  const cityUrls = ACS_CITIES
    .filter((c) => !dedicatedStateSet.has(c.state))
    .map((c) => ({
      loc: `${BASE_URL}/location/${c.slug}`,
      priority: c.tier === 1 ? "0.85" : c.tier === 2 ? "0.75" : "0.6",
      changefreq: c.tier === 1 ? "weekly" : "monthly",
    }));
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-cities.xml"), generateUrlXml(cityUrls), "utf8");
  console.log(`✅ sitemap-cities.xml generated (${cityUrls.length} pan-India non-WB/MH/KA city URLs)`);

  // Helper to guard against submitting noindex Tier-3 peripheral combinations and avoid duplicating dedicated WB/MH/KA sitemaps
  const isCityAllowedInCategorySitemap = (city: (typeof ACS_CITIES)[number]) => {
    if (dedicatedStateSet.has(city.state)) return false;
    return true;
  };

  // 6. Security & Safety (Pan-India outside WB/MH/KA)
  const securityServices = ACS_SERVICES.filter((s) => s.category === "security");
  const securityUrls: Array<{ loc: string; priority: string }> = [
    { loc: `${BASE_URL}/services/security-safety`, priority: "0.9" },
    ...securityServices.map((s) => ({ loc: `${BASE_URL}/services/${s.slug}`, priority: "0.85" })),
  ];
  for (const s of securityServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedInCategorySitemap(city)) continue;
      securityUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.85" : "0.75",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-security.xml"), generateUrlXml(securityUrls), "utf8");
  console.log(`✅ sitemap-security.xml generated (${securityUrls.length} URLs)`);

  // 7. Facility Management (Pan-India outside WB/MH/KA)
  const facilityServices = ACS_SERVICES.filter((s) => s.category === "facility");
  const facilityUrls: Array<{ loc: string; priority: string }> = [
    { loc: `${BASE_URL}/services/facility-management`, priority: "0.9" },
    ...facilityServices.map((s) => ({ loc: `${BASE_URL}/services/${s.slug}`, priority: "0.85" })),
  ];
  for (const s of facilityServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedInCategorySitemap(city)) continue;
      facilityUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.85" : "0.7",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-facility.xml"), generateUrlXml(facilityUrls), "utf8");
  console.log(`✅ sitemap-facility.xml generated (${facilityUrls.length} URLs)`);

  // 8. Manpower & Staffing (Pan-India outside WB/MH/KA)
  const manpowerServices = ACS_SERVICES.filter((s) => s.category === "manpower");
  const manpowerUrls: Array<{ loc: string; priority: string }> = [
    ...manpowerServices.map((s) => ({ loc: `${BASE_URL}/services/${s.slug}`, priority: "0.90" })),
  ];
  for (const s of manpowerServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedInCategorySitemap(city)) continue;
      manpowerUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.85" : "0.7",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-manpower.xml"), generateUrlXml(manpowerUrls), "utf8");
  console.log(`✅ sitemap-manpower.xml generated (${manpowerUrls.length} URLs)`);

  // 9. Priority West Bengal Blue-Collar Manpower & MEP Trade Combos (9 Trades × 130 Quality-Gated WB Hubs)
  const blueCollarServices = ACS_SERVICES.filter((s) => BLUE_COLLAR_COMBO_SLUGS.has(s.slug));
  const manpowerComboUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of blueCollarServices) {
    for (const city of indexableWbCities) {
      manpowerComboUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.80",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-manpower-combos.xml"),
    generateUrlXml(manpowerComboUrls),
    "utf8"
  );
  console.log(`✅ sitemap-manpower-combos.xml generated (${manpowerComboUrls.length} priority WB blue-collar URLs)`);

  // 9b. Priority Maharashtra Blue-Collar Manpower & MEP Trade Combos (9 Trades × Indexable MH Hubs)
  const mhManpowerComboUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of blueCollarServices) {
    for (const city of indexableMhCities) {
      mhManpowerComboUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.80",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-manpower-combos-mh.xml"),
    generateUrlXml(mhManpowerComboUrls),
    "utf8"
  );
  console.log(`✅ sitemap-manpower-combos-mh.xml generated (${mhManpowerComboUrls.length} priority MH blue-collar URLs)`);

  // 9c. Priority Karnataka Blue-Collar Manpower & MEP Trade Combos (9 Trades × Indexable KA Hubs)
  const kaManpowerComboUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of blueCollarServices) {
    for (const city of indexableKaCities) {
      kaManpowerComboUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.80",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-manpower-combos-ka.xml"),
    generateUrlXml(kaManpowerComboUrls),
    "utf8"
  );
  console.log(`✅ sitemap-manpower-combos-ka.xml generated (${kaManpowerComboUrls.length} priority KA blue-collar URLs)`);

  // 10. Horticulture & Green (Pan-India outside WB/MH/KA)
  const horticultureServices = ACS_SERVICES.filter((s) => s.category === "horticulture");
  const horticultureUrls: Array<{ loc: string; priority: string }> = [
    { loc: `${BASE_URL}/services/horticulture`, priority: "0.85" },
  ];
  for (const s of horticultureServices) {
    for (const city of ACS_CITIES) {
      if (!isCityAllowedInCategorySitemap(city)) continue;
      horticultureUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.75" : "0.65",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-horticulture.xml"), generateUrlXml(horticultureUrls), "utf8");
  console.log(`✅ sitemap-horticulture.xml generated (${horticultureUrls.length} URLs)`);

  // 11. West Bengal Priority State Sitemap (City Hubs + non-combo Service×City URLs; zero overlap with manpower-combos)
  const wbUrls: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: `${BASE_URL}/kolkata/ex-servicemen-security-guards`, priority: "0.95", changefreq: "weekly" },
  ];
  for (const city of wbCities) {
    wbUrls.push({
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.75",
      changefreq: "weekly",
    });
  }
  for (const s of ACS_SERVICES) {
    if (BLUE_COLLAR_COMBO_SLUGS.has(s.slug)) continue;
    for (const city of indexableWbCities) {
      wbUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.85" : "0.75",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-west-bengal.xml"), generateUrlXml(wbUrls), "utf8");
  console.log(
    `✅ sitemap-west-bengal.xml generated (${wbUrls.length} URLs across ${wbCities.length} WB hubs / ${indexableWbCities.length} quality-gated service hubs)`
  );

  // 11b. Maharashtra Priority State Sitemap (City Hubs + non-combo Service×City URLs; zero overlap with combos-mh)
  const mhUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const city of mhCities) {
    mhUrls.push({
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.75",
      changefreq: "weekly",
    });
  }
  for (const s of ACS_SERVICES) {
    if (BLUE_COLLAR_COMBO_SLUGS.has(s.slug)) continue;
    for (const city of indexableMhCities) {
      mhUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.85" : "0.75",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-maharashtra.xml"), generateUrlXml(mhUrls), "utf8");
  console.log(
    `✅ sitemap-maharashtra.xml generated (${mhUrls.length} URLs across ${mhCities.length} MH hubs / ${indexableMhCities.length} quality-gated service hubs)`
  );

  // 6 guard/security services blocked in Karnataka (PSARA held in WB & Jharkhand only)
  const KA_BLOCKED_GUARD_SLUGS = new Set([
    "security-guard",
    "armed-guard",
    "night-patrol",
    "executive-protection",
    "event-security",
    "industrial-security",
  ]);

  // 11c. Karnataka Priority State Sitemap (Money Pages + City Hubs + non-combo, non-guard Service×City URLs)
  const kaUrls: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: `${BASE_URL}/bengaluru/ex-servicemen-manpower`, priority: "0.95", changefreq: "weekly" },
  ];
  for (const moneySlug of BENGALURU_MONEY_PAGE_SLUGS) {
    kaUrls.push({
      loc: `${BASE_URL}/services/${moneySlug}`,
      priority: "0.98",
      changefreq: "weekly",
    });
  }
  for (const city of kaCities) {
    kaUrls.push({
      loc: `${BASE_URL}/location/${city.slug}`,
      priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.90" : "0.75",
      changefreq: "weekly",
    });
  }
  for (const s of ACS_SERVICES) {
    if (BLUE_COLLAR_COMBO_SLUGS.has(s.slug)) continue;
    if (KA_BLOCKED_GUARD_SLUGS.has(s.slug)) continue;
    for (const city of indexableKaCities) {
      kaUrls.push({
        loc: `${BASE_URL}/services/${s.slug}/${city.slug}`,
        priority: city.tier === 1 ? "0.95" : city.tier === 2 ? "0.85" : "0.75",
        changefreq: "weekly",
      });
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-karnataka.xml"), generateUrlXml(kaUrls), "utf8");
  console.log(
    `✅ sitemap-karnataka.xml generated (${kaUrls.length} URLs across ${kaCities.length} KA hubs / ${indexableKaCities.length} quality-gated service hubs)`
  );

  // 11d & 11e. Focused KA & MH 3-Tier Industrial Matrix Sitemaps (Core All-Rounder Services × Core B2B Industries)
  const coreMatrixServices = ACS_SERVICES.filter((s) =>
    [
      "security-guard",
      "housekeeping",
      "warehouse-manpower-supply",
      "industrial-factory-workers",
      "loading-unloading-labour",
      "industrial-electrician-contractors",
    ].includes(s.slug)
  );
  const coreB2BIndustries = ACS_INDUSTRIES.filter((ind) =>
    [
      "industrial-zones",
      "warehouses",
      "corporate",
      "hospitals",
      "msme-karkhanas",
    ].includes(ind.slug)
  );

  const kaMatrixUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of coreMatrixServices) {
    if (KA_BLOCKED_GUARD_SLUGS.has(s.slug)) continue;
    for (const city of coreIndustrialKaCities) {
      for (const ind of coreB2BIndustries) {
        kaMatrixUrls.push({
          loc: `${BASE_URL}/services/${s.slug}/${city.slug}/${ind.slug}`,
          priority: city.tier === 1 ? "0.90" : "0.80",
          changefreq: "weekly",
        });
      }
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-ka-matrix.xml"), generateUrlXml(kaMatrixUrls), "utf8");
  console.log(`✅ sitemap-ka-matrix.xml generated (${kaMatrixUrls.length} focused KA 3-tier B2B URLs)`);

  const mhMatrixUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of coreMatrixServices) {
    for (const city of coreIndustrialMhCities) {
      for (const ind of coreB2BIndustries) {
        mhMatrixUrls.push({
          loc: `${BASE_URL}/services/${s.slug}/${city.slug}/${ind.slug}`,
          priority: city.tier === 1 ? "0.90" : "0.80",
          changefreq: "weekly",
        });
      }
    }
  }
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-mh-matrix.xml"), generateUrlXml(mhMatrixUrls), "utf8");
  console.log(`✅ sitemap-mh-matrix.xml generated (${mhMatrixUrls.length} focused MH 3-tier B2B URLs)`);

  // 12. West Bengal Focused 3-Tier Matrix: Partition 1 — Core Security Services × Core WB Hubs × Core B2B Industries
  const wbSecCoreServices = securityServices.filter((s) =>
    ["security-guard", "armed-guard", "industrial-security", "surveillance-cctv"].includes(s.slug)
  );
  const wbMatrixSecUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of wbSecCoreServices) {
    for (const city of coreIndustrialWbCities) {
      for (const ind of coreB2BIndustries) {
        wbMatrixSecUrls.push({
          loc: `${BASE_URL}/services/${s.slug}/${city.slug}/${ind.slug}`,
          priority: city.tier === 1 ? "0.90" : "0.80",
          changefreq: "weekly",
        });
      }
    }
  }
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-wb-matrix-security.xml"),
    generateUrlXml(wbMatrixSecUrls),
    "utf8"
  );
  console.log(`✅ sitemap-wb-matrix-security.xml generated (${wbMatrixSecUrls.length} focused URLs)`);

  // 13. West Bengal Focused 3-Tier Matrix: Partition 2 — Core IFM & MEP Services × Core WB Hubs × Core B2B Industries
  const wbFacCoreServices = facilityServices.filter((s) =>
    ["housekeeping", "janitorial", "mep-maintenance", "pest-control"].includes(s.slug)
  );
  const wbMatrixFacUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of wbFacCoreServices) {
    for (const city of coreIndustrialWbCities) {
      for (const ind of coreB2BIndustries) {
        wbMatrixFacUrls.push({
          loc: `${BASE_URL}/services/${s.slug}/${city.slug}/${ind.slug}`,
          priority: city.tier === 1 ? "0.90" : "0.80",
          changefreq: "weekly",
        });
      }
    }
  }
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-wb-matrix-facility.xml"),
    generateUrlXml(wbMatrixFacUrls),
    "utf8"
  );
  console.log(`✅ sitemap-wb-matrix-facility.xml generated (${wbMatrixFacUrls.length} focused URLs)`);

  // 14. West Bengal Focused 3-Tier Matrix: Partition 3 — Core Manpower Services × Core WB Hubs × Core B2B Industries
  const wbManCoreServices = manpowerServices.filter((s) =>
    [
      "warehouse-manpower-supply",
      "industrial-factory-workers",
      "loading-unloading-labour",
      "industrial-electrician-contractors",
      "manpower-outsourcing",
    ].includes(s.slug)
  );
  const wbMatrixManUrls: Array<{ loc: string; priority: string; changefreq: string }> = [];
  for (const s of wbManCoreServices) {
    for (const city of coreIndustrialWbCities) {
      for (const ind of coreB2BIndustries) {
        wbMatrixManUrls.push({
          loc: `${BASE_URL}/services/${s.slug}/${city.slug}/${ind.slug}`,
          priority: city.tier === 1 ? "0.90" : "0.80",
          changefreq: "weekly",
        });
      }
    }
  }
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-wb-matrix-manpower.xml"),
    generateUrlXml(wbMatrixManUrls),
    "utf8"
  );
  console.log(`✅ sitemap-wb-matrix-manpower.xml generated (${wbMatrixManUrls.length} focused URLs)`);

  // 15. Track A ITI Technical Manpower Sharded Sitemaps (Wave-Gated, capped <= 5,000 URLs each)
  const itiFullMatrix = process.env.ITI_FULL_MATRIX === "true";
  const itiWave1And2Trades = itiFullMatrix
    ? ITI_TRADES
    : ITI_TRADES.filter((t) => t.isWave1Priority || t.isWave2Priority);
  const itiCoreTrades = itiFullMatrix
    ? ITI_TRADES
    : ITI_TRADES.filter((t) => t.isWave1Priority);

  const itiStates = getItiStatesSummary();
  const itiZoneHubs = getItiZoneHubs();

  const itiPillarUrls = [
    { loc: `${BASE_URL}/iti-technical-manpower`, priority: "0.95", changefreq: "weekly" },
    {
      loc: `${BASE_URL}/insights/india-iti-technical-manpower-wage-compliance-index-2026-27`,
      priority: "0.90",
      changefreq: "monthly",
    },
    ...ITI_TRADES.map((t) => ({
      loc: `${BASE_URL}/services/${t.urlSlug}`,
      priority: "0.90",
      changefreq: "weekly",
    })),
    ...itiStates.map((st) => ({
      loc: `${BASE_URL}/locations/${st.stateSlug}/iti-manpower`,
      priority: "0.90",
      changefreq: "weekly",
    })),
    ...itiZoneHubs.map((z) => ({
      loc: `${BASE_URL}/industrial-zones/${z.zoneHubSlug}-manpower`,
      priority: "0.85",
      changefreq: "weekly",
    })),
  ];
  await fs.writeFile(
    path.join(PUBLIC_DIR, "sitemap-iti-pillars.xml"),
    generateUrlXml(itiPillarUrls),
    "utf8"
  );
  console.log(`✅ sitemap-iti-pillars.xml generated (${itiPillarUrls.length} URLs)`);

  const buildItiStateMatrix = (stateSlug: string, tradesPool: typeof ITI_TRADES) => {
    const hubs = ITI_LOCATIONS.filter((l) => l.stateSlug === stateSlug);
    const urls: Array<{ loc: string; priority: string; changefreq: string }> = [];
    for (const loc of hubs) {
      for (const trade of tradesPool) {
        urls.push({
          loc: `${BASE_URL}/${loc.slug}/${trade.urlSlug}`,
          priority: loc.wave === 1 ? "0.90" : "0.80",
          changefreq: "monthly",
        });
      }
    }
    return urls;
  };

  const itiWbUrls = buildItiStateMatrix("west-bengal", itiWave1And2Trades);
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-wb.xml"), generateUrlXml(itiWbUrls), "utf8");
  console.log(`✅ sitemap-iti-wb.xml generated (${itiWbUrls.length} URLs)`);

  const itiKaUrls = buildItiStateMatrix("karnataka", itiWave1And2Trades);
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-ka.xml"), generateUrlXml(itiKaUrls), "utf8");
  console.log(`✅ sitemap-iti-ka.xml generated (${itiKaUrls.length} URLs)`);

  const itiMhUrls = buildItiStateMatrix("maharashtra", itiWave1And2Trades);
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-mh.xml"), generateUrlXml(itiMhUrls), "utf8");
  console.log(`✅ sitemap-iti-mh.xml generated (${itiMhUrls.length} URLs)`);

  const buildPanIndiaItiRegion = (macroRegion: "north" | "west" | "south" | "east") => {
    const excluded = new Set(["west-bengal", "karnataka", "maharashtra"]);
    const hubs = ITI_LOCATIONS.filter(
      (l) => l.macroRegion === macroRegion && !excluded.has(l.stateSlug)
    );
    const urls: Array<{ loc: string; priority: string; changefreq: string }> = [];
    for (const loc of hubs) {
      for (const trade of itiCoreTrades) {
        urls.push({
          loc: `${BASE_URL}/${loc.slug}/${trade.urlSlug}`,
          priority: loc.wave <= 3 ? "0.80" : "0.75",
          changefreq: "monthly",
        });
      }
    }
    return urls;
  };

  const itiNorthUrls = buildPanIndiaItiRegion("north");
  const itiWestUrls = buildPanIndiaItiRegion("west");
  const itiSouthUrls = buildPanIndiaItiRegion("south");
  const itiEastUrls = buildPanIndiaItiRegion("east");

  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-pan-india-north.xml"), generateUrlXml(itiNorthUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-pan-india-west.xml"), generateUrlXml(itiWestUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-pan-india-south.xml"), generateUrlXml(itiSouthUrls), "utf8");
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-iti-pan-india-east.xml"), generateUrlXml(itiEastUrls), "utf8");
  console.log(
    `✅ Pan-India ITI sitemaps generated (N:${itiNorthUrls.length}, W:${itiWestUrls.length}, S:${itiSouthUrls.length}, E:${itiEastUrls.length})`
  );

  // 16. South India Hubs, Clusters, Kolkata HQ Hub & /jobs Engine
  const southIndiaUrls = [
    { loc: `${BASE_URL}/kolkata-security-manpower-services`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru-manpower-facility-management`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/manpower-supply`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/contract-labour-supply`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/factory-manpower`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/warehouse-manpower`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/loading-unloading-hamali`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/facility-management`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/housekeeping-services`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/mep-technicians`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/peenya-nelamangala`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/bommasandra-jigani-chandapura`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/whitefield-hoskote-malur`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/hsr-layout-orr-bellandur`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/electronic-city-bommanahalli`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/devanahalli-kiadb-aerospace`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/bengaluru/bidadi-harohalli`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/chennai-sri-city-industrial-manpower`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/sri-city/female-packing-factory-manpower-supplier`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/chennai/manufacturing-ev-auto-manpower-oragadam-sriperumbudur`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/chennai/industrial-housekeeping-mep-facility-management`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/hyderabad-manpower-facility-management`, priority: "0.95", changefreq: "weekly" },
    { loc: `${BASE_URL}/hyderabad/pharma-cleanroom-housekeeping-genome-valley`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/hyderabad/corporate-ifm-hvac-mep-hitec-city`, priority: "0.90", changefreq: "weekly" },
    { loc: `${BASE_URL}/hyderabad/warehouse-3pl-manpower-shamshabad-medchal`, priority: "0.90", changefreq: "weekly" },
  ];
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-south-india.xml"), generateUrlXml(southIndiaUrls), "utf8");
  console.log(`✅ sitemap-south-india.xml generated with ${southIndiaUrls.length} URLs`);

  const jobsUrls = [
    { loc: `${BASE_URL}/jobs`, priority: "0.90", changefreq: "daily" },
    { loc: `${BASE_URL}/jobs/sri-city-female-packing-worker`, priority: "0.90", changefreq: "daily" },
    { loc: `${BASE_URL}/jobs/bengaluru-loader-unloader-warehouse`, priority: "0.90", changefreq: "daily" },
    { loc: `${BASE_URL}/jobs/chennai-factory-helper-operator`, priority: "0.85", changefreq: "weekly" },
    { loc: `${BASE_URL}/jobs/hyderabad-housekeeping-pharma-packing`, priority: "0.85", changefreq: "weekly" },
    { loc: `${BASE_URL}/jobs/iti-electrician-hvac-mep-technician-south-india`, priority: "0.85", changefreq: "weekly" },
  ];
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap-jobs.xml"), generateUrlXml(jobsUrls), "utf8");
  console.log(`✅ sitemap-jobs.xml generated with ${jobsUrls.length} URLs`);

  // 17. Master Index (sitemap.xml)
  const sitemapFiles = [
    "sitemap-south-india.xml",
    "sitemap-jobs.xml",
    "sitemap-talent.xml",
    "sitemap-iti-pillars.xml",
    "sitemap-iti-wb.xml",
    "sitemap-iti-ka.xml",
    "sitemap-iti-mh.xml",
    "sitemap-iti-pan-india-north.xml",
    "sitemap-iti-pan-india-west.xml",
    "sitemap-iti-pan-india-south.xml",
    "sitemap-iti-pan-india-east.xml",
    "sitemap-west-bengal.xml",
    "sitemap-maharashtra.xml",
    "sitemap-karnataka.xml",
    "sitemap-manpower-combos.xml",
    "sitemap-manpower-combos-mh.xml",
    "sitemap-manpower-combos-ka.xml",
    "sitemap-ka-matrix.xml",
    "sitemap-mh-matrix.xml",
    "sitemap-corridors.xml",
    "sitemap-industrial-parks.xml",
    "sitemap-wb-matrix-security.xml",
    "sitemap-wb-matrix-facility.xml",
    "sitemap-wb-matrix-manpower.xml",
    "sitemap-security.xml",
    "sitemap-facility.xml",
    "sitemap-manpower.xml",
    "sitemap-horticulture.xml",
    "sitemap-cities.xml",
    "sitemap-states.xml",
    "sitemap-core.xml",
  ];
  await fs.writeFile(path.join(PUBLIC_DIR, "sitemap.xml"), await generateIndexXml(sitemapFiles), "utf8");
  console.log(`✅ sitemap.xml (master index) generated referencing ${sitemapFiles.length} child sitemaps`);

  const totalUnique =
    coreUrls.length +
    corridorUrls.length +
    parkUrls.length +
    stateUrls.length +
    cityUrls.length +
    securityUrls.length +
    facilityUrls.length +
    manpowerUrls.length +
    manpowerComboUrls.length +
    mhManpowerComboUrls.length +
    kaManpowerComboUrls.length +
    horticultureUrls.length +
    wbUrls.length +
    mhUrls.length +
    kaUrls.length +
    kaMatrixUrls.length +
    mhMatrixUrls.length +
    wbMatrixSecUrls.length +
    wbMatrixFacUrls.length +
    wbMatrixManUrls.length +
    itiPillarUrls.length +
    itiWbUrls.length +
    itiKaUrls.length +
    itiMhUrls.length +
    itiNorthUrls.length +
    itiWestUrls.length +
    itiSouthUrls.length +
    itiEastUrls.length +
    southIndiaUrls.length +
    jobsUrls.length;

  console.log(`\n🎉 Total Sitemaps Generated: ${sitemapFiles.length} segmented + 1 master index`);
  console.log(`🎉 Total Indexable URLs across segmented category sitemaps: ${totalUnique}`);
}

main().catch(console.error);
