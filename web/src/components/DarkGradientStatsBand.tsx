'use client';

import React from 'react';
import { ArrowRight, BarChart3, Scale, TrendingUp, Wallet } from 'lucide-react';
import type { AuditBundle } from '@/types/audit';
import { formatBRL, formatBRLCompact } from '@/lib/format';

interface DarkGradientStatsBandProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function DarkGradientStatsBand({ data, onOpenVault }: DarkGradientStatsBandProps) {
  const { kpis } = data;

  return (
    <section id="dinheiro" className="w-full gb-section-dark-band text-white py-12 sm:py-24">
      <div className="max-w-gb mx-auto px-4 sm:px-8">
        {/* Cabeçalho do Capítulo 3 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-tealSoft mb-1">
              03 • Dinheiro, Prazos e Contratos
            </p>
            <h2 className="text-[28px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.025em]">
              Para onde foi a verba e por que travou
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenVault('despesas')}
            className="w-fit inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-gb-navy bg-white hover:bg-gb-brand50 rounded-gbXs transition-colors"
          >
            <span>Ver 96 Pagamentos</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Números Macro */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 mb-8 sm:mb-12 pb-8 sm:pb-10 border-b border-white/15">
          <div className="border-l border-white/25 pl-4 sm:pl-6 py-0.5 sm:py-1">
            <p className="text-[36px] sm:text-[54px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              {formatBRLCompact(kpis.pagoMunicipalLiquidoReais)}
            </p>
            <p className="mt-1.5 sm:mt-2 font-mono text-[13px] text-white/80">
              Pagos pela Prefeitura
            </p>
          </div>

          <div className="border-l border-white/25 pl-4 sm:pl-6 py-0.5 sm:py-1">
            <p className="text-[36px] sm:text-[54px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              +R$ 12 mi
            </p>
            <p className="mt-1.5 sm:mt-2 font-mono text-[13px] text-white/80">
              Previstos no Novo PAC (DNIT)
            </p>
          </div>

          <div className="border-l border-white/25 pl-4 sm:pl-6 py-0.5 sm:py-1">
            <p className="text-[36px] sm:text-[54px] font-normal leading-none tracking-[-0.025em] tabular-nums">
              +{kpis.diasAtrasoDesdePrazoOriginal} dias
            </p>
            <p className="mt-1.5 sm:mt-2 font-mono text-[13px] text-white/80">
              Além do prazo ({kpis.prazoOriginalEntrega})
            </p>
          </div>
        </div>

        {/* Grade 2x2 Unificada: Caixa + Etapas + Pontos Críticos + Prazo x Custo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-start lg:items-stretch">
          {/* Card 1: Caixa da Prefeitura (SICONFI) */}
          <div className="bg-white text-gb-navy rounded-gbMd p-5 sm:p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-gb-purple mb-2">
                <Wallet className="w-4 h-4" />
                <span>Caixa da Prefeitura (Tesouro Nacional)</span>
              </div>
              <h3 className="text-[20px] sm:text-[26px] font-normal leading-snug text-gb-navy">
                Só R$ 1,20 milhão livre no fim de 2024
              </h3>
              <p className="mt-1 text-[14px] sm:text-[13px] text-gb-textSecondary">
                Sem dinheiro livre na troca de prefeito, a obra parou em abr/2025.
              </p>

              <div className="mt-4 sm:mt-5 space-y-3 sm:space-y-2.5">
                {data.siconfiSerie.slice(-5).map((s) => {
                  const w = Math.min(100, Math.max(8, Math.round((s.caixaLiquidoLivreReais / 15_000_000) * 100)));
                  return (
                    <div key={s.periodo} className="space-y-1 sm:space-y-0 sm:grid sm:grid-cols-12 sm:items-center sm:gap-2 text-[12px] font-mono">
                      <div className="flex items-center justify-between sm:contents">
                        <span className="sm:col-span-3 text-gb-textSecondary">{s.periodo}</span>
                        <span className="sm:hidden tabular-nums text-gb-navy font-semibold">
                          {formatBRL(s.caixaLiquidoLivreReais)}
                        </span>
                      </div>
                      <div className="sm:col-span-5 h-2.5 bg-gb-border100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            s.periodo.includes('Dez/2024') ? 'bg-rose-500' : 'bg-gb-purple'
                          }`}
                          style={{ width: `${w}%` }}
                        />
                      </div>
                      <span className="hidden sm:block sm:col-span-4 text-right tabular-nums text-gb-navy font-medium">
                        {formatBRL(s.caixaLiquidoLivreReais)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card 2: Etapas da Obra */}
          <div className="bg-white text-gb-navy rounded-gbMd p-5 sm:p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-gb-purple mb-2">
                <BarChart3 className="w-4 h-4" />
                <span>Divisão por Etapa</span>
              </div>
              <h3 className="text-[20px] sm:text-[26px] font-normal leading-snug text-gb-navy">
                74,5% nas vigas e muros. Travou no asfalto.
              </h3>
              <p className="mt-1 text-[14px] sm:text-[13px] text-gb-textSecondary">
                A parte mais cara veio antes; asfaltar e sinalizar ficaram pendentes.
              </p>

              <div className="mt-4 sm:mt-5 space-y-3">
                {[
                  { label: 'Vigas, pilares e fundações', val: 'R$ 16,66 mi', pct: 49.0, color: 'bg-gb-purple' },
                  { label: 'Rampas e muros laterais', val: 'R$ 8,66 mi', pct: 25.5, color: 'bg-indigo-500' },
                  { label: 'Asfalto e pistas (inacabado)', val: 'R$ 4,86 mi', pct: 14.3, color: 'bg-amber-500' },
                  { label: 'Canteiro, projetos e sinalização', val: 'R$ 3,81 mi', pct: 11.2, color: 'bg-teal-600' },
                ].map((it) => (
                  <div key={it.label}>
                    <div className="flex flex-wrap justify-between gap-x-2 text-[13px] sm:text-[12px] mb-1">
                      <span className="font-medium text-gb-navy">{it.label}</span>
                      <span className="font-mono text-gb-textSecondary tabular-nums">
                        {it.val} ({it.pct.toFixed(1).replace('.', ',')}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gb-border100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${it.color}`} style={{ width: `${Math.max(8, it.pct * 1.8)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: 5 Pontos Críticos nos Documentos */}
          <div className="bg-[#141729] text-white rounded-gbMd border border-white/15 p-5 sm:p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-gb-tealSoft mb-2">
                <Scale className="w-4 h-4" />
                <span>Contratos e Licitação</span>
              </div>
              <h3 className="text-[20px] sm:text-[26px] font-normal leading-snug text-white">
                5 pontos críticos nos PDFs oficiais
              </h3>

              <div className="mt-4 divide-y divide-white/10 text-[13px]">
                {[
                  ['Projeto inicial', 'Licitado sem projeto pronto'],
                  ['Orçamento do edital', 'Citou lei vencida de 2021'],
                  ['Escolha da empresa', '+R$ 2,11 mi acima da concorrente'],
                  ['2ª Prorrogação', 'Out/2025 no papel ≠ Jan/2026 no site'],
                  ['Passarela extra', 'R$ 116 mil sem licitação • Fiscal "."'],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col sm:grid sm:grid-cols-12 py-2.5 gap-0.5 sm:gap-2 sm:items-center">
                    <span className="sm:col-span-5 font-mono text-[11px] text-white/60">{k}</span>
                    <span className="sm:col-span-7 font-medium text-white">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="mt-4 w-fit inline-flex items-center gap-1.5 font-mono text-[12px] text-gb-tealSoft hover:underline"
            >
              <span>Conferir nos {kpis.totalDocumentosAuditados} PDFs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Card 4: Curva Prazo x Custo */}
          <div className="bg-white text-gb-navy rounded-gbMd p-5 sm:p-7 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-gb-purple mb-2">
                <TrendingUp className="w-4 h-4" />
                <span>Prazo x Custo</span>
              </div>
              <h3 className="text-[20px] sm:text-[26px] font-normal leading-snug text-gb-navy">
                3,3x o prazo inicial — e a conta segue aberta
              </h3>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[10px] font-mono text-gb-textSubtle mb-2 gap-2">
                  <span>JUL/2023</span>
                  <span>JUL/2024</span>
                  <span>HOJE</span>
                </div>
                <svg viewBox="0 0 560 175" className="w-full h-auto overflow-visible">
                  {[70, 175, 280, 385, 490].map((x) => (
                    <line key={x} x1={x} y1={10} x2={x} y2={160} stroke="#eeeef2" strokeWidth="1.5" />
                  ))}
                  <line x1={20} y1={160} x2={540} y2={160} stroke="#d2d2db" strokeWidth="1" />
                  <path
                    d="M 30 148 C 150 140, 260 105, 500 28"
                    fill="none"
                    stroke="#6e56cf"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 30 42 C 160 55, 260 100, 500 138"
                    fill="none"
                    stroke="#179b77"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="500" cy="28" r="12" fill="#6e56cf" fillOpacity="0.18" />
                  <circle cx="500" cy="28" r="6" fill="#6e56cf" />
                  <circle cx="500" cy="138" r="12" fill="#179b77" fillOpacity="0.18" />
                  <circle cx="500" cy="138" r="6" fill="#179b77" />
                </svg>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gb-border100">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gb-brand50 text-gb-purple font-mono text-[11px] font-medium">
                <span className="w-2 h-2 rounded-full bg-gb-purple" />
                +{kpis.diasAtrasoDesdePrazoOriginal} dias de atraso
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-mono text-[11px] font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                ~15% pendentes
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
