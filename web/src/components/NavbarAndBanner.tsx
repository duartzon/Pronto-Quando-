'use client';

import React, { useState } from 'react';
import { FileCheck2, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { KpiSummary } from '@/types/audit';

interface NavbarProps {
  kpis: KpiSummary;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function NavbarAndBanner({ kpis, onOpenVault }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Barra de topo: 1 frase curta e imediata */}
      <div className="w-full bg-gb-purple text-white min-h-[38px] px-4 py-1.5 flex items-center justify-center text-center text-[13px]">
        <p className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-semibold">+{kpis.diasAtrasoDesdePrazoOriginal} dias de atraso</span>
          <span className="opacity-60">•</span>
          <span>Sem empresa definida para os 15% finais</span>
          <a href="#linha-do-tempo" className="underline underline-offset-4 font-medium hover:text-gb-brand100">
            Ver linha do tempo →
          </a>
        </p>
      </div>

      {/* Navbar limpa, direta, zero excesso de menus */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-[60px] border-b border-gb-border200">
        <div className="max-w-gb mx-auto px-4 sm:px-8 h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-7">
            <a href="#" className="focus:outline-none shrink-0">
              <BrandLogo variant="dark" />
            </a>

            <nav className="hidden lg:flex items-center gap-6 text-[14px] text-gb-textPrimary whitespace-nowrap">
              <a href="#linha-do-tempo" className="py-2 hover:text-gb-purple transition-colors">
                Linha do Tempo
              </a>
              <a href="#execucao-financeira" className="py-2 hover:text-gb-purple transition-colors">
                Gastos
              </a>
              <a href="#achados-carrossel" className="py-2 hover:text-gb-purple transition-colors">
                12 Dúvidas
              </a>
              <a href="#impacto-cidadao" className="py-2 hover:text-gb-purple transition-colors">
                Impacto
              </a>
              <a href="#conclusao" className="py-2 hover:text-gb-purple transition-colors">
                Conclusão
              </a>
              <a href="#gerador-lai" className="py-2 hover:text-gb-purple transition-colors">
                Cobrar
              </a>
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[18px] bg-white border border-gb-border100 shadow-gbPill hover:border-gb-border200 transition-all text-[12px] font-mono text-gb-navy tabular-nums"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-gb-purple shrink-0" />
              <span>{kpis.totalDocumentosAuditados} PDFs</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenVault('despesas')}
              className="px-3.5 py-2 text-[14px] font-medium text-gb-textPrimary border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
            >
              Pagamentos
            </button>

            <button
              type="button"
              onClick={() => onOpenVault('achados')}
              className="px-4 py-2 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
            >
              Ver Provas
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-gbXs text-gb-navy hover:bg-gb-brand50"
            aria-label="Abrir menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-gb-border200 px-6 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-[15px] text-gb-navy">
              <a href="#linha-do-tempo" onClick={() => setMobileOpen(false)} className="py-1">Linha do Tempo</a>
              <a href="#execucao-financeira" onClick={() => setMobileOpen(false)} className="py-1">Gastos</a>
              <a href="#achados-carrossel" onClick={() => setMobileOpen(false)} className="py-1">12 Dúvidas</a>
              <a href="#impacto-cidadao" onClick={() => setMobileOpen(false)} className="py-1">Impacto</a>
              <a href="#conclusao" onClick={() => setMobileOpen(false)} className="py-1">Conclusão</a>
              <a href="#gerador-lai" onClick={() => setMobileOpen(false)} className="py-1">Cobrar</a>
            </div>
            <div className="pt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { setMobileOpen(false); onOpenVault('documentos'); }}
                className="py-2.5 text-[14px] font-medium border border-gb-border300 rounded-gbXs text-gb-navy"
              >
                43 PDFs
              </button>
              <button
                type="button"
                onClick={() => { setMobileOpen(false); onOpenVault('achados'); }}
                className="py-2.5 text-[14px] font-medium bg-gb-purple text-white rounded-gbXs"
              >
                Ver Provas
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
