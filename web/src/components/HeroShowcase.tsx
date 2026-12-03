'use client';

import React, { useState } from 'react';
import { ArrowRight, Clock, Flag, LineChart, ChevronRight } from 'lucide-react';
import type { AuditBundle, AuditFinding } from '@/types/audit';
import { formatBRL, formatBRLCompact } from '@/lib/format';

interface HeroShowcaseProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
  onSelectFinding: (finding: AuditFinding) => void;
}

export function HeroShowcase({ data, onOpenVault, onSelectFinding }: HeroShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'flags' | 'finance'>('timeline');
  const { kpis } = data;

  const chartPoints = data.serieFinanceiraMensal.filter(
    (_, idx) => idx % 3 === 0 || idx === data.serieFinanceiraMensal.length - 1
  );

  return (
    <section className="w-full bg-gb-bg pt-8 sm:pt-12 md:pt-16 pb-6 sm:pb-8">
      <div className="max-w-gb mx-auto px-4 sm:px-8">
        {/* Topo editorial: "3 ANOS" em Agrave Pro 700 circulado à mão + "Dois governos." + "Pronto quando?" em fita plástica holográfica */}
        <div className="max-w-[860px] mx-auto text-center pt-3 sm:pt-7">
          <h1 className="inline-flex flex-col items-center max-w-full">
            <span className="relative inline-flex flex-col items-start sm:block">
              {/* Anotação manuscrita em Agrave Pro 700 com círculo imperfeito desenhado à mão na mesma cor */}
              <span
                className="font-pen pq-pen-red relative inline-block w-fit sm:absolute sm:-top-7 md:-top-8 sm:-left-6 md:-left-10 px-2.5 py-1 text-[17px] sm:text-[21px] md:text-[24px] font-bold leading-none tracking-[0.02em] -rotate-[12deg] origin-bottom-left sm:origin-center select-none mb-2 sm:mb-0 ml-1 sm:ml-0"
              >
                <span className="relative z-10">3 ANOS</span>
                <svg
                  viewBox="0 0 132 56"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -inset-x-2 -inset-y-1.5 w-[calc(100%+16px)] h-[calc(100%+12px)] text-current overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 14C34 5 88 3 114 13C128 19 130 34 118 43C101 54 42 54 17 44C4 39 2 24 12 15C20 8 36 7 49 9"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="block text-[30px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.08] tracking-[-0.028em] text-gb-navy">
                Dois governos.
              </span>
            </span>

            {/* "Pronto quando?" centralizado abaixo de "Dois governos." sobre fita plástica holográfica cortada */}
            <span className="pq-tape-wrap inline-block max-w-full mt-2.5 sm:mt-3 -rotate-[1deg]">
              <span className="pq-cut-tape inline-block px-5 sm:px-9 py-1.5 sm:py-2 text-[26px] sm:text-[38px] lg:text-[44px] font-medium leading-[1.08] tracking-[-0.026em] text-gb-navy">
                Pronto quando?
              </span>
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[15px] sm:text-[17px] text-gb-textSecondary max-w-[36ch] sm:max-w-none mx-auto">
            O viaduto da BR-040 em Valparaíso explicado em números oficiais.
          </p>

          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 max-w-[340px] sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="px-5 py-3 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors text-center"
            >
              Abrir {kpis.totalDocumentosAuditados} PDFs Oficiais
            </button>
            <a
              href="#duvidas"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
            >
              <span>Ver as 12 Respostas</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Painel Visual Limpo com 3 Abas */}
        <div className="mt-8 sm:mt-12 gb-hero-mesh rounded-gbMd sm:rounded-gbLg p-3 sm:p-8 relative overflow-hidden shadow-gbCard">
          <div className="pointer-events-none absolute inset-0 border border-white/20 rounded-gbMd sm:rounded-gbLg" />

          <div className="relative z-10 flex justify-center mb-4 sm:mb-6">
            <div
              role="tablist"
              className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 sm:p-1.5 rounded-full bg-[#151e3d]/70 backdrop-blur-md border border-white/15"
            >
              {[
                { id: 'timeline', label: 'Placar', fullLabel: 'Placar da Obra', Icon: Clock },
                { id: 'flags', label: 'Alertas', fullLabel: 'Principais Alertas', Icon: Flag },
                { id: 'finance', label: 'Pagamentos', fullLabel: 'Pagamentos', Icon: LineChart },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2 rounded-full text-[12px] sm:text-[14px] font-medium transition-all whitespace-nowrap ${
                    activeTab === t.id
                      ? 'bg-white text-gb-navy shadow-sm'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <t.Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span className="sm:hidden">{t.label}</span>
                  <span className="hidden sm:inline">{t.fullLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 max-w-[940px] mx-auto bg-white rounded-gbSm sm:rounded-gbMd border border-gb-navy/15 shadow-2xl p-4 sm:p-7">
            {/* ABA 1: PLACAR DIRETO */}
            {activeTab === 'timeline' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-gb-border100">
                  <span className="font-semibold text-[15px] sm:text-[16px] text-gb-navy">
                    Viaduto BR-040 (km 2+300 • Shopping Sul)
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] sm:text-[12px] font-mono bg-amber-100 text-amber-900 font-medium">
                    85% concluído • Meta parcial: 15/12
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      label: 'PRAZO DE ENTREGA',
                      promised: 'Combinado: 17/07/2024 (1 ano)',
                      real: `+${kpis.diasAtrasoDesdePrazoOriginal} dias de atraso`,
                      highlight: 'Meta parcial: 15/12',
                    },
                    {
                      label: 'ESCOLHA DA EMPRESA',
                      promised: `Menor oferta: ${formatBRLCompact(kpis.propostaMenorConcorrenteReais)}`,
                      real: `Escolhida: ${formatBRLCompact(kpis.contratadoPrincipalReais)}`,
                      highlight: '+R$ 2,11 mi mais caro',
                    },
                    {
                      label: 'CUSTO SOMADO',
                      promised: 'Contrato fechado: R$ 33,99 mi',
                      real: 'R$ 23,05M pagos + R$ 12M federais',
                      highlight: 'Passa de R$ 35 mi',
                    },
                    {
                      label: 'CAIXA (FIM DE 2024)',
                      promised: 'Necessário p/ manter a obra',
                      real: `Sobrou: ${formatBRLCompact(kpis.caixaLivreFimMandato2024Reais)} livres`,
                      highlight: 'Parou em abr/2025',
                    },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="p-3.5 sm:p-4 rounded-gbSm bg-gb-bg border border-gb-border100 flex flex-col justify-between"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span className="font-mono text-[10px] sm:text-[11px] text-gb-textSubtle">{c.label}</span>
                        <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                          {c.highlight}
                        </span>
                      </div>
                      <p className="mt-2 text-[16px] sm:text-[17px] font-semibold text-gb-navy tabular-nums">{c.real}</p>
                      <p className="mt-0.5 text-[12px] text-gb-textSubtle">{c.promised}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ABA 2: PRINCIPAIS ALERTAS (sem corte de texto no mobile) */}
            {activeTab === 'flags' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.achados.slice(0, 6).map((ach) => (
                  <button
                    key={ach.codigo}
                    type="button"
                    onClick={() => onSelectFinding(ach)}
                    className="text-left p-3.5 sm:p-4 rounded-gbSm border border-gb-border100 hover:border-gb-purple bg-gb-bg/60 hover:bg-white transition-all flex items-start sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[11px] text-gb-purple font-semibold">{ach.eixoNome}</span>
                      <p className="text-[14px] font-semibold text-gb-navy mt-0.5 leading-snug">{ach.pergunta}</p>
                      <p className="text-[12px] text-gb-textMuted mt-0.5 leading-snug">{ach.respostaCurta}</p>
                    </div>
                    <div className="text-right shrink-0 pt-0.5 sm:pt-0">
                      <span className="font-mono text-[13px] sm:text-[14px] font-semibold text-gb-navy block tabular-nums">
                        {ach.metricaDestaque}
                      </span>
                      <ChevronRight className="w-4 h-4 text-gb-purple inline" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* ABA 3: PAGAMENTOS */}
            {activeTab === 'finance' && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 mb-4 sm:mb-5">
                  <div className="p-3 sm:p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100 flex sm:block items-center justify-between">
                    <p className="font-mono text-[10px] text-gb-textSubtle">RESERVADO</p>
                    <p className="font-mono text-[15px] sm:text-[17px] font-semibold text-gb-navy sm:mt-0.5 tabular-nums">R$ 59,04 mi</p>
                  </div>
                  <div className="p-3 sm:p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100 flex sm:block items-center justify-between">
                    <p className="font-mono text-[10px] text-gb-textSubtle">CANCELADO</p>
                    <p className="font-mono text-[15px] sm:text-[17px] font-semibold text-rose-600 sm:mt-0.5 tabular-nums">-R$ 36,95 mi</p>
                  </div>
                  <div className="p-3 sm:p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100 flex sm:block items-center justify-between">
                    <p className="font-mono text-[10px] text-gb-textSubtle">PAGO NA CONTA</p>
                    <p className="font-mono text-[15px] sm:text-[17px] font-semibold text-gb-purple sm:mt-0.5 tabular-nums">R$ 23,05 mi</p>
                  </div>
                </div>

                <div className="w-full bg-gb-bg/70 rounded-gbXs border border-gb-border100 p-3 sm:p-4">
                  <div className="h-[100px] sm:h-[112px] flex items-end gap-1.5 sm:gap-2">
                    {chartPoints.map((m) => {
                      const pct = Math.max(6, Math.round((m.pagoAcumuladoReais / kpis.contratadoPrincipalReais) * 100));
                      return (
                        <div key={m.competencia} className="flex-1 h-full flex flex-col justify-end min-w-0">
                          <div className="w-full bg-gb-brand100/70 rounded-t flex items-end h-[96px] sm:h-[104px]">
                            <div
                              className="w-full rounded-t bg-gradient-to-t from-gb-purple to-teal-400"
                              style={{ height: `${pct}%` }}
                              title={`${m.label}: ${formatBRL(m.pagoAcumuladoReais)}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Eixo X: 4 marcos limpos no mobile, todos os pontos no desktop */}
                  <div className="mt-2 flex sm:hidden items-center justify-between font-mono text-[10px] text-gb-textSubtle tabular-nums">
                    <span>{chartPoints[0]?.label}</span>
                    <span>{chartPoints[Math.floor(chartPoints.length / 3)]?.label}</span>
                    <span>{chartPoints[Math.floor((chartPoints.length * 2) / 3)]?.label}</span>
                    <span>{chartPoints[chartPoints.length - 1]?.label}</span>
                  </div>
                  <div className="mt-2 hidden sm:flex items-center gap-2">
                    {chartPoints.map((m) => (
                      <span key={m.competencia} className="flex-1 text-center font-mono text-[10px] text-gb-textSubtle tabular-nums">
                        {m.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
