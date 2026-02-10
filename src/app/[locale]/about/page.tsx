import { Metadata } from 'next';
import Image from 'next/image';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Award, GraduationCap, Heart, Cpu, Users, Clock } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });

  return {
    title: t('title'),
    description: locale === 'ar'
      ? 'تعرف على د. معتصم البسيوني - طبيب أسنان متخصص في عمان، الأردن مع خبرة واسعة'
      : 'Meet Dr. Motasem Al Basyouni - Specialized dentist in Amman, Jordan with extensive experience',
    alternates: {
      canonical: `/${locale}/about`,
      languages: {
        'ar': '/ar/about',
        'en': '/en/about',
      },
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'About' });
  const isRTL = locale === 'ar';

  const stats = [
    { icon: Clock, value: '+4', label: isRTL ? 'سنوات خبرة' : 'Years Experience' },
    { icon: Users, value: '+500', label: isRTL ? 'مريض سعيد' : 'Happy Patients' },
    { icon: Award, value: '6', label: isRTL ? 'خدمات متخصصة' : 'Specialized Services' },
  ];

  const values = [
    {
      icon: Heart,
      title: isRTL ? 'رعاية شخصية' : 'Personal Care',
      desc: isRTL
        ? 'نهتم بكل مريض كفرد من العائلة'
        : 'We treat every patient like family',
    },
    {
      icon: Cpu,
      title: isRTL ? 'أحدث التقنيات' : 'Latest Technology',
      desc: isRTL
        ? 'نستخدم أحدث الأجهزة والتقنيات'
        : 'We use the latest equipment and techniques',
    },
    {
      icon: Award,
      title: isRTL ? 'جودة عالية' : 'High Quality',
      desc: isRTL
        ? 'نلتزم بأعلى معايير الجودة'
        : 'We maintain the highest quality standards',
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] max-w-lg mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/dr-motasem/profile.jpg"
                alt={isRTL ? 'د. معتصم البسيوني' : 'Dr. Motasem Al Basyouni'}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 90vw, 512px"
              />
            </div>
            {/* Decoration */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[var(--primary-200)] rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[var(--gold-200)] rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <span className="text-[var(--primary-600)] font-medium mb-2 block">
              {isRTL ? 'تعرف على طبيبك' : 'Meet Your Dentist'}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
              {t('title')}
            </h1>
            <p className="text-xl text-[var(--primary-600)] font-medium mb-6">
              {t('subtitle')}
            </p>
            <p className="text-lg text-[var(--text-secondary)] mb-8 leading-relaxed">
              {t('bio')}
            </p>

            {/* Education/Credentials */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[var(--surface-cream)] rounded-xl">
                <GraduationCap className="w-10 h-10 text-[var(--primary-600)] flex-shrink-0" />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {isRTL ? 'بكالوريوس طب أسنان' : 'Bachelor of Dental Medicine'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-[var(--surface-cream)] rounded-xl">
                <Award className="w-10 h-10 text-[var(--primary-600)] flex-shrink-0" />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {isRTL ? 'مقيم في اختصاص طب الأسنان الترميمي' : 'Resident in Restorative Dentistry'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-[var(--primary-50)] rounded-xl">
                <Clock className="w-10 h-10 text-[var(--primary-600)] flex-shrink-0" />
                <div>
                  <p className="font-medium text-[var(--text-primary)]">
                    {isRTL ? 'أكثر من 4 سنوات خبرة في جميع أنواع العلاجات السنية' : '4+ years experience in all types of dental treatments'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-[var(--primary-50)] rounded-2xl"
              >
                <Icon className="w-8 h-8 text-[var(--primary-600)] mx-auto mb-3" />
                <p className="text-3xl md:text-4xl font-bold text-[var(--primary-600)] mb-1">
                  {stat.value}
                </p>
                <p className="text-[var(--text-muted)]">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            {isRTL ? 'قيمنا' : 'Our Values'}
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {isRTL
              ? 'نؤمن بتقديم أفضل رعاية صحية لأسنانك في بيئة مريحة وآمنة'
              : 'We believe in providing the best healthcare for your teeth in a comfortable and safe environment'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="p-8 bg-white border border-surface-border rounded-2xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 rounded-full bg-[var(--primary-100)] flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-[var(--primary-600)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">
                  {value.title}
                </h3>
                <p className="text-[var(--text-secondary)]">{value.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Technology Section */}
        <div className="mt-20 p-8 bg-gradient-to-br from-[var(--primary-50)] to-[var(--gold-50)] rounded-3xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[var(--text-primary)] mb-4">
                {isRTL ? 'تقنيات متقدمة' : 'Advanced Technology'}
              </h2>
              <p className="text-lg text-[var(--text-secondary)] mb-6">
                {isRTL
                  ? 'نستخدم أحدث التقنيات في طب الأسنان بما في ذلك التصوير ثلاثي الأبعاد للتشخيص الدقيق وتخطيط العلاج'
                  : 'We use the latest dental technology including 3D imaging for precise diagnosis and treatment planning'}
              </p>
              <ul className="space-y-3">
                {[
                  isRTL ? 'تصوير رقمي ثلاثي الأبعاد' : '3D Digital Imaging',
                  isRTL ? 'تقنيات تعقيم متقدمة' : 'Advanced Sterilization',
                  isRTL ? 'علاج بدون ألم' : 'Pain-Free Treatment',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-[var(--primary-600)]" />
                    <span className="text-[var(--text-secondary)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="aspect-video bg-[var(--primary-200)] rounded-2xl flex items-center justify-center">
              <Cpu className="w-20 h-20 text-[var(--primary-400)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
