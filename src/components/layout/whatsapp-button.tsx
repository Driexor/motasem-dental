'use client';

import { useLocale, useTranslations } from 'next-intl';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export default function WhatsAppButton() {
  const locale = useLocale();
  const t = useTranslations('WhatsApp');

  const message = encodeURIComponent(t('defaultMessage'));
  const phoneNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
      style={{
        [locale === 'ar' ? 'left' : 'right']: '1.5rem',
      }}
      aria-label={t('tooltip')}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="font-medium hidden sm:inline">{t('buttonText')}</span>

      {/* Pulse animation */}
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25D366]"></span>
      </span>
    </a>
  );
}
