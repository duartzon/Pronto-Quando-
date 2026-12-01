'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Wallet,
  Scale,
  BarChart3,
  ExternalLink,
} from 'lucide-react';
import type { AuditBundle, AuditFinding } from '@/types/audit';
import { formatBRL } from '@/lib/format';

interface SectionHolderOneProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
  onSelectFinding: (finding: AuditFinding) => void;
}

const OFFICIAL_SOURCES_MARQUEE = [
  'PORTAL DE VALPARAÍSO',
  'DNIT',
  'TESOURO NACIONAL',
  'PORTAL NACIONAL DE CONTRATOS',
  'NOVO PAC',
  'RECEITA FEDERAL',
  'POLÍCIA RODOVIÁRIA FEDERAL',
  'TCM-GO',
  'TCU',
  'CGU',
];

export function SectionHolderOne({ data, onOpenVault, onSelectFinding }: SectionHolderOneProps) {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const visibleFindings = data.achados;
  const maxIdx = Math.max(0, visibleFindings.length - 3);

  return (
    <div className="relative w-full bg-gb-bg">
      <div className="max-w-gb mx-auto relative gb-grid-guides">
        <div
          aria-hidden="true"
          className="hidden sm:block w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0 z-20"
        />

        {/* Fontes Oficiais (Marquee enxuto) */}
        <section className="py-10 px-4 sm:px-10 border-b border-gb-border100">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-gb-textSubtle">
            Dados oficiais cruzados
          </p>
          <div className="mt-4 overflow-hidden gb-mask-x">
            <div className="flex w-max animate-gb-marquee-x gap-12 items-center py-1">
              {[...OFFICIAL_SOURCES_MARQUEE, ...OFFICIAL_SOURCES_MARQUEE].map((src, i) => (
                <span
                  key={`${src}-${i}`}
                  className="font-mono text-[13px] font-semibold tracking-[0.06em] text-gb-navy/75 whitespace-nowrap select-none"
                >
                  {src}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* LINHA DO TEMPO DIRETA (9 Marcos escaneáveis em segundos, sem textos repetidos) */}
        <section id="linha-do-tempo" className="py-16 sm:py-20 px-4 sm:px-10 border-b border-gb-border100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-1">
                2023 → 2026
              </p>
              <h2 className="text-[32px] sm:text-[44px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                Linha do tempo da obra
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="w-fit px-4 py-2.5 text-[13px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
            >
              Ver os 43 PDFs →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {data.linhaDoTempo.map((ev, i) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="group text-left bg-white rounded-gbSm border border-gb-border100 hover:border-gb-purple p-5 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[12px] font-semibold text-gb-purple">
                      {String(i + 1).padStart(2, '0')} • {ev.data}
                    </span>
                    {ev.valorDestaque && (
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-gb-brand50 text-gb-navy font-medium">
                        {ev.valorDestaque}
                      </span>
                    )}
                  </div>
                  <h3 className="text-[15px] font-semibold text-gb-navy leading-snug group-hover:text-gb-purple transition-colors">
                    {ev.titulo}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-gb-textSecondary leading-snug">
                    {ev.resumo}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* SPLIT 1: CAIXA & ORÇAMENTO (Máx 1 frase curta no texto) */}
        <section id="pilar-orcamento" className="py-16 sm:py-20 px-4 sm:px-10 border-b border-gb-border100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[12px] text-gb-purple uppercase mb-3">
                <Wallet className="w-4 h-4" />
                <span>Caixa da Prefeitura</span>
              </div>
              <h3 className="text-[32px] sm:text-[42px] font-normal leading-[1.15] tracking-[-0.02em] text-gb-navy">
                Só R$ 1,20 milhão livre no fim de 2024
              </h3>
              <p className="mt-3 text-[15px] text-gb-textSecondary">
                Sem dinheiro livre na troca de prefeito, a obra parou em abril de 2025.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('despesas')}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Ver Pagamentos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-a rounded-gbSm p-5 sm:p-7">
                <div className="bg-white rounded-gbSm shadow-gbCard p-5 border border-gb-border100">
                  <p className="text-[14px] font-semibold text-gb-navy pb-3 border-b border-gb-border100">
                    Dinheiro livre no caixa da Prefeitura (Tesouro Nacional)
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {data.siconfiSerie.slice(-5).map((s) => {
                      const w = Math.min(100, Math.max(8, Math.round((s.caixaLiquidoLivreReais / 15_000_000) * 100)));
                      return (
                        <div key={s.periodo} className="grid grid-cols-12 items-center gap-2 text-[12px] font-mono">
                          <span className="col-span-3 text-gb-textSecondary">{s.periodo}</span>
                          <div className="col-span-5 h-2.5 bg-gb-border100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                s.periodo.includes('Dez/2024') ? 'bg-rose-500' : 'bg-gb-purple'
                              }`}
                              style={{ width: `${w}%` }}
                            />
                          </div>
                          <span className="col-span-4 text-right tabular-nums text-gb-navy font-medium">
                            {formatBRL(s.caixaLiquidoLivreReais)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPLIT 2: FALHAS NOS DOCUMENTOS (Tabela direta de 5 linhas curtas) */}
        <section id="pilar-rito" className="py-16 sm:py-20 px-4 sm:px-10 border-b border-gb-border100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[12px] text-gb-purple uppercase mb-3">
                <Scale className="w-4 h-4" />
                <span>Contratos e Prazos</span>
              </div>
              <h3 className="text-[32px] sm:text-[42px] font-normal leading-[1.15] tracking-[-0.02em] text-gb-navy">
                5 pontos críticos nos documentos oficiais
              </h3>
              <p className="mt-3 text-[15px] text-gb-textSecondary">
                Tudo comprovado nos PDFs assinados pela própria Prefeitura.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Abrir Contratos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-b rounded-gbSm p-5 sm:p-7">
                <div className="bg-[#141729] text-white rounded-gbSm shadow-2xl border border-white/10 overflow-hidden text-[13px]">
                  <div className="px-4 py-2.5 bg-[#1c2038] border-b border-white/10 flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 font-mono text-[11px] text-white/60">Resumo dos Autos</span>
                  </div>
                  <div className="divide-y divide-white/10">
                    {[
                      ['Projeto inicial', 'Licitado sem projeto pronto'],
                      ['Orçamento do edital', 'Citou lei vencida de 2021'],
                      ['Escolha da empresa', '+R$ 2,11 mi acima da concorrente'],
                      ['2ª Prorrogação', 'Out/2025 no papel ≠ Jan/2026 no site'],
                      ['Passarela extra', 'R$ 116 mil sem licitação • Fiscal "."'],
                    ].map(([k, v]) => (
                      <div key={k} className="grid grid-cols-12 px-4 py-3 gap-2 items-center">
                        <span className="col-span-5 font-mono text-[12px] text-white/60">{k}</span>
                        <span className="col-span-7 font-medium text-white">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SPLIT 3: DIVISÃO DO DINHEIRO NA OBRA */}
        <section id="pilar-engenharia" className="py-16 sm:py-20 px-4 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[12px] text-gb-purple uppercase mb-3">
                <BarChart3 className="w-4 h-4" />
                <span>Etapas da Obra</span>
              </div>
              <h3 className="text-[32px] sm:text-[42px] font-normal leading-[1.15] tracking-[-0.02em] text-gb-navy">
                74,5% nas vigas e muros. Travou no asfalto.
              </h3>
              <p className="mt-3 text-[15px] text-gb-textSecondary">
                A parte mais cara veio antes; asfaltar e sinalizar ficaram pendentes.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-c rounded-gbSm p-5 sm:p-7">
                <div className="bg-white rounded-gbSm shadow-gbCard p-5 border border-gb-border100 space-y-3">
                  {[
                    { label: 'Vigas, pilares e fundações', val: 'R$ 16,66 mi', pct: 49.0, color: 'bg-gb-purple' },
                    { label: 'Rampas e muros laterais', val: 'R$ 8,66 mi', pct: 25.5, color: 'bg-indigo-500' },
                    { label: 'Asfalto e pistas (inacabado)', val: 'R$ 4,86 mi', pct: 14.3, color: 'bg-amber-500' },
                    { label: 'Canteiro, projetos e sinalização', val: 'R$ 3,81 mi', pct: 11.2, color: 'bg-teal-600' },
                  ].map((it) => (
                    <div key={it.label}>
                      <div className="flex justify-between text-[13px] mb-1">
                        <span className="font-medium text-gb-navy">{it.label}</span>
                        <span className="font-mono text-gb-textSecondary tabular-nums">
                          {it.val} ({it.pct.toFixed(1).replace('.', ',')}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-gb-border100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${it.color}`} style={{ width: `${Math.max(8, it.pct * 1.8)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CARROSSEL DAS 12 DÚVIDAS (Cards limpos, diretos e rápidos) */}
        <section id="achados-carrossel" className="gb-section-lavender-fade py-20 px-4 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h2 className="text-[32px] sm:text-[44px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
              12 dúvidas respondidas direto ao ponto
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCarouselIdx((p) => Math.max(0, p - 1))}
                disabled={carouselIdx === 0}
                className="w-10 h-10 rounded-full border border-gb-border300 bg-white flex items-center justify-center text-gb-navy disabled:opacity-35 hover:border-gb-navy"
                aria-label="Anterior"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIdx((p) => Math.min(maxIdx, p + 1))}
                disabled={carouselIdx >= maxIdx}
                className="w-10 h-10 rounded-full border border-gb-border300 bg-white flex items-center justify-center text-gb-navy disabled:opacity-35 hover:border-gb-navy"
                aria-label="Próxima"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenVault('achados')}
                className="ml-1 px-4 py-2 text-[13px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs"
              >
                Ver todas →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleFindings.slice(carouselIdx, carouselIdx + 3).map((ach) => (
              <article
                key={ach.codigo}
                onClick={() => onSelectFinding(ach)}
                className="group relative bg-gb-navyCase text-white rounded-gbSm p-6 flex flex-col justify-between min-h-[300px] cursor-pointer overflow-hidden border border-white/10 hover:-translate-y-1 transition-all duration-300 shadow-lg"
              >
                <div className="h-[4px] w-full gb-spectrum-horizontal absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-gb-brand200">
                      {ach.eixoNome}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/85">
                      #{ach.ordem}/12
                    </span>
                  </div>

                  <h3 className="text-[18px] font-medium leading-snug text-white">
                    {ach.pergunta}
                  </h3>
                  <p className="mt-2 text-[14px] leading-snug text-white/80">
                    {ach.respostaCurta}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/15 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[32px] font-normal leading-none text-white tabular-nums">
                      {ach.metricaDestaque}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-white/65">
                      {ach.metricaLegenda}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gb-brand200 group-hover:text-white shrink-0 mb-1" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
