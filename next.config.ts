import type { NextConfig } from "next";

// Legacy service.name slugifications emitted historically in LocalBusiness JSON-LD (fixed in schema.ts)
const LEGACY_SERVICE_SLUG_MAP: Record<string, string> = {
  "warehouse-logistics-staffing-&-helper-manpower": "warehouse-manpower-supply",
  "industrial-factory-labor-&-technical-machine-operators": "industrial-factory-workers",
  "manpower-outsourcing-services": "manpower-outsourcing",
  "facade-&-glass-cleaning-services": "facade-cleaning",
  "commercial-pest-control-services": "pest-control",
  "surveillance-&-cctv-monitoring": "surveillance-cctv",
  "surveillance": "surveillance-cctv",
  "event-security-services": "event-security",
  "payroll-&-compliance-management": "payroll-management",
  "payroll-compliance": "payroll-management",
  "night-patrolling-services": "night-patrol",
  "security-guard-services": "security-guard",
  "executive-&-vip-protection": "executive-protection",
  "industrial-security-services": "industrial-security",
  "armed-guard-services": "armed-guard",
  "janitorial-&-deep-cleaning-services": "janitorial",
  "mep-maintenance-services": "mep-maintenance",
  "fire-fighting-&-safety-services": "fire-fighting",
  "permanent-&-temporary-placement-services": "placement-services",
  "horticulture-&-landscaping-services": "horticulture",
  "corporate-housekeeping-services": "housekeeping",
};

const legacyServiceRedirects = Object.entries(LEGACY_SERVICE_SLUG_MAP).flatMap(([legacy, canonical]) => [
  { source: `/services/${legacy}`, destination: `/services/${canonical}`, permanent: true },
  { source: `/services/${legacy}/:city`, destination: `/services/${canonical}/:city`, permanent: true },
]);

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false, // Suppress X-Powered-By: Next.js
  devIndicators: false, // Hide dev status badge that blocks mobile bottom buttons
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "advancecorporatesecurity.com",
      },
      {
        protocol: "https",
        hostname: "advancecorporate.in",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self)",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com https://www.googletagmanager.com https://connect.facebook.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://maps.gstatic.com https://maps.googleapis.com https://www.googletagmanager.com https://*.google-analytics.com https://www.facebook.com; connect-src 'self' https://maps.googleapis.com https://www.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://www.facebook.com; frame-src 'self' https://www.google.com https://maps.google.com https://*.openstreetmap.org https://openstreetmap.org https://www.googletagmanager.com; frame-ancestors 'self';",
          },
        ],
      },
      {
        source: "/downloads/(.*)",
        headers: [
          {
            key: "Content-Disposition",
            value: "inline",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=43200",
          },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Canonical Host Enforcement (www -> non-www 308 Permanent)
      {
        source: "/",
        has: [{ type: "host", value: "www.advancecorporatesecurity.com" }],
        destination: "https://advancecorporatesecurity.com/",
        permanent: true,
      },
      {
        source: "/:path+",
        has: [{ type: "host", value: "www.advancecorporatesecurity.com" }],
        destination: "https://advancecorporatesecurity.com/:path+",
        permanent: true,
      },

      // Core alias redirects (prevent 404 on plural/shorthand URLs)
      { source: "/locations", destination: "/location", permanent: true },
      { source: "/locations/", destination: "/location", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/privacy/", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-service", permanent: true },
      { source: "/terms/", destination: "/terms-of-service", permanent: true },
      { source: "/service", destination: "/services", permanent: true },
      { source: "/service/", destination: "/services", permanent: true },
      { source: "/industries", destination: "/sectors", permanent: true },
      { source: "/industries/", destination: "/sectors", permanent: true },

      // State Hub direct aliases (e.g., /karnataka -> /location/state/karnataka)
      { source: "/karnataka", destination: "/location/state/karnataka", permanent: true },
      { source: "/karnataka/", destination: "/location/state/karnataka", permanent: true },
      { source: "/karnataka/locations/:slug", destination: "/location/:slug", permanent: true },
      { source: "/karnataka/services/:slug", destination: "/services/:slug", permanent: true },
      { source: "/karnataka/manpower/:combo", destination: "/manpower/:combo", permanent: true },
      { source: "/maharashtra", destination: "/location/state/maharashtra", permanent: true },
      { source: "/maharashtra/", destination: "/location/state/maharashtra", permanent: true },
      { source: "/west-bengal", destination: "/location/state/west-bengal", permanent: true },
      { source: "/west-bengal/", destination: "/location/state/west-bengal", permanent: true },

      // Blueprint Enterprise Target IA Aliases (Section 4)
      { source: "/industries/manufacturing", destination: "/sectors/industrial-zones", permanent: true },
      { source: "/industries/manufacturing/", destination: "/sectors/industrial-zones", permanent: true },
      { source: "/industries/healthcare", destination: "/sectors/hospitals", permanent: true },
      { source: "/industries/healthcare/", destination: "/sectors/hospitals", permanent: true },
      { source: "/industries/warehousing-logistics", destination: "/sectors/warehouses", permanent: true },
      { source: "/industries/warehousing-logistics/", destination: "/sectors/warehouses", permanent: true },
      { source: "/industries/warehousing", destination: "/sectors/warehouses", permanent: true },
      { source: "/industries/warehousing/", destination: "/sectors/warehouses", permanent: true },
      { source: "/industries/:slug", destination: "/sectors/:slug", permanent: true },
      { source: "/industries/:slug/", destination: "/sectors/:slug", permanent: true },
      { source: "/locations/west-bengal/kolkata", destination: "/location/kolkata", permanent: true },
      { source: "/locations/west-bengal/kolkata/", destination: "/location/kolkata", permanent: true },
      { source: "/location/west-bengal/kolkata", destination: "/location/kolkata", permanent: true },
      { source: "/location/west-bengal/kolkata/", destination: "/location/kolkata", permanent: true },

      // pSEO Canonical City & NCR Alias Redirects (301 Permanent)
      { source: "/location/gurgaon", destination: "/location/gurugram", permanent: true },
      { source: "/location/gurgaon/", destination: "/location/gurugram", permanent: true },
      { source: "/location/gurugram-hr", destination: "/location/gurugram", permanent: true },
      { source: "/location/gurugram-hr/", destination: "/location/gurugram", permanent: true },
      { source: "/location/faridabad-hr", destination: "/location/faridabad", permanent: true },
      { source: "/location/faridabad-hr/", destination: "/location/faridabad", permanent: true },
      { source: "/location/noida-up", destination: "/location/noida", permanent: true },
      { source: "/location/noida-up/", destination: "/location/noida", permanent: true },
      { source: "/location/ghaziabad-up", destination: "/location/ghaziabad", permanent: true },
      { source: "/location/ghaziabad-up/", destination: "/location/ghaziabad", permanent: true },
      { source: "/services/:slug/gurgaon", destination: "/services/:slug/gurugram", permanent: true },
      { source: "/services/:slug/gurgaon/", destination: "/services/:slug/gurugram", permanent: true },
      { source: "/services/:slug/gurugram-hr", destination: "/services/:slug/gurugram", permanent: true },
      { source: "/services/:slug/gurugram-hr/", destination: "/services/:slug/gurugram", permanent: true },
      { source: "/services/:slug/faridabad-hr", destination: "/services/:slug/faridabad", permanent: true },
      { source: "/services/:slug/faridabad-hr/", destination: "/services/:slug/faridabad", permanent: true },
      { source: "/services/:slug/noida-up", destination: "/services/:slug/noida", permanent: true },
      { source: "/services/:slug/noida-up/", destination: "/services/:slug/noida", permanent: true },
      { source: "/services/:slug/ghaziabad-up", destination: "/services/:slug/ghaziabad", permanent: true },
      { source: "/services/:slug/ghaziabad-up/", destination: "/services/:slug/ghaziabad", permanent: true },

      // Sanitized City Variant Redirects (Consolidation of Duplicate & Doorway Slugs)
      { source: "/location/barrackpur", destination: "/location/barrackpore", permanent: true },
      { source: "/location/barrackpur/", destination: "/location/barrackpore", permanent: true },
      { source: "/services/:slug/barrackpur", destination: "/services/:slug/barrackpore", permanent: true },
      { source: "/services/:slug/barrackpur/", destination: "/services/:slug/barrackpore", permanent: true },

      { source: "/location/hardwar", destination: "/location/haridwar", permanent: true },
      { source: "/location/hardwar/", destination: "/location/haridwar", permanent: true },
      { source: "/services/:slug/hardwar", destination: "/services/:slug/haridwar", permanent: true },
      { source: "/services/:slug/hardwar/", destination: "/services/:slug/haridwar", permanent: true },

      { source: "/location/darjiling", destination: "/location/darjeeling", permanent: true },
      { source: "/location/darjiling/", destination: "/location/darjeeling", permanent: true },
      { source: "/services/:slug/darjiling", destination: "/services/:slug/darjeeling", permanent: true },
      { source: "/services/:slug/darjiling/", destination: "/services/:slug/darjeeling", permanent: true },

      { source: "/location/khardah", destination: "/location/khardaha", permanent: true },
      { source: "/location/khardah/", destination: "/location/khardaha", permanent: true },
      { source: "/services/:slug/khardah", destination: "/services/:slug/khardaha", permanent: true },
      { source: "/services/:slug/khardah/", destination: "/services/:slug/khardaha", permanent: true },

      // West Bengal Spelling Alias Consolidation (Berhampore -> Baharampur)
      { source: "/location/berhampore", destination: "/location/baharampur", permanent: true },
      { source: "/location/berhampore/", destination: "/location/baharampur", permanent: true },
      { source: "/services/:slug/berhampore", destination: "/services/:slug/baharampur", permanent: true },
      { source: "/services/:slug/berhampore/", destination: "/services/:slug/baharampur", permanent: true },

      // Industrial Park & Corridor Long-Slug Aliases (prevent 404 from external citations)
      { source: "/industrial-parks/esr-uluberia-logistics-park-howrah", destination: "/industrial-parks/esr-uluberia", permanent: true },
      { source: "/industrial-parks/esr-uluberia-logistics-park-howrah/", destination: "/industrial-parks/esr-uluberia", permanent: true },
      { source: "/industrial-parks/sfa-logistics-park-dankuni-hooghly", destination: "/industrial-parks/sfa-dankuni", permanent: true },
      { source: "/industrial-parks/sfa-logistics-park-dankuni-hooghly/", destination: "/industrial-parks/sfa-dankuni", permanent: true },
      { source: "/industrial-parks/transindia-logistics-park-dankuni", destination: "/industrial-parks/transindia-dankuni", permanent: true },
      { source: "/industrial-parks/transindia-logistics-park-dankuni/", destination: "/industrial-parks/transindia-dankuni", permanent: true },
      { source: "/corridors/jamshedpur-adityapur-automotive-industrial-belt", destination: "/corridors/jamshedpur", permanent: true },
      { source: "/corridors/jamshedpur-adityapur-automotive-industrial-belt/", destination: "/corridors/jamshedpur", permanent: true },
      { source: "/corridors/guwahati-northeast-logistics-industrial-gateway", destination: "/corridors/guwahati", permanent: true },
      { source: "/corridors/guwahati-northeast-logistics-industrial-gateway/", destination: "/corridors/guwahati", permanent: true },

      { source: "/location/davanagere", destination: "/location/davangere", permanent: true },
      { source: "/location/davanagere/", destination: "/location/davangere", permanent: true },
      { source: "/services/:slug/davanagere", destination: "/services/:slug/davangere", permanent: true },
      { source: "/services/:slug/davanagere/", destination: "/services/:slug/davangere", permanent: true },

      { source: "/location/tumakuru", destination: "/location/tumkur", permanent: true },
      { source: "/location/tumakuru/", destination: "/location/tumkur", permanent: true },
      { source: "/services/:slug/tumakuru", destination: "/services/:slug/tumkur", permanent: true },
      { source: "/services/:slug/tumakuru/", destination: "/services/:slug/tumkur", permanent: true },

      { source: "/location/ranebennur", destination: "/location/ranibennur", permanent: true },
      { source: "/location/ranebennur/", destination: "/location/ranibennur", permanent: true },
      { source: "/services/:slug/ranebennur", destination: "/services/:slug/ranibennur", permanent: true },
      { source: "/services/:slug/ranebennur/", destination: "/services/:slug/ranibennur", permanent: true },

      { source: "/location/kolapur", destination: "/location/kolhapur", permanent: true },
      { source: "/location/kolapur/", destination: "/location/kolhapur", permanent: true },
      { source: "/services/:slug/kolapur", destination: "/services/:slug/kolhapur", permanent: true },
      { source: "/services/:slug/kolapur/", destination: "/services/:slug/kolhapur", permanent: true },

      { source: "/location/ahmadnagar", destination: "/location/ahmednagar", permanent: true },
      { source: "/location/ahmadnagar/", destination: "/location/ahmednagar", permanent: true },
      { source: "/services/:slug/ahmadnagar", destination: "/services/:slug/ahmednagar", permanent: true },
      { source: "/services/:slug/ahmadnagar/", destination: "/services/:slug/ahmednagar", permanent: true },

      { source: "/location/badalapur", destination: "/location/badlapur", permanent: true },
      { source: "/location/badalapur/", destination: "/location/badlapur", permanent: true },
      { source: "/services/:slug/badalapur", destination: "/services/:slug/badlapur", permanent: true },
      { source: "/services/:slug/badalapur/", destination: "/services/:slug/badlapur", permanent: true },

      { source: "/location/bid", destination: "/location/beed", permanent: true },
      { source: "/location/bid/", destination: "/location/beed", permanent: true },
      { source: "/services/:slug/bid", destination: "/services/:slug/beed", permanent: true },
      { source: "/services/:slug/bid/", destination: "/services/:slug/beed", permanent: true },

      { source: "/location/gondiya", destination: "/location/gondia", permanent: true },
      { source: "/location/gondiya/", destination: "/location/gondia", permanent: true },
      { source: "/services/:slug/gondiya", destination: "/services/:slug/gondia", permanent: true },
      { source: "/services/:slug/gondiya/", destination: "/services/:slug/gondia", permanent: true },

      { source: "/location/raurkela", destination: "/location/rourkela", permanent: true },
      { source: "/location/raurkela/", destination: "/location/rourkela", permanent: true },
      { source: "/services/:slug/raurkela", destination: "/services/:slug/rourkela", permanent: true },
      { source: "/services/:slug/raurkela/", destination: "/services/:slug/rourkela", permanent: true },

      { source: "/location/chittaurgarh", destination: "/location/chittorgarh", permanent: true },
      { source: "/location/chittaurgarh/", destination: "/location/chittorgarh", permanent: true },
      { source: "/services/:slug/chittaurgarh", destination: "/services/:slug/chittorgarh", permanent: true },
      { source: "/services/:slug/chittaurgarh/", destination: "/services/:slug/chittorgarh", permanent: true },

      { source: "/location/thoothukkudi", destination: "/location/thoothukudi", permanent: true },
      { source: "/location/thoothukkudi/", destination: "/location/thoothukudi", permanent: true },
      { source: "/services/:slug/thoothukkudi", destination: "/services/:slug/thoothukudi", permanent: true },
      { source: "/services/:slug/thoothukkudi/", destination: "/services/:slug/thoothukudi", permanent: true },

      // WordPress legacy URL → New clean URLs (301 Permanent)
      { source: "/home/", destination: "/", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/about-us-3/", destination: "/about", permanent: true },
      { source: "/about-us-3", destination: "/about", permanent: true },
      { source: "/our-mission-2/", destination: "/about#mission", permanent: true },
      { source: "/our-mission-2", destination: "/about#mission", permanent: true },
      { source: "/our-vision-2/", destination: "/about#vision", permanent: true },
      { source: "/our-vision-2", destination: "/about#vision", permanent: true },
      { source: "/core-value-2/", destination: "/about#values", permanent: true },
      { source: "/core-value-2", destination: "/about#values", permanent: true },
      { source: "/from-the-desk-of-founder/", destination: "/about#founder", permanent: true },
      { source: "/from-the-desk-of-founder", destination: "/about#founder", permanent: true },
      { source: "/our-team-our-forte/", destination: "/about#team", permanent: true },
      { source: "/our-team-our-forte", destination: "/about#team", permanent: true },
      { source: "/security-safety-services/", destination: "/services/security-safety", permanent: true },
      { source: "/security-safety-services", destination: "/services/security-safety", permanent: true },
      { source: "/facility-management-services/", destination: "/services/facility-management", permanent: true },
      { source: "/facility-management-services", destination: "/services/facility-management", permanent: true },
      { source: "/placement-services/", destination: "/services/placement-services", permanent: true },
      { source: "/placement-services", destination: "/services/placement-services", permanent: true },
      { source: "/horticulture-2/", destination: "/services/horticulture", permanent: true },
      { source: "/horticulture-2", destination: "/services/horticulture", permanent: true },
      { source: "/our-clients/", destination: "/clients", permanent: true },
      { source: "/our-clients", destination: "/clients", permanent: true },
      { source: "/our-gallery/", destination: "/gallery", permanent: true },
      { source: "/our-gallery", destination: "/gallery", permanent: true },
      { source: "/contact-us-2/", destination: "/contact", permanent: true },
      { source: "/contact-us-2", destination: "/contact", permanent: true },
      { source: "/career", destination: "/careers", permanent: true },
      { source: "/career/", destination: "/careers", permanent: true },
      // Layer 3: West Bengal Blue-Collar Manpower, District & Sitemap Consolidation
      { source: "/manpower", destination: "/services/manpower-outsourcing", permanent: true },
      { source: "/manpower/", destination: "/services/manpower-outsourcing", permanent: true },
      { source: "/west-bengal", destination: "/location/state/west-bengal", permanent: true },
      { source: "/west-bengal/", destination: "/location/state/west-bengal", permanent: true },
      { source: "/districts", destination: "/location/state/west-bengal", permanent: true },
      { source: "/districts/", destination: "/location/state/west-bengal", permanent: true },
      { source: "/sectors/msme", destination: "/sectors/msme-karkhanas", permanent: true },
      { source: "/sectors/karkhana", destination: "/sectors/msme-karkhanas", permanent: true },
      { source: "/industries/msme", destination: "/sectors/msme-karkhanas", permanent: true },
      { source: "/industries/karkhana", destination: "/sectors/msme-karkhanas", permanent: true },
      { source: "/locations/west-bengal/:city", destination: "/location/:city", permanent: true },
      { source: "/locations/west-bengal/:city/", destination: "/location/:city", permanent: true },
      { source: "/corridors", destination: "/location/state/west-bengal", permanent: true },
      { source: "/corridors/", destination: "/location/state/west-bengal", permanent: true },
      { source: "/industrial-parks", destination: "/location/state/west-bengal", permanent: true },
      { source: "/industrial-parks/", destination: "/location/state/west-bengal", permanent: true },
      { source: "/India", destination: "/location", permanent: true },
      { source: "/india", destination: "/location", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },

      // Canonical Bengaluru SEO consolidation (301 Permanent)
      {
        source: "/bengaluru/warehouse-loaders-hamali-staffing",
        destination: "/bengaluru/loading-unloading-hamali",
        permanent: true,
      },
      {
        source: "/bengaluru/warehouse-loaders-hamali-staffing/",
        destination: "/bengaluru/loading-unloading-hamali",
        permanent: true,
      },
      {
        source: "/bengaluru/factory-manpower-devanahalli-aerospace-electronics",
        destination: "/bengaluru/devanahalli-kiadb-aerospace",
        permanent: true,
      },
      {
        source: "/bengaluru/factory-manpower-devanahalli-aerospace-electronics/",
        destination: "/bengaluru/devanahalli-kiadb-aerospace",
        permanent: true,
      },
      {
        source: "/bengaluru/soft-ifm-mechanized-housekeeping-mep",
        destination: "/bengaluru/housekeeping-services",
        permanent: true,
      },
      {
        source: "/bengaluru/soft-ifm-mechanized-housekeeping-mep/",
        destination: "/bengaluru/housekeeping-services",
        permanent: true,
      },
      {
        source: "/procurement/security-minimum-wages-karnataka",
        destination: "/procurement/minimum-wages-karnataka",
        permanent: true,
      },
      {
        source: "/procurement/security-minimum-wages-karnataka/",
        destination: "/procurement/minimum-wages-karnataka",
        permanent: true,
      },

      // 301 Redirect legacy domain advancecorporate.in → advancecorporatesecurity.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "advancecorporate.in" }],
        destination: "https://advancecorporatesecurity.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.advancecorporate.in" }],
        destination: "https://advancecorporatesecurity.com/:path*",
        permanent: true,
      },

      // GSC 404 remediation: legacy service.name slugifications & variants
      ...legacyServiceRedirects,
    ];
  },
};

export default nextConfig;
