import React, { useState } from 'react';
import { TrackingConfig } from '../types';
import { getWhatsAppUrl, trackConversion } from '../utils/tracking';
import { Compass, CheckCircle, ArrowRight, RotateCcw, MessageCircle, HelpCircle } from 'lucide-react';

interface CaseDiagnosticToolProps {
  config: TrackingConfig;
}

export const CaseDiagnosticTool: React.FC<CaseDiagnosticToolProps> = ({ config }) => {
  const [step, setStep] = useState<number>(1);
  const [selectedSubject, setSelectedSubject] = useState<string>('');
  const [selectedSituation, setSelectedSituation] = useState<string>('');
  const [selectedUrgency, setSelectedUrgency] = useState<string>('');

  const subjects = [
    { id: 'pensao', label: 'Pensão Alimentícia', desc: 'Fixação, cobrança de atrasados ou revisão de valor' },
    { id: 'inventario', label: 'Inventário Extrajudicial', desc: 'Realização em cartório de notas e partilha de bens' },
    { id: 'guarda', label: 'Guarda dos Filhos', desc: 'Guarda compartilhada, unilateral ou alteração' },
    { id: 'visitas', label: 'Regulamentação de Visitas', desc: 'Definição de horários, feriados e férias' },
    { id: 'alimentos', label: 'Direito de Alimentos Geral', desc: 'Direitos dos filhos e dependentes econômicos' },
  ];

  const situationsMap: Record<string, string[]> = {
    pensao: [
      'A pensão já foi fixada na Justiça, mas está em atraso',
      'Nunca houve fixação judicial e preciso pedir a pensão agora',
      'O valor atual está desatualizado em relação às necessidades da criança',
      'Minha capacidade financeira mudou e preciso pedir a redução/revisão',
    ],
    inventario: [
      'Herdeiros maiores e capazes interessados em inventário rápido em cartório',
      'Necessidade de partilha amigável de imóveis, veículos ou saldos bancários',
      'Dúvidas sobre cálculo de impostos (ITCMD) e documentos exigidos',
      'Elaboração de acordo de partilha ou planejamento sucessório',
    ],
    guarda: [
      'Preciso definir a guarda após o fim do relacionamento',
      'Estou enfrentando dificuldades/conflitos sobre a guarda atual',
      'Desejo alterar a guarda de unilateral para compartilhada (ou vice-versa)',
      'O outro genitor pretende mudar de cidade/estado com a criança',
    ],
    visitas: [
      'O direito de convivência não está sendo respeitado',
      'Nunca houve regulamentação formal de dias e horários de visita',
      'Preciso ajustar as visitas por causa da rotina escolar/trabalho',
      'Houve impedimento de contato ou afastamento injustificado',
    ],
    alimentos: [
      'Dúvidas sobre o que a pensão deve cobrir (escola, saúde, vestuário)',
      'Cobrança de despesas extraordinárias (material escolar, médicas)',
      'Pensão gravídica durante a gestação',
      'Acordo amigável para formalização judicial',
    ],
  };

  const urgencies = [
    { id: 'urgente', label: 'Urgente (preciso de providências imediatas)' },
    { id: 'em_breve', label: 'Próximos dias (quero organizar as documentações)' },
    { id: 'duvida', label: 'Dúvida inicial (busco entender como funciona)' },
  ];

  const handleReset = () => {
    setStep(1);
    setSelectedSubject('');
    setSelectedSituation('');
    setSelectedUrgency('');
  };

  const handleFinish = () => {
    const message = `Olá, Dr. Fabrício. Utilizei o Orientador do site:\n\n• Assunto: ${selectedSubject}\n• Situação: ${selectedSituation}\n• Urgência: ${selectedUrgency}\n\nGostaria de entender quais são os próximos passos do meu caso.`;
    
    trackConversion('whatsapp_diagnostic_finish', 'diagnostic', selectedSubject, config);
    window.open(getWhatsAppUrl(config.whatsappNumber, message), '_blank');
  };

  return (
    <section id="diagnostico-caso" className="py-16 bg-slate-950 border-b border-slate-800 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* CARD CONTAINER */}
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* DECORATIVE TOP BADGE */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                <Compass className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                  Orientador Interativo de Casos
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  Diagnóstico Rápido do Seu Caso Familiar
                </h3>
              </div>
            </div>

            {/* PROGRESS STEPS */}
            <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-full border border-slate-800 self-start sm:self-auto">
              <span className={`text-xs font-bold ${step >= 1 ? 'text-amber-400' : 'text-slate-600'}`}>1. Assunto</span>
              <span className="text-slate-700">•</span>
              <span className={`text-xs font-bold ${step >= 2 ? 'text-amber-400' : 'text-slate-600'}`}>2. Situação</span>
              <span className="text-slate-700">•</span>
              <span className={`text-xs font-bold ${step >= 3 ? 'text-amber-400' : 'text-slate-600'}`}>3. Resumo</span>
            </div>
          </div>

          {/* STEP 1: SELECT SUBJECT */}
          {step === 1 && (
            <div className="pt-8 space-y-6">
              <div>
                <h4 className="text-base font-semibold text-slate-100">
                  Passo 1: Qual é o tema principal da sua busca hoje?
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Selecione uma das opções abaixo para ver as situações mais comuns:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {subjects.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedSubject(item.label);
                      setStep(2);
                    }}
                    className="text-left p-4 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-amber-500/50 transition-all duration-200 group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-sm font-bold text-slate-200 group-hover:text-amber-300">
                        {item.label}
                      </span>
                      <p className="text-xs text-slate-400 mt-1">
                        {item.desc}
                      </p>
                    </div>
                    <div className="pt-3 flex items-center text-xs font-semibold text-amber-400">
                      <span>Selecionar</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: SELECT SITUATION */}
          {step === 2 && (
            <div className="pt-8 space-y-6">
              <div>
                <div className="inline-flex items-center space-x-2 text-xs font-medium text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md mb-2">
                  <span>Tema: {selectedSubject}</span>
                </div>
                <h4 className="text-base font-semibold text-slate-100">
                  Passo 2: Qual dessas frases melhor representa seu momento?
                </h4>
              </div>

              <div className="space-y-3">
                {situationsMap[
                  selectedSubject.includes('Pensão') ? 'pensao' :
                  selectedSubject.includes('Guarda') ? 'guarda' :
                  selectedSubject.includes('Visitas') ? 'visitas' : 'alimentos'
                ]?.map((sit, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedSituation(sit);
                      setStep(3);
                    }}
                    className="w-full text-left p-4 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 transition-all flex items-center justify-between group"
                  >
                    <span className="text-xs sm:text-sm text-slate-300 group-hover:text-white">
                      {sit}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 ml-3" />
                  </button>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-slate-800">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-slate-400 hover:text-slate-200 underline"
                >
                  ← Voltar para o Passo 1
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SUMMARY & DIRECT WHATSAPP ACTION */}
          {step === 3 && (
            <div className="pt-8 space-y-6">
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm">
                  <CheckCircle className="w-5 h-5 text-amber-400" />
                  <span>Resumo da sua Análise de Caso</span>
                </div>

                <div className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  <p><strong className="text-white">Tema Selecionado:</strong> {selectedSubject}</p>
                  <p><strong className="text-white">Situação Relatada:</strong> {selectedSituation}</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Qual o seu nível de urgência para orientação?
                </label>
                <div className="space-y-2">
                  {urgencies.map((u) => (
                    <label
                      key={u.id}
                      className={`flex items-center space-x-3 p-3 rounded-xl border cursor-pointer transition-all ${
                        selectedUrgency === u.label
                          ? 'bg-slate-800 border-amber-500/70 text-white'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                      }`}
                    >
                      <input
                        type="radio"
                        name="urgency"
                        checked={selectedUrgency === u.label}
                        onChange={() => setSelectedUrgency(u.label)}
                        className="text-amber-500 focus:ring-amber-500"
                      />
                      <span className="text-xs font-medium">{u.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={handleFinish}
                  disabled={!selectedUrgency}
                  className="w-full sm:flex-1 inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm py-3.5 px-6 rounded-xl transition-all shadow-lg"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Enviar Caso para o Dr. Fabrício no WhatsApp</span>
                </button>

                <button
                  onClick={handleReset}
                  className="p-3 text-slate-400 hover:text-white rounded-xl border border-slate-800 hover:bg-slate-800 transition-colors"
                  title="Reiniciar diagnóstico"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] text-slate-300 text-center">
                Atendimento em estrita conformidade com as normas éticas da OAB. Seus dados são confidenciais.
              </p>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
