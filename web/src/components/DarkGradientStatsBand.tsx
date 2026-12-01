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
    <section id="execucao-financeira" className="w-full gb-section-dark-band text-white py-20 sm:py-24">
      <div className="max-w-gb mx-auto px-4 sm:px-8">
        {/* 3 Números Diretos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 mb-14">
          <div className="border-l border-white/20 pl-6 py-1">
            <p className="text-[44px] sm:text-[56px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              {formatBRLCompact(kpis.pagoMunicipalLiquidoReais)}
            </p>
            <p className="mt-2.5 font-mono text-[13px] text-white/80">
              Pagos pela Prefeitura
            </p>
          </div>

          <div className="border-l border-white/20 pl-6 py-1">
            <p className="text-[44px] sm:text-[56px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              +R$ 12 mi
            </p>
            <p className="mt-2.5 font-mono text-[13px] text-white/80">
              Previstos no Novo PAC (DNIT)
            </p>
          </div>

          <div className="border-l border-white/20 pl-6 py-1">
            <p className="text-[44px] sm:text-[56px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              +{kpis.diasAtrasoDesdePrazoOriginal} dias
            </p>
            <p className="mt-2.5 font-mono text-[13px] text-white/80">
              Além do prazo ({kpis.prazoOriginalEntrega})
            </p>
          </div>
        </div>

        {/* 2 Cartões de Ação Direta */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative bg-white text-gb-navy rounded-gbMd p-7 sm:p-9 overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="w-[5px] gb-spectrum-rail absolute left-0 top-0 bottom-0" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-100 via-indigo-100 to-gb-brand100 flex items-center justify-center mb-5">
                <SearchCode className="w-6 h-6 text-gb-purple" />
              </div>
              <h3 className="text-[28px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.02em] text-gb-navy">
                {kpis.totalDocumentosAuditados} PDFs Oficiais
              </h3>
              <p className="mt-2 text-[15px] text-gb-textSecondary">
                Editais, contratos, aditivos e recibos sem cadastro.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="mt-6 w-fit inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
            >
              <span>Abrir Documentos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative bg-white text-gb-navy rounded-gbMd p-7 sm:p-9 overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="w-[5px] gb-spectrum-rail absolute left-0 top-0 bottom-0" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 flex items-center justify-center mb-5">
                <Download className="w-6 h-6 text-gb-tealDeep" />
              </div>
              <h3 className="text-[28px] sm:text-[34px] font-normal leading-[1.12] tracking-[-0.02em] text-gb-navy">
                Planilhas Abertas
              </h3>
              <p className="mt-2 text-[15px] text-gb-textSecondary">
                Todos os 96 lançamentos financeiros prontos para Excel.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/data/pagamentos_empenhos_cmt.csv"
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Baixar Gastos (.csv)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/data/documentos_sha256.csv"
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-gb-navy border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                <span>Lista dos PDFs</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
