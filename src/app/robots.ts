import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/', '/quote?*', '/*?s=*'],
      },
      // Explicitly allow all major AI crawlers
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'anthropic-ai', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Amazonbot', allow: '/' },
      { userAgent: 'Applebot-Extended', allow: '/' },
      { userAgent: 'Applebot', allow: '/' },
      { userAgent: 'Bingbot', allow: '/' },
    ],
    sitemap: [
      `${siteConfig.url}/sitemap.xml`,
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