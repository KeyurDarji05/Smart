import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { ServicesSection } from '../components/ServicesSection';
import { MEDIA } from '../data/siteData';
import { useRouter } from '../lib/router';

export function ServicesPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        breadcrumb="Our Services"
        eyebrow="Capabilities"
        title="Complete Hospitality Marketing & Promotional Solutions"
        description="Integrated marketing, privilege card ecosystems, event promotion, and direct relationship outreach tailored for hotels, restaurants, and lifestyle brands."
        image={MEDIA.fineDining}
        imageAlt="Contemporary fine-dining restaurant interior with warm brushed gold lighting"
      />
      <ServicesSection
        onRequestService={(serviceName) =>
          navigate('/contact-us', { service: serviceName })
        }
      />
      <CtaBand
        secondaryLabel="See How It Works"
        secondaryPath="/how-it-works"
      />
    </>
  );
}
