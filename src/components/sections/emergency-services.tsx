'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Phone, MessageCircle, AlertTriangle, Zap, Shield, Heart, Scissors, Droplets } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

const emergencyTypes = [
  { key: 'brokenTooth', icon: AlertTriangle },
  { key: 'severePain', icon: Zap },
  { key: 'swelling', icon: Shield },
  { key: 'knockedOut', icon: Heart },
  { key: 'lostFilling', icon: Scissors },
  { key: 'bleeding', icon: Droplets },
] as const;

export default function EmergencyServices() {
  const locale = useLocale();
  const t = useTranslations('Emergency');

  const phoneNumber = SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, '');
  const whatsappNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-red-50 to-orange-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full mb-4">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <span className="font-medium text-sm">{t('available')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            {t('title')}
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Emergency Types Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {emergencyTypes.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-red-100 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                {t(`${key}.title`)}
              </h3>
              <p className="text-[var(--text-secondary)]">
                {t(`${key}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`tel:${phoneNumber}`}
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg w-full sm:w-auto justify-center"
          >
            <Phone className="w-5 h-5" />
            {t('callNow')}
          </a>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-5 h-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
