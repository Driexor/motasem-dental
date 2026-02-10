'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, ArrowLeft, Phone, Star } from 'lucide-react';

export default function Hero() {
  const locale = useLocale();
  const t = useTranslations('Hero');
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[var(--primary-50)] via-white to-[var(--gold-50)]">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
              <div className="flex -space-x-1">
                {[1, 2, 3].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-[var(--gold-500)] fill-current"
                  />
                ))}
              </div>
              <span className="text-sm text-[var(--text-muted)]">
                {isRTL ? '+500 مريض سعيد' : '500+ Happy Patients'}
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
              {t('title')}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8 max-w-lg">
              {t('subtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white px-6 py-4 rounded-xl font-medium transition-all hover:shadow-lg"
              >
                <Phone className="w-5 h-5" />
                {t('cta')}
              </Link>
              <Link
                href={`/${locale}/services`}
                className="inline-flex items-center justify-center gap-2 border-2 border-[var(--primary-600)] text-[var(--primary-600)] hover:bg-[var(--primary-50)] px-6 py-4 rounded-xl font-medium transition-all"
              >
                {t('secondaryCta')}
                <Arrow className="w-5 h-5" />
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mt-12">
              {[
                { number: '+4', label: isRTL ? 'سنوات خبرة' : 'Years Experience' },
                { number: '+500', label: isRTL ? 'مريض سعيد' : 'Happy Patients' },
                { number: '6', label: isRTL ? 'خدمات متخصصة' : 'Services' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold text-[var(--primary-600)]">
                    {stat.number}
                  </p>
                  <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-[var(--primary-200)] rounded-full scale-90 -z-10" />
              <div className="absolute top-4 -right-4 w-20 h-20 bg-[var(--gold-300)] rounded-full -z-10" />
              <div className="absolute bottom-8 -left-4 w-16 h-16 bg-[var(--primary-300)] rounded-full -z-10" />

              {/* Doctor Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <Image
                  src="/images/dr-motasem/profile.jpg"
                  alt={isRTL ? 'د. معتصم البسيوني' : 'Dr. Motasem Al Basyouni'}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 80vw, 448px"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-3 rounded-xl shadow-lg">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {isRTL ? 'طبيب أسنان متخصص' : 'Specialized Dentist'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
