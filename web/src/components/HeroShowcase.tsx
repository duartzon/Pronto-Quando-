'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Flag,
  LineChart,
  ChevronRight,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
} from 'lucide-react';
import type { AuditBundle } from '@/types/audit';
import { formatBRL, formatBRLCompact } from '@/lib/format';
import { BrandLogo } from './BrandLogo';

interface HeroShowcaseProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function HeroShowcase({ data, onOpenVault }: HeroShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'flags' | 'finance'>('timeline');
  const { kpis } = data;

  const recentMonths = data.serieFinanceiraMensal.filter(
    (_, idx) => idx % 3 === 0 || idx === data.serieFinanceiraMensal.length - 1
  );

  return (
    <section className="w-full bg-gb-bg pt-14 md:pt-20 pb-8">
      <div className="max-w-gb mx-auto px-4 sm:px-8">
        {/* Top Centered Copy Block */}
        <div className="max-w-[920px] mx-auto text-center">
          <h1 className="text-[42px] sm:text-[56px] lg:text-[68px] font-normal leading-[1.08] tracking-[-0.028em] text-gb-navy">
            Três anos de obra. Dois governos.{' '}
            <span className="block mt-1">Pronto quando?</span>
          </h1>

          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.65] text-gb-textSecondary max-w-[56ch] mx-auto">
            Quanto estava previsto gastar, quanto já saiu dos cofres públicos, por que parou no meio do caminho e o que falta para entregar o viaduto da BR-040 em Valparaíso — explicado sem juridiquês e provado com documentos.
          </p>

          {/* Dual Side-by-Side Hero CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              className="min-w-[12rem] px-6 py-3.5 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
            >
              Ver Documentos Oficiais
            </button>
            <a
              href="#achados-carrossel"
              className="min-w-[12rem] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
            >
              <span>Entender os Gastos</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Interactive 3-Tab Showcase Frame */}
        <div className="mt-12 sm:mt-14 gb-hero-mesh rounded-gbLg p-4 sm:p-8 lg:p-10 relative overflow-hidden shadow-gbCard">
          <div className="pointer-events-none absolute inset-0 border border-white/20 rounded-gbLg" />

          {/* Floating Segmented Pill Tablist */}
          <div className="relative z-10 flex justify-center mb-7 sm:mb-9">
            <div
              role="tablist"
              aria-label="Resumo interativo da obra"
              className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-[#151e3d]/65 backdrop-blur-md border border-white/15"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'timeline'}
                onClick={() => setActiveTab('timeline')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all ${
                  activeTab === 'timeline'
                    ? 'bg-white text-gb-navy shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>Prometido x Realidade</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'flags'}
                onClick={() => setActiveTab('flags')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all ${
                  activeTab === 'flags'
                    ? 'bg-white text-gb-navy shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <Flag className="w-4 h-4" />
                <span>O Que Deu Errado</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'finance'}
                onClick={() => setActiveTab('finance')}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-[13px] sm:text-[14px] font-medium transition-all ${
                  activeTab === 'finance'
                    ? 'bg-white text-gb-navy shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                <LineChart className="w-4 h-4" />
                <span>Dinheiro Mês a Mês</span>
              </button>
            </div>
          </div>

          {/* App Window + Floating Summary Card */}
          <div className="relative z-10 max-w-[1060px] mx-auto">
            <div className="bg-white rounded-t-gbMd rounded-b-gbSm border border-gb-navy/15 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[430px]">
              {/* Left App Sidebar */}
              <div className="hidden lg:flex lg:col-span-3 bg-gb-navy text-white p-4 flex-col justify-between border-r border-white/10">
                <div>
                  <div className="pb-3 mb-3 border-b border-white/10">
                    <BrandLogo variant="light" size="sm" />
                  </div>
                  <div
                    onClick={() => onOpenVault('documentos')}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 text-white/70 text-[12px] mb-3 cursor-pointer hover:bg-white/15"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Pesquisar nos arquivos...</span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-md bg-gb-purple/30 border border-gb-purple/50 text-[12px] font-medium flex items-center justify-between mb-4">
                    <span className="inline-flex items-center gap-2">
                      <span className="px-1.5 py-0.5 text-[10px] font-mono bg-gb-purple rounded">BR-040</span>
                      <span>Viaduto Shopping Sul</span>
                    </span>
                  </div>
                  <ul className="space-y-1 text-[12px] text-white/75">
                    <li className="px-2.5 py-1.5 rounded bg-white/10 text-white font-medium">
                      Raio-X Geral da Obra
                    </li>
                    <li className="px-2.5 py-1.5 rounded hover:bg-white/5 cursor-pointer" onClick={() => onOpenVault('achados')}>
                      12 Dúvidas Respondidas
                    </li>
                    <li className="px-2.5 py-1.5 rounded hover:bg-white/5 cursor-pointer" onClick={() => onOpenVault('documentos')}>
                      Contrato Principal (2023)
                    </li>
                    <li className="px-2.5 py-1.5 rounded hover:bg-white/5 cursor-pointer" onClick={() => onOpenVault('documentos')}>
                      Gasto Extra da Passarela
                    </li>
                    <li className="px-2.5 py-1.5 rounded hover:bg-white/5 cursor-pointer" onClick={() => onOpenVault('despesas')}>
                      Todos os Pagamentos
                    </li>
                    <li className="px-2.5 py-1.5 rounded hover:bg-white/5 cursor-pointer" onClick={() => onOpenVault('prf')}>
                      Acidentes no Local (PRF)
                    </li>
                  </ul>
                </div>
                <div className="pt-3 border-t border-white/10 font-mono text-[11px] text-white/55">
                  Construtora inicial: CMT Engenharia
                </div>
              </div>

              {/* Right Main Workspace */}
              <div className="lg:col-span-9 p-5 sm:p-7 bg-white text-gb-navy">
                {/* TAB 1: PROMETIDO X REALIDADE */}
                {activeTab === 'timeline' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gb-border100">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="text-[18px] sm:text-[20px] font-semibold text-gb-navy">
                            Viaduto do km 2+300 (Etapa A ↔ Jardim Oriente)
                          </h2>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-100 text-amber-900 font-medium">
                            85% feito • Trocando de construtora
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-gb-brand50 text-gb-purple">Começou sem projeto pronto</span>
                          <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700">Parou em 2025 sem verba</span>
                          <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-800">Assumido pelo DNIT</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenVault('documentos')}
                          className="px-3 py-1.5 rounded-md text-[12px] font-medium bg-gb-purple text-white hover:bg-gb-purple600"
                        >
                          Abrir Contrato
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenVault('despesas')}
                          className="px-3 py-1.5 rounded-md text-[12px] font-medium border border-gb-border200 text-gb-navy hover:bg-gb-bg"
                        >
                          Ver Pagamentos
                        </button>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-[12px] text-gb-textSubtle">
                      <span>Era para entregar em: <strong>17/07/2024</strong></span>
                      <span>•</span>
                      <span>Atraso até hoje: <strong>+{kpis.diasAtrasoDesdePrazoOriginal} dias</strong></span>
                      <span>•</span>
                      <span>Nova data oficial: <strong>Ainda indefinida</strong></span>
                    </div>

                    {/* Plain-Language Comparison Table */}
                    <div className="mt-5 border border-gb-border100 rounded-gbXs overflow-hidden">
                      <div className="grid grid-cols-12 bg-gb-bg px-4 py-2 text-[11px] font-mono uppercase text-gb-textSubtle border-b border-gb-border100">
                        <div className="col-span-4">O que estamos olhando</div>
                        <div className="col-span-3">O que foi combinado</div>
                        <div className="col-span-3">O que aconteceu</div>
                        <div className="col-span-2 text-right">Diferença</div>
                      </div>

                      {[
                        {
                          metric: 'Tempo para entregar pronto',
                          sub: 'Assinado em julho de 2023',
                          base: '12 meses (Jul/2024)',
                          actual: 'Mais de 3 anos e sem data',
                          delta: `+${kpis.diasAtrasoDesdePrazoOriginal} dias`,
                          barPct: 92,
                        },
                        {
                          metric: 'Preço na escolha da empresa',
                          sub: 'Havia outra oferta mais barata',
                          base: formatBRLCompact(kpis.propostaMenorConcorrenteReais) + ' (concorrente)',
                          actual: formatBRLCompact(kpis.contratadoPrincipalReais) + ' (escolhida)',
                          delta: '+R$ 2,11 mi',
                          barPct: 76,
                        },
                        {
                          metric: 'Custo somado da obra',
                          sub: 'Prefeitura + Governo Federal',
                          base: 'R$ 33,99 mi (preço fechado)',
                          actual: 'R$ 23,05M pagos + R$ 12M PAC',
                          delta: 'Passa de R$ 35M',
                          barPct: 85,
                        },
                        {
                          metric: 'Dinheiro livre deixado em 2024',
                          sub: 'Caixa da Prefeitura em 31/12/2024',
                          base: 'Dinheiro p/ manter a obra',
                          actual: formatBRL(kpis.caixaLivreFimMandato2024Reais) + ' livres',
                          delta: 'Parou abr/25',
                          barPct: 24,
                        },
                      ].map((row) => (
                        <div
                          key={row.metric}
                          className="grid grid-cols-12 items-center px-4 py-3 border-b last:border-b-0 border-gb-border100 text-[13px]"
                        >
                          <div className="col-span-12 sm:col-span-4">
                            <p className="font-medium text-gb-navy">{row.metric}</p>
                            <p className="text-[11px] text-gb-textLight">{row.sub}</p>
                          </div>
                          <div className="col-span-5 sm:col-span-3 font-mono text-[12px] text-gb-textMuted tabular-nums mt-1 sm:mt-0">
                            {row.base}
                          </div>
                          <div className="col-span-5 sm:col-span-3 mt-1 sm:mt-0">
                            <p className="font-mono text-[12px] font-medium text-gb-navy tabular-nums">{row.actual}</p>
                            <div className="w-28 h-1.5 bg-gb-border100 rounded-full mt-1 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-gb-purple to-teal-500"
                                style={{ width: `${row.barPct}%` }}
                              />
                            </div>
                          </div>
                          <div className="col-span-2 text-right font-mono text-[12px] font-semibold text-rose-600 tabular-nums">
                            {row.delta}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 2: O QUE DEU ERRADO */}
                {activeTab === 'flags' && (
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-gb-border100">
                      <div>
                        <h2 className="text-[18px] font-semibold text-gb-navy">
                          Principais problemas encontrados nos documentos
                        </h2>
                        <p className="text-[12px] text-gb-textSubtle mt-0.5">
                          Clique em qualquer item abaixo para ler a explicação completa e abrir o documento oficial
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-gb-brand50 text-gb-purple font-mono text-[11px]">
                        12 perguntas respondidas
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {data.achados.slice(0, 5).map((ach) => (
                        <div
                          key={ach.codigo}
                          onClick={() => onOpenVault('achados')}
                          className="p-3.5 rounded-gbXs border border-gb-border100 hover:border-gb-purple/50 bg-gb-bg/60 hover:bg-white transition-all cursor-pointer flex items-center justify-between gap-4"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <AlertCircle className="w-4 h-4 text-gb-purple shrink-0" />
                              <span className="font-mono text-[11px] text-gb-purple font-semibold">{ach.eixoNome}</span>
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-mono">
                                {ach.classificacaoJuridica}
                              </span>
                            </div>
                            <p className="text-[13px] font-medium text-gb-navy mt-1 truncate">{ach.pergunta}</p>
                            <p className="text-[12px] text-gb-textMuted truncate">{ach.respostaCurta}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="font-mono text-[14px] font-semibold text-gb-navy tabular-nums block">
                              {ach.metricaDestaque}
                            </span>
                            <span className="text-[11px] font-mono text-gb-purple inline-flex items-center gap-0.5">
                              Entender <ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 3: DINHEIRO MÊS A MÊS */}
                {activeTab === 'finance' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gb-border100">
                      <div>
                        <h2 className="text-[18px] font-semibold text-gb-navy">
                          Evolução do dinheiro pago pela Prefeitura (2023 a 2026)
                        </h2>
                        <p className="text-[12px] text-gb-textSubtle">
                          Quanto saiu de verdade dos cofres municipais para a construtora ao longo do tempo
                        </p>
                      </div>
                      <span className="font-mono text-[12px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full tabular-nums">
                        Total pago: {formatBRL(kpis.pagoMunicipalLiquidoReais)}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                      <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                        <p className="font-mono text-[10px] uppercase text-gb-textSubtle">RESERVADO NO PAPEL</p>
                        <p className="font-mono text-[16px] font-semibold text-gb-navy mt-1 tabular-nums">R$ 59,04 mi</p>
                        <p className="text-[11px] text-gb-textSubtle">Valor que chegou a ser reservado</p>
                      </div>
                      <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                        <p className="font-mono text-[10px] uppercase text-gb-textSubtle">RESERVAS CANCELADAS</p>
                        <p className="font-mono text-[16px] font-semibold text-rose-600 mt-1 tabular-nums">- R$ 36,95 mi</p>
                        <p className="text-[11px] text-gb-textSubtle">Cancelado quando faltou verba</p>
                      </div>
                      <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                        <p className="font-mono text-[10px] uppercase text-gb-textSubtle">DINHEIRO PAGO NA CONTA</p>
                        <p className="font-mono text-[16px] font-semibold text-gb-purple mt-1 tabular-nums">R$ 23,05 mi</p>
                        <p className="text-[11px] text-gb-textSubtle">O que realmente saiu do caixa</p>
                      </div>
                    </div>

                    {/* Crisp SVG Bar Spark Chart */}
                    <div className="h-[175px] w-full bg-gb-bg/70 rounded-gbXs border border-gb-border100 p-4 flex items-end gap-2">
                      {recentMonths.map((m) => {
                        const pct = Math.max(6, Math.round((m.pagoAcumuladoReais / kpis.contratadoPrincipalReais) * 100));
                        return (
                          <div key={m.competencia} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                            <div className="w-full bg-gb-brand100/70 rounded-t relative flex items-end h-[115px]">
                              <div
                                className="w-full rounded-t bg-gradient-to-t from-gb-purple to-teal-400 transition-all duration-300 group-hover:opacity-90"
                                style={{ height: `${pct}%` }}
                                title={`${m.label}: ${formatBRL(m.pagoAcumuladoReais)} pagos até esta data`}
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

            {/* Floating Bottom-Right Plain-Language Summary Card */}
            <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-5 lg:right-5 lg:w-[395px] bg-white rounded-gbSm border border-gb-border200 shadow-gbFloat p-4">
              <div className="flex items-center justify-between pb-2.5 border-b border-gb-border100">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono text-gb-textSubtle">
                  <span className="px-2 py-0.5 rounded bg-gb-brand50 text-gb-purple font-medium">Resumo em 30 segundos</span>
                </div>
              </div>
              <div className="mt-2.5">
                <p className="text-[13px] font-semibold text-gb-navy flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gb-purple shrink-0" />
                  O que os documentos mostram de verdade:
                </p>
                <p className="text-[12px] text-gb-textMuted mt-1.5 leading-relaxed">
                  Escolheram uma oferta <strong>R$ 2,11 mi mais cara</strong> em 2023; o caixa livre fechou 2024 com só <strong>R$ 1,20 mi</strong>; e agora o Governo Federal vai precisar trocar de construtora para terminar os <strong>15% finais</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenVault('achados')}
                  className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-gb-purple hover:underline"
                >
                  <FileText className="w-3 h-3" />
                  <span>Ler as 12 respostas completas</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
