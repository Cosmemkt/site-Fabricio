import React from 'react';
import { MessageCircle, ShieldCheck, Scale, CheckCircle2, ArrowRight, Lock, Clock, HeartHandshake } from 'lucide-react';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';

interface HeroProps {
  config: TrackingConfig;
  onScrollToForm: () => void;
  onScrollToDiagnostic: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onScrollToForm, onScrollToDiagnostic }) => {
  const handleWhatsAppClick = (source: string) => {
    trackConversion('whatsapp_hero_click', 'contact', source, config);
    window.open(getWhatsAppUrl(config.whatsappNumber, config.defaultMessage), '_blank');
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-500/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-emerald-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: HEADLINE & CTAS */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* GOOGLE ADS INTENT BADGE */}
            <div className="inline-flex items-center space-x-2 bg-slate-900 border border-amber-500/30 px-3.5 py-1.5 rounded-full shadow-inner">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-slate-200 tracking-wide">
                Escritório Especializado em Direito de Família
              </span>
            </div>

            {/* MAIN H1 GOOGLE ADS KEYWORD RICH HEADLINE */}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.18]">
              Precisa de orientação sobre{' '}
              <span className="gold-text-gradient">Pensão Alimentícia</span>,{' '}
              <span className="text-amber-200 underline decoration-amber-500/40 decoration-wavy underline-offset-4">
                Guarda
              </span>{' '}
              ou Convivência?
            </h1>

            {/* SUBHEADLINE */}
            <p className="text-slate-300 text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Conte com atendimento jurídico técnico, humano e transparente.
              Entenda exatamente seus direitos e receba a melhor orientação estratégica para proteger você e seus filhos.
            </p>

            {/* TRUST BULLETS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Inventário Extrajudicial em Cartório</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Cobrança de Pensão Atrasada</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Fixação e Revisional de Alimentos</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Guarda Compartilhada e Unilateral</span>
              </div>
            </div>

            {/* PRIMARY CONVERSION CTAS */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => handleWhatsAppClick('hero_main_button')}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base px-7 py-4 rounded-xl shadow-xl shadow-emerald-950/50 transition-all duration-300 hover:scale-[1.02] active:scale-95 whatsapp-glow border border-emerald-400/40"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Falar com Advogado pelo WhatsApp</span>
              </button>

              <button
                onClick={onScrollToForm}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm px-6 py-4 rounded-xl border border-slate-700 hover:border-amber-500/50 transition-all"
              >
                <span>Solicitar Orientação</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>
            </div>

            {/* QUICK ASSISTANT LINK */}
            <div className="pt-1 text-center lg:text-left">
              <button
                onClick={onScrollToDiagnostic}
                className="text-xs text-amber-400 hover:text-amber-300 underline underline-offset-4 font-medium transition-colors"
              >
                ⚡ Prefere fazer um diagnóstico rápido online do seu caso? Clique aqui
              </button>
            </div>

            {/* PRIVACY & ETHICS GUARANTEE */}
            <div className="pt-2 flex items-center justify-center lg:justify-start space-x-4 text-xs text-slate-400">
              <span className="flex items-center space-x-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <span>Atendimento 100% Sigiloso</span>
              </span>
              <span className="text-slate-700">•</span>
              <span className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>Resposta Rápida</span>
              </span>
            </div>

          </div>

          {/* RIGHT COLUMN: PROFESSIONAL BADGE & CARD */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* DECORATIVE OUTER GLOW */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/20 via-amber-600/30 to-amber-700/20 blur-xl opacity-70"></div>

              <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
                
                {/* ADVOCACY BADGE HEADER */}
                <div className="flex items-center space-x-4 pb-6 border-b border-slate-800">
                  <div className="w-16 h-16 rounded-full bg-slate-950 border-2 border-amber-500/50 flex items-center justify-center shrink-0 shadow-lg">
                    <Scale className="w-8 h-8 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      Dr. Fabrício Bittencourt
                    </h3>
                    <p className="text-xs text-amber-400 font-semibold tracking-wide">
                      Advogando em Direito de Família
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Instagram: <span className="text-slate-300 font-mono">@fabriciobittadv</span>
                    </p>
                  </div>
                </div>

                {/* HIGHLIGHTED FOCUS AREAS */}
                <div className="py-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Atuação Prioritária em Família:
                  </h4>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start space-x-3">
                      <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
                        <Scale className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-200">Ações de Pensão Alimentícia</h5>
                        <p className="text-xs text-slate-400 mt-0.5">Cobrança de atrasados, execução e revisão de valores.</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start space-x-3">
                      <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-200">Guarda & Convivência</h5>
                        <p className="text-xs text-slate-400 mt-0.5">Guarda compartilhada, unilateral e visitas.</p>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start space-x-3">
                      <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 mt-0.5">
                        <HeartHandshake className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-200">Direito aos Alimentos</h5>
                        <p className="text-xs text-slate-400 mt-0.5">Garantia integral dos direitos dos seus filhos.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DIRECT WHATSAPP ACTION FOOTER */}
                <div className="pt-4 border-t border-slate-800">
                  <button
                    onClick={() => handleWhatsAppClick('hero_card_button')}
                    className="w-full flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm py-3 px-4 rounded-xl transition-all shadow-md active:scale-98"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Iniciar Atendimento Sigiloso</span>
                  </button>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
