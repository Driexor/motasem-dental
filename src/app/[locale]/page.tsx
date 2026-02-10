import { setRequestLocale } from 'next-intl/server';
import Hero from '@/components/sections/hero';
import ServicesOverview from '@/components/sections/services-overview';
import AboutPreview from '@/components/sections/about-preview';
import CTASection from '@/components/sections/cta-section';
import EmergencyServices from '@/components/sections/emergency-services';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ServicesOverview />
      <AboutPreview />
      <EmergencyServices />
      <CTASection />
    </>
  );
}
