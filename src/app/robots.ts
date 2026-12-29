import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

const SHARED_DISALLOW = ['/api/', '/admin/', '/quote?*', '/*?s=*'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: SHARED_DISALLOW,
      },
      // Explicitly allow major AI & search crawlers while keeping Disallow rules intact
      { userAgent: 'GPTBot', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'ChatGPT-User', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'Google-Extended', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'ClaudeBot', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'anthropic-ai', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'PerplexityBot', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'Amazonbot', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'Applebot-Extended', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'Applebot', allow: '/', disallow: SHARED_DISALLOW },
      { userAgent: 'Bingbot', allow: '/', disallow: SHARED_DISALLOW },
    ],
    sitemap: [
      `${siteConfig.url}/sitemap.xml`,
      `${siteConfig.url}/sitemap-south-india.xml`,
      `${siteConfig.url}/sitemap-jobs.xml`,
      `${siteConfig.url}/sitemap-talent.xml`,
      `${siteConfig.url}/sitemap-iti-pillars.xml`,
      `${siteConfig.url}/sitemap-iti-wb.xml`,
      `${siteConfig.url}/sitemap-iti-ka.xml`,
      `${siteConfig.url}/sitemap-iti-mh.xml`,
      `${siteConfig.url}/sitemap-iti-pan-india-north.xml`,
      `${siteConfig.url}/sitemap-iti-pan-india-west.xml`,
      `${siteConfig.url}/sitemap-iti-pan-india-south.xml`,
      `${siteConfig.url}/sitemap-iti-pan-india-east.xml`,
      `${siteConfig.url}/sitemap-west-bengal.xml`,
      `${siteConfig.url}/sitemap-maharashtra.xml`,
      `${siteConfig.url}/sitemap-karnataka.xml`,
      `${siteConfig.url}/sitemap-manpower-combos.xml`,
      `${siteConfig.url}/sitemap-manpower-combos-mh.xml`,
      `${siteConfig.url}/sitemap-manpower-combos-ka.xml`,
      `${siteConfig.url}/sitemap-ka-matrix.xml`,
      `${siteConfig.url}/sitemap-mh-matrix.xml`,
      `${siteConfig.url}/sitemap-corridors.xml`,
      `${siteConfig.url}/sitemap-industrial-parks.xml`,
      `${siteConfig.url}/sitemap-wb-matrix-security.xml`,
      `${siteConfig.url}/sitemap-wb-matrix-facility.xml`,
      `${siteConfig.url}/sitemap-wb-matrix-manpower.xml`,
      `${siteConfig.url}/sitemap-security.xml`,
      `${siteConfig.url}/sitemap-facility.xml`,
      `${siteConfig.url}/sitemap-manpower.xml`,
      `${siteConfig.url}/sitemap-horticulture.xml`,
      `${siteConfig.url}/sitemap-cities.xml`,
      `${siteConfig.url}/sitemap-states.xml`,
      `${siteConfig.url}/sitemap-core.xml`,
    ],
    host: siteConfig.url,
  };
}
