import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';
import EmergencyServices from '@/components/sections/emergency-services';

const SERVICE_SLUGS: Record<string, string> = {
  'general-dentistry': 'general-dentistry',
  'cosmetic-dentistry': 'cosmetic-dentistry',
  'dental-implants': 'dental-implants',
  'orthodontics': 'orthodontics',
  'root-canal': 'root-canal-treatment',
  'extractions': 'dental-extractions',
};

const services = [
  {
    id: 'general-dentistry',
    image: '/images/services/general-dentistry.jpg',
    titleKey: 'generalDentistry',
    descKey: 'generalDentistryDesc',
    features: {
      ar: ['فحص شامل للأسنان', 'تنظيف وتلميع', 'حشوات تجميلية', 'علاج اللثة'],
      en: ['Comprehensive exam', 'Cleaning & polishing', 'Cosmetic fillings', 'Gum treatment'],
    },
  },
  {
    id: 'cosmetic-dentistry',
    image: '/images/services/cosmetic-dentistry.jpg',
    titleKey: 'cosmeticDentistry',
    descKey: 'cosmeticDentistryDesc',
    features: {
      ar: ['تبييض الأسنان', 'فينير', 'تصميم الابتسامة', 'تجميل اللثة'],
      en: ['Teeth whitening', 'Veneers', 'Smile design', 'Gum contouring'],
    },
  },
  {
    id: 'dental-implants',
    image: '/images/services/dental-implants.jpg',
    titleKey: 'dentalImplants',
    descKey: 'dentalImplantsDesc',
    features: {
      ar: ['زراعة فورية', 'زراعة تقليدية', 'ترقيع العظم', 'تيجان على الزرعات'],
      en: ['Immediate implants', 'Traditional implants', 'Bone grafting', 'Implant crowns'],
    },
  },
  {
    id: 'orthodontics',
    image: '/images/services/orthodontics.jpg',
    titleKey: 'orthodontics',
    descKey: 'orthodonticsDesc',
    features: {
      ar: ['تقويم معدني', 'تقويم شفاف', 'مثبتات', 'تقويم الأطفال'],
      en: ['Metal braces', 'Clear aligners', 'Retainers', 'Pediatric orthodontics'],
    },
  },
  {
    id: 'root-canal',
    image: '/images/services/root-canal.jpg',
    titleKey: 'rootCanal',
    descKey: 'rootCanalDesc',
    features: {
      ar: ['علاج عصب متقدم', 'إعادة علاج العصب', 'تيجان بعد العلاج', 'علاج بدون ألم'],
      en: ['Advanced root canal', 'Re-treatment', 'Post-treatment crowns', 'Pain-free treatment'],
    },
  },
  {
    id: 'extractions',
    image: '/images/services/extractions.jpg',
    titleKey: 'extractions',
    descKey: 'extractionsDesc',
    features: {
      ar: ['خلع بسيط', 'خلع جراحي', 'ضرس العقل', 'زراعة فورية بعد الخلع'],
      en: ['Simple extraction', 'Surgical extraction', 'Wisdom teeth', 'Immediate implant'],
    },
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Services' });
  const tMeta = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    title: t('title'),
    description: locale === 'ar'
      ? 'خدمات طب الأسنان الشاملة: زراعة، تجميل، تقويم، علاج عصب، وخلع الأسنان'
      : 'Comprehensive dental services: implants, cosmetics, orthodontics, root canal, extractions',
    alternates: {
      canonical: `/${locale}/services`,
      languages: {
        'ar': '/ar/services',
        'en': '/en/services',
      },
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Services' });
  const isRTL = locale === 'ar';

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Services */}
        <div className="space-y-16">
          {services.map((service, index) => {
            const isEven = index % 2 === 0;
            const features = service.features[locale as 'ar' | 'en'];

            return (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  !isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={!isEven ? 'lg:order-2' : ''}>
                  <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-4">
                    {t(service.titleKey)}
                  </h2>
                  <p className="text-lg text-[var(--text-secondary)] mb-6">
                    {t(service.descKey)}
                  </p>
                  <ul className="grid grid-cols-2 gap-3 mb-6">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-[var(--primary-500)] flex-shrink-0" />
                        <span className="text-[var(--text-secondary)]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/${locale}/${SERVICE_SLUGS[service.id]}`}
                    className="inline-flex items-center gap-2 bg-[var(--primary-500)] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[var(--primary-600)] transition-colors"
                  >
                    {t('learnMore')}
                    {isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </Link>
                </div>

                {/* Image */}
                <div className={`${!isEven ? 'lg:order-1' : ''}`}>
                  <Link href={`/${locale}/${SERVICE_SLUGS[service.id]}`}>
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg group">
                      <Image
                        src={service.image}
                        alt={t(service.titleKey)}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Emergency Services */}
      <div id="emergency">
        <EmergencyServices />
      </div>
    </div>
  );
}
