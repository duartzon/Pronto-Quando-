'use client';

import React from 'react';
import { ArrowRight, ShieldAlert, TrendingUp } from 'lucide-react';
import type { AuditBundle } from '@/types/audit';

interface SectionHolderTwoProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function SectionHolderTwo({ data, onOpenVault }: SectionHolderTwoProps) {
  const { kpis, prfResumoAnual } = data;

  return (
    <div className="relative w-full bg-gb-bg">
      <div className="max-w-gb mx-auto relative gb-grid-guides">
        <div
          aria-hidden="true"
          className="hidden sm:block w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0 z-20"
        />

        {/* SEÇÃO ACIDENTES NA BR-040 (PRF 2024–2026) — Visual, sem blocos longos de texto */}
        <section id="transito-prf" className="py-16 sm:py-20 px-4 sm:px-10 border-b border-gb-border100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[12px] text-rose-600 uppercase mb-3">
                <ShieldAlert className="w-4 h-4" />
                <span>PRF • 2024 a 2026</span>
              </div>
              <h2 className="text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.022em] text-gb-navy">
                {kpis.acidentesTrechoObra2024a2026} acidentes nos 5 km da obra
              </h2>
              <p className="mt-3 text-[15px] text-gb-textSecondary">
                70,8% de todas as ocorrências da BR-040 em Valparaíso.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('prf')}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                <span>Detalhar por Ano</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-gbSm border border-gb-border100 p-5 sm:p-7 shadow-sm">
                <div className="grid grid-cols-3 gap-3 pb-5 border-b border-gb-border100">
                  <div className="p-3.5 rounded-gbXs bg-gb-bg">
                    <p className="font-mono text-[10px] text-gb-textSubtle uppercase">Acidentes (km 0–5)</p>
                    <p className="mt-1 text-[26px] sm:text-[32px] font-normal text-gb-navy tabular-nums leading-none">
                      {kpis.acidentesTrechoObra2024a2026}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-gbXs bg-rose-50/70">
                    <p className="font-mono text-[10px] text-rose-700 uppercase">Mortes</p>
                    <p className="mt-1 text-[26px] sm:text-[32px] font-normal text-rose-600 tabular-nums leading-none">
                      {kpis.mortosTrechoObra2024a2026}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-gbXs bg-amber-50/70">
                    <p className="font-mono text-[10px] text-amber-900 uppercase">Feridos Graves</p>
                    <p className="mt-1 text-[26px] sm:text-[32px] font-normal text-amber-800 tabular-nums leading-none">
                      {kpis.feridosGravesTrechoObra2024a2026}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {prfResumoAnual.map((yr) => {
                    const pct = Math.min(100, Math.max(12, Math.round((yr.acidentesKm0a5 / 150) * 100)));
                    return (
                      <div key={yr.ano} className="grid grid-cols-12 items-center gap-2 font-mono text-[12px]">
                        <span className="col-span-2 text-gb-navy font-semibold">{yr.ano}</span>
                        <div className="col-span-6 h-2.5 bg-gb-border100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-rose-500" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="col-span-4 text-right text-gb-textSecondary tabular-nums">
                          {yr.acidentesKm0a5} acid. • {yr.mortos} {yr.mortos === 1 ? 'morte' : 'mortes'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO PRAZO X CUSTO — Curva limpa, sem parágrafo redundante */}
        <section className="py-16 sm:py-20 px-4 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[12px] text-gb-purple uppercase mb-3">
                <TrendingUp className="w-4 h-4" />
                <span>Prazo x Custo</span>
              </div>
              <h3 className="text-[32px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.022em] text-gb-navy">
                3,3x o prazo inicial — e a conta segue aberta
              </h3>
              <p className="mt-3 text-[15px] text-gb-textSecondary">
                Prometido para jul/2024 por R$ 33,99 mi fechados.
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
              <div className="relative bg-white rounded-gbSm border border-gb-border100 p-5 sm:p-8 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between text-[11px] font-mono text-gb-textSubtle mb-3">
                  <span>JUL/2023</span>
                  <span>JUL/2024 (PRAZO)</span>
                  <span>HOJE (SEM EMPRESA)</span>
                </div>

                <svg viewBox="0 0 560 220" className="w-full h-auto overflow-visible">
                  {[70, 175, 280, 385, 490].map((x) => (
                    <line key={x} x1={x} y1={15} x2={x} y2={200} stroke="#eeeef2" strokeWidth="1.5" />
                  ))}
                  <line x1={20} y1={200} x2={540} y2={200} stroke="#d2d2db" strokeWidth="1" />

                  <path
                    d="M 30 185 C 150 175, 260 130, 500 36"
                    fill="none"
                    stroke="#6e56cf"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 30 55 C 160 70, 260 125, 500 172"
                    fill="none"
                    stroke="#179b77"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <circle cx="500" cy="36" r="15" fill="#6e56cf" fillOpacity="0.18" />
                  <circle cx="500" cy="36" r="7" fill="#6e56cf" />

                  <circle cx="500" cy="172" r="15" fill="#179b77" fillOpacity="0.18" />
                  <circle cx="500" cy="172" r="7" fill="#179b77" />
                </svg>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-gb-border100">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gb-brand50 text-gb-purple font-mono text-[11px] font-medium">
                    <span className="w-2 h-2 rounded-full bg-gb-purple" />
                    +{kpis.diasAtrasoDesdePrazoOriginal} dias de atraso
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-mono text-[11px] font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    ~15% pendentes para concluir
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
