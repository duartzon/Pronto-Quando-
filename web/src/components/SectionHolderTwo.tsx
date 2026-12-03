'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import type { AuditBundle, AuditFinding } from '@/types/audit';

interface SectionHolderTwoProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
  onSelectFinding: (finding: AuditFinding) => void;
}

export function SectionHolderTwo({ data, onOpenVault, onSelectFinding }: SectionHolderTwoProps) {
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

        {/* CAPÍTULO 4: 12 DÚVIDAS RESPONDIDAS */}
        <section id="duvidas" className="gb-section-lavender-fade py-12 sm:py-20 px-4 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-10">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-1">
                04 • Tira-Dúvidas
              </p>
              <h2 className="text-[28px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                12 dúvidas respondidas direto ao ponto
              </h2>
            </div>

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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {visibleFindings.slice(carouselIdx, carouselIdx + 3).map((ach) => (
              <article
                key={ach.codigo}
                onClick={() => onSelectFinding(ach)}
                className="group relative bg-gb-navyCase text-white rounded-gbSm p-5 sm:p-6 flex flex-col justify-between md:min-h-[275px] cursor-pointer overflow-hidden border border-white/10 hover:-translate-y-1 transition-all duration-300 shadow-lg"
              >
                <div className="h-[4px] w-full gb-spectrum-horizontal absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-gb-brand200">
                      {ach.eixoNome}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/85">
                      #{ach.ordem}/12
                    </span>
                  </div>

                  <h3 className="text-[17px] sm:text-[18px] font-medium leading-snug text-white">
                    {ach.pergunta}
                  </h3>
                  <p className="mt-2 text-[14px] leading-snug text-white/80">
                    {ach.respostaCurta}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-white/15 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[26px] sm:text-[30px] font-normal leading-none text-white tabular-nums">
                      {ach.metricaDestaque}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-white/65">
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
