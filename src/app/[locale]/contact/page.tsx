import { Metadata } from 'next';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Contact' });

  return {
    title: t('title'),
    description: locale === 'ar'
      ? 'تواصل معنا - عيادة د. معتصم البسيوني في عمان، الأردن. احجز موعدك الآن'
      : 'Contact us - Dr. Motasem Al Basyouni Clinic in Amman, Jordan. Book your appointment now',
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        'ar': '/ar/contact',
        'en': '/en/contact',
      },
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Contact' });
  const tWhatsApp = await getTranslations({ locale, namespace: 'WhatsApp' });
  const isRTL = locale === 'ar';

  const message = encodeURIComponent(tWhatsApp('defaultMessage'));
  const phoneNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  const contactInfo = [
    {
      icon: Phone,
      label: t('phone'),
      value: SITE_CONFIG.contact.phone,
      href: `tel:${SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, '')}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: SITE_CONFIG.contact.whatsapp,
      href: whatsappUrl,
      highlight: true,
    },
    {
      icon: Mail,
      label: t('email'),
      value: SITE_CONFIG.contact.email,
      href: `mailto:${SITE_CONFIG.contact.email}`,
    },
    {
      icon: MapPin,
      label: t('address'),
      value: SITE_CONFIG.location.address[locale as 'ar' | 'en'],
      href: '#map',
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            {t('title')}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="space-y-6 mb-8">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`flex items-start gap-4 p-4 rounded-xl transition-all ${
                      item.highlight
                        ? 'bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30'
                        : 'bg-[var(--surface-cream)] hover:bg-[var(--primary-50)]'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        item.highlight ? 'bg-[#25D366]' : 'bg-[var(--primary-100)]'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          item.highlight ? 'text-white' : 'text-[var(--primary-600)]'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--text-muted)] mb-1">{item.label}</p>
                      <p
                        className={`font-medium ${
                          item.highlight ? 'text-[#25D366]' : 'text-[var(--text-primary)]'
                        }`}
                        dir="ltr"
                      >
                        {item.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Working Hours */}
            <div className="bg-[var(--surface-cream)] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-[var(--primary-600)]" />
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {t('hours')}
                </h2>
              </div>
              <div className="space-y-4">
                {/* 24/7 Availability */}
                <div className="text-center py-4 bg-[var(--primary-50)] rounded-lg">
                  <p className="text-3xl font-bold text-[var(--primary-600)] mb-1">
                    {SITE_CONFIG.hours.allDays}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    {isRTL ? 'متاحون كل أيام الأسبوع' : 'Available every day of the week'}
                  </p>
                </div>

                {/* Emergency Notice */}
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <p className="text-red-600 font-medium">
                    {isRTL ? 'حالات الطوارئ متاحة على مدار الساعة' : 'Emergency cases available 24/7'}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white px-6 py-4 rounded-xl font-medium transition-all hover:shadow-lg"
              >
                <MessageCircle className="w-6 h-6" />
                {tWhatsApp('buttonText')}
              </a>
            </div>
          </div>

          {/* Map */}
          <div id="map">
            <div className="bg-[var(--surface-cream)] rounded-2xl overflow-hidden h-full min-h-[400px]">
              {/* Placeholder for Google Maps */}
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <MapPin className="w-16 h-16 text-[var(--primary-300)] mb-4" />
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {isRTL ? 'الموقع' : 'Location'}
                </h3>
                <p className="text-[var(--text-secondary)] mb-4">
                  {SITE_CONFIG.location.address[locale as 'ar' | 'en']}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    'Dr. Motasem Dental Clinic Amman Jordan'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--primary-600)] hover:bg-[var(--primary-700)] text-white px-6 py-3 rounded-xl font-medium transition-colors"
                >
                  <Navigation className="w-5 h-5" />
                  {t('getDirections')}
                </a>
                <p className="text-sm text-[var(--text-muted)] mt-4">
                  {isRTL
                    ? 'سيتم تضمين خريطة جوجل هنا'
                    : 'Google Map will be embedded here'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
