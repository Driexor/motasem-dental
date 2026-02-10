'use client';

import { useLocale } from 'next-intl';
import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export default function CallButton() {
  const locale = useLocale();

  const phoneNumber = SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, '');

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="fixed bottom-6 z-50 flex items-center justify-center bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
      style={{
        [locale === 'ar' ? 'right' : 'left']: '1.5rem',
      }}
      aria-label={locale === 'ar' ? 'اتصل الآن' : 'Call Now'}
    >
      <Phone className="w-6 h-6" />
      <span className="font-medium hidden sm:inline sm:ms-2">
        {locale === 'ar' ? 'اتصل' : 'Call'}
      </span>

      {/* Pulse animation */}
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary-500)] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--primary-500)]"></span>
      </span>
    </a>
  );
}
