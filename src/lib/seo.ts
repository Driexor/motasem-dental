import { SITE_CONFIG } from './constants';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://motasembasyouni.com';

/**
 * Generate LocalBusiness JSON-LD schema
 */
export function generateLocalBusinessSchema(locale: 'ar' | 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${baseUrl}/#dentist`,
    name: SITE_CONFIG.name[locale],
    alternateName: locale === 'ar' ? SITE_CONFIG.name.en : SITE_CONFIG.name.ar,
    description: SITE_CONFIG.description[locale],
    url: baseUrl,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    image: `${baseUrl}/images/dr-motasem/profile.jpg`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.location.address[locale],
      addressLocality: SITE_CONFIG.location.city[locale],
      addressCountry: 'JO',
      addressRegion: SITE_CONFIG.location.city[locale],
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 31.9539,
      longitude: 35.9106,
    },
    hasMap: 'https://maps.app.goo.gl/nFtW4RPaV1ASGBh7A',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    isAcceptingNewPatients: true,
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
    ].filter(Boolean),
    medicalSpecialty: 'Dentistry',
    availableService: [
      {
        '@type': 'MedicalProcedure',
        name: locale === 'ar' ? 'طب الأسنان العام' : 'General Dentistry',
        procedureType: 'Preventive',
      },
      {
        '@type': 'MedicalProcedure',
        name: locale === 'ar' ? 'تجميل الأسنان' : 'Cosmetic Dentistry',
        procedureType: 'Cosmetic',
      },
      {
        '@type': 'MedicalProcedure',
        name: locale === 'ar' ? 'زراعة الأسنان' : 'Dental Implants',
        procedureType: 'Surgical',
      },
      {
        '@type': 'MedicalProcedure',
        name: locale === 'ar' ? 'تقويم الأسنان' : 'Orthodontics',
        procedureType: 'Therapeutic',
      },
      {
        '@type': 'MedicalProcedure',
        name: locale === 'ar' ? 'علاج العصب' : 'Root Canal Treatment',
        procedureType: 'Therapeutic',
      },
    ],
    currenciesAccepted: 'JOD',
    paymentAccepted: 'Cash, Credit Card',
    areaServed: {
      '@type': 'City',
      name: locale === 'ar' ? 'عمان' : 'Amman',
    },
  };
}

/**
 * Generate MedicalOrganization JSON-LD schema
 */
export function generateMedicalOrgSchema(locale: 'ar' | 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    '@id': `${baseUrl}/#organization`,
    name: SITE_CONFIG.name[locale],
    url: baseUrl,
    logo: `${baseUrl}/images/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.contact.phone,
      contactType: 'customer service',
      areaServed: 'JO',
      availableLanguage: ['Arabic', 'English'],
    },
    member: {
      '@type': 'Person',
      name: locale === 'ar' ? 'د. معتصم البسيوني' : 'Dr. Motasem Al Basyouni',
      jobTitle: locale === 'ar' ? 'طبيب أسنان' : 'Dentist',
    },
  };
}

/**
 * Generate BreadcrumbList JSON-LD schema
 */
export function generateBreadcrumbSchema(
  locale: 'ar' | 'en',
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.url}`,
    })),
  };
}

/**
 * Generate FAQPage JSON-LD schema for landing pages
 */
export function generateFAQSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Generate WebSite JSON-LD schema
 */
export function generateWebsiteSchema(locale: 'ar' | 'en') {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: SITE_CONFIG.name[locale],
    url: baseUrl,
    inLanguage: locale === 'ar' ? 'ar-JO' : 'en-JO',
    publisher: {
      '@id': `${baseUrl}/#organization`,
    },
  };
}
