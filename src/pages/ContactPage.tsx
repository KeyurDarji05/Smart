import { ContactSection } from '../components/ContactSection';
import { PageHeader } from '../components/PageHeader';
import { MEDIA } from '../data/siteData';
import { useRouter } from '../lib/router';

export function ContactPage() {
  const { preselectedCategory, preselectedService } = useRouter();

  return (
    <>
      <PageHeader
        breadcrumb="Contact Us"
        eyebrow="Start a Conversation"
        title="Let’s Start a Conversation"
        description="Connect with Smart Deal Dekho in Surat to discuss hotel, resort, restaurant, privilege card, or lifestyle marketing solutions across India."
        image={MEDIA.corporateEvents}
        imageAlt="Modern executive hospitality conference venue"
      />
      <ContactSection
        preselectedCategory={preselectedCategory}
        preselectedService={preselectedService}
      />
    </>
  );
}
