import { useRouter } from '../lib/router';
import { SafeImage } from './SafeImage';

interface PageHeaderProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeaderProps) {
  const { navigate } = useRouter();

  return (
    <section className="relative bg-[#521139] py-16 sm:py-24 overflow-hidden">
      {image && (
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={image}
            alt={imageAlt || title}
            loading="eager"
            fetchPriority="high"
            width={1600}
            height={520}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#521139]/92 via-[#8D2363]/78 to-[#521139]/55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#521139]/75 via-transparent to-transparent"
          />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-[#F0DEE9]"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hover:text-white underline-offset-4 hover:underline transition-colors cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#F3C3A3]">
            /
          </span>
          <span className="text-white font-medium">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#F3C3A3] mb-3">
            {eyebrow}
          </p>
          <h1
            style={{
              fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
              textWrap: 'balance',
            }}
            className="font-display font-medium leading-[1.15] text-white mb-5"
          >
            {title}
          </h1>
          <div className="w-12 h-[2px] bg-[#AB6034] mb-5" aria-hidden="true" />
          <p className="text-base sm:text-[17px] leading-[1.7] text-[#F5EAF0] max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
