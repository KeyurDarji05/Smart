import { useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { type LegalDoc, LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { SERVICE_LANDING_PAGES } from './data/seoContent';
import { RouterProvider, useRouter } from './lib/router';
import { AboutPage } from './pages/AboutPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { WhyChoosePage } from './pages/WhyChoosePage';

function AppShell() {
  const { path } = useRouter();
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  const renderPage = () => {
    if (SERVICE_LANDING_PAGES[path]) {
      return <ServiceLandingPage content={SERVICE_LANDING_PAGES[path]} />;
    }

    switch (path) {
      case '/about-us':
        return <AboutPage />;
      case '/our-services':
        return <ServicesPage />;
      case '/why-choose-us':
        return <WhyChoosePage />;
      case '/how-it-works':
        return <HowItWorksPage />;
      case '/our-clients':
        return <ClientsPage />;
      case '/testimonials':
        return <TestimonialsPage />;
      case '/contact-us':
        return <ContactPage />;
      case '/404':
        return <NotFoundPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#252525] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:bg-[#0C0B0B] focus:text-white focus:text-sm focus:font-semibold focus:rounded-[2px]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <FloatingWhatsApp />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
