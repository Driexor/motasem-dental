import { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale, getTranslations } from 'next-intl/server';

// Gallery items - before/after cases
const galleryItems = [
  {
    id: 1,
    category: 'cosmetic',
    before: '/images/gallery/case1-before.jpg',
    after: '/images/gallery/case1-after.jpg',
    title: { ar: 'تجميل الأسنان الأمامية', en: 'Front Teeth Cosmetics' },
  },
  {
    id: 2,
    category: 'restoration',
    before: '/images/gallery/case2-before.jpg',
    after: '/images/gallery/case2-after.jpg',
    title: { ar: 'ترميم الأسنان', en: 'Dental Restoration' },
  },
  {
    id: 3,
    category: 'cosmetic',
    before: '/images/gallery/case3-before.jpg',
    after: '/images/gallery/case3-after.jpg',
    title: { ar: 'تجميل الابتسامة', en: 'Smile Makeover' },
  },
  {
    id: 4,
    category: 'restoration',
    before: '/images/gallery/case4-before.jpg',
    after: '/images/gallery/case4-after.jpg',
    title: { ar: 'علاج وترميم', en: 'Treatment & Restoration' },
  },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Gallery' });

  return {
    title: t('title'),
    description: locale === 'ar'
      ? 'معرض أعمالنا - شاهد نتائج حقيقية من حالات مرضانا قبل وبعد العلاج'
      : 'Our work gallery - See real results from our patients before and after treatment',
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: {
        'ar': '/ar/gallery',
        'en': '/en/gallery',
      },
    },
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Gallery' });
  const isRTL = locale === 'ar';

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

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Before/After Images */}
              <div className="relative">
                <div className="grid grid-cols-2">
                  {/* Before */}
                  <div className="relative aspect-square bg-[var(--surface-light)]">
                    <span className="text-xs bg-red-500/90 text-white px-3 py-1 rounded-full absolute top-2 left-2 z-10">
                      {t('before')}
                    </span>
                    <Image
                      src={item.before}
                      alt={`${item.title[locale as 'ar' | 'en']} - ${t('before')}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>

                  {/* After */}
                  <div className="relative aspect-square bg-[var(--surface-light)]">
                    <span className="text-xs bg-green-500/90 text-white px-3 py-1 rounded-full absolute top-2 right-2 z-10">
                      {t('after')}
                    </span>
                    <Image
                      src={item.after}
                      alt={`${item.title[locale as 'ar' | 'en']} - ${t('after')}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="p-4">
                <h3 className="font-bold text-[var(--text-primary)]">
                  {item.title[locale as 'ar' | 'en']}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-12 text-center text-sm text-[var(--text-muted)]">
          {isRTL
            ? 'النتائج قد تختلف من شخص لآخر. استشر طبيبك للحصول على تقييم شخصي.'
            : 'Results may vary from person to person. Consult your dentist for a personal evaluation.'}
        </p>
      </div>
    </div>
  );
}
