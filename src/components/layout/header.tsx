'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, Phone } from 'lucide-react';
import LanguageSwitcher from './language-switcher';
import Logo from '@/components/ui/logo';
import { cn } from '@/lib/utils';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const locale = useLocale();
  const t = useTranslations('Navigation');

  const navItems = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/services`, label: t('services') },
    { href: `/${locale}/about`, label: t('about') },
    { href: `/${locale}/gallery`, label: t('gallery') },
    { href: `/${locale}/contact`, label: t('contact') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-surface-border">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`}>
            <Logo locale={locale} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[var(--text-secondary)] hover:text-[var(--primary-600)] transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <LanguageSwitcher />

            {/* CTA Button - Desktop */}
            <Link
              href={`/${locale}/contact`}
              className="hidden md:flex items-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>{locale === 'ar' ? 'احجز موعد' : 'Book Now'}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--primary-600)]"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            'md:hidden overflow-hidden transition-all duration-300',
            isMenuOpen ? 'max-h-80 mt-4' : 'max-h-0'
          )}
        >
          <div className="flex flex-col gap-4 py-4 border-t border-surface-muted">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-[var(--text-secondary)] hover:text-[var(--primary-600)] transition-colors font-medium py-2"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={`/${locale}/contact`}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white px-4 py-3 rounded-lg transition-colors mt-2"
            >
              <Phone className="w-4 h-4" />
              <span>{locale === 'ar' ? 'احجز موعد' : 'Book Now'}</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
