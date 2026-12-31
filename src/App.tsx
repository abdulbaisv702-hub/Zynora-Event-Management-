import { useCallback, useEffect, useState } from 'react';
import { AdminPortal } from './components/admin/AdminPortal';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InquiryPreFill, InquirySection } from './components/InquirySection';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { ProcessAndTrust } from './components/ProcessAndTrust';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { EventCategory } from './data/zynoraData';

function isAdminRoute(): boolean {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return path === '/admin' || path.startsWith('/admin/') || hash === '#admin';
}

export function App() {
  const [adminView, setAdminView] = useState<boolean>(isAdminRoute);
  const [selectedService, setSelectedService] = useState<
    EventCategory | undefined
  >(undefined);
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPreFill>({
    triggerId: 0,
  });

  useEffect(() => {
    const syncRoute = () => setAdminView(isAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const openAdmin = useCallback(() => {
    window.history.pushState({}, '', '/admin');
    setAdminView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const exitAdmin = useCallback(() => {
    window.history.pushState({}, '', '/');
    setAdminView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToInquire = useCallback(() => {
    const el = document.getElementById('inquire');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleInquireService = useCallback(
    (category: EventCategory) => {
      setSelectedService(category);
      setInquiryPrefill({
        eventType: category,
        note: `Interested in ${category} package & availability.`,
        triggerId: Date.now(),
      });
      scrollToInquire();
    },
    [scrollToInquire]
  );

  const handleRequestSimilar = useCallback(
    (category: EventCategory, referenceTitle: string) => {
      setSelectedService(category);
      setInquiryPrefill({
        eventType: category,
        note: `Inspired by "${referenceTitle}" — looking for a similar setup and proposal.`,
        triggerId: Date.now(),
      });
      scrollToInquire();
    },
    [scrollToInquire]
  );

  if (adminView) {
    return <AdminPortal onExitToSite={exitAdmin} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#14211C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0F4C3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onBookClick={scrollToInquire} />

      <main id="main-content">
        <Hero onPlanEventClick={scrollToInquire} />
        <Services
          selectedService={selectedService}
          onInquireService={handleInquireService}
        />
        <Portfolio onRequestSimilar={handleRequestSimilar} />
        <ProcessAndTrust />
        <Testimonials />
        <InquirySection prefill={inquiryPrefill} />
        <FaqAccordion />
      </main>

      <Footer onOpenAdmin={openAdmin} />
      <MobileStickyBar onBookClick={scrollToInquire} />
    </div>
  );
}

export default App;
