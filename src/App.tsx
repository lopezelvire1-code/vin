import { useState } from 'react';
import type { Wine } from './types/wine';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CatalogSection } from './components/CatalogSection';
import { WineDetailModal } from './components/WineDetailModal';
import { WhyUsSection } from './components/WhyUsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export function App() {
  const [selectedWine, setSelectedWine] = useState<Wine | null>(null);
  const [toastInfo, setToastInfo] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToastInfo({ message, type });
    setTimeout(() => {
      setToastInfo(null);
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-[#120709] text-[#F8F1E7] font-sans antialiased selection:bg-[#C9A227] selection:text-[#120709] relative">
      {/* Fixed Sticky Header */}
      <Navbar />

      {/* Main Page Sections */}
      <main>
        <Hero />
        <AboutSection />
        <CatalogSection onSelectWine={(wine) => setSelectedWine(wine)} />
        <WhyUsSection />
        <ReviewsSection />
        <ContactSection onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Wine Tasting Details Modal */}
      <WineDetailModal
        wine={selectedWine}
        onClose={() => setSelectedWine(null)}
      />

      {/* Notification Toast */}
      {toastInfo && (
        <Toast
          message={toastInfo.message}
          type={toastInfo.type}
          onClose={() => setToastInfo(null)}
        />
      )}
    </div>
  );
}

export default App;
