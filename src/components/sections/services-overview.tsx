'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import {
  Stethoscope,
  Sparkles,
  CircleDot,
  AlignCenter,
  Target,
  Minus,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

const services = [
  {
    id: 'general-dentistry',
    slug: 'general-dentistry',
    icon: Stethoscope,
    titleKey: 'generalDentistry',
    descKey: 'generalDentistryDesc',
  },
  {
    id: 'cosmetic-dentistry',
    slug: 'cosmetic-dentistry',
    icon: Sparkles,
    titleKey: 'cosmeticDentistry',
    descKey: 'cosmeticDentistryDesc',
  },
  {
    id: 'dental-implants',
    slug: 'dental-implants',
    icon: CircleDot,
    titleKey: 'dentalImplants',
    descKey: 'dentalImplantsDesc',
  },
  {
    id: 'orthodontics',
    slug: 'orthodontics',
    icon: AlignCenter,
    titleKey: 'orthodontics',
    descKey: 'orthodonticsDesc',
  },
  {
    id: 'root-canal',
    slug: 'root-canal-treatment',
    icon: Target,
    titleKey: 'rootCanal',
    descKey: 'rootCanalDesc',
  },
  {
    id: 'extractions',
    slug: 'dental-extractions',
    icon: Minus,
    titleKey: 'extractions',
    descKey: 'extractionsDesc',
  },
];

export default function ServicesOverview() {
  const locale = useLocale();
  const t = useTranslations('Services');
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="group bg-[var(--surface-cream)] hover:bg-[var(--primary-50)] rounded-2xl p-6 transition-all duration-300 hover:shadow-lg border border-transparent hover:border-[var(--primary-200)]"
              >
                <div className="w-14 h-14 rounded-xl bg-[var(--primary-100)] group-hover:bg-[var(--primary-500)] flex items-center justify-center mb-4 transition-colors">
                  <Icon className="w-7 h-7 text-[var(--primary-600)] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {t(service.titleKey)}
                </h3>
                <p className="text-[var(--text-secondary)] mb-4">
                  {t(service.descKey)}
                </p>
                <Link
                  href={`/${locale}/${service.slug}`}
                  className="inline-flex items-center gap-2 text-[var(--primary-600)] hover:text-[var(--primary-700)] font-medium text-sm transition-colors"
                >
                  {isRTL ? 'اعرف المزيد' : 'Learn more'}
                  <Arrow className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Link
            href={`/${locale}/services`}
            className="inline-flex items-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg"
          >
            {t('viewAll')}
            <Arrow className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
