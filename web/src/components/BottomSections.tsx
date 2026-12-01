'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Copy,
  Check,
  ExternalLink,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import type { AuditBundle } from '@/types/audit';
import { BrandLogo } from './BrandLogo';

interface BottomSectionsProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function BottomSections({ data, onOpenVault }: BottomSectionsProps) {
  const [selectedTemplateIdx, setSelectedTemplateIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const { kpis } = data;
  const activeTemplate = data.templatesVerificacaoELai[selectedTemplateIdx] || data.templatesVerificacaoELai[0];

  // Estimativa conservadora: ~68% de dias úteis descontando fins de semana/feriados × 0,5h (30 min/dia no trecho)
  const horasPerdidas = Math.round(kpis.diasAtrasoDesdePrazoOriginal * 0.34);
  const diasInteirosNaFila = Math.max(1, Math.round(horasPerdidas / 24));

  function handleCopy() {
    navigator.clipboard.writeText(activeTemplate.conteudoCopiavel);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <>
      {/* PROMESSA X REALIDADE — 3 cartões lado a lado, leitura em 5 segundos */}
      <section className="w-full gb-section-testimonials text-white py-16 sm:py-20">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="mb-10">
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-brand200 mb-1">
              Promessa x Realidade
            </p>
            <h2 className="text-[30px] sm:text-[40px] font-normal leading-[1.12] tracking-[-0.02em]">
              O discurso oficial contra os documentos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {data.memoriaPublicaCitacoes.map((item) => (
              <div
                key={item.id}
                className="bg-white/[0.05] border border-white/10 rounded-gbSm p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-gb-tealSoft">
                    <span>{item.dataDeclaracao}</span>
                    <span className="text-white/60">{item.autorCargo}</span>
                  </div>

                  <p className="mt-3 text-[16px] font-medium text-white leading-snug">
                    “{item.citacaoResumo}”
                  </p>

                  <div className="mt-4 p-3 rounded-gbXs bg-black/25 border border-white/10 text-[13px] text-amber-200 leading-snug">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/60 block mb-0.5">
                      Nos documentos:
                    </span>
                    {item.confrontoFactual}
                  </div>
                </div>

                <p className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-white/55">
                  Fonte: {item.fontePublica}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO ISSO IMPACTA VOCÊ (CIDADÃO) — Tradução prática na rotina, bolso e segurança */}
      <section id="impacto-cidadao" className="w-full gb-section-mint-wash py-16 sm:py-20 border-t border-gb-border100">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="mb-10">
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-1">
              Na Vida Real
            </p>
            <h2 className="text-[30px] sm:text-[42px] font-normal leading-[1.12] tracking-[-0.022em] text-gb-navy">
              Como esse atraso impacta você
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Rotina / Tempo no trânsito */}
            <div className="relative bg-white rounded-gbSm border border-gb-border200 p-6 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="h-[4px] w-full bg-gb-purple absolute top-0 left-0" />
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-gb-purple mb-3">
                  <Clock className="w-4 h-4" />
                  <span>Na sua rotina</span>
                </div>
                <p className="text-[30px] sm:text-[34px] font-normal text-gb-navy leading-none tabular-nums">
                  +{horasPerdidas} horas na fila
                </p>
                <p className="mt-1 font-mono text-[12px] text-gb-purple font-medium">
                  Quase {diasInteirosNaFila} dias inteiros parado
                </p>
                <p className="mt-3.5 text-[14px] text-gb-textSecondary leading-snug">
                  Quem perde só 30 min por dia útil no gargalo da BR-040 desde jul/2024 já ficou {diasInteirosNaFila} dias inteiros preso no carro ou ônibus.
                </p>
              </div>
            </div>

            {/* Card 2: Bolso / Combustível + Impostos */}
            <div className="relative bg-white rounded-gbSm border border-gb-border200 p-6 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="h-[4px] w-full bg-amber-500 absolute top-0 left-0" />
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-amber-800 mb-3">
                  <Wallet className="w-4 h-4" />
                  <span>No seu bolso</span>
                </div>
                <p className="text-[30px] sm:text-[34px] font-normal text-gb-navy leading-none tabular-nums">
                  ~R$ 530 por família
                </p>
                <p className="mt-1 font-mono text-[12px] text-amber-800 font-medium">
                  + combustível extra toda semana
                </p>
                <p className="mt-3.5 text-[14px] text-gb-textSecondary leading-snug">
                  Mais gasolina gasta dando volta em retornos distantes, enquanto R$ 35 mi em impostos já foram comprometidos sem liberar a pista.
                </p>
              </div>
            </div>

            {/* Card 3: Segurança / Carro, ônibus e pedestre */}
            <div className="relative bg-white rounded-gbSm border border-gb-border200 p-6 shadow-sm overflow-hidden flex flex-col justify-between">
              <div className="h-[4px] w-full bg-rose-500 absolute top-0 left-0" />
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-rose-600 mb-3">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Na sua segurança</span>
                </div>
                <p className="text-[30px] sm:text-[34px] font-normal text-gb-navy leading-none tabular-nums">
                  1 batida a cada 3 dias
                </p>
                <p className="mt-1 font-mono text-[12px] text-rose-600 font-medium">
                  {kpis.acidentesTrechoObra2024a2026} acidentes • {kpis.mortosTrechoObra2024a2026} mortes • {kpis.feridosGravesTrechoObra2024a2026} graves
                </p>
                <p className="mt-3.5 text-[14px] text-gb-textSecondary leading-snug">
                  Travessia difícil a pé e pistas espremidas no canteiro concentraram 70,8% dos acidentes da BR-040 na cidade (PRF 2024–2026).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONCLUSÃO DA OBRA — Fechamento claro em 3 pontos antes da cobrança */}
      <section id="conclusao" className="w-full bg-white py-16 sm:py-20 border-t border-gb-border100">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="bg-gb-navy text-white rounded-gbMd p-6 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="h-[4px] w-full gb-spectrum-horizontal absolute top-0 left-0" />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-7 border-b border-white/10">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-tealSoft mb-1">
                  Resumo Final
                </p>
                <h2 className="text-[28px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.02em]">
                  Conclusão: onde a obra está parada hoje
                </h2>
              </div>
              <span className="w-fit px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 font-mono text-[12px] text-amber-200">
                +{kpis.diasAtrasoDesdePrazoOriginal} dias sem entrega
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/[0.04] border border-white/10 rounded-gbSm p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gb-brand200">
                  01 • Por que travou
                </span>
                <h3 className="mt-2 text-[18px] font-medium text-white leading-snug">
                  Começou sem projeto pronto e secou o caixa
                </h3>
                <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                  Licitada em 2023 por R$ 2,11 mi acima da concorrente, parou quando a Prefeitura fechou 2024 com só R$ 1,20 mi livre.
                </p>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-gbSm p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                  02 • Situação hoje
                </span>
                <h3 className="mt-2 text-[18px] font-medium text-white leading-snug">
                  Parada nos 85%, sem empresa e sem prazo
                </h3>
                <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                  Consumiu R$ 23,05 mi municipais e passou ao DNIT (+R$ 12 mi), mas a construtora saiu faltando ~15% (asfalto e sinalização).
                </p>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-gbSm p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gb-tealSoft">
                  03 • Sem resposta oficial
                </span>
                <h3 className="mt-2 text-[18px] font-medium text-white leading-snug">
                  Nova construtora, conta final e multa
                </h3>
                <p className="mt-2 text-[13px] text-white/75 leading-relaxed">
                  DNIT e Prefeitura ainda precisam responder quando entra nova empresa, qual será o custo final e se houve multa pelo atraso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COBRAR EM 1 CLIQUE (LAI) — Sem parágrafo longo */}
      <section id="gerador-lai" className="w-full bg-gb-lavender py-16 sm:py-20 border-t border-gb-border100">
        <div className="max-w-gb mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-2">
              Lei de Acesso à Informação
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
              Cobre respostas oficiais em 1 clique
            </h2>
            <p className="mt-3 text-[15px] text-gb-textSecondary">
              Copie o pedido pronto e protocole grátis no DNIT ou na Prefeitura.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://falabr.cgu.gov.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Abrir Fala.BR (DNIT)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://acessoainformacao.valparaisodegoias.go.gov.br/cidadao/ouvidoria/esic"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                Ouvidoria da Prefeitura
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-gbMd border border-gb-border200 shadow-gbCard p-5 sm:p-6">
              <select
                id="lai-switcher"
                aria-label="Escolher modelo de pedido"
                value={selectedTemplateIdx}
                onChange={(e) => setSelectedTemplateIdx(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-gbXs border border-gb-border200 bg-gb-bg text-[14px] font-medium text-gb-navy focus:outline-none focus:border-gb-purple"
              >
                {data.templatesVerificacaoELai.map((tpl, idx) => (
                  <option key={tpl.codigo} value={idx}>
                    {tpl.rotuloSelect}
                  </option>
                ))}
              </select>

              <div className="mt-3 relative bg-[#1e1e1e] text-[#f1f1f4] rounded-gbSm p-4 font-mono text-[12px] leading-relaxed overflow-x-auto max-h-[220px] overflow-y-auto">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="sticky top-0 float-right ml-3 mb-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/15 hover:bg-white/25 text-white text-[11px] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
                <pre className="whitespace-pre-wrap break-words pr-2">{activeTemplate.conteudoCopiavel}</pre>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 text-[12px]">
                <span className="text-gb-textMuted truncate">{activeTemplate.orgaoDestino}</span>
                <a
                  href={activeTemplate.urlCanal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-gb-purple hover:underline shrink-0"
                >
                  <span>Canal de envio</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ ENXUTO */}
      <footer className="w-full bg-gb-navy text-white py-12 border-t border-white/10">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between gap-8 pb-8 border-b border-white/10">
            <div className="max-w-[320px]">
              <BrandLogo variant="light" />
              <p className="mt-3 text-[13px] text-[#d2d2db]/80 leading-snug">
                Auditoria cidadã independente da obra do Viaduto da BR-040 em Valparaíso de Goiás. Sem vínculo partidário.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13px]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-2.5">Seções</p>
                <ul className="space-y-2 text-[#d2d2db]">
                  <li><a href="#linha-do-tempo" className="hover:text-gb-brand300">Linha do Tempo</a></li>
                  <li><a href="#achados-carrossel" className="hover:text-gb-brand300">12 Dúvidas</a></li>
                  <li><a href="#impacto-cidadao" className="hover:text-gb-brand300">Impacto em Você</a></li>
                  <li><a href="#conclusao" className="hover:text-gb-brand300">Conclusão</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-2.5">Provas</p>
                <ul className="space-y-2 text-[#d2d2db]">
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">43 PDFs Oficiais</button></li>
                  <li><button type="button" onClick={() => onOpenVault('despesas')} className="hover:text-gb-brand300">96 Pagamentos</button></li>
                  <li><a href="/data/pagamentos_empenhos_cmt.csv" download className="hover:text-gb-brand300">Planilha (.csv)</a></li>
                  <li><a href="/data/audit_bundle.json" download className="hover:text-gb-brand300">Base JSON</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-2.5">Cobrar</p>
                <ul className="space-y-2 text-[#d2d2db]">
                  <li><a href="https://falabr.cgu.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-gb-brand300">Fala.BR (DNIT) ↗</a></li>
                  <li><a href="https://acessoainformacao.valparaisodegoias.go.gov.br/cidadao/ouvidoria/esic" target="_blank" rel="noopener noreferrer" className="hover:text-gb-brand300">e-SIC Valparaíso ↗</a></li>
                  <li><a href="https://pncp.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-gb-brand300">PNCP ↗</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-white/55">
            <span>© 2026 Pronto Quando? • Valparaíso de Goiás/GO</span>
            <span>Lei de Acesso à Informação (12.527/2011) • LGPD respeitada</span>
          </div>
        </div>
      </footer>
    </>
  );
}
