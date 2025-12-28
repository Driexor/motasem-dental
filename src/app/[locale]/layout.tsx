import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Inter, Tajawal } from 'next/font/google';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import WhatsAppButton from '@/components/layout/whatsapp-button';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const isArabic = locale === 'ar';

  return {
    title: {
      template: isArabic
        ? '%s | عيادة د. معتصم البسيوني'
        : '%s | Dr. Motasem Dental Clinic',
      default: isArabic
        ? 'عيادة د. معتصم البسيوني لطب الأسنان'
        : 'Dr. Motasem Al Basyouni Dental Clinic',
    },
    description: isArabic
      ? 'عيادة أسنان متخصصة في عمان، الأردن - زراعة الأسنان، تجميل الأسنان، علاج العصب، تقويم الأسنان'
      : 'Specialized dental clinic in Amman, Jordan - Dental implants, cosmetic dentistry, root canal treatment, orthodontics',
    keywords: isArabic
      ? ['طبيب أسنان', 'عمان', 'الأردن', 'زراعة أسنان', 'تجميل أسنان', 'علاج عصب']
      : ['dentist', 'Amman', 'Jordan', 'dental implants', 'cosmetic dentistry', 'root canal'],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'ar': '/ar',
        'en': '/en',
        'x-default': '/ar',
      },
    },
    openGraph: {
      title: isArabic
        ? 'عيادة د. معتصم البسيوني لطب الأسنان'
        : 'Dr. Motasem Al Basyouni Dental Clinic',
      description: isArabic
        ? 'عيادة أسنان متخصصة في عمان، الأردن'
        : 'Specialized dental clinic in Amman, Jordan',
      locale: isArabic ? 'ar_JO' : 'en_JO',
      type: 'website',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const direction = locale === 'ar' ? 'rtl' : 'ltr';
  const fontClass = locale === 'ar' ? tajawal.variable : inter.variable;

  return (
    <html lang={locale} dir={direction}>
      <body className={`${inter.variable} ${tajawal.variable} ${fontClass} antialiased min-h-screen flex flex-col`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
