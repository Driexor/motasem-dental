'use client';

interface LogoProps {
  locale: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export default function Logo({ locale, showText = true, size = 'md', variant = 'light' }: LogoProps) {
  const sizes = {
    sm: { icon: 'w-8 h-8', text: 'text-sm', subtext: 'text-xs' },
    md: { icon: 'w-10 h-10', text: 'text-base', subtext: 'text-xs' },
    lg: { icon: 'w-12 h-12', text: 'text-lg', subtext: 'text-sm' },
  };

  const s = sizes[size];
  const textColor = variant === 'dark' ? 'text-white' : 'text-[var(--text-primary)]';
  const subtextColor = variant === 'dark' ? 'text-gray-400' : 'text-[var(--text-muted)]';

  return (
    <div className="flex items-center gap-2">
      {/* Tooth Icon */}
      <div className={`${s.icon} rounded-xl bg-[var(--primary-500)] flex items-center justify-center p-1.5`}>
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path
            d="M16 4C11.5 4 8.5 7.5 7.5 12C6.5 16.5 5.5 19 3.5 23C1.5 27 1.5 30 4 32C6.5 34 9 35 11 35C13 35 14 32 15 29C16 26 16 24 16 24C16 24 16 26 17 29C18 32 19 35 21 35C23 35 25.5 34 28 32C30.5 30 30.5 27 28.5 23C26.5 19 25.5 16.5 24.5 12C23.5 7.5 20.5 4 16 4Z"
            fill="white"
            transform="translate(0, -2) scale(1)"
          />
        </svg>
      </div>

      {/* Text */}
      {showText && (
        <div>
          <p className={`font-bold ${textColor} ${s.text}`}>
            {locale === 'ar' ? 'د. معتصم البسيوني' : 'Dr. Motasem'}
          </p>
          <p className={`${subtextColor} ${s.subtext}`}>
            {locale === 'ar' ? 'طب الأسنان' : 'Dental Clinic'}
          </p>
        </div>
      )}
    </div>
  );
}
