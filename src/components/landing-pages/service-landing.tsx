import Image from 'next/image';
import { Phone, MessageCircle, Check, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { generateFAQSchema } from '@/lib/seo';
import { FAQSection, TrustSection, LandingCTA, BeforeAfterGallery, TestimonialsSection } from '@/components/landing-pages';
import ContactForm from '@/components/contact-form';

interface ServiceLandingProps {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
    ctaSecondary: string;
    image?: string;
  };
  problem: {
    title: string;
    description: string;
    points: string[];
  };
  features: {
    title: string;
    items: { title: string; description: string }[];
  };
  gallery?: {
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    cases: { before: string; after: string; title: string }[];
  };
  whyUs: {
    title: string;
    points: { title: string; description: string }[];
  };
  testimonials?: {
    title: string;
    items: { name: string; text: string; rating: number; service: string }[];
  };
  faq: {
    title: string;
    items: { question: string; answer: string }[];
  };
  pricing?: {
    badge: string;
    description: string;
  };
  form?: {
    title: string;
    subtitle: string;
  };
  ctaTitle: string;
  ctaSubtitle: string;
  phoneLabel: string;
  whatsappLabel: string;
}

export default function ServiceLandingPage({
  hero,
  problem,
  features,
  gallery,
  whyUs,
  pricing,
  testimonials,
  faq,
  form,
  ctaTitle,
  ctaSubtitle,
  phoneLabel,
  whatsappLabel,
}: ServiceLandingProps) {
  const phoneNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}`;
  const phoneUrl = `tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`;
  const faqSchema = generateFAQSchema(faq.items);

  // Map whyUs points to TrustSection format with icon names
  const trustIcons = ['Award', 'Clock', 'GraduationCap', 'Heart'];
  const trustItems = whyUs.points.map((point, index) => ({
    icon: trustIcons[index % trustIcons.length],
    title: point.title,
    description: point.description,
  }));

  return (
    <div>
      {/* FAQ JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ───────── HERO SECTION ───────── */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text content */}
            <div>
              {/* Badge */}
              <span className="inline-block bg-[var(--primary-500)]/10 text-[var(--primary-700)] text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-[var(--primary-200)]">
                {hero.badge}
              </span>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] leading-tight mb-4">
                {hero.title}
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-8">
                {hero.subtitle}
              </p>

              {/* CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={phoneUrl}
                  className="inline-flex items-center justify-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white py-3.5 px-7 rounded-xl font-medium transition-colors shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-5 h-5" />
                  {hero.cta}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-3.5 px-7 rounded-xl font-medium transition-colors shadow-lg hover:shadow-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  {hero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Service image */}
            {hero.image && (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={hero.image}
                  alt={hero.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ───────── PROBLEM SECTION ───────── */}
      <section className="py-16 md:py-24 bg-[var(--surface-white)]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] text-center mb-4">
              {problem.title}
            </h2>
            <p className="text-lg text-[var(--text-secondary)] text-center leading-relaxed mb-10">
              {problem.description}
            </p>

            <ul className="space-y-4">
              {problem.points.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[var(--warning)] mt-0.5 shrink-0" />
                  <span className="text-[var(--text-secondary)] leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── FEATURES GRID ───────── */}
      <section className="py-16 md:py-24 bg-[var(--surface-cream)]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] text-center mb-12">
            {features.title}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.items.map((item, index) => (
              <div
                key={index}
                className="bg-[var(--surface-white)] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-[var(--primary-50)] rounded-lg flex items-center justify-center mb-4">
                  <Check className="w-5 h-5 text-[var(--primary-600)]" />
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── BEFORE/AFTER GALLERY ───────── */}
      {gallery && gallery.cases.length > 0 && (
        <BeforeAfterGallery
          title={gallery.title}
          subtitle={gallery.subtitle}
          cases={gallery.cases}
          beforeLabel={gallery.beforeLabel}
          afterLabel={gallery.afterLabel}
        />
      )}

      {/* ───────── WHY US (Trust Section) ───────── */}
      <section>
        <div className="text-center pt-16 md:pt-24 bg-[var(--surface-light)]">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-2">
            {whyUs.title}
          </h2>
        </div>
        <TrustSection items={trustItems} />
      </section>

      {/* ───────── PRICING INDICATOR ───────── */}
      {pricing && (
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <div className="rounded-2xl bg-gradient-to-br from-[var(--primary-50)] to-[var(--primary-100)] border border-[var(--primary-200)] p-8 sm:p-10">
              <span className="inline-block rounded-full bg-[var(--primary-500)] px-4 py-1.5 text-sm font-bold text-white mb-4">
                {pricing.badge}
              </span>
              <p className="text-lg text-[var(--text-secondary)]">
                {pricing.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ───────── TESTIMONIALS ───────── */}
      {testimonials && testimonials.items.length > 0 && (
        <TestimonialsSection title={testimonials.title} items={testimonials.items} />
      )}

      {/* ───────── FAQ ───────── */}
      <FAQSection title={faq.title} items={faq.items} />

      {/* ───────── APPOINTMENT FORM ───────── */}
      {form && (
        <section className="py-16 md:py-24 bg-[var(--surface-white)]">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
                  {form.title}
                </h2>
                <p className="text-lg text-[var(--text-secondary)]">
                  {form.subtitle}
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      )}

      {/* ───────── FINAL CTA ───────── */}
      <LandingCTA
        title={ctaTitle}
        subtitle={ctaSubtitle}
        urgency="normal"
        phoneLabel={phoneLabel}
        whatsappLabel={whatsappLabel}
      />
    </div>
  );
}
