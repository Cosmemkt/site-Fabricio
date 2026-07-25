import React, { useState } from 'react';
import { TrackingConfig } from '../types';
import { X, Check, Code, Phone, Save, Info, Copy } from 'lucide-react';

interface TrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: TrackingConfig;
  onSave: (newConfig: TrackingConfig) => void;
}

export const TrackingModal: React.FC<TrackingModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [formData, setFormData] = useState<TrackingConfig>(config);
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const copySnippet = () => {
    const snippet = `
<!-- GOOGLE ADS & GA4 TRACKING CODE -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${formData.ga4Id}"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', '${formData.ga4Id}');
  gtag('config', '${formData.googleAdsId}');
</script>
    `.trim();

    navigator.clipboard.writeText(snippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white bg-slate-950 hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* HEADER */}
        <div className="flex items-center space-x-3 pb-4 border-b border-slate-800">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Code className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              Painel de Rastreamento & Telefones
            </h3>
            <p className="text-xs text-slate-400">
              Configure o número do WhatsApp e os códigos do Google Ads / GTM / GA4
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          
          {/* WHATSAPP CONFIG */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400">
              1. Número do WhatsApp para Conversões
            </label>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="5511999999999"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-mono focus:outline-none focus:border-amber-500"
              />
            </div>
            <p className="text-[11px] text-slate-300">
              Digite com código do país (55) e DDD, apenas números. Exemplo: 5511999999999.
            </p>
          </div>

          {/* GOOGLE ADS & GTM CONFIG */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400">
              2. IDs de Rastreamento (Google Ads & Analytics)
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Google Tag Manager (GTM ID)</label>
                <input
                  type="text"
                  value={formData.gtmId}
                  onChange={(e) => setFormData({ ...formData, gtmId: e.target.value })}
                  placeholder="GTM-XXXXXXX"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">GA4 Measurement ID</label>
                <input
                  type="text"
                  value={formData.ga4Id}
                  onChange={(e) => setFormData({ ...formData, ga4Id: e.target.value })}
                  placeholder="G-XXXXXXXXXX"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Google Ads Conversion ID</label>
                <input
                  type="text"
                  value={formData.googleAdsId}
                  onChange={(e) => setFormData({ ...formData, googleAdsId: e.target.value })}
                  placeholder="AW-123456789"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Google Ads Conversion Label</label>
                <input
                  type="text"
                  value={formData.googleAdsLabel}
                  onChange={(e) => setFormData({ ...formData, googleAdsLabel: e.target.value })}
                  placeholder="AbCdEfGhIjK"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* META PIXEL */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-amber-400">
              3. Meta Pixel ID (Facebook / Instagram Ads)
            </label>
            <input
              type="text"
              value={formData.metaPixelId}
              onChange={(e) => setFormData({ ...formData, metaPixelId: e.target.value })}
              placeholder="1234567890"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* CODE SNIPPET HELPER */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">Snippet HTML Gerado:</span>
              <button
                type="button"
                onClick={copySnippet}
                className="inline-flex items-center space-x-1 text-xs text-amber-400 hover:text-amber-300"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado!' : 'Copiar Snippet'}</span>
              </button>
            </div>
            <pre className="p-3 rounded-xl bg-slate-900 text-[10px] text-slate-400 overflow-x-auto font-mono">
{`<script async src="https://www.googletagmanager.com/gtag/js?id=${formData.ga4Id}"></script>`}
            </pre>
          </div>

          {/* SAVE BUTTON */}
          <div className="pt-2 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-950 hover:bg-slate-800 border border-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 shadow-lg shadow-amber-950/50"
            >
              <Save className="w-4 h-4" />
              <span>Salvar Configurações</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
