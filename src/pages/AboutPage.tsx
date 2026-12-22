import { AboutSection } from '../components/AboutSection';
import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { MEDIA } from '../data/siteData';
import { useRouter } from '../lib/router';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <>
      <PageHeader
        breadcrumb="About Us"
        eyebrow="Company Profile"
        title="About Smart Deal Dekho"
        description="Dedicated to innovative hospitality marketing, brand promotion, and customer loyalty solutions across India."
        image={MEDIA.corporateEvents}
        imageAlt="Architectural hotel banquet hall and executive conference gallery"
      />
      <AboutSection onPartnerClick={() => navigate('/contact-us')} />
      <CtaBand
        secondaryLabel="View Our Clients"
        secondaryPath="/our-clients"
      />
    </>
  );
}
