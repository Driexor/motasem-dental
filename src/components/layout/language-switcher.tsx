'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = () => {
    const newLocale = locale === 'ar' ? 'en' : 'ar';
    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
  };

  return (
    <button
      onClick={switchLocale}
      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-surface-border hover:border-[var(--primary-400)] hover:bg-[var(--primary-50)] transition-colors"
      aria-label={locale === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
    >
      <Globe className="w-4 h-4 text-[var(--text-muted)]" />
      <span className="text-sm font-medium text-[var(--text-secondary)]">
        {locale === 'ar' ? 'EN' : 'عربي'}
      </span>
    </button>
  );
}
