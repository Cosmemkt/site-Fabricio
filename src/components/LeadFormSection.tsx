import React, { useState } from 'react';
import { LeadFormData, TrackingConfig } from '../types';
import { formatPhoneBR, getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { MessageCircle, Send, CheckCircle, Lock, ShieldCheck, AlertCircle } from 'lucide-react';

interface LeadFormSectionProps {
  config: TrackingConfig;
}

export const LeadFormSection: React.FC<LeadFormSectionProps> = ({ config }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    email: '',
    subject: 'Pensão alimentícia',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const subjects = [
    'Pensão alimentícia',
    'Inventário extrajudicial em cartório',
    'Guarda dos filhos',
    'Regulamentação de visitas',
    'Alimentos e partilha',
    'Outro assunto de Família ou Sucessões',
  ];

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneBR(e.target.value);
    setFormData((prev) => ({ ...prev, phone: formatted }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim()) {
      setErrorMessage('Por favor, informe seu nome.');
      return;
    }
    if (formData.phone.replace(/\D/g, '').length < 10) {
      setErrorMessage('Por favor, insira um número de WhatsApp válido.');
      return;
    }

    setIsSubmitting(true);

    // Track Lead conversion
    trackConversion('lead_form_submit', 'lead', formData.subject, config);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 800);
  };

  const handleRedirectWhatsApp = () => {
    const prefilledText = `Olá, Dr. Fabrício. Enviei uma solicitação pelo site:\n\n• Nome: ${formData.name}\n• Assunto: ${formData.subject}\n• Resumo: ${formData.message || 'Gostaria de uma orientação inicial.'}`;
    window.open(getWhatsAppUrl(config.whatsappNumber, prefilledText), '_blank');
  };

  const handleDirectWhatsAppClick = () => {
    trackConversion('whatsapp_lead_section_click', 'contact', 'direct_button', config);
    window.open(getWhatsAppUrl(config.whatsappNumber, config.defaultMessage), '_blank');
  };

  return (
    <section id="contato" className="py-16 lg:py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: CONVERSION TEXT & WHATSAPP DIRECT */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1 rounded-full border border-amber-500/20">
              Solicitação de Atendimento
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Fale com um advogado sobre a sua situação
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Cada situação familiar possui suas próprias particularidades. Entre em contato para explicar o seu caso e entender quais podem ser os próximos passos.
            </p>

            {/* DIRECT WHATSAPP HIGHLIGHT BOX */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-emerald-500/30 space-y-4 shadow-xl">
              <div className="flex items-center space-x-3 text-emerald-400">
                <MessageCircle className="w-6 h-6 fill-current" />
                <h3 className="font-serif text-lg font-bold text-white">
                  Prefere resposta imediata?
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Você pode iniciar o atendimento diretamente pelo WhatsApp agora mesmo.
              </p>

              <button
                onClick={handleDirectWhatsAppClick}
                className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-3.5 px-5 rounded-xl shadow-lg transition-all whatsapp-glow"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Chamar no WhatsApp Agora</span>
              </button>
            </div>

            <div className="flex items-center space-x-3 text-xs text-slate-400">
              <Lock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Seus dados são confidenciais e protegidos pela LGPD e pelo Sigilo Profissional da OAB.</span>
            </div>

          </div>

          {/* RIGHT COLUMN: LEAD FORM */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl relative">
              
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-800 pb-4">
                    <h3 className="font-serif text-xl font-bold text-white">
                      Formulário de Orientação Jurídica
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Preencha os campos abaixo para receber o contato da nossa equipe:
                    </p>
                  </div>

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-800/80 text-xs text-red-200 flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* NOME */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Seu Nome Completo <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Maria Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                    />
                  </div>

                  {/* WHATSAPP */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      WhatsApp para Contato <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors font-mono"
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Seu E-mail
                    </label>
                    <input
                      type="email"
                      placeholder="seuemail@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                    />
                  </div>

                  {/* ASSUNTO */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Qual assunto deseja tratar? <span className="text-amber-400">*</span>
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                    >
                      {subjects.map((subj, idx) => (
                        <option key={idx} value={subj} className="bg-slate-900 text-slate-100">
                          {subj}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* CASO RELATO (OPCIONAL) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Conte brevemente o que aconteceu <span className="text-slate-500 font-normal">(opcional)</span>
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Descreva em poucas palavras a sua situação atual..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-bold text-sm sm:text-base py-4 px-6 rounded-xl shadow-xl transition-all duration-200 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Enviando solicitação...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Solicitar Orientação Jurídica</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-slate-300 text-center">
                    Ao enviar, você concorda em receber o retorno do escritório via WhatsApp ou e-mail.
                  </p>
                </form>
              ) : (
                /* SUCCESS CONFIRMATION STATE */
                <div className="py-10 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle className="w-8 h-8" />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-serif text-2xl font-bold text-white">
                      Solicitação Recebida com Sucesso!
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Obrigado, <strong className="text-amber-300">{formData.name}</strong>. Recebemos seus dados e nossa equipe analisará as informações.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 max-w-md mx-auto text-left space-y-2 text-xs text-slate-300">
                    <p><strong className="text-white">Assunto:</strong> {formData.subject}</p>
                    <p><strong className="text-white">Contato:</strong> {formData.phone}</p>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
                    <button
                      onClick={handleRedirectWhatsApp}
                      className="w-full inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-3.5 px-5 rounded-xl transition-all shadow-md"
                    >
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>Agilizar no WhatsApp Agora</span>
                    </button>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="w-full sm:w-auto px-4 py-3.5 text-xs text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-colors"
                    >
                      Enviar Outra Mensagem
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
