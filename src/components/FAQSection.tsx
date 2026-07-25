import React, { useState } from 'react';
import { FAQS } from '../data/landingData';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

interface FAQSectionProps {
  config: TrackingConfig;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ config }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleWhatsAppClick = () => {
    trackConversion('whatsapp_faq_click', 'contact', 'faq_bottom_button', config);
    window.open(getWhatsAppUrl(config.whatsappNumber, 'Olá, Dr. Fabrício. Fiquei com uma dúvida e gostaria de uma orientação.'), '_blank');
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
            Dúvidas Frequentes
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 tracking-tight">
            Perguntas Frequentes sobre Pensão, Guarda e Alimentos
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Respostas diretas para as principais dúvidas de quem busca serviços jurídicos de família.
          </p>
        </div>

        {/* ACCORDION LIST */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between space-x-4 hover:bg-slate-900/60 transition-colors"
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-slate-100 flex items-center space-x-2">
                    <HelpCircle className="w-4 h-4 text-amber-400 shrink-0 hidden sm:inline" />
                    <span>{faq.question}</span>
                  </span>
                  <div className="p-1.5 rounded-lg bg-slate-900 text-amber-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-900">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ BOTTOM CTA */}
        <div className="mt-10 text-center p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <p className="text-sm font-semibold text-slate-200">
            Sua dúvida não está listada aqui ou é específica do seu caso?
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-3 px-5 rounded-xl transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Tirar Dúvida no WhatsApp com o Advogado</span>
          </button>
        </div>

      </div>
    </section>
  );
};
