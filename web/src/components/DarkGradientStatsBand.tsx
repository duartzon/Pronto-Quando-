'use client';

import React from 'react';
import { ArrowRight, Download, SearchCode } from 'lucide-react';
import type { KpiSummary } from '@/types/audit';
import { formatBRLCompact } from '@/lib/format';

interface DarkGradientStatsBandProps {
  kpis: KpiSummary;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function DarkGradientStatsBand({ kpis, onOpenVault }: DarkGradientStatsBandProps) {
  return (
    <section id="execucao-financeira" className="w-full gb-section-dark-band text-white py-24 sm:py-32">
      <div className="max-w-gb mx-auto px-4 sm:px-8">
        {/* SECTION 7: 3 Big Clear Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 mb-20">
          <div className="border-l border-white/20 pl-6 py-2">
            <p className="text-[48px] sm:text-[60px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              {formatBRLCompact(kpis.pagoMunicipalLiquidoReais)}
            </p>
            <p className="mt-3 font-mono text-[14px] text-white/85">
              Já saíram de verdade dos cofres da Prefeitura para a construtora
            </p>
          </div>

          <div className="border-l border-white/20 pl-6 py-2">
            <p className="text-[48px] sm:text-[60px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              +R$ 12 mi
            </p>
            <p className="mt-3 font-mono text-[14px] text-white/85">
              Dinheiro extra prometido pelo Governo Federal (Novo PAC / DNIT)
            </p>
          </div>

          <div className="border-l border-white/20 pl-6 py-2">
            <p className="text-[48px] sm:text-[60px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              +{kpis.diasAtrasoDesdePrazoOriginal} dias
            </p>
            <p className="mt-3 font-mono text-[14px] text-white/85">
              De atraso desde a data em que deveria estar pronto ({kpis.prazoOriginalEntrega})
            </p>
          </div>
        </div>

        {/* SECTION 8: 2 Large Side-by-Side White Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Left White Card */}
          <div className="relative bg-white text-gb-navy rounded-gbMd p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="w-[5px] gb-spectrum-rail absolute left-0 top-0 bottom-0" />
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-100 via-indigo-100 to-gb-brand100 flex items-center justify-center mb-8 shadow-inner">
              <SearchCode className="w-8 h-8 text-gb-purple" />
            </div>

            <h3 className="text-[34px] sm:text-[44px] font-normal leading-[1.12] tracking-[-0.02em] text-gb-navy">
              Consulte Tudo
              <span className="block">Aqui no Site</span>
            </h3>
            <p className="mt-4 text-[16px] leading-[1.65] text-gb-textSecondary max-w-[44ch]">
              Abra sem precisar baixar nada todos os {kpis.totalDocumentosAuditados} contratos e editais em PDF, a lista de pagamentos feitos à construtora e os acidentes na rodovia.
            </p>

            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
            >
              <span>Ver Documentos e Pagamentos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right White Card */}
          <div className="relative bg-white text-gb-navy rounded-gbMd p-8 sm:p-12 overflow-hidden shadow-2xl">
            <div className="w-[5px] gb-spectrum-rail absolute left-0 top-0 bottom-0" />
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 flex items-center justify-center mb-8 shadow-inner">
              <Download className="w-8 h-8 text-gb-tealDeep" />
            </div>

            <h3 className="text-[34px] sm:text-[44px] font-normal leading-[1.12] tracking-[-0.02em] text-gb-navy">
              Guarde uma Cópia
              <span className="block">no Seu Computador</span>
            </h3>
            <p className="mt-4 text-[16px] leading-[1.65] text-gb-textSecondary max-w-[44ch]">
              Se algum documento sair do ar em sites oficiais no futuro, as provas continuam salvas: baixe a planilha completa de gastos para abrir no Excel.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/data/pagamentos_empenhos_cmt.csv"
                download
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Baixar Planilha de Gastos</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/data/documentos_sha256.csv"
                download
                className="inline-flex items-center gap-2 px-4 py-3 text-[14px] font-medium text-gb-navy border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                <span>Lista dos 43 PDFs</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
