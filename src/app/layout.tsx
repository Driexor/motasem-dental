import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dr. Motasem Al Basyouni Dental Clinic | عيادة د. معتصم البسيوني',
  description: 'Specialized dental clinic in Amman, Jordan - عيادة أسنان متخصصة في عمان',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
