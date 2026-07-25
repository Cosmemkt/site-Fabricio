import React from 'react';
import { Scale, Instagram, ShieldCheck, Lock } from 'lucide-react';
import { AUTHOR_INFO } from '../data/landingData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* BRANDING */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                <Scale className="w-5 h-5 text-slate-950" />
              </div>
              <span className="font-serif text-base font-bold text-slate-100">
                Fabrício Bittencourt Advocacia
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs max-w-md">
              Escritório especializado em Direito de Família, focado em promover soluções jurídicas seguras, humanas e transparentes para questões de Pensão Alimentícia, Guarda e Convivência.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">
              Navegação
            </h4>
            <ul className="space-y-1.5">
              <li><a href="#servicos" className="hover:text-amber-400 transition-colors">Pensão Alimentícia</a></li>
              <li><a href="#servicos" className="hover:text-amber-400 transition-colors">Guarda dos Filhos</a></li>
              <li><a href="#servicos" className="hover:text-amber-400 transition-colors">Regulamentação de Visitas</a></li>
              <li><a href="#diagnostico-caso" className="hover:text-amber-400 transition-colors">Diagnóstico do Caso</a></li>
              <li><a href="#faq" className="hover:text-amber-400 transition-colors">Perguntas Frequentes</a></li>
            </ul>
          </div>

          {/* INSTAGRAM & SOCIAL */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">
              Rede Social Oficial
            </h4>
            <a
              href={AUTHOR_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl text-slate-200 hover:text-amber-400 hover:border-amber-500/40 transition-all"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span className="text-xs font-mono">@fabriciobittadv</span>
            </a>
            <p className="text-[11px] text-slate-300">
              Acompanhe posts diários sobre Direitos de Família e orientações informativas.
            </p>
          </div>

        </div>

        {/* OAB ETHICS DISCLAIMER */}
        <div className="pt-8 border-t border-slate-900 text-[11px] text-slate-300 space-y-2 leading-relaxed">
          <p className="flex items-center space-x-1.5 text-amber-400/90 font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Nota de Conformidade Ética OAB</span>
          </p>
          <p>
            Este site possui caráter estritamente informativo e pedagógico, elaborado em integral observância às normas do Código de Ética e Disciplina da Ordem dos Advogados do Brasil (OAB) e ao Provimento nº 205/2021 do Conselho Federal da OAB. As informações disponibilizadas não constituem parecer jurídico nem garantem resultados judiciais específicos.
          </p>
        </div>

        {/* COPYRIGHT & LGPD */}
        <div className="pt-4 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-300 gap-2">
          <span>© {new Date().getFullYear()} Fabrício Bittencourt Advocacia. Todos os direitos reservados.</span>
          <span className="flex items-center space-x-1">
            <Lock className="w-3 h-3 text-slate-400" />
            <span>Página otimizada para Google Ads & LGPD Compliant</span>
          </span>
        </div>

      </div>
    </footer>
  );
};
