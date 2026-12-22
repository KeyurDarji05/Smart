import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { PartnersSection } from '../components/PartnersSection';
import { MEDIA } from '../data/siteData';
import { useRouter } from '../lib/router';

export function ClientsPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        breadcrumb="Our Clients"
        eyebrow="Hospitality Portfolio"
        title="Our Valued Hospitality Partners"
        description="Explore the hotels, coastal resorts, iconic restaurants, cafes, and entertainment destinations partnering with Smart Deal Dekho."
        image={MEDIA.heroResort}
        imageAlt="Minimalist luxury resort illuminated over a calm twilight infinity pool"
      />
      <PartnersSection
        onSelectCategory={(categoryTitle) =>
          navigate('/contact-us', { category: categoryTitle })
        }
      />
      <CtaBand
        secondaryLabel="View About Us"
        secondaryPath="/about-us"
      />
    </>
  );
}
