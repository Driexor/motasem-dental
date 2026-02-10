import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { Inter, Tajawal } from 'next/font/google';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import WhatsAppButton from '@/components/layout/whatsapp-button';
import CallButton from '@/components/layout/call-button';
import { generateLocalBusinessSchema, generateWebsiteSchema } from '@/lib/seo';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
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
        ? 'طبيب أسنان في عمان | عيادة د. معتصم البسيوني - جبل التاج'
        : 'Dentist in Amman | Dr. Motasem Al Basyouni Dental Clinic',
    },
    description: isArabic
      ? 'أفضل طبيب أسنان في عمان، جبل التاج. عيادة د. معتصم البسيوني متخصصة في زراعة الأسنان، تجميل الأسنان، تبييض، تقويم، علاج عصب. متاح 24/7 وحالات الطوارئ. احجز موعدك الآن!'
      : 'Best dentist in Amman, Jabal Al-Taj. Dr. Motasem Al Basyouni clinic specializes in dental implants, cosmetic dentistry, whitening, orthodontics, root canal. Available 24/7 with emergency care. Book now!',
    keywords: isArabic
      ? ['طبيب أسنان عمان', 'طبيب أسنان في عمان', 'عيادة أسنان عمان', 'أفضل طبيب أسنان في عمان', 'دكتور أسنان عمان', 'زراعة أسنان عمان', 'تجميل أسنان عمان', 'تبييض أسنان عمان', 'تقويم أسنان عمان', 'علاج عصب عمان', 'خلع ضرس العقل عمان', 'طبيب أسنان جبل التاج', 'عيادة أسنان الأردن', 'dentist amman', 'طوارئ أسنان عمان']
      : ['dentist in Amman', 'Amman dentist', 'dental clinic Amman', 'best dentist Amman Jordan', 'dental implants Amman', 'cosmetic dentistry Amman', 'teeth whitening Amman', 'orthodontist Amman', 'root canal Amman', 'emergency dentist Amman', 'Jabal Al-Taj dentist', 'Jordan dental clinic', '24/7 dentist Amman'],
    metadataBase: new URL('https://motasembasyouni.com'),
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
        ? 'طبيب أسنان في عمان | عيادة د. معتصم البسيوني'
        : 'Dentist in Amman | Dr. Motasem Dental Clinic',
      description: isArabic
        ? 'أفضل عيادة أسنان في عمان، الأردن. زراعة، تجميل، تقويم، علاج عصب. متاح 24/7'
        : 'Best dental clinic in Amman, Jordan. Implants, cosmetics, orthodontics, root canal. Available 24/7',
      locale: isArabic ? 'ar_JO' : 'en_JO',
      type: 'website',
      siteName: isArabic ? 'عيادة د. معتصم البسيوني' : 'Dr. Motasem Dental Clinic',
      url: 'https://motasembasyouni.com',
    },
    twitter: {
      card: 'summary_large_image',
      title: isArabic ? 'طبيب أسنان في عمان | د. معتصم البسيوني' : 'Dentist in Amman | Dr. Motasem',
      description: isArabic ? 'عيادة أسنان متخصصة في عمان' : 'Specialized dental clinic in Amman',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'add-your-google-verification-code',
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

  const localBusinessSchema = generateLocalBusinessSchema(locale as 'ar' | 'en');
  const websiteSchema = generateWebsiteSchema(locale as 'ar' | 'en');

  return (
    <html lang={locale} dir={direction}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5F6KD5SQ');`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${tajawal.variable} ${fontClass} antialiased min-h-screen flex flex-col`}>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5F6KD5SQ"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <CallButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
