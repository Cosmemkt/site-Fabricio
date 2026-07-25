import React, { useState, useEffect } from 'react';
import { TrackingConfig } from './types';
import { INITIAL_TRACKING_CONFIG } from './data/landingData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemCards } from './components/ProblemCards';
import { CaseDiagnosticTool } from './components/CaseDiagnosticTool';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { AuthoritySection } from './components/AuthoritySection';
import { FAQSection } from './components/FAQSection';
import { LeadFormSection } from './components/LeadFormSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { TrackingModal } from './components/TrackingModal';

export default function App() {
  const [trackingConfig, setTrackingConfig] = useState<TrackingConfig>(() => {
    try {
      const saved = localStorage.getItem('fabricio_tracking_config');
      return saved ? JSON.parse(saved) : INITIAL_TRACKING_CONFIG;
    } catch {
      return INITIAL_TRACKING_CONFIG;
    }
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem('fabricio_tracking_config', JSON.stringify(trackingConfig));
    } catch (e) {
      console.warn('Unable to persist tracking config:', e);
    }
  }, [trackingConfig]);

  const scrollToForm = () => {
    const el = document.getElementById('contato');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToDiagnostic = () => {
    const el = document.getElementById('diagnostico-caso');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 relative">
      
      {/* HEADER */}
      <Header
        config={trackingConfig}
        onOpenTrackingModal={() => setIsModalOpen(true)}
        onScrollToForm={scrollToForm}
      />

      {/* MAIN LANDING PAGE CONTENT */}
      <main>
        {/* HERO / FIRST FOLD */}
        <Hero
          config={trackingConfig}
          onScrollToForm={scrollToForm}
          onScrollToDiagnostic={scrollToDiagnostic}
        />

        {/* PROBLEM IDENTIFICATION CARDS ("Você está passando por uma dessas situações?") */}
        <ProblemCards config={trackingConfig} />

        {/* INTERACTIVE CASE DIAGNOSTIC TOOL */}
        <CaseDiagnosticTool config={trackingConfig} />

        {/* SERVICES BREAKDOWN (Pensão Alimentícia, Guarda, Alimentos) */}
        <ServicesSection config={trackingConfig} />

        {/* "COMO PODEMOS AJUDAR" PROCESS STEPS */}
        <ProcessSection config={trackingConfig} />

        {/* AUTHORITY & DR. FABRÍCIO BITTENCOURT PROFILE (@fabriciobittadv) */}
        <AuthoritySection config={trackingConfig} />

        {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
        <FAQSection config={trackingConfig} />

        {/* CONVERSION LEAD FORM */}
        <LeadFormSection config={trackingConfig} />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* MOBILE STICKY BOTTOM CONVERSION BAR */}
      <MobileStickyBar
        config={trackingConfig}
        onScrollToForm={scrollToForm}
      />

      {/* TRACKING & CONFIG OVERLAY MODAL */}
      <TrackingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        config={trackingConfig}
        onSave={(newCfg) => setTrackingConfig(newCfg)}
      />

    </div>
  );
}
