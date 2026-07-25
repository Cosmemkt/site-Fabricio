import React from 'react';
import { AUTHOR_INFO } from '../data/landingData';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { Scale, Instagram, ShieldCheck, CheckCircle2, MessageCircle, ExternalLink, HeartHandshake } from 'lucide-react';

interface AuthoritySectionProps {
  config: TrackingConfig;
}

export const AuthoritySection: React.FC<AuthoritySectionProps> = ({ config }) => {
  const handleWhatsAppClick = () => {
    trackConversion('whatsapp_authority_click', 'contact', 'authority_section', config);
    window.open(getWhatsAppUrl(config.whatsappNumber, config.defaultMessage), '_blank');
  };

  return (
    <section id="sobre" className="py-16 lg:py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: VISUAL BRAND CARD & INSTAGRAM BADGE */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-8 shadow-2xl space-y-6">
              
              {/* BRAND EMBLEM */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center shadow-xl shadow-amber-950/40 border border-amber-400/30">
                <Scale className="w-10 h-10 text-slate-950" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  {AUTHOR_INFO.name}
                </h3>
                <p className="text-xs font-semibold text-amber-400 mt-1">
                  {AUTHOR_INFO.title}
                </p>
              </div>

              {/* INSTAGRAM REFERENCE CARD */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-200">Acompanhe no Instagram</span>
                    <span className="block text-xs text-slate-400">{AUTHOR_INFO.instagram}</span>
                  </div>
                </div>

                <a
                  href={AUTHOR_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-amber-400 hover:text-amber-300 rounded-lg hover:bg-slate-900 transition-colors"
                  title="Acessar Perfil do Instagram @fabriciobittadv"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* TRUST HIGHLIGHTS */}
              <div className="space-y-3 pt-2">
                {AUTHOR_INFO.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: PROFESSIONAL PHILOSOPHY & APPROACH */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full">
              <HeartHandshake className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-amber-300">
                Atendimento Humanizado & Especializado
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Uma advocacia pautada na proteção do seu bem maior: o futuro do seu filho
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {AUTHOR_INFO.bio}
            </p>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 space-y-2">
              <h4 className="text-sm font-bold text-amber-200">
                Por que escolher nossa orientação em Direito de Família?
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Entendemos que questões de pensão e guarda trazem forte carga emocional. Nosso papel é trazer clareza jurídica, serenidade nas decisões e resolutividade estratégica para proteger o presente e o futuro da sua família.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Explicar Meu Caso Diretamente ao Advogado</span>
              </button>

              <a
                href={AUTHOR_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-semibold text-xs py-3.5 px-5 rounded-xl border border-slate-800 transition-all"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>Ver Publicações no Instagram</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
