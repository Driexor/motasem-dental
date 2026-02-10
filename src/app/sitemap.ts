import { MetadataRoute } from 'next';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://motasembasyouni.com';
const locales = ['ar', 'en'];
const pages = ['', 'services', 'about', 'gallery', 'contact'];
const landingPages = [
  'emergency-dental',
  'general-dentistry',
  'cosmetic-dentistry',
  'dental-implants',
  'orthodontics',
  'root-canal-treatment',
  'dental-extractions',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const mainPages: MetadataRoute.Sitemap = pages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${page ? `/${page}` : ''}`,
      lastModified: new Date(),
      changeFrequency: (page === '' ? 'weekly' : 'monthly') as 'weekly' | 'monthly',
      priority: page === '' ? 1.0 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}${page ? `/${page}` : ''}`])
        ),
      },
    }))
  );

  const landingPageEntries: MetadataRoute.Sitemap = landingPages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: page === 'emergency-dental' ? 0.9 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${baseUrl}/${l}/${page}`])
        ),
      },
    }))
  );

  return [...mainPages, ...landingPageEntries];
}
