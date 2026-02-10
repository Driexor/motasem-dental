import { Star, Quote } from 'lucide-react';

interface TestimonialsSectionProps {
  title: string;
  items: {
    name: string;
    text: string;
    rating: number;
    service: string;
  }[];
}

export default function TestimonialsSection({ title, items }: TestimonialsSectionProps) {
  return (
    <section className="bg-[var(--surface-cream)] py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] text-center mb-4">
          {title}
        </h2>

        {/* Google rating pill */}
        <div className="flex justify-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[var(--surface-white)] border border-[var(--gold-200,#E8D48B)] text-[var(--text-secondary)] text-sm font-medium px-4 py-2 rounded-full shadow-sm">
            <Star className="w-4 h-4 fill-[var(--gold-500)] text-[var(--gold-500)]" />
            4.9 on Google
          </span>
        </div>

        {/* Testimonial cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-[var(--surface-white)] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative"
            >
              {/* Quote decoration */}
              <Quote className="w-8 h-8 text-[var(--primary-100,#CCFBF1)] absolute top-4 end-4 opacity-60" />

              {/* Star rating */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className={`w-4 h-4 ${
                      starIndex < item.rating
                        ? 'fill-[var(--gold-500)] text-[var(--gold-500)]'
                        : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-[var(--text-secondary)] leading-relaxed mb-5 text-sm">
                &ldquo;{item.text}&rdquo;
              </p>

              {/* Author */}
              <div>
                <p className="font-bold text-[var(--text-primary)] text-sm">{item.name}</p>
                <p className="text-[var(--text-muted)] text-sm">{item.service}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
