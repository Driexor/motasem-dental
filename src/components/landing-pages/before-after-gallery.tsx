import Image from 'next/image';

interface BeforeAfterGalleryProps {
  title: string;
  subtitle: string;
  cases: {
    before: string;
    after: string;
    title: string;
  }[];
  beforeLabel: string;
  afterLabel: string;
}

export default function BeforeAfterGallery({
  title,
  subtitle,
  cases,
  beforeLabel,
  afterLabel,
}: BeforeAfterGalleryProps) {
  return (
    <section className="py-16 md:py-24 bg-[var(--surface-white)]">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            {title}
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {cases.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Before/After Images */}
              <div className="relative">
                <div className="grid grid-cols-2">
                  {/* Before */}
                  <div className="relative aspect-square bg-[var(--surface-light)]">
                    <span className="text-xs bg-red-500/90 text-white px-3 py-1 rounded-full absolute top-2 left-2 z-10">
                      {beforeLabel}
                    </span>
                    <Image
                      src={item.before}
                      alt={`${item.title} - ${beforeLabel}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>

                  {/* After */}
                  <div className="relative aspect-square bg-[var(--surface-light)]">
                    <span className="text-xs bg-green-500/90 text-white px-3 py-1 rounded-full absolute top-2 right-2 z-10">
                      {afterLabel}
                    </span>
                    <Image
                      src={item.after}
                      alt={`${item.title} - ${afterLabel}`}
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
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
