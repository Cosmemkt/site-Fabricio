import React from 'react';
import { PROBLEM_CARDS } from '../data/landingData';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { AlertCircle, TrendingUp, Users, CalendarCheck, Scale, MessageCircle, ArrowRight, FileText } from 'lucide-react';

interface ProblemCardsProps {
  config: TrackingConfig;
}

const iconMap: Record<string, React.ReactNode> = {
  AlertCircle: <AlertCircle className="w-6 h-6 text-amber-400" />,
  TrendingUp: <TrendingUp className="w-6 h-6 text-amber-400" />,
  Users: <Users className="w-6 h-6 text-amber-400" />,
  CalendarCheck: <CalendarCheck className="w-6 h-6 text-amber-400" />,
  Scale: <Scale className="w-6 h-6 text-amber-400" />,
  FileText: <FileText className="w-6 h-6 text-amber-400" />,
};

export const ProblemCards: React.FC<ProblemCardsProps> = ({ config }) => {
  const handleCardClick = (cardId: string, prefilledMsg: string) => {
    trackConversion('whatsapp_problem_card_click', 'contact', cardId, config);
    window.open(getWhatsAppUrl(config.whatsappNumber, prefilledMsg), '_blank');
  };

  return (
    <section className="py-16 lg:py-20 bg-slate-900 border-t border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Identificação de Situações Reais
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 tracking-tight">
            Você está passando por uma dessas situações?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Selecione a opção que melhor descreve o seu momento atual para entender como podemos ajudar.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEM_CARDS.map((card) => (
            <div
              key={card.id}
              className="group relative rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-7 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-amber-950/20"
            >
              <div>
                {/* TOP BADGE & ICON */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-110 group-hover:border-amber-500/30 transition-all">
                    {iconMap[card.iconName] || <Scale className="w-6 h-6 text-amber-400" />}
                  </div>
                  <span className="text-[11px] font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                    {card.badge}
                  </span>
                </div>

                {/* TITLE & SUBTITLE */}
                <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-amber-400/90 font-medium mt-1">
                  {card.subtitle}
                </p>

                {/* DESCRIPTION */}
                <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* CARD CTA BUTTON */}
              <div className="pt-6 mt-6 border-t border-slate-900">
                <button
                  onClick={() => handleCardClick(card.id, card.prefilledMsg)}
                  className="w-full inline-flex items-center justify-between bg-slate-900 hover:bg-emerald-600 text-slate-200 hover:text-white font-semibold text-xs py-3 px-4 rounded-xl border border-slate-800 hover:border-emerald-500 transition-all duration-200 group/btn"
                >
                  <span className="flex items-center space-x-2">
                    <MessageCircle className="w-4 h-4 text-emerald-400 group-hover/btn:text-white fill-current" />
                    <span>{card.ctaText}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover/btn:text-white transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>

            </div>
          ))}

          {/* FINAL HELP CARD */}
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 border border-amber-500/30 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-5">
                <Scale className="w-6 h-6 text-amber-400" />
              </div>
              <h3 className="font-serif text-lg font-bold text-white">
                Sua situação é diferente ou envolve múltiplos aspectos?
              </h3>
              <p className="text-xs text-amber-300 font-medium mt-1">
                Análise Personalizada de Caso
              </p>
              <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
                Cada família possui particularidades únicas. Explique diretamente sua dúvida jurídica pelo WhatsApp e entenda o melhor caminho.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-800">
              <button
                onClick={() => handleCardClick('custom_case', 'Olá, Dr. Fabrício. Gostaria de explicar meu caso de família para receber orientação.')}
                className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-3 px-4 rounded-xl shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Explicar Meu Caso no WhatsApp</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
