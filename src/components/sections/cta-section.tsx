'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export default function CTASection() {
  const locale = useLocale();
  const t = useTranslations('CTA');
  const tWhatsApp = useTranslations('WhatsApp');

  const message = encodeURIComponent(tWhatsApp('defaultMessage'));
  const phoneNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[var(--primary-600)] to-[var(--primary-800)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Phone className="w-8 h-8 text-white" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('title')}
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-8">
            {t('subtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              {tWhatsApp('buttonText')}
            </a>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[var(--primary-700)] px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg"
            >
              <Phone className="w-5 h-5" />
              {t('button')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
