import React from 'react';
import { Scale, MessageCircle, Settings, Instagram, ShieldCheck, PhoneCall } from 'lucide-react';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';

interface HeaderProps {
  config: TrackingConfig;
  onOpenTrackingModal: () => void;
  onScrollToForm: () => void;
}

export const Header: React.FC<HeaderProps> = ({ config, onOpenTrackingModal, onScrollToForm }) => {
  const handleWhatsAppClick = () => {
    trackConversion('whatsapp_header_click', 'contact', 'header_button', config);
    window.open(getWhatsAppUrl(config.whatsappNumber, config.defaultMessage), '_blank');
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* LOGO BRANDING */}
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 flex items-center justify-center shadow-md shadow-amber-500/10 ring-1 ring-amber-400/30">
            <Scale className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <span className="block font-serif text-lg font-bold text-slate-100 tracking-tight leading-tight">
              Fabrício Bittencourt
            </span>
            <span className="block text-xs font-medium text-amber-400 tracking-wider uppercase">
              Advocacia de Família
            </span>
          </div>
        </div>

        {/* STATUS INDICATOR & DESKTOP NAV */}
        <div className="hidden md:flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2 bg-emerald-950/40 border border-emerald-800/50 px-3 py-1.5 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs text-emerald-300 font-medium">
              Atendimento WhatsApp Disponível
            </span>
          </div>

          <a
            href="https://www.instagram.com/fabriciobittadv/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-slate-400 hover:text-amber-400 transition-colors"
            title="Perfil do Instagram @fabriciobittadv"
          >
            <Instagram className="w-4 h-4" />
            <span className="text-xs font-medium">@fabriciobittadv</span>
          </a>

          <button
            onClick={onOpenTrackingModal}
            className="p-2 text-slate-400 hover:text-amber-400 rounded-lg hover:bg-slate-900 transition-colors"
            title="Configurar Códigos de Rastreamento & WhatsApp (Google Ads / GTM / GA4)"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onScrollToForm}
            className="hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-700 hover:border-amber-500/50 transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
            <span>Solicitar Orientação</span>
          </button>

          <button
            onClick={handleWhatsAppClick}
            className="inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-lg transition-all transform active:scale-95 shadow-lg shadow-emerald-900/30 ring-1 ring-emerald-400/30 whatsapp-glow"
          >
            <MessageCircle className="w-4 h-4 text-white fill-white" />
            <span className="whitespace-nowrap">Falar com Advogado</span>
          </button>
        </div>

      </div>
    </header>
  );
};
