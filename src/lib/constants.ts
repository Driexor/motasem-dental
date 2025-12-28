export const SITE_CONFIG = {
  name: {
    ar: 'عيادة د. معتصم البسيوني',
    en: 'Dr. Motasem Al Basyouni Dental Clinic',
  },
  shortName: {
    ar: 'د. معتصم',
    en: 'Dr. Motasem',
  },
  description: {
    ar: 'عيادة أسنان متخصصة في عمان، الأردن - زراعة الأسنان، تجميل الأسنان، علاج العصب، تقويم الأسنان',
    en: 'Specialized dental clinic in Amman, Jordan - Dental implants, cosmetic dentistry, root canal treatment, orthodontics',
  },
  location: {
    city: {
      ar: 'عمان',
      en: 'Amman',
    },
    country: {
      ar: 'الأردن',
      en: 'Jordan',
    },
    address: {
      ar: 'جبل التاج، فوق مطعم الحناين، عمان',
      en: 'Jabal Al-Taj, above Al-Hanayen Restaurant, Amman',
    },
  },
  contact: {
    phone: '+962 79 680 5069',
    phoneSecondary: '+962 79 175 0967',
    whatsapp: '+962796805069',
    email: 'info@drmotasem.jo',
  },
  social: {
    instagram: 'https://www.instagram.com/motasem_albasyouni',
    facebook: '',
  },
  hours: {
    allDays: '24/7',
    emergency: true,
  },
};

export const SERVICES = [
  {
    id: 'general-dentistry',
    icon: 'Stethoscope',
    title: { ar: 'طب الأسنان العام', en: 'General Dentistry' },
    description: {
      ar: 'فحوصات دورية، تنظيف الأسنان، حشوات، وعلاجات وقائية',
      en: 'Regular checkups, cleanings, fillings, and preventive treatments',
    },
  },
  {
    id: 'cosmetic-dentistry',
    icon: 'Sparkles',
    title: { ar: 'تجميل الأسنان', en: 'Cosmetic Dentistry' },
    description: {
      ar: 'تبييض الأسنان، فينير، تصميم الابتسامة',
      en: 'Teeth whitening, veneers, smile design',
    },
  },
  {
    id: 'dental-implants',
    icon: 'CircleDot',
    title: { ar: 'زراعة الأسنان', en: 'Dental Implants' },
    description: {
      ar: 'زراعة أسنان متطورة لاستعادة ابتسامتك',
      en: 'Advanced dental implants to restore your smile',
    },
  },
  {
    id: 'orthodontics',
    icon: 'AlignCenter',
    title: { ar: 'تقويم الأسنان', en: 'Orthodontics' },
    description: {
      ar: 'تقويم تقليدي وشفاف لأسنان مستقيمة',
      en: 'Traditional and clear aligners for straight teeth',
    },
  },
  {
    id: 'root-canal',
    icon: 'Target',
    title: { ar: 'علاج العصب', en: 'Root Canal Treatment' },
    description: {
      ar: 'علاج عصب الأسنان بأحدث التقنيات',
      en: 'Root canal therapy with latest techniques',
    },
  },
  {
    id: 'extractions',
    icon: 'Minus',
    title: { ar: 'خلع الأسنان', en: 'Dental Extractions' },
    description: {
      ar: 'خلع أسنان آمن بما في ذلك ضرس العقل',
      en: 'Safe tooth extraction including wisdom teeth',
    },
  },
];
