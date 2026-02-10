import { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import {
  Phone,
  MessageCircle,
  AlertTriangle,
  Zap,
  Shield,
  Heart,
  Scissors,
  Droplets,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { generateFAQSchema } from '@/lib/seo';
import { FAQSection, TrustSection, LandingCTA, BeforeAfterGallery, TestimonialsSection } from '@/components/landing-pages';
import ContactForm from '@/components/contact-form';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'LandingEmergency' });

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    alternates: {
      canonical: `/${locale}/emergency-dental`,
      languages: {
        ar: '/ar/emergency-dental',
        en: '/en/emergency-dental',
      },
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
    },
  };
}

const featureIcons = [AlertTriangle, Zap, Shield, Heart, Scissors, Droplets];

const trustIcons = ['Clock', 'Shield', 'GraduationCap', 'Heart', 'Star'];

const galleryCases = [
  { before: '/images/gallery/case2-before.jpg', after: '/images/gallery/case2-after.jpg',
    titleAr: 'ترميم الأسنان', titleEn: 'Dental Restoration' },
  { before: '/images/gallery/case4-before.jpg', after: '/images/gallery/case4-after.jpg',
    titleAr: 'علاج وترميم', titleEn: 'Treatment & Restoration' },
];

export default async function EmergencyDentalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'LandingEmergency' });

  const phoneUrl = `tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`;
  const whatsappNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  const problemPoints = t.raw('problem.points') as string[];
  const featureItems = t.raw('features.items') as {
    title: string;
    description: string;
  }[];
  const whyUsPoints = t.raw('whyUs.points') as {
    title: string;
    description: string;
  }[];
  const faqItems = t.raw('faq.items') as {
    question: string;
    answer: string;
  }[];
  const testimonialItems = t.raw('testimonials.items') as {
    name: string;
    text: string;
    rating: number;
    service: string;
  }[];

  const faqSchema = generateFAQSchema(faqItems);

  return (
    <div>
      {/* FAQ JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* ============================================ */}
      {/* SECTION 1: EMERGENCY HERO                   */}
      {/* ============================================ */}
      <section className="relative bg-gradient-to-br from-red-50 to-orange-50 py-16 md:py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-40 h-40 bg-red-500 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-56 h-56 bg-orange-500 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge with pulsing red dot */}
            <div className="inline-flex items-center gap-2 bg-red-100 border border-red-200 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600" />
              </span>
              {t('hero.badge')}
            </div>

            {/* H1 */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
              {t('hero.title')}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-10 max-w-3xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Call Now - Red */}
              <a
                href={phoneUrl}
                className="inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white py-4 px-8 rounded-xl text-lg font-bold transition-all hover:shadow-lg hover:shadow-red-600/25 w-full sm:w-auto"
              >
                <Phone className="w-6 h-6" />
                {t('hero.cta')}
              </a>

              {/* WhatsApp - Green */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white py-4 px-8 rounded-xl text-lg font-bold transition-all hover:shadow-lg hover:shadow-[#25D366]/25 w-full sm:w-auto"
              >
                <MessageCircle className="w-6 h-6" />
                {t('hero.ctaSecondary')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 2: PROBLEM SECTION                  */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 bg-[var(--surface-white)]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Title */}
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] text-center mb-4">
              {t('problem.title')}
            </h2>

            {/* Description */}
            <p className="text-lg text-[var(--text-secondary)] text-center mb-10 leading-relaxed">
              {t('problem.description')}
            </p>

            {/* Problem points */}
            <div className="space-y-4">
              {problemPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-red-50 border border-red-100 rounded-xl"
                >
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed pt-1.5">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 3: EMERGENCY TYPES GRID             */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 bg-[var(--surface-light)]">
        <div className="container mx-auto px-4">
          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] text-center mb-12">
            {t('features.title')}
          </h2>

          {/* Cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {featureItems.map((item, index) => {
              const Icon = featureIcons[index] || AlertTriangle;

              return (
                <div
                  key={index}
                  className="bg-[var(--surface-white)] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Icon */}
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-red-600" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 4: WHY US (Trust Section)           */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 bg-[var(--surface-white)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] text-center mb-12">
            {t('whyUs.title')}
          </h2>
        </div>
        <TrustSection
          items={whyUsPoints.map((point, index) => ({
            icon: trustIcons[index] || 'Shield',
            title: point.title,
            description: point.description,
          }))}
        />
      </section>

      {/* ============================================ */}
      {/* SECTION: PRICING INDICATOR                   */}
      {/* ============================================ */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-2xl bg-gradient-to-br from-red-50 to-orange-50 border border-red-200 p-8 sm:p-10">
            <span className="inline-block rounded-full bg-red-600 px-4 py-1.5 text-sm font-bold text-white mb-4">
              {t('pricing.badge')}
            </span>
            <p className="text-lg text-[var(--text-secondary)]">
              {t('pricing.description')}
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION: TESTIMONIALS                        */}
      {/* ============================================ */}
      <TestimonialsSection title={t('testimonials.title')} items={testimonialItems} />

      {/* ============================================ */}
      {/* SECTION: BEFORE/AFTER GALLERY               */}
      {/* ============================================ */}
      <BeforeAfterGallery
        title={t('gallery.title')}
        subtitle={t('gallery.subtitle')}
        cases={galleryCases.map(c => ({
          before: c.before,
          after: c.after,
          title: locale === 'ar' ? c.titleAr : c.titleEn,
        }))}
        beforeLabel={t('gallery.before')}
        afterLabel={t('gallery.after')}
      />

      {/* ============================================ */}
      {/* SECTION 5: FAQ                              */}
      {/* ============================================ */}
      <FAQSection title={t('faq.title')} items={faqItems} />

      {/* ============================================ */}
      {/* SECTION: APPOINTMENT FORM                   */}
      {/* ============================================ */}
      <section className="py-16 md:py-24 bg-[var(--surface-white)]">
        <div className="container mx-auto px-4">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                {t('form.title')}
              </h2>
              <p className="text-lg text-[var(--text-secondary)]">
                {t('form.subtitle')}
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* SECTION 6: FINAL EMERGENCY CTA              */}
      {/* ============================================ */}
      <LandingCTA
        title={t('cta.title')}
        subtitle={t('cta.subtitle')}
        urgency="emergency"
        phoneLabel={t('cta.phoneLabel')}
        whatsappLabel={t('cta.whatsappLabel')}
      />
    </div>
  );
}
