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
    <section className="w-full bg-gb-bg pt-12 md:pt-16 pb-8">
      <div className="max-w-gb mx-auto px-4 sm:px-8">
        {/* Topo editorial: "3 ANOS" à caneta vermelha + "Dois governos." + "Pronto quando?" em fita adesiva cortada */}
        <div className="max-w-[860px] mx-auto text-center pt-4 sm:pt-7">
          {/* Filtro SVG sutil para textura orgânica de tinta de caneta */}
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <filter id="pq-ink-texture" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.15" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
          </svg>

          <h1 className="inline-flex flex-col items-center">
            <span className="relative inline-flex flex-col items-start sm:block">
              {/* Anotação manuscrita em caneta vermelha inclinada acima do início de "Dois governos." */}
              <span
                className="font-pen pq-pen-red inline-block w-fit sm:absolute sm:-top-9 md:-top-11 sm:-left-6 md:-left-12 text-[28px] sm:text-[36px] md:text-[42px] leading-none tracking-[0.02em] -rotate-[13deg] origin-bottom-left sm:origin-center select-none mb-2 sm:mb-0 -ml-1 sm:ml-0"
              >
                3 ANOS
                <svg
                  viewBox="0 0 140 12"
                  className="w-[88%] h-[8px] -mt-1 text-[#d92323]/85 overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8.5C38 4.2 92 2.8 136 6.2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>

              <span className="block text-[42px] sm:text-[60px] lg:text-[70px] font-normal leading-[1.06] tracking-[-0.03em] text-gb-navy">
                Dois governos.
              </span>
            </span>

            {/* "Pronto quando?" centralizado abaixo de "Dois governos." sobre fita adesiva cortada */}
            <span className="pq-tape-wrap inline-block mt-2.5 sm:mt-3.5 -rotate-[1.1deg]">
              <span className="pq-cut-tape inline-block px-7 sm:px-11 py-1.5 sm:py-2.5 text-[36px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.08] tracking-[-0.028em] text-gb-navy">
                Pronto quando?
              </span>
            </span>
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] text-gb-textSecondary">
            O viaduto da BR-040 em Valparaíso explicado em números oficiais.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="px-6 py-3 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
            >
              Abrir {kpis.totalDocumentosAuditados} PDFs Oficiais
            </button>
            <a
              href="#achados-carrossel"
              className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
            >
              <span>Ver as 12 Respostas</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Painel Visual Limpo com 3 Abas (sem barra lateral falsa nem caixas sobrepostas) */}
        <div className="mt-10 sm:mt-12 gb-hero-mesh rounded-gbLg p-4 sm:p-8 relative overflow-hidden shadow-gbCard">
          <div className="pointer-events-none absolute inset-0 border border-white/20 rounded-gbLg" />

          <div className="relative z-10 flex justify-center mb-6">
            <div
              role="tablist"
              className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-[#151e3d]/65 backdrop-blur-md border border-white/15"
            >
              {[
                { id: 'timeline', label: 'Placar da Obra', Icon: Clock },
                { id: 'flags', label: 'Principais Alertas', Icon: Flag },
                { id: 'finance', label: 'Pagamentos', Icon: LineChart },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => setActiveTab(t.id as typeof activeTab)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all ${
                    activeTab === t.id
                      ? 'bg-white text-gb-navy shadow-sm'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <t.Icon className="w-4 h-4" />
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative z-10 max-w-[940px] mx-auto bg-white rounded-gbMd border border-gb-navy/15 shadow-2xl p-5 sm:p-7">
            {/* ABA 1: PLACAR DIRETO */}
            {activeTab === 'timeline' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gb-border100">
                  <span className="font-semibold text-[16px] text-gb-navy">
                    Viaduto BR-040 (km 2+300 • Shopping Sul)
                  </span>
                  <span className="px-3 py-1 rounded-full text-[12px] font-mono bg-amber-100 text-amber-900 font-medium">
                    85% concluído • Sem construtora atual
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      label: 'PRAZO DE ENTREGA',
                      promised: 'Combinado: 17/07/2024 (1 ano)',
                      real: `+${kpis.diasAtrasoDesdePrazoOriginal} dias de atraso`,
                      highlight: 'Sem nova data',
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
                      label: 'CAIXA DA PREFEITURA (FIM DE 2024)',
                      promised: 'Necessário p/ manter a obra',
                      real: `Sobrou: ${formatBRLCompact(kpis.caixaLivreFimMandato2024Reais)} livres`,
                      highlight: 'Parou em abr/2025',
                    },
                  ].map((c) => (
                    <div
                      key={c.label}
                      className="p-4 rounded-gbSm bg-gb-bg border border-gb-border100 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-gb-textSubtle">{c.label}</span>
                        <span className="font-mono text-[11px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded">
                          {c.highlight}
                        </span>
                      </div>
                      <p className="mt-2 text-[17px] font-semibold text-gb-navy tabular-nums">{c.real}</p>
                      <p className="mt-0.5 text-[12px] text-gb-textSubtle">{c.promised}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ABA 2: 4 PRINCIPAIS ALERTAS (1 LINHA CADA) */}
            {activeTab === 'flags' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.achados.slice(0, 6).map((ach) => (
                  <button
                    key={ach.codigo}
                    type="button"
                    onClick={() => onSelectFinding(ach)}
                    className="text-left p-4 rounded-gbSm border border-gb-border100 hover:border-gb-purple bg-gb-bg/60 hover:bg-white transition-all flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] text-gb-purple font-semibold">{ach.eixoNome}</span>
                      <p className="text-[14px] font-semibold text-gb-navy mt-0.5 truncate">{ach.pergunta}</p>
                      <p className="text-[12px] text-gb-textMuted truncate">{ach.respostaCurta}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-mono text-[14px] font-semibold text-gb-navy block tabular-nums">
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
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                    <p className="font-mono text-[10px] text-gb-textSubtle">RESERVADO</p>
                    <p className="font-mono text-[17px] font-semibold text-gb-navy mt-0.5 tabular-nums">R$ 59,04 mi</p>
                  </div>
                  <div className="p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                    <p className="font-mono text-[10px] text-gb-textSubtle">CANCELADO</p>
                    <p className="font-mono text-[17px] font-semibold text-rose-600 mt-0.5 tabular-nums">-R$ 36,95 mi</p>
                  </div>
                  <div className="p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                    <p className="font-mono text-[10px] text-gb-textSubtle">PAGO NA CONTA</p>
                    <p className="font-mono text-[17px] font-semibold text-gb-purple mt-0.5 tabular-nums">R$ 23,05 mi</p>
                  </div>
                </div>

                <div className="h-[160px] w-full bg-gb-bg/70 rounded-gbXs border border-gb-border100 p-4 flex items-end gap-2">
                  {chartPoints.map((m) => {
                    const pct = Math.max(6, Math.round((m.pagoAcumuladoReais / kpis.contratadoPrincipalReais) * 100));
                    return (
                      <div key={m.competencia} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div className="w-full bg-gb-brand100/70 rounded-t flex items-end h-[105px]">
                          <div
                            className="w-full rounded-t bg-gradient-to-t from-gb-purple to-teal-400"
                            style={{ height: `${pct}%` }}
                            title={`${m.label}: ${formatBRL(m.pagoAcumuladoReais)}`}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-gb-textSubtle tabular-nums">{m.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
