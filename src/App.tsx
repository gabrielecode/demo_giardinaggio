import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { LocaleProvider, useLocale } from './i18n/LocaleContext';
import { LocalizedProject, ServiceId } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutComparisonBand } from './components/AboutComparisonBand';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ProofRow } from './components/ProofRow';
import { QuoteSection } from './components/QuoteSection';
import { ClosingCta } from './components/ClosingCta';
import { Footer } from './components/Footer';

function LandingPageContent() {
  const { t } = useLocale();
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['maintenance']);
  const [prefilledNotes, setPrefilledNotes] = useState('');

  const handleToggleService = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((item) => item !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleToggleAndQuote = (serviceId: ServiceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId]
    );
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProjectForQuote = (project: LocalizedProject) => {
    const mappedService: ServiceId =
      project.categoryKey === 'stone'
        ? 'stone-timber'
        : project.categoryKey === 'condo'
          ? 'maintenance'
          : 'redesign-irrigation';

    setSelectedServices((prev) =>
      prev.includes(mappedService) ? prev : [...prev, mappedService]
    );
    setPrefilledNotes(
      t.gallery.similarNoteTemplate(project.title, project.municipality, project.area)
    );
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f0f1ea] text-[#302f24] paper-grain">
        <Navbar />
        <main>
          <Hero />
          <AboutComparisonBand />
          <ServicesSection
            selectedServices={selectedServices}
            onToggleAndQuote={handleToggleAndQuote}
          />
          <GallerySection onSelectProjectForQuote={handleSelectProjectForQuote} />
          <ProofRow />
          <QuoteSection
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            prefilledNotes={prefilledNotes}
          />
          <ClosingCta />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <LandingPageContent />
    </LocaleProvider>
  );
}
