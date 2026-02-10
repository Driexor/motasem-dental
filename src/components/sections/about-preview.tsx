'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Award, Cpu, Heart, ArrowRight, ArrowLeft } from 'lucide-react';

export default function AboutPreview() {
  const locale = useLocale();
  const t = useTranslations('About');
  const isRTL = locale === 'ar';
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const features = [
    {
      icon: Award,
      label: t('experience'),
    },
    {
      icon: Cpu,
      label: t('technology'),
    },
    {
      icon: Heart,
      label: t('care'),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[var(--surface-light)]">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main image */}
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/dr-motasem/professional.jpg"
                  alt={isRTL ? 'د. معتصم البسيوني' : 'Dr. Motasem Al Basyouni'}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 512px"
                />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--primary-100)] flex items-center justify-center">
                    <Award className="w-6 h-6 text-[var(--primary-600)]" />
                  </div>
                  <div>
                    <p className="font-bold text-[var(--text-primary)]">+4</p>
                    <p className="text-sm text-[var(--text-muted)]">
                      {isRTL ? 'سنوات خبرة' : 'Years Experience'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Decoration */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[var(--primary-200)] rounded-xl -z-10" />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-[var(--primary-600)] font-medium mb-2 block">
              {isRTL ? 'تعرف علينا' : 'About Us'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
              {t('title')}
            </h2>
            <p className="text-sm text-[var(--primary-600)] font-medium mb-4">
              {t('subtitle')}
            </p>
            <p className="text-lg text-[var(--text-secondary)] mb-8">
              {t('bio')}
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-4 bg-white rounded-xl"
                  >
                    <Icon className="w-8 h-8 text-[var(--primary-600)] mx-auto mb-2" />
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {feature.label}
                    </p>
                  </div>
                );
              })}
            </div>

            <Link
              href={`/${locale}/about`}
              className="inline-flex items-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white px-6 py-3 rounded-xl font-medium transition-all hover:shadow-lg"
            >
              {t('learnMore')}
              <Arrow className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
