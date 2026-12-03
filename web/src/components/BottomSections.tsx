'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Copy,
  Check,
  Download,
  ExternalLink,
  SearchCode,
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

  function handleCopy() {
    navigator.clipboard.writeText(activeTemplate.conteudoCopiavel);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <>
      {/* CAPÍTULO 5A: CONCLUSÃO DA OBRA */}
      <section id="conclusao" className="w-full bg-white py-12 sm:py-20 border-t border-gb-border100">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="bg-gb-navy text-white rounded-gbMd p-5 sm:p-10 shadow-xl relative overflow-hidden">
            <div className="h-[4px] w-full gb-spectrum-horizontal absolute top-0 left-0" />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 pb-5 sm:pb-7 border-b border-white/10">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-tealSoft mb-1">
                  05 • Resumo Final
                </p>
                <h2 className="text-[26px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.02em]">
                  Conclusão: onde a obra está parada hoje
                </h2>
              </div>
              <span className="w-fit px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 font-mono text-[12px] text-amber-200">
                +{kpis.diasAtrasoDesdePrazoOriginal} dias sem entrega
              </span>
            </div>

            <div className="mt-5 sm:mt-7 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="bg-white/[0.04] border border-white/10 rounded-gbSm p-4 sm:p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gb-brand200">
                  01 • Por que travou
                </span>
                <h3 className="mt-1.5 text-[17px] sm:text-[18px] font-medium text-white leading-snug">
                  Começou sem projeto pronto e secou o caixa
                </h3>
                <p className="mt-2 text-[14px] sm:text-[13px] text-white/80 leading-relaxed">
                  Licitada em 2023 por R$ 2,11 mi acima da concorrente, parou quando a Prefeitura fechou 2024 com só R$ 1,20 mi livre.
                </p>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-gbSm p-4 sm:p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                  02 • Situação hoje
                </span>
                <h3 className="mt-1.5 text-[17px] sm:text-[18px] font-medium text-white leading-snug">
                  85% concluídos; entrega total segue sem prazo
                </h3>
                <p className="mt-2 text-[14px] sm:text-[13px] text-white/80 leading-relaxed">
                  Consumiu R$ 23,05 mi municipais + R$ 12 mi do PAC. DNIT prevê liberar só a parte superior em 15/12/2026, mas passagens inferiores seguem pendentes.
                </p>
              </div>

              <div className="bg-white/[0.04] border border-white/10 rounded-gbSm p-4 sm:p-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-gb-tealSoft">
                  03 • Sem resposta oficial
                </span>
                <h3 className="mt-1.5 text-[17px] sm:text-[18px] font-medium text-white leading-snug">
                  Nova construtora, conta final e multa
                </h3>
                <p className="mt-2 text-[14px] sm:text-[13px] text-white/80 leading-relaxed">
                  DNIT e Prefeitura ainda precisam responder quando entra nova empresa, qual será o custo final e se houve multa pelo atraso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPÍTULO 5B: COBRAR E BAIXAR PROVAS (Ação Cidadã unificada) */}
      <section id="cobrar" className="w-full bg-gb-lavender py-12 sm:py-20 border-t border-gb-border100">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-purple mb-2">
                06 • Agir e Conferir
              </p>
              <h2 className="text-[28px] sm:text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
                Cobre respostas oficiais em 1 clique
              </h2>
              <p className="mt-3 text-[15px] text-gb-textSecondary">
                Copie o pedido pronto e protocole grátis no DNIT ou na Prefeitura.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3">
                <a
                  href="https://falabr.cgu.gov.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
                >
                  <span>Abrir Fala.BR (DNIT)</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="https://acessoainformacao.valparaisodegoias.go.gov.br/cidadao/ouvidoria/esic"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
                >
                  Ouvidoria da Prefeitura
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-gbMd border border-gb-border200 shadow-gbCard p-4 sm:p-6">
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

                <div className="mt-3 relative bg-[#1e1e1e] text-[#f1f1f4] rounded-gbSm p-3.5 sm:p-4 font-mono text-[12px] leading-relaxed overflow-x-auto max-h-[220px] overflow-y-auto">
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

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px]">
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

          {/* Provas e Downloads agrupados no fechamento */}
          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gb-border200 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-white rounded-gbSm border border-gb-border200 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-gb-brand50 flex items-center justify-center shrink-0">
                  <SearchCode className="w-5 h-5 text-gb-purple" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-gb-navy">
                    {kpis.totalDocumentosAuditados} PDFs Oficiais
                  </h3>
                  <p className="text-[14px] sm:text-[13px] text-gb-textSecondary">
                    Editais, contratos, aditivos e recibos sem cadastro.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="w-full sm:w-fit shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 text-[13px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Abrir PDFs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-white rounded-gbSm border border-gb-border200 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                  <Download className="w-5 h-5 text-gb-tealDeep" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-gb-navy">
                    Planilhas Abertas
                  </h3>
                  <p className="text-[14px] sm:text-[13px] text-gb-textSecondary">
                    96 lançamentos financeiros e lista SHA-256 para Excel.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <a
                  href="/data/pagamentos_empenhos_cmt.csv"
                  download
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 text-[13px] font-medium text-gb-navy border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
                >
                  <span>Gastos (.csv)</span>
                </a>
                <a
                  href="/data/documentos_sha256.csv"
                  download
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 text-[13px] font-medium text-gb-navy border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
                >
                  <span>PDFs (.csv)</span>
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
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-2.5">Capítulos</p>
                <ul className="space-y-2 text-[#d2d2db]">
                  <li><a href="#impacto" className="hover:text-gb-brand300">Impacto</a></li>
                  <li><a href="#historia" className="hover:text-gb-brand300">História</a></li>
                  <li><a href="#dinheiro" className="hover:text-gb-brand300">Dinheiro e Prazos</a></li>
                  <li><a href="#duvidas" className="hover:text-gb-brand300">12 Dúvidas</a></li>
                  <li><a href="#conclusao" className="hover:text-gb-brand300">Conclusão</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-2.5">Provas</p>
                <ul className="space-y-2 text-[#d2d2db]">
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">43 PDFs Oficiais</button></li>
                  <li><button type="button" onClick={() => onOpenVault('despesas')} className="hover:text-gb-brand300">96 Pagamentos</button></li>
                  <li><button type="button" onClick={() => onOpenVault('prf')} className="hover:text-gb-brand300">311 Acidentes</button></li>
                  <li><a href="/data/pagamentos_empenhos_cmt.csv" download className="hover:text-gb-brand300">Planilha (.csv)</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-2.5">Cobrar</p>
                <ul className="space-y-2 text-[#d2d2db]">
                  <li><a href="#cobrar" className="hover:text-gb-brand300">Gerar Pedido LAI</a></li>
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
