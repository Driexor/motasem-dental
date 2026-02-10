import { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import ServiceLandingPage from '@/components/landing-pages/service-landing';

const NAMESPACE = 'LandingExtractions';
const SERVICE_IMAGE = '/images/services/extractions.jpg';
const SLUG = 'dental-extractions';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: NAMESPACE });

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: {
      canonical: `/${locale}/${SLUG}`,
      languages: {
        'ar': `/ar/${SLUG}`,
        'en': `/en/${SLUG}`,
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
    },
  };
}

export default async function DentalExtractionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: NAMESPACE });

  return (
    <ServiceLandingPage
      hero={{
        badge: t('hero.badge'),
        title: t('hero.title'),
        subtitle: t('hero.subtitle'),
        cta: t('hero.cta'),
        ctaSecondary: t('hero.ctaSecondary'),
        image: SERVICE_IMAGE,
      }}
      problem={{
        title: t('problem.title'),
        description: t('problem.description'),
        points: t.raw('problem.points'),
      }}
      features={{
        title: t('features.title'),
        items: t.raw('features.items'),
      }}
      whyUs={{
        title: t('whyUs.title'),
        points: t.raw('whyUs.points'),
      }}
      testimonials={{
        title: t('testimonials.title'),
        items: t.raw('testimonials.items'),
      }}
      faq={{
        title: t('faq.title'),
        items: t.raw('faq.items'),
      }}
      form={{
        title: t('form.title'),
        subtitle: t('form.subtitle'),
      }}
      ctaTitle={t('cta.title')}
      ctaSubtitle={t('cta.subtitle')}
      phoneLabel={t('cta.phoneLabel')}
      whatsappLabel={t('cta.whatsappLabel')}
    />
  );
}
