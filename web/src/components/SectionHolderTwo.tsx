'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Database,
  FileSpreadsheet,
  Landmark,
  ShieldCheck,
  Scale,
  AlertTriangle,
  Activity,
  FileCode2,
  Building2,
  MapPin,
  FileCheck,
  Radio,
} from 'lucide-react';
import type { AuditBundle } from '@/types/audit';

interface SectionHolderTwoProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

const CONNECTOR_TILES_COL1 = [
  { name: 'Portal da Prefeitura', sub: 'Pagamentos mês a mês', color: 'group-hover:text-gb-purple', Icon: Database },
  { name: 'Tesouro Nacional', sub: 'Dinheiro livre no caixa', color: 'group-hover:text-emerald-600', Icon: Landmark },
  { name: 'Portal Nacional', sub: 'Contratos publicados', color: 'group-hover:text-sky-600', Icon: FileCheck },
  { name: 'Tabela do DNIT', sub: 'Preços de obras e asfalto', color: 'group-hover:text-amber-600', Icon: FileSpreadsheet },
];

const CONNECTOR_TILES_COL2 = [
  { name: '43 PDFs Salvos', sub: 'Editais e contratos', color: 'group-hover:text-indigo-600', Icon: ShieldCheck },
  { name: 'Polícia Rodoviária', sub: 'Acidentes na BR-040', color: 'group-hover:text-rose-600', Icon: MapPin },
  { name: 'Painel Novo PAC', sub: 'Verba federal da obra', color: 'group-hover:text-teal-600', Icon: Building2 },
  { name: 'Leis de Orçamento', sub: 'De onde saiu a verba', color: 'group-hover:text-gb-purple', Icon: Scale },
];

const CONNECTOR_TILES_COL3 = [
  { name: 'Receita Federal', sub: 'Dados da construtora', color: 'group-hover:text-blue-600', Icon: Activity },
  { name: 'Acesso à Informação', sub: 'Pedidos de documentos', color: 'group-hover:text-emerald-600', Icon: Radio },
  { name: 'Cadastro de Punições', sub: 'Multas em outros órgãos', color: 'group-hover:text-amber-600', Icon: AlertTriangle },
  { name: 'Planilhas Abertas', sub: 'Qualquer um confere', color: 'group-hover:text-gb-purple', Icon: FileCode2 },
];

const AUDIENCE_TABS = [
  {
    id: 'why',
    prefix: null,
    label: 'Por que este site existe',
    cards: [
      {
        title: 'Mostra a diferença entre propaganda e dinheiro pago',
        sub: 'Anunciaram R$ 24 milhões, mas nos recibos saíram R$ 23,05 milhões',
        variant: 'gb-role-purple',
        shape: 'bars',
      },
      {
        title: 'Guarda cópia dos contratos para nada sumir da internet',
        sub: 'Todos os 43 arquivos oficiais salvos com código de autenticidade',
        variant: 'gb-role-teal',
        shape: 'ring',
      },
      {
        title: 'Junta a parte da Prefeitura com a parte do Governo Federal',
        sub: 'Acompanha desde a licitação de 2023 até a troca de empresa no DNIT',
        variant: 'gb-role-blue',
        shape: 'nodes',
      },
      {
        title: 'Explica tudo em português claro e sem acusação vazia',
        sub: 'Cada frase aponta o documento público onde você mesmo pode conferir',
        variant: 'gb-role-purple',
        shape: 'shield',
      },
    ],
  },
  {
    id: 'citizens',
    prefix: 'Para',
    label: 'Moradores e Motoristas',
    cards: [
      {
        title: 'Saiba por que você continua preso no trânsito todo dia',
        sub: 'Já são mais de 863 dias além da entrega prometida para julho de 2024',
        variant: 'gb-role-teal',
        shape: 'ring',
      },
      {
        title: 'Veja quantos acidentes ocorreram no trecho da obra',
        sub: '311 acidentes, 5 mortes e 44 feridos graves nos 5 km ao redor',
        variant: 'gb-role-blue',
        shape: 'bars',
      },
      {
        title: 'Entenda como seu imposto e empréstimos pagam essa conta',
        sub: 'Mistura de caixa da Prefeitura, emendas e dinheiro federal',
        variant: 'gb-role-purple',
        shape: 'nodes',
      },
      {
        title: 'Cobre a Prefeitura e o DNIT sem precisar de advogado',
        sub: 'Copie nossos textos prontos e envie de graça pela internet',
        variant: 'gb-role-teal',
        shape: 'shield',
      },
    ],
  },
  {
    id: 'press',
    prefix: 'Para',
    label: 'Jornalistas e Comunicadores',
    cards: [
      {
        title: 'Baixe todos os pagamentos prontos para abrir no Excel',
        sub: '96 lançamentos organizados por data, valor e número da medição',
        variant: 'gb-role-blue',
        shape: 'bars',
      },
      {
        title: 'Veja as atas em que a oferta mais barata perdeu a disputa',
        sub: 'Como a proposta de R$ 31,88 milhões perdeu para a de R$ 33,99 milhões',
        variant: 'gb-role-purple',
        shape: 'ring',
      },
      {
        title: 'Compare o que está assinado no papel com o que está no site',
        sub: 'Na 2ª prorrogação o PDF diz outubro/2025, mas o site diz janeiro/2026',
        variant: 'gb-role-teal',
        shape: 'nodes',
      },
      {
        title: 'Use links diretos para os documentos originais nas matérias',
        sub: 'Fontes públicas do Tesouro Nacional, PRF, PNCP e Prefeitura',
        variant: 'gb-role-blue',
        shape: 'shield',
      },
    ],
  },
  {
    id: 'oversight',
    prefix: 'Para',
    label: 'Vereadores, MP e Fiscalização',
    cards: [
      {
        title: 'Confira o saldo deixado na virada de mandato em 2024',
        sub: 'Apenas R$ 1,20 milhão livre em caixa e R$ 36,95 mi em reservas canceladas',
        variant: 'gb-role-purple',
        shape: 'shield',
      },
      {
        title: 'Analise as falhas formais no gasto extra da passarela',
        sub: 'Verba de Parques e Praças, fiscal "." e 9 meses de atraso na divulgação',
        variant: 'gb-role-blue',
        shape: 'bars',
      },
      {
        title: 'Verifique a cláusula que proibia encarecer a obra',
        sub: 'Contrato era de preço fechado, mas já soma verba local, PAC e nova empresa',
        variant: 'gb-role-teal',
        shape: 'ring',
      },
      {
        title: 'Fiscalize se houve multa na saída da construtora em 2026',
        sub: 'Contrato previa multa de 2% por atraso e seguro da obra',
        variant: 'gb-role-purple',
        shape: 'nodes',
      },
    ],
  },
];

export function SectionHolderTwo({ data, onOpenVault }: SectionHolderTwoProps) {
  const [activeTabId, setActiveTabId] = useState('why');
  const currentTab = AUDIENCE_TABS.find((t) => t.id === activeTabId) || AUDIENCE_TABS[0];

  return (
    <div className="relative w-full bg-gb-bg">
      <div className="max-w-gb mx-auto relative gb-grid-guides">
        <div
          aria-hidden="true"
          className="hidden sm:block w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0 z-20"
        />

        {/* ===================================================================
            SECTION 9: Data Connectors Split + 3-Col Vertical Marquee Grid
           =================================================================== */}
        <section className="py-20 sm:py-28 px-4 sm:px-10 border-b border-gb-border100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <h2 className="text-[38px] sm:text-[50px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                Juntamos o quebra-cabeça que ficava espalhado em vários sites
              </h2>
              <p className="mt-5 text-[16px] leading-[1.65] text-gb-textSecondary">
                Para um cidadão descobrir tudo isso sozinho, seria preciso procurar em dezenas de páginas difíceis da Prefeitura, do Tesouro Nacional, do DNIT e da Polícia Rodoviária. Reunimos e traduzimos tudo em um só lugar.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="mt-8 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                <span>Ver Lista de Documentos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 h-[430px] overflow-hidden gb-mask-y grid grid-cols-3 gap-3.5 sm:gap-4">
              <div className="space-y-3.5 animate-gb-marquee-y-up">
                {[...CONNECTOR_TILES_COL1, ...CONNECTOR_TILES_COL1].map((t, idx) => (
                  <div
                    key={`c1-${idx}`}
                    className="group bg-white rounded-gbSm border border-gb-border100 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center justify-center min-h-[132px]"
                  >
                    <t.Icon className={`w-7 h-7 text-gb-textLight transition-colors duration-300 ${t.color}`} />
                    <p className="mt-2.5 text-[13px] font-medium text-gb-navy">{t.name}</p>
                    <p className="font-mono text-[10px] text-gb-textSubtle mt-0.5">{t.sub}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3.5 animate-gb-marquee-y-down">
                {[...CONNECTOR_TILES_COL2, ...CONNECTOR_TILES_COL2].map((t, idx) => (
                  <div
                    key={`c2-${idx}`}
                    className="group bg-white rounded-gbSm border border-gb-border100 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center justify-center min-h-[132px]"
                  >
                    <t.Icon className={`w-7 h-7 text-gb-textLight transition-colors duration-300 ${t.color}`} />
                    <p className="mt-2.5 text-[13px] font-medium text-gb-navy">{t.name}</p>
                    <p className="font-mono text-[10px] text-gb-textSubtle mt-0.5">{t.sub}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3.5 animate-gb-marquee-y-up">
                {[...CONNECTOR_TILES_COL3, ...CONNECTOR_TILES_COL3].map((t, idx) => (
                  <div
                    key={`c3-${idx}`}
                    className="group bg-white rounded-gbSm border border-gb-border100 p-4 sm:p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center justify-center min-h-[132px]"
                  >
                    <t.Icon className={`w-7 h-7 text-gb-textLight transition-colors duration-300 ${t.color}`} />
                    <p className="mt-2.5 text-[13px] font-medium text-gb-navy">{t.name}</p>
                    <p className="font-mono text-[10px] text-gb-textSubtle mt-0.5">{t.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 10: Interactive Vertical Tablist + Tall Gradient Cards
           =================================================================== */}
        <section className="py-20 sm:py-28 px-4 sm:px-10 border-b border-gb-border100">
          <h2 className="text-[38px] sm:text-[52px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy max-w-[720px]">
            Como este portal ajuda cada pessoa da cidade
          </h2>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-3 border-t border-gb-border200">
              {AUDIENCE_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative w-full text-left px-5 py-5 border-b border-gb-border200 transition-all flex items-center justify-between ${
                      isActive ? 'bg-white shadow-sm text-gb-navy font-medium' : 'text-gb-textSecondary hover:text-gb-navy'
                    }`}
                  >
                    {isActive && <span className="w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0" />}
                    <span className="text-[15px] leading-snug">
                      {tab.prefix && (
                        <sup className="font-mono text-[10px] text-gb-textSubtle mr-1.5 uppercase">{tab.prefix}</sup>
                      )}
                      {tab.label}
                    </span>
                    {isActive && <ArrowRight className="w-4 h-4 text-gb-navy shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {currentTab.cards.map((card, i) => (
                <div
                  key={`${activeTabId}-${i}`}
                  onClick={() => onOpenVault('achados')}
                  className={`${card.variant} text-white rounded-gbXs p-6 h-[365px] relative overflow-hidden flex flex-col justify-between cursor-pointer group hover:-translate-y-1 transition-transform duration-300 shadow-md`}
                >
                  <div className="pointer-events-none absolute left-4 top-14 bottom-4 border-l border-white/15" />
                  <div className="pointer-events-none absolute left-3 right-4 bottom-5 border-b border-white/15" />

                  <div className="relative z-10">
                    <h3 className="text-[18px] font-normal leading-snug text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[12px] leading-relaxed text-white/75">
                      {card.sub}
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 flex items-end justify-start pl-3 pb-2">
                    {card.shape === 'bars' && (
                      <div className="flex items-end gap-2 h-24">
                        <span className="w-4 h-12 rounded-t bg-white/30 backdrop-blur-sm" />
                        <span className="w-4 h-20 rounded-t bg-white/55 backdrop-blur-sm shadow-[0_0_24px_rgba(255,255,255,0.35)]" />
                        <span className="w-4 h-16 rounded-t bg-white/40 backdrop-blur-sm" />
                        <span className="w-4 h-10 rounded-t bg-white/75 backdrop-blur-sm" />
                      </div>
                    )}
                    {card.shape === 'ring' && (
                      <div className="w-24 h-24 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.25)]">
                        <div className="w-12 h-12 rounded-full border-[5px] border-white/80 border-t-transparent" />
                      </div>
                    )}
                    {card.shape === 'nodes' && (
                      <div className="w-24 h-24 relative flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/15 border border-white/30 flex items-center justify-center">
                          <div className="w-6 h-6 rounded-full bg-white/85 shadow-[0_0_20px_rgba(255,255,255,0.7)]" />
                        </div>
                      </div>
                    )}
                    {card.shape === 'shield' && (
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-white/10 to-white/35 border border-white/25 flex items-center justify-center shadow-[0_0_25px_rgba(255,255,255,0.22)]">
                        <ShieldCheck className="w-10 h-10 text-white/90" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 11: Dual-Curve Divergence Chart
           =================================================================== */}
        <section className="py-20 sm:py-28 px-4 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 lg:pl-4">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-gb-purple mb-3">
                Tempo de Espera x Custo Total
              </p>
              <h3 className="text-[36px] sm:text-[46px] font-normal leading-[1.15] tracking-[-0.022em] text-gb-navy">
                Mais que o triplo do tempo prometido — e a conta continua subindo
              </h3>
              <p className="mt-5 text-[16px] leading-[1.65] text-gb-textSecondary">
                Em 2023 prometeram entregar o viaduto em 12 meses por um valor fechado de R$ 33,99 milhões. Passados mais de três anos, somam-se R$ 23,05 milhões pagos pela Prefeitura, R$ 12 milhões previstos pelo Governo Federal e mais o custo da futura construtora que precisará assumir o final da obra.
              </p>
              <button
                type="button"
                onClick={() => onOpenVault('despesas')}
                className="mt-7 inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Ver Pagamentos Mês a Mês</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="relative bg-white rounded-gbSm border border-gb-border100 p-6 sm:p-10 shadow-sm overflow-hidden">
                <div className="flex items-center justify-between text-[11px] font-mono text-gb-textSubtle mb-4">
                  <span>JUL/2023 (CONTRATO)</span>
                  <span>JUL/2024 (DATA PROMETIDA)</span>
                  <span>HOJE (TROCA DE EMPRESA)</span>
                </div>

                <svg viewBox="0 0 560 260" className="w-full h-auto overflow-visible">
                  {[70, 175, 280, 385, 490].map((x) => (
                    <line key={x} x1={x} y1={15} x2={x} y2={235} stroke="#eeeef2" strokeWidth="1.5" />
                  ))}
                  <line x1={20} y1={235} x2={540} y2={235} stroke="#d2d2db" strokeWidth="1" />

                  <path
                    d="M 30 215 C 150 205, 260 155, 500 42"
                    fill="none"
                    stroke="#6e56cf"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 30 65 C 160 80, 260 145, 500 202"
                    fill="none"
                    stroke="#179b77"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  <circle cx="500" cy="42" r="18" fill="#6e56cf" fillOpacity="0.18" />
                  <circle cx="500" cy="42" r="8" fill="#6e56cf" />

                  <circle cx="500" cy="202" r="18" fill="#179b77" fillOpacity="0.18" />
                  <circle cx="500" cy="202" r="8" fill="#179b77" />
                </svg>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gb-border100">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gb-brand50 text-gb-purple font-mono text-[12px] font-medium">
                    <span className="w-2 h-2 rounded-full bg-gb-purple" />
                    Tempo de espera subiu 3,3x (+{data.kpis.diasAtrasoDesdePrazoOriginal} dias)
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 font-mono text-[12px] font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    Ainda faltam cerca de 15% para liberar a pista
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
