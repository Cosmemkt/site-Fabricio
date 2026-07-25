import React from 'react';
import { MessageCircle, Phone, FileText } from 'lucide-react';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';

interface MobileStickyBarProps {
  config: TrackingConfig;
  onScrollToForm: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ config, onScrollToForm }) => {
  const handleWhatsAppClick = () => {
    trackConversion('whatsapp_mobile_sticky_click', 'contact', 'mobile_sticky_bar', config);
    window.open(getWhatsAppUrl(config.whatsappNumber, config.defaultMessage), '_blank');
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 p-3 px-4 shadow-2xl">
      <div className="flex items-center space-x-3">
        
        {/* FORM / PHONE CALL BUTTON */}
        <button
          onClick={onScrollToForm}
          className="flex-1 inline-flex items-center justify-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-xs py-3 rounded-xl border border-slate-700 active:scale-95 transition-all"
        >
          <FileText className="w-4 h-4 text-amber-400" />
          <span>Solicitar Orientação</span>
        </button>

        {/* WHATSAPP MAIN BUTTON */}
        <button
          onClick={handleWhatsAppClick}
          className="flex-[1.4] inline-flex items-center justify-center space-x-2 bg-emerald-600 active:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl shadow-lg shadow-emerald-950/50 whatsapp-glow active:scale-95 transition-all"
        >
          <MessageCircle className="w-4.5 h-4.5 fill-white" />
          <span>Falar no WhatsApp</span>
        </button>

      </div>
    </div>
  );
};
