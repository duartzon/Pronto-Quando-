'use client';

import React from 'react';
import { ArrowRight, Clock, ShieldAlert, Wallet } from 'lucide-react';
import type { AuditBundle, AuditFinding } from '@/types/audit';

interface SectionHolderOneProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
  onSelectFinding?: (finding: AuditFinding) => void;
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

export function SectionHolderOne({ data, onOpenVault }: SectionHolderOneProps) {
  const { kpis, prfResumoAnual } = data;
  const horasPerdidas = Math.round(kpis.diasAtrasoDesdePrazoOriginal * 0.34);
  const diasInteirosNaFila = Math.max(1, Math.round(horasPerdidas / 24));

  return (
    <div className="relative w-full bg-gb-bg">
      <div className="max-w-gb mx-auto relative gb-grid-guides">
        <div
          aria-hidden="true"
          className="hidden sm:block w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0 z-20"
        />

        {/* Âncora de Credibilidade: Fontes Oficiais */}
        <section className="py-6 sm:py-8 px-4 sm:px-10 border-b border-gb-border100">
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-gb-textSubtle">
            Dados oficiais cruzados
          </p>
          <div className="mt-2.5 sm:mt-3 overflow-hidden gb-mask-x">
            <div className="flex w-max animate-gb-marquee-x gap-8 sm:gap-12 items-center py-1">
              {[...OFFICIAL_SOURCES_MARQUEE, ...OFFICIAL_SOURCES_MARQUEE].map((src, i) => (
                <span
                  key={`${src}-${i}`}
                  className="font-mono text-[12px] sm:text-[13px] font-semibold tracking-[0.06em] text-gb-navy/75 whitespace-nowrap select-none"
                >
                  {src}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CAPÍTULO 1: IMPACTO NA SUA VIDA (Rotina + Bolso + Segurança / PRF) */}
        <section id="impacto" className="py-12 sm:py-20 px-4 sm:px-10 border-b border-gb-border100">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-10">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-1">
                01 • Impacto na Sua Vida
              </p>
              <h2 className="text-[28px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                Como esse atraso impacta você
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenVault('prf')}
              className="w-fit inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
            >
              <span>Ver Acidentes por Ano</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Cartões de Impacto Direto no Cidadão */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <div className="relative bg-white rounded-gbSm border border-gb-border200 p-5 sm:p-6 shadow-sm overflow-hidden">
              <div className="h-[4px] w-full bg-gb-purple absolute top-0 left-0" />
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-gb-purple mb-2.5">
                <Clock className="w-4 h-4" />
                <span>Na sua rotina</span>
              </div>
              <p className="text-[28px] sm:text-[34px] font-normal text-gb-navy leading-none tabular-nums">
                +{horasPerdidas} horas na fila
              </p>
              <p className="mt-1 font-mono text-[12px] text-gb-purple font-medium">
                Quase {diasInteirosNaFila} dias inteiros parado
              </p>
              <p className="mt-3 text-[14px] sm:text-[15px] text-gb-textSecondary leading-snug">
                Quem perde só 30 min por dia útil no gargalo desde jul/2024 já ficou {diasInteirosNaFila} dias inteiros preso no trânsito.
              </p>
            </div>

            <div className="relative bg-white rounded-gbSm border border-gb-border200 p-5 sm:p-6 shadow-sm overflow-hidden">
              <div className="h-[4px] w-full bg-amber-500 absolute top-0 left-0" />
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-amber-800 mb-2.5">
                <Wallet className="w-4 h-4" />
                <span>No seu bolso</span>
              </div>
              <p className="text-[28px] sm:text-[34px] font-normal text-gb-navy leading-none tabular-nums">
                ~R$ 530 por família
              </p>
              <p className="mt-1 font-mono text-[12px] text-amber-800 font-medium">
                + combustível extra toda semana
              </p>
              <p className="mt-3 text-[14px] sm:text-[15px] text-gb-textSecondary leading-snug">
                Mais gasolina gasta dando volta em retornos distantes, enquanto R$ 35 mi em impostos seguem sem liberar a pista.
              </p>
            </div>

            <div className="relative bg-white rounded-gbSm border border-gb-border200 p-5 sm:p-6 shadow-sm overflow-hidden">
              <div className="h-[4px] w-full bg-rose-500 absolute top-0 left-0" />
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-rose-600 mb-2.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Na sua segurança</span>
              </div>
              <p className="text-[28px] sm:text-[34px] font-normal text-gb-navy leading-none tabular-nums">
                1 batida a cada 3 dias
              </p>
              <p className="mt-1 font-mono text-[12px] text-rose-600 font-medium">
                {kpis.acidentesTrechoObra2024a2026} acidentes • {kpis.mortosTrechoObra2024a2026} mortes • {kpis.feridosGravesTrechoObra2024a2026} graves
              </p>
              <p className="mt-3 text-[14px] sm:text-[15px] text-gb-textSecondary leading-snug">
                70,8% das ocorrências da BR-040 em Valparaíso aconteceram nos 5 km ao redor da obra (PRF 2024–2026).
              </p>
            </div>
          </div>

          {/* Raio-X PRF integrado no mesmo tema */}
          <div className="mt-4 sm:mt-5 bg-white rounded-gbSm border border-gb-border100 p-4 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gb-border100">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-rose-600 font-semibold">
                Acidentes nos 5 km da obra por ano (PRF)
              </span>
              <span className="font-mono text-[11px] text-gb-textSubtle">
                km 0 a 5 da BR-040 • Valparaíso de Goiás
              </span>
            </div>
            <div className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
              {prfResumoAnual.map((yr) => {
                const pct = Math.min(100, Math.max(12, Math.round((yr.acidentesKm0a5 / 150) * 100)));
                return (
                  <div key={yr.ano} className="space-y-1.5">
                    <div className="flex items-center justify-between font-mono text-[12px]">
                      <span className="font-semibold text-gb-navy">{yr.ano}</span>
                      <span className="text-gb-textSecondary tabular-nums">
                        {yr.acidentesKm0a5} acid. • <strong className="text-rose-600">{yr.mortos}</strong> {yr.mortos === 1 ? 'morte' : 'mortes'}
                      </span>
                    </div>
                    <div className="h-2 bg-gb-border100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-rose-500" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CAPÍTULO 2: A HISTÓRIA DA OBRA (Linha do Tempo + Promessa x Realidade) */}
        <section id="historia" className="py-12 sm:py-20 px-4 sm:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-10">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-1">
                02 • A História da Obra (2023 → 2026)
              </p>
              <h2 className="text-[28px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                Linha do tempo e promessas
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="w-fit px-4 py-2 text-[13px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
            >
              Ver os {kpis.totalDocumentosAuditados} PDFs →
            </button>
          </div>

          {/* 9 Marcos Cronológicos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
            {data.linhaDoTempo.map((ev, i) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="group text-left bg-white rounded-gbSm border border-gb-border100 hover:border-gb-purple p-4 sm:p-5 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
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
                  <p className="mt-1.5 text-[14px] text-gb-textSecondary leading-snug">
                    {ev.resumo}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Promessa x Realidade integrada ao capítulo histórico */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gb-border100">
            <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-gb-purple mb-4">
              Promessa oficial x o que aconteceu nos documentos
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {data.memoriaPublicaCitacoes.map((item) => (
                <div
                  key={item.id}
                  className="bg-gb-navy text-white rounded-gbSm p-4 sm:p-5 flex flex-col justify-between border border-white/10"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gb-tealSoft">
                      <span>{item.dataDeclaracao}</span>
                      <span className="text-white/60">{item.autorCargo}</span>
                    </div>
                    <p className="mt-2.5 text-[15px] font-medium text-white leading-snug">
                      “{item.citacaoResumo}”
                    </p>
                    <div className="mt-3 p-3 rounded-gbXs bg-black/25 border border-white/10 text-[13px] text-amber-200 leading-snug">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/60 block mb-0.5">
                        Nos documentos:
                      </span>
                      {item.confrontoFactual}
                    </div>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-white/10 font-mono text-[11px] text-white/55">
                    Fonte: {item.fontePublica}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
