'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Phone, MapPin, Clock, Heart, Instagram, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import Logo from '@/components/ui/logo';

export default function Footer() {
  const locale = useLocale();
  const t = useTranslations('Footer');
  const tNav = useTranslations('Navigation');
  const tContact = useTranslations('Contact');

  const navItems = [
    { href: `/${locale}`, label: tNav('home') },
    { href: `/${locale}/services`, label: tNav('services') },
    { href: `/${locale}/about`, label: tNav('about') },
    { href: `/${locale}/gallery`, label: tNav('gallery') },
    { href: `/${locale}/contact`, label: tNav('contact') },
  ];

  return (
    <footer className="bg-[var(--text-primary)] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo locale={locale} variant="dark" />
            </div>
            <p className="text-gray-400 text-sm">
              {locale === 'ar'
                ? 'رعاية أسنان متميزة في عمان، الأردن'
                : 'Premium dental care in Amman, Jordan'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-[var(--primary-400)] transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">{t('contactInfo')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-[var(--primary-400)]" />
                <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`} dir="ltr" className="hover:text-white transition-colors">
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-4 h-4 text-[var(--primary-400)]" />
                <a href={`tel:${SITE_CONFIG.contact.phoneSecondary?.replace(/\s/g, '')}`} dir="ltr" className="hover:text-white transition-colors">
                  {SITE_CONFIG.contact.phoneSecondary}
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 text-[var(--primary-400)] mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/nFtW4RPaV1ASGBh7A"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.location.address[locale as 'ar' | 'en']}
                </a>
              </li>
              {SITE_CONFIG.social.instagram && (
                <li className="flex items-center gap-3 text-gray-400 text-sm">
                  <Instagram className="w-4 h-4 text-[var(--primary-400)]" />
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    @motasem_albasyouni
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4">{tContact('hours')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 text-[var(--primary-400)]" />
                <div>
                  <p className="text-white font-bold text-lg">{SITE_CONFIG.hours.allDays}</p>
                  <p className="text-gray-400">{locale === 'ar' ? 'كل أيام الأسبوع' : 'Every day of the week'}</p>
                </div>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <AlertCircle className="w-4 h-4 text-red-400" />
                <div>
                  <p className="text-red-400 font-medium">
                    {locale === 'ar' ? 'حالات الطوارئ متاحة' : 'Emergency Cases Available'}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {locale === 'ar' ? 'عيادة د. معتصم البسيوني' : 'Dr. Motasem Dental Clinic'}. {t('rights')}.
          </p>
          <p className="text-gray-400 text-sm flex items-center gap-1">
            {t('madeWith')} <Heart className="w-4 h-4 text-red-500 fill-current" /> {t('inJordan')}
          </p>
        </div>
      </div>
    </footer>
  );
}
