'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SITE_CONFIG } from '@/lib/constants';

interface LandingCTAProps {
  title: string;
  subtitle: string;
  urgency?: 'normal' | 'emergency';
  phoneLabel: string;
  whatsappLabel: string;
}

export default function LandingCTA({
  title,
  subtitle,
  urgency = 'normal',
  phoneLabel,
  whatsappLabel,
}: LandingCTAProps) {
  const phoneNumber = SITE_CONFIG.contact.whatsapp.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${phoneNumber}`;
  const phoneUrl = `tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`;

  const isEmergency = urgency === 'emergency';

  return (
    <section
      className={cn(
        'py-16 md:py-24 relative overflow-hidden',
        isEmergency
          ? 'bg-gradient-to-br from-red-600 to-red-800'
          : 'bg-gradient-to-br from-[var(--primary-600)] to-[var(--primary-800)]'
      )}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 bg-white/20"
          >
            <Phone className="w-8 h-8 text-white" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            {title}
          </h2>
          <p className="text-lg md:text-xl text-white/80 mb-8">
            {subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={phoneUrl}
              className="inline-flex items-center justify-center gap-2 text-white py-4 px-8 rounded-xl font-medium transition-all hover:shadow-lg w-full sm:w-auto bg-white/20 hover:bg-white/30 border-2 border-white/40"
            >
              <Phone className="w-5 h-5" />
              {phoneLabel}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white py-4 px-8 rounded-xl font-medium transition-all hover:shadow-lg w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              {whatsappLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
