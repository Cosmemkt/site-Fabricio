import React, { useState } from 'react';
import { SERVICE_CATEGORIES } from '../data/landingData';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { DollarSign, ShieldCheck, HeartHandshake, FileText, Check, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface ServicesSectionProps {
  config: TrackingConfig;
}

const categoryIcons: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="w-6 h-6 text-amber-400" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-amber-400" />,
  HeartHandshake: <HeartHandshake className="w-6 h-6 text-amber-400" />,
  FileText: <FileText className="w-6 h-6 text-amber-400" />,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ config }) => {
  const [activeTab, setActiveTab] = useState<string>(SERVICE_CATEGORIES[0].id);

  const handleServiceClick = (categoryTitle: string) => {
    const msg = `Olá, Dr. Fabrício. Gostaria de uma orientação jurídica focada no tema: ${categoryTitle}.`;
    trackConversion('whatsapp_service_click', 'services', categoryTitle, config);
    window.open(getWhatsAppUrl(config.whatsappNumber, msg), '_blank');
  };

  return (
    <section id="servicos" className="py-16 lg:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
            Áreas Principais de Atuação
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mt-3 tracking-tight">
            Como Podemos Proteger Seus Direitos Familiar
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            Atuação jurídica focada nos problemas cotidianos de Família, combinando rigor técnico e empatia no atendimento.
          </p>
        </div>

        {/* SERVICE PILLAR TABS (DESKTOP & MOBILE) */}
        <div className="flex flex-col md:flex-row gap-3 mb-10 justify-center">
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center space-x-3 px-6 py-4 rounded-xl text-left transition-all border ${
                  isActive
                    ? 'bg-slate-900 border-amber-500/80 shadow-lg shadow-amber-950/20 text-white ring-1 ring-amber-500/30'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <div className={`p-2 rounded-lg ${isActive ? 'bg-amber-500/20' : 'bg-slate-900'}`}>
                  {categoryIcons[cat.iconName]}
                </div>
                <div>
                  <span className="block font-bold text-sm sm:text-base">{cat.title}</span>
                  <span className="block text-xs text-slate-300 mt-0.5 line-clamp-1">{cat.shortDesc}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* ACTIVE CATEGORY DETAILS PANEL */}
        {SERVICE_CATEGORIES.filter((c) => c.id === activeTab).map((category) => (
          <div
            key={category.id}
            className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl space-y-8"
          >
            {/* PANEL HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                    {categoryIcons[category.iconName]}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-2">
                  {category.subtitle}
                </p>
              </div>

              <button
                onClick={() => handleServiceClick(category.title)}
                className="inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all self-start md:self-auto"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Consultar sobre {category.title}</span>
              </button>
            </div>

            {/* SITUATIONS BREAKDOWN GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {category.details.map((detail, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-950 border border-slate-800/80 p-6 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-serif text-base font-bold text-amber-200">
                      {detail.title}
                    </h4>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                      {detail.description}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                        Situações Analisadas:
                      </span>
                      {detail.situations.map((sit, sIdx) => (
                        <div key={sIdx} className="flex items-start space-x-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{sit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-900">
                    <button
                      onClick={() => handleServiceClick(`${category.title} - ${detail.title}`)}
                      className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center space-x-1"
                    >
                      <span>Entender este caso específico</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        ))}

      </div>
    </section>
  );
};
