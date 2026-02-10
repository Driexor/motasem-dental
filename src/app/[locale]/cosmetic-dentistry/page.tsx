import { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import ServiceLandingPage from '@/components/landing-pages/service-landing';

const NAMESPACE = 'LandingCosmetic';
const SERVICE_IMAGE = '/images/services/cosmetic-dentistry.jpg';
const SLUG = 'cosmetic-dentistry';

const GALLERY_CASES = [
  { before: '/images/gallery/case1-before.jpg', after: '/images/gallery/case1-after.jpg',
    titleAr: 'تجميل الأسنان الأمامية', titleEn: 'Front Teeth Cosmetics' },
  { before: '/images/gallery/case3-before.jpg', after: '/images/gallery/case3-after.jpg',
    titleAr: 'تجميل الابتسامة', titleEn: 'Smile Makeover' },
];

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

export default async function CosmeticDentistryPage({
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
      gallery={{
        title: t('gallery.title'),
        subtitle: t('gallery.subtitle'),
        beforeLabel: t('gallery.before'),
        afterLabel: t('gallery.after'),
        cases: GALLERY_CASES.map(c => ({
          before: c.before,
          after: c.after,
          title: locale === 'ar' ? c.titleAr : c.titleEn,
        })),
      }}
      whyUs={{
        title: t('whyUs.title'),
        points: t.raw('whyUs.points'),
      }}
      pricing={{
        badge: t('pricing.badge'),
        description: t('pricing.description'),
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
