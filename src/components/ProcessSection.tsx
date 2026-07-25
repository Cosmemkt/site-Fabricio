import React from 'react';
import { PROCESS_STEPS } from '../data/landingData';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { ShieldAlert, MessageCircle, FileText, Compass, CheckCircle2 } from 'lucide-react';

interface ProcessSectionProps {
  config: TrackingConfig;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ config }) => {
  const handleWhatsAppClick = () => {
    trackConversion('whatsapp_process_click', 'contact', 'process_step_button', config);
    window.open(getWhatsAppUrl(config.whatsappNumber, config.defaultMessage), '_blank');
  };

  return (
    <section className="py-16 lg:py-20 bg-slate-900 border-t border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Passo a Passo Transparente
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 tracking-tight">
            Como Podemos Ajudar no Seu Caso
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Sem complicações burocráticas ou linguagem inacessível. Saiba exatamente o que esperar do atendimento.
          </p>
        </div>

        {/* 4 PROCESS STEPS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl bg-slate-950 border border-slate-800 p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-3xl font-bold text-amber-500/80">
                    {step.number}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  </div>
                </div>

                <h3 className="font-serif text-base font-bold text-white">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* OAB ETHICAL ETHICS & COMPLIANCE NOTICE */}
        <div className="mt-12 rounded-2xl bg-slate-950/80 border border-slate-800 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4 max-w-3xl">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 shrink-0 text-amber-400 mt-0.5">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                Compromisso com a Ética da Advocacia (Provimento 205/2021 OAB)
              </h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Nossa atuação é pautada estritamente pela transparência e honestidade técnica.
                Não prometemos resultados garantidos, vitórias prévias ou milagres jurídicos, pois a decisão final cabe ao Poder Judiciário.
                Garantimos orientação estratégica séria, personalizada e focada no melhor interesse do seu filho.
              </p>
            </div>
          </div>

          <button
            onClick={handleWhatsAppClick}
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-3 px-5 rounded-xl shadow-md transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Falar com o Advogado</span>
          </button>
        </div>

      </div>
    </section>
  );
};
