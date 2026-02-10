'use client';

import {
  Award,
  Clock,
  Cpu,
  GraduationCap,
  Shield,
  Heart,
  Star,
  Users,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Award,
  Clock,
  Cpu,
  GraduationCap,
  Shield,
  Heart,
  Star,
  Users,
};

interface TrustItem {
  icon: string;
  title: string;
  description: string;
}

interface TrustSectionProps {
  items: TrustItem[];
}

export default function TrustSection({ items }: TrustSectionProps) {
  return (
    <section className="py-16 md:py-24 bg-[var(--surface-light)]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon] || Shield;

            return (
              <div
                key={index}
                className="bg-[var(--surface-white)] rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-[var(--primary-50)] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-[var(--primary-600)]" />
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
  );
}
