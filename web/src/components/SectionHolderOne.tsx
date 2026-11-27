'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Wallet,
  Scale,
  BarChart3,
  CheckCircle2,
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
  'PORTAL DA TRANSPARÊNCIA DE VALPARAÍSO',
  'DNIT • GOVERNO FEDERAL',
  'TESOURO NACIONAL',
  'PORTAL NACIONAL DE CONTRATOS',
  'PAINEL DO NOVO PAC',
  'RECEITA FEDERAL',
  'POLÍCIA RODOVIÁRIA FEDERAL',
  'TRIBUNAL DE CONTAS DOS MUNICÍPIOS',
  'TRIBUNAL DE CONTAS DA UNIÃO',
  'CONTROLADORIA-GERAL DA UNIÃO',
  'DIÁRIO OFICIAL DA UNIÃO',
  'LEI DE ACESSO À INFORMAÇÃO',
];

export function SectionHolderOne({ data, onOpenVault, onSelectFinding }: SectionHolderOneProps) {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [tourStep, setTourStep] = useState(0);

  const visibleFindings = data.achados;
  const maxIdx = Math.max(0, visibleFindings.length - 3);

  const tourActs = [
    {
      act: 'Parte 1 • O Começo (2023)',
      title: 'Começou sem projeto pronto e escolhendo uma proposta R$ 2,11 milhões mais cara',
      detail:
        'Em abril de 2023, a Prefeitura abriu a licitação sem ter o projeto detalhado pronto (pagando à construtora para fazê-lo) e copiou por engano uma lei de orçamento vencida de 2021. Na disputa, outro grupo cobrou R$ 31,88 milhões, mas a CMT Engenharia levou o contrato por R$ 33,99 milhões porque a nota técnica valia 70% dos pontos.',
      metric: 'Promessa assinada no contrato: entregar tudo pronto em 17/07/2024',
    },
    {
      act: 'Parte 2 • A Parada (2024 a Maio/2025)',
      title: 'O prazo de 1 ano estourou, o caixa livre secou no fim da eleição e a obra parou',
      detail:
        'Julho de 2024 passou sem viaduto entregue. No último dia do mandato municipal (31/12/2024), a Prefeitura informou ao Tesouro Nacional que só tinha R$ 1,20 milhão livre em caixa para a cidade inteira. Sem dinheiro local para manter o ritmo, o canteiro parou em abril de 2025.',
      metric: 'R$ 36,95 milhões em reservas de dinheiro da obra foram cancelados pelo caminho',
    },
    {
      act: 'Parte 3 • DNIT e Troca de Empresa (Out/2025 a Hoje)',
      title: 'Governo Federal assumiu, Prefeitura fez gasto extra na passarela e a empresa vai sair',
      detail:
        'Em outubro de 2025, a obra passou para o DNIT com previsão de mais R$ 12 milhões federais. Em dezembro, a Prefeitura ainda contratou sem licitação a mesma empresa por R$ 116 mil para mexer na passarela. Agora, em novembro de 2026, com cerca de 85% prontos mas sem o asfalto final, o DNIT decidiu encerrar o contrato para chamar outra construtora.',
      metric: `+${data.kpis.diasAtrasoDesdePrazoOriginal} dias de atraso e ainda sem data oficial de inauguração`,
    },
  ];

  return (
    <div className="relative w-full bg-gb-bg">
      <div className="max-w-gb mx-auto relative gb-grid-guides">
        <div
          aria-hidden="true"
          className="hidden sm:block w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0 z-20"
        />

        {/* ===================================================================
            SECTION 3: Official Data Sources Marquee
           =================================================================== */}
        <section className="py-16 sm:py-20 px-4 sm:px-10 border-b border-gb-border100">
          <h2 className="text-center text-[14px] sm:text-[15px] font-medium text-gb-textSubtle">
            Nenhuma opinião sem prova: informações conferidas direto em 12 órgãos oficiais
          </h2>

          <div className="mt-8 overflow-hidden gb-mask-x">
            <div className="flex w-max animate-gb-marquee-x gap-12 items-center py-2">
              {[...OFFICIAL_SOURCES_MARQUEE, ...OFFICIAL_SOURCES_MARQUEE].map((src, i) => (
                <span
                  key={`${src}-${i}`}
                  className="font-mono text-[13px] sm:text-[14px] font-semibold tracking-[0.06em] text-gb-navy/80 whitespace-nowrap select-none"
                >
                  {src}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 4: Platform Statement & 5-Minute Guided Case Split
           =================================================================== */}
        <section id="linha-do-tempo" className="py-20 sm:py-28 px-4 sm:px-10 border-b border-gb-border100">
          <div className="max-w-[800px]">
            <h2 className="text-[38px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
              Feito para quem enfrenta a fila todo dia entender para onde foi o dinheiro
            </h2>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="lg:col-span-5">
              <h3 className="text-[32px] sm:text-[42px] font-normal leading-[1.15] tracking-[-0.02em] text-gb-navy">
                Toda a história em 5 minutos
              </h3>
              <ul className="mt-6 space-y-3.5 text-[16px] leading-[1.6] text-gb-textSecondary">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gb-purple mt-2.5 shrink-0" />
                  <span>Descubra por que começaram a cavar sem ter o projeto final pronto</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gb-purple mt-2.5 shrink-0" />
                  <span>Veja quanto a Prefeitura realmente pagou antes de pedir socorro a Brasília</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-gb-purple mt-2.5 shrink-0" />
                  <span>Entenda por que o contrato acabou antes de asfaltarem e liberarem a pista</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setTourStep((prev) => (prev + 1) % tourActs.length)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
                >
                  <span>Próxima Parte ({tourStep + 1}/3)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenVault('documentos')}
                  className="px-5 py-3 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
                >
                  Abrir os 43 Arquivos
                </button>
              </div>
            </div>

            {/* Right Column: Interactive 3-Part Story Card + Clickable Timeline */}
            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-a rounded-gbSm p-5 sm:p-8 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-4 border border-white/25 rounded-gbXs" />
                <div className="relative z-10 bg-white rounded-gbSm shadow-gbCard p-6 sm:p-7 border border-gb-border100">
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-gb-border100">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-full bg-gb-purple/10 text-gb-purple flex items-center justify-center">
                        <Play className="w-4 h-4 fill-current" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-gb-purple">
                          {tourActs[tourStep].act}
                        </p>
                        <p className="text-[13px] font-medium text-gb-navy">Resumo Explicado Sem Complicação</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      {tourActs.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setTourStep(idx)}
                          className={`h-2 rounded-full transition-all ${
                            tourStep === idx ? 'w-7 bg-gb-purple' : 'w-2 bg-gb-border200'
                          }`}
                          aria-label={`Ir para parte ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  <h4 className="mt-5 text-[20px] sm:text-[22px] font-medium text-gb-navy leading-snug">
                    {tourActs[tourStep].title}
                  </h4>
                  <p className="mt-3 text-[14px] leading-[1.65] text-gb-textSecondary">
                    {tourActs[tourStep].detail}
                  </p>

                  <div className="mt-5 p-3.5 rounded-gbXs bg-gb-brand25 border border-gb-brand100 flex items-center justify-between gap-3">
                    <span className="font-mono text-[12px] font-medium text-gb-navy">
                      {tourActs[tourStep].metric}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenVault('achados')}
                      className="font-mono text-[12px] text-gb-purple hover:underline shrink-0"
                    >
                      Ver prova →
                    </button>
                  </div>

                  {/* Interactive 9-Milestone Strip */}
                  <div className="mt-6 pt-5 border-t border-gb-border100">
                    <p className="font-mono text-[11px] uppercase text-gb-textSubtle mb-3">
                      Passo a passo desde 2023 (clique em qualquer data para ver o documento):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 max-h-[175px] overflow-y-auto pr-1">
                      {data.linhaDoTempo.map((ev) => (
                        <button
                          key={ev.id}
                          type="button"
                          onClick={() => onOpenVault('documentos')}
                          className="text-left p-2.5 rounded-md border border-gb-border100 hover:border-gb-purple bg-gb-bg/60 hover:bg-white transition-colors"
                        >
                          <span className="font-mono text-[10px] text-gb-purple block">{ev.data}</span>
                          <span className="text-[12px] font-medium text-gb-navy line-clamp-2 mt-0.5">
                            {ev.titulo}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5A: Split 1 — Teve Planejamento e Dinheiro em Caixa?
           =================================================================== */}
        <section id="pilar-orcamento" className="py-20 sm:py-24 px-4 sm:px-10 border-b border-gb-border100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[13px] text-gb-navy mb-4">
                <Wallet className="w-4 h-4 text-gb-purple" />
                <span>Planejamento do Dinheiro</span>
              </div>
              <h3 className="text-[36px] sm:text-[46px] lg:text-[50px] font-normal leading-[1.15] tracking-[-0.022em] text-gb-navy">
                Faltou planejamento no começo e faltou dinheiro na troca de prefeito
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-gb-textSecondary">
                Quando a Prefeitura lançou a obra de R$ 34,3 milhões em 2023, colocou no edital uma lei de orçamento de 2021 que já estava vencida. E ao fechar o ano eleitoral de 2024, só deixou{' '}
                <strong className="font-medium text-gb-navy">R$ 1,20 milhão</strong> livre em caixa para a cidade inteira — valor insuficiente para continuar pagando a construtora em 2025.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('despesas')}
                className="mt-7 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Ver Todos os Pagamentos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-a rounded-gbSm p-5 sm:p-8 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-5 border border-white/20" />
                <div className="relative z-10 bg-white rounded-gbSm shadow-gbCard p-5 sm:p-6 border border-gb-border100">
                  <div className="flex items-center justify-between pb-3 border-b border-gb-border100">
                    <div>
                      <p className="text-[15px] font-semibold text-gb-navy">
                        Quanto dinheiro livre sobrava no caixa da Prefeitura
                      </p>
                      <p className="text-[12px] text-gb-textSubtle">
                        Dados oficiais enviados pela Prefeitura ao Tesouro Nacional (2024 a 2026)
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded bg-rose-50 text-rose-700 font-mono text-[11px] font-medium">
                      Fim de mandato
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                    <div className="p-2.5 rounded bg-gb-bg border border-gb-border100">
                      <p className="font-mono text-[10px] text-gb-textSubtle">PAGO À EMPRESA</p>
                      <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-gb-navy mt-0.5 tabular-nums">
                        {formatBRL(data.kpis.pagoMunicipalLiquidoReais)}
                      </p>
                    </div>
                    <div className="p-2.5 rounded bg-gb-bg border border-gb-border100">
                      <p className="font-mono text-[10px] text-gb-textSubtle">SOBRA LIVRE EM DEZ/24</p>
                      <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-rose-600 mt-0.5 tabular-nums">
                        R$ 1.200.839,43
                      </p>
                    </div>
                    <div className="p-2.5 rounded bg-gb-bg border border-gb-border100">
                      <p className="font-mono text-[10px] text-gb-textSubtle">RESERVAS CANCELADAS</p>
                      <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-amber-700 mt-0.5 tabular-nums">
                        R$ 36,95 mi
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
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
                          <span className="col-span-4 text-right tabular-nums text-gb-navy">
                            {formatBRL(s.caixaLiquidoLivreReais)}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <p className="mt-4 pt-3 border-t border-gb-border100 text-[11px] text-gb-textSubtle">
                    O contrato misturou três fontes: dinheiro próprio da Prefeitura, repasses/emendas parlamentares e empréstimos bancários.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5B: Split 2 — As Regras Foram Seguidas? (Dark Card)
           =================================================================== */}
        <section id="pilar-rito" className="py-20 sm:py-24 px-4 sm:px-10 border-b border-gb-border100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[13px] text-gb-navy mb-4">
                <Scale className="w-4 h-4 text-gb-purple" />
                <span>Contratos, Prazos &amp; Regras</span>
              </div>
              <h3 className="text-[36px] sm:text-[46px] lg:text-[50px] font-normal leading-[1.15] tracking-[-0.022em] text-gb-navy">
                O que está escrito nos contratos que quase ninguém lê
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-gb-textSecondary">
                Lemos página por página os 43 documentos oficiais: encontramos desde outra construtora que cobrava R$ 2,11 milhões a menos, até uma prorrogação com datas diferentes no papel e no site, e um gasto extra sem licitação usando verba de &ldquo;Parques e Praças&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="mt-7 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Ver Contratos Originais</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-b rounded-gbSm p-5 sm:p-8 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-5 border border-white/30" />
                <div className="relative z-10 bg-[#141729] text-white rounded-gbSm shadow-2xl border border-white/10 overflow-hidden font-mono text-[12px]">
                  <div className="px-4 py-3 bg-[#1c2038] border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[11px] text-white/60">Raio-X dos Documentos Assinados</span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="p-3 rounded bg-white/5 border border-white/10 text-white/90 font-sans text-[13px]">
                      Conferência direta entre o que a Prefeitura divulgou e o que está assinado nos PDFs:
                    </div>

                    <div className="text-emerald-300 text-[11px] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>43 documentos oficiais abertos e conferidos página por página ›</span>
                    </div>

                    <div className="divide-y divide-white/10 border border-white/10 rounded-md overflow-hidden font-sans text-[12px]">
                      {[
                        ['Projeto inicial', 'Não tinha projeto pronto: pagaram R$ 893 mil p/ a empresa desenhar'],
                        ['Escolha da empresa', 'Outra cobrou R$ 31,88M, mas a CMT venceu por R$ 33,99M (nota técnica)'],
                        ['1ª Prorrogação', 'Venceu em 17/07/2024, mas só apareceu publicada 42 dias depois'],
                        ['2ª Prorrogação', 'No PDF assinado vence em 31/10/2025; no site está 29/01/2026'],
                        ['Passarela extra', 'Mais R$ 116 mil sem licitação tirados de "Parques e Praças"'],
                        ['Fiscal da passarela', 'No lugar do nome do fiscal, digitaram apenas um ponto (".")'],
                      ].map(([k, v]) => (
                        <div key={k} className="grid grid-cols-12 px-3.5 py-2.5 bg-white/[0.02] gap-2">
                          <span className="col-span-4 font-mono text-[11px] text-white/60">{k}</span>
                          <span className="col-span-8 text-white/95">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 5C: Split 3 — O Que Foi Feito x O Que Falta
           =================================================================== */}
        <section id="pilar-engenharia" className="py-20 sm:py-24 px-4 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <div className="inline-flex items-center gap-2 font-mono text-[13px] text-gb-navy mb-4">
                <BarChart3 className="w-4 h-4 text-gb-purple" />
                <span>Andamento da Construção</span>
              </div>
              <h3 className="text-[36px] sm:text-[46px] lg:text-[50px] font-normal leading-[1.15] tracking-[-0.022em] text-gb-navy">
                Por que levantaram o concreto e travaram na hora do asfalto?
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-gb-textSecondary">
                Olhando a planilha da própria construtora, fica fácil entender: quase 75% de todo o dinheiro do contrato estava nas vigas de concreto e nos muros das rampas. Quando chegou a vez do asfalto, meio-fio, placas e acabamentos — que valem menos na tabela, mas são o que libera o trânsito — o ritmo esfriou até o contrato acabar.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('achados')}
                className="mt-7 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Ver Divisão da Obra</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="gb-feature-mesh-c rounded-gbSm p-5 sm:p-8 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-5 border border-white/20" />
                <div className="relative z-10 bg-white rounded-gbSm shadow-gbCard p-5 sm:p-6 border border-gb-border100">
                  <div className="flex justify-end mb-4">
                    <span className="inline-block px-4 py-2 rounded-2xl rounded-tr-xs bg-gb-purple text-white text-[12px] sm:text-[13px] font-medium shadow-sm">
                      Para onde vai cada parte dos R$ 33,99 milhões do contrato?
                    </span>
                  </div>

                  <p className="font-mono text-[11px] uppercase text-gb-textSubtle mb-3">
                    Divisão oficial do preço por etapa da construção:
                  </p>

                  <div className="space-y-2.5">
                    {[
                      { label: 'Vigas, pilares e fundações do viaduto', val: 'R$ 16,66 mi', pct: 49.0, color: 'bg-gb-purple' },
                      { label: 'Muros de placas e aterro das rampas', val: 'R$ 8,66 mi', pct: 25.48, color: 'bg-indigo-500' },
                      { label: 'Asfalto das pistas e meio-fio (inacabado)', val: 'R$ 4,86 mi', pct: 14.29, color: 'bg-amber-500' },
                      { label: 'Montagem do canteiro e administração', val: 'R$ 1,92 mi', pct: 5.65, color: 'bg-teal-600' },
                      { label: 'Desenho dos projetos pela construtora', val: 'R$ 0,89 mi', pct: 2.63, color: 'bg-sky-500' },
                      { label: 'Placas, pintura de faixas e acabamentos', val: 'R$ 1,00 mi', pct: 2.95, color: 'bg-rose-500' },
                    ].map((it) => (
                      <div key={it.label}>
                        <div className="flex justify-between text-[12px] mb-1">
                          <span className="font-medium text-gb-navy">{it.label}</span>
                          <span className="font-mono text-gb-textSecondary tabular-nums">
                            {it.val} ({it.pct.toFixed(1).replace('.', ',')}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gb-border100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full ${it.color}`} style={{ width: `${Math.max(5, it.pct * 1.8)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3.5 rounded-gbXs bg-gb-bg border border-gb-border100 text-[12px] text-gb-textSecondary leading-relaxed">
                    <strong className="text-gb-navy">Resumo simples:</strong> As etapas mais caras do contrato (<strong>82,7%</strong> do valor) vieram antes. Os <strong>17,3%</strong> finais de asfalto e sinalização ficaram para a próxima construtora que o DNIT precisará contratar.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 6: 12 Questions Carousel
           =================================================================== */}
        <section id="achados-carrossel" className="gb-section-lavender-fade py-24 sm:py-32 px-4 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-[680px]">
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-2">
                Perguntas da População • Respostas com Provas
              </p>
              <h2 className="text-[36px] sm:text-[50px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                12 dúvidas que todo morador tem sobre essa obra
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCarouselIdx((p) => Math.max(0, p - 1))}
                disabled={carouselIdx === 0}
                className="w-10 h-10 rounded-full border border-gb-border300 bg-white flex items-center justify-center text-gb-navy disabled:opacity-35 hover:border-gb-navy transition-colors"
                aria-label="Pergunta anterior"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIdx((p) => Math.min(maxIdx, p + 1))}
                disabled={carouselIdx >= maxIdx}
                className="w-10 h-10 rounded-full border border-gb-border300 bg-white flex items-center justify-center text-gb-navy disabled:opacity-35 hover:border-gb-navy transition-colors"
                aria-label="Próxima pergunta"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenVault('achados')}
                className="ml-2 px-4 py-2.5 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                Ver Todas as 12 →
              </button>
            </div>
          </div>

          {/* 3-Up Dark Navy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleFindings.slice(carouselIdx, carouselIdx + 3).map((ach) => (
              <article
                key={ach.codigo}
                onClick={() => onSelectFinding(ach)}
                className="group relative bg-gb-navyCase text-white rounded-gbSm p-7 flex flex-col justify-between min-h-[390px] cursor-pointer overflow-hidden border border-white/10 hover:-translate-y-1 transition-all duration-300 shadow-lg"
              >
                <div className="h-[4px] w-full gb-spectrum-horizontal absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-gb-brand200">
                      {ach.eixoNome}
                    </span>
                    <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white/10 text-white/85">
                      #{ach.ordem} de 12
                    </span>
                  </div>

                  <h3 className="text-[18px] font-medium leading-snug text-white">
                    {ach.pergunta}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/75">
                    {ach.respostaCurta}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-white/15">
                  <p className="text-[34px] sm:text-[40px] font-normal leading-none tracking-[-0.02em] text-white tabular-nums">
                    {ach.metricaDestaque}
                  </p>
                  <p className="mt-2 font-mono text-[12px] text-white/65">
                    {ach.metricaLegenda}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 font-mono text-[13px] text-gb-brand200 group-hover:text-white transition-colors">
                    <span>Ler explicação e ver documento</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
