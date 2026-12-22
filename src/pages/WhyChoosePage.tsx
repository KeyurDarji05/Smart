import { CtaBand } from '../components/CtaBand';
import { PageHeader } from '../components/PageHeader';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { MEDIA } from '../data/siteData';

export function WhyChoosePage() {
  return (
    <>
      <PageHeader
        breadcrumb="Why Choose Us"
        eyebrow="Competitive Advantages"
        title="Why Businesses Choose Smart Deal Dekho"
        description="Built around hospitality-first strategy, long-term customer loyalty programmes, and direct brand representation."
        image={MEDIA.spaLifestyle}
        imageAlt="Minimalist luxury wellness spa and indoor thermal pool"
      />
      <WhyChooseSection />
      <CtaBand
        secondaryLabel="Explore How It Works"
        secondaryPath="/how-it-works"
      />
    </>
  );
}
