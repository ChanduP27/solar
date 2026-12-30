import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhySolar } from './components/WhySolar';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { SegmentsSection } from './components/SegmentsSection';
import { HowItWorks } from './components/HowItWorks';
import { SolarCalculator } from './components/SolarCalculator';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection, type PrefillEnquiry } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { FloatingActions } from './components/FloatingActions';
import { AdminConsole } from './components/AdminConsole';
import { ErrorBoundary } from './components/ErrorBoundary';
import { db, testFirestoreConnection } from './lib/firebase';
import {
  EMPTY_SITE_SETTINGS,
  type ServiceItem,
  type SiteSettingsData,
} from './lib/constants';

export default function App() {
  const [settings, setSettings] = useState<SiteSettingsData>(EMPTY_SITE_SETTINGS);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [prefill, setPrefill] = useState<PrefillEnquiry | null>(null);
  const [reviewsRefresh, setReviewsRefresh] = useState(0);

  useEffect(() => {
    testFirestoreConnection();

    const loadPublicSettings = async () => {
      try {
        const snap = await getDoc(doc(db, 'site_settings', 'public'));
        if (snap.exists()) {
          const d = snap.data();
          const loaded: SiteSettingsData = {
            phoneNumber: String(d.phoneNumber || ''),
            whatsappNumber: String(d.whatsappNumber || ''),
            email: String(d.email || ''),
            officeAddress: String(d.officeAddress || ''),
            workingHours: String(d.workingHours || ''),
            gaMeasurementId: String(d.gaMeasurementId || ''),
            searchConsoleToken: String(d.searchConsoleToken || ''),
          };
          setSettings(loaded);

          // Apply verified Google Search Console verification tag dynamically if configured
          if (loaded.searchConsoleToken) {
            let meta = document.querySelector('meta[name="google-site-verification"]');
            if (!meta) {
              meta = document.createElement('meta');
              meta.setAttribute('name', 'google-site-verification');
              document.head.appendChild(meta);
            }
            meta.setAttribute('content', loaded.searchConsoleToken);
          }
        }
      } catch {
        // Default gracefully to empty settings (no fabricated contact numbers)
      }
    };

    loadPublicSettings();
  }, []);

  const scrollToContact = (nextPrefill?: Omit<PrefillEnquiry, 'nonce'>) => {
    if (nextPrefill) {
      setPrefill({ ...nextPrefill, nonce: Date.now() });
    }
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white text-[#1F2937]">
        <Header
          whatsappNumber={settings.whatsappNumber}
          onRequestQuote={() => scrollToContact({ source: 'contact_form' })}
        />

        <main>
          <Hero
            whatsappNumber={settings.whatsappNumber}
            onGetQuote={() => scrollToContact({ source: 'contact_form' })}
          />

          <WhySolar />

          <ServicesSection
            onLearnMore={(service) => setActiveService(service)}
            onGetQuote={(service) =>
              scrollToContact({
                propertyType: service.propertyType,
                message: `Interested in ${service.title}.`,
                source: 'service_modal',
              })
            }
          />

          <SegmentsSection
            onResidentialQuote={() =>
              scrollToContact({
                propertyType: 'Home',
                message: 'Interested in Residential Rooftop Solar Installation.',
                source: 'contact_form',
              })
            }
            onCommercialQuote={() =>
              scrollToContact({
                propertyType: 'Office',
                message: 'Interested in Commercial / Industrial Solar Installation.',
                source: 'contact_form',
              })
            }
          />

          <HowItWorks />

          <SolarCalculator
            onRequestPersonalizedQuote={(data) =>
              scrollToContact({
                propertyType: data.propertyType,
                monthlyBill: data.monthlyBill,
                requiredCapacity: data.requiredCapacity,
                message: `Requested quote after using the Solar Calculator (${data.requiredCapacity}, bill ₹${data.monthlyBill}/month).`,
                source: 'calculator',
              })
            }
          />

          <GallerySection />

          <TestimonialsSection
            refreshTrigger={reviewsRefresh}
            onContactClick={() => scrollToContact({ source: 'contact_form' })}
          />

          <FaqSection />

          <ContactSection settings={settings} prefill={prefill} />
        </main>

        <Footer
          settings={settings}
          onOpenLegal={(type) => setLegalModal(type)}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <FloatingActions
          settings={settings}
          onGetQuote={() => scrollToContact({ source: 'callback_request' })}
        />

        <ServiceDetailModal
          service={activeService}
          whatsappNumber={settings.whatsappNumber}
          onClose={() => setActiveService(null)}
          onRequestQuote={(service) =>
            scrollToContact({
              propertyType: service.propertyType,
              message: `Interested in ${service.title}.`,
              source: 'service_modal',
            })
          }
        />

        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />

        <AdminConsole
          open={adminOpen}
          initialSettings={settings}
          onClose={() => setAdminOpen(false)}
          onSettingsUpdated={(next) => setSettings(next)}
          onReviewsUpdated={() => setReviewsRefresh((n) => n + 1)}
        />
      </div>
    </ErrorBoundary>
  );
}
