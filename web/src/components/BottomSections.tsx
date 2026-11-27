'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  FileCode,
  Shield,
  Lock,
} from 'lucide-react';
import type { AuditBundle, AuditFinding } from '@/types/audit';
import { BrandLogo } from './BrandLogo';

interface BottomSectionsProps {
  data: AuditBundle;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
  onSelectFinding: (finding: AuditFinding) => void;
}

export function BottomSections({ data, onOpenVault, onSelectFinding }: BottomSectionsProps) {
  const [selectedTemplateIdx, setSelectedTemplateIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const activeTemplate = data.templatesVerificacaoELai[selectedTemplateIdx] || data.templatesVerificacaoELai[0];
  const quotes = data.memoriaPublicaCitacoes;

  function handleCopy() {
    navigator.clipboard.writeText(activeTemplate.conteudoCopiavel);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <>
      {/* =====================================================================
          SECTION 12: Editorial Grid ("Histórias que você precisa conhecer")
         ===================================================================== */}
      <section className="w-full gb-section-mint-wash py-24 sm:py-28">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <h2 className="text-[38px] sm:text-[52px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy mb-12">
            Quatro pontos da obra explicados em detalhes
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Large Featured Story */}
            <article
              onClick={() => onSelectFinding(data.achados[8])}
              className="lg:col-span-6 group cursor-pointer bg-white/80 backdrop-blur-sm rounded-gbSm border border-gb-border100 overflow-hidden shadow-sm hover:shadow-md transition-all relative"
            >
              <div className="w-[4px] h-0 group-hover:h-full gb-spectrum-rail absolute left-0 top-0 transition-all duration-300 z-10" />
              <div className="overflow-hidden h-[250px] sm:h-[290px] gb-hero-mesh p-7 flex flex-col justify-between text-white">
                <div className="transition-transform duration-500 group-hover:scale-[1.03] h-full flex flex-col justify-between">
                  <span className="inline-block w-fit px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm font-mono text-[11px] uppercase tracking-[0.1em]">
                    O que acontece agora • Novembro/2026
                  </span>
                  <div>
                    <p className="font-mono text-[38px] sm:text-[46px] font-light leading-none tabular-nums">
                      Faltam ~15%
                    </p>
                    <p className="font-mono text-[12px] text-white/85 mt-1">
                      Parte final que ficou sem fazer após a saída da primeira construtora
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="font-mono text-[12px] text-gb-purple mb-2">
                  Reta Final &amp; Troca de Construtora
                </p>
                <h3 className="text-[22px] sm:text-[24px] font-medium text-gb-navy group-hover:text-gb-purple transition-colors leading-snug">
                  Por que trocar de empresa aos 85% pode deixar a obra ainda mais cara e demorada
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-gb-textSecondary">
                  As vigas e rampas já foram pagas, mas faltou justamente concluir o asfalto e a sinalização. Agora o DNIT precisará contratar uma nova construtora para assumir o serviço no meio do caminho.
                </p>
              </div>
            </article>

            {/* Right 3 Stacked Compact Horizontal Cards */}
            <div className="lg:col-span-6 space-y-4">
              {[
                {
                  finding: data.achados[6],
                  tag: 'Gasto Extra sem Licitação',
                  badge: 'R$ 116,3 mil',
                  bg: 'from-gb-purple to-indigo-900',
                  title: 'A passarela paga com dinheiro de "Parques e Praças", fiscal "." e divulgada só 9 meses depois',
                },
                {
                  finding: data.achados[11],
                  tag: 'Segurança de Motoristas e Pedestres',
                  badge: '311 acidentes',
                  bg: 'from-teal-700 to-gb-navy',
                  title: '7 em cada 10 acidentes da BR-040 em Valparaíso aconteceram nos 5 km ao redor da obra (2024–2026)',
                },
                {
                  finding: data.achados[0],
                  tag: 'Escolha da Empresa em 2023',
                  badge: '+R$ 2,11 mi',
                  bg: 'from-sky-700 to-indigo-950',
                  title: 'Havia outra empresa cobrando R$ 31,88 milhões, mas a regra de notas deu a vitória para a proposta mais cara',
                },
              ].map((item, idx) => (
                <article
                  key={idx}
                  onClick={() => onSelectFinding(item.finding)}
                  className="group relative bg-white/90 rounded-gbSm border border-gb-border100 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 cursor-pointer shadow-sm hover:shadow-md transition-all overflow-hidden"
                >
                  <div className="w-[4px] h-0 group-hover:h-full gb-spectrum-rail absolute left-0 top-0 transition-all duration-300" />
                  <div
                    className={`w-full sm:w-36 h-24 rounded-gbXs bg-gradient-to-br ${item.bg} text-white flex flex-col items-center justify-center shrink-0 overflow-hidden`}
                  >
                    <span className="font-mono text-[15px] font-semibold transition-transform duration-300 group-hover:scale-105 tabular-nums">
                      {item.badge}
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-gb-purple">{item.tag}</p>
                    <h4 className="mt-1 text-[15px] sm:text-[16px] font-medium text-gb-navy group-hover:text-gb-purple transition-colors leading-snug">
                      {item.title}
                    </h4>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13: 1-Click Citizen Action & Open Verification (#f6f2fd Lavender)
         ===================================================================== */}
      <section id="gerador-lai" className="w-full bg-gb-lavender py-24 sm:py-28 border-t border-gb-border100">
        <div className="max-w-gb mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <h2 className="text-[38px] sm:text-[50px] font-normal leading-[1.1] tracking-[-0.025em] text-gb-navy">
              Cobre explicações oficiais em 1 clique
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65] text-gb-textSecondary">
              Pela Lei de Acesso à Informação, qualquer morador tem direito de exigir documentos que ainda não foram mostrados (como se a construtora levou multa ou quando sai a nova empresa). Escolha o pedido pronto ao lado, copie o texto e envie gratuitamente pela internet.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://falabr.cgu.gov.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Enviar ao DNIT (Fala.BR)</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://acessoainformacao.valparaisodegoias.go.gov.br/cidadao/ouvidoria/esic"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-[14px] font-medium text-gb-navy bg-white border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors"
              >
                Enviar à Prefeitura (Ouvidoria)
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-gbMd border border-gb-border200 shadow-gbCard p-6 sm:p-8">
              <label htmlFor="lai-switcher" className="block font-mono text-[11px] uppercase text-gb-textSubtle mb-2">
                Escolha o que você deseja cobrar ou conferir:
              </label>
              <select
                id="lai-switcher"
                value={selectedTemplateIdx}
                onChange={(e) => setSelectedTemplateIdx(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-gbXs border border-gb-border200 bg-gb-bg text-[14px] font-medium text-gb-navy focus:outline-none focus:border-gb-purple"
              >
                {data.templatesVerificacaoELai.map((tpl, idx) => (
                  <option key={tpl.codigo} value={idx}>
                    {tpl.rotuloSelect}
                  </option>
                ))}
              </select>

              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-gb-navy text-white flex items-center justify-center shrink-0">
                    <FileCode className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-gb-navy">Texto pronto para copiar</p>
                    <p className="text-[12px] text-gb-textSubtle">{activeTemplate.orgaoDestino}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 relative bg-[#1e1e1e] text-[#f1f1f4] rounded-gbSm p-5 font-mono text-[12px] leading-relaxed overflow-x-auto max-h-[290px] overflow-y-auto">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="sticky top-0 float-right ml-3 mb-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white/15 hover:bg-white/25 text-white text-[11px] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Texto copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copiar texto</span>
                    </>
                  )}
                </button>
                <pre className="whitespace-pre-wrap break-words pr-2">{activeTemplate.conteudoCopiavel}</pre>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px]">
                <span className="text-gb-textMuted">{activeTemplate.resumoObjetivo}</span>
                <a
                  href={activeTemplate.urlCanal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-gb-purple underline underline-offset-4 shrink-0"
                >
                  <span>Ir para o site de envio</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 14: Promises vs. Reality Slider
         ===================================================================== */}
      <section className="w-full gb-section-testimonials text-white py-24 sm:py-28 overflow-hidden">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.1em] text-gb-brand200 mb-2">
                Promessa x Realidade
              </p>
              <h2 className="text-[34px] sm:text-[46px] font-normal leading-[1.12] tracking-[-0.02em]">
                O que foi dito em cada ano e o que realmente aconteceu
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuoteIdx((p) => (p - 1 + quotes.length) % quotes.length)}
                className="w-11 h-11 rounded-full border border-white/25 hover:border-white flex items-center justify-center transition-colors"
                aria-label="Anterior"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setQuoteIdx((p) => (p + 1) % quotes.length)}
                className="w-11 h-11 rounded-full border border-white/25 hover:border-white flex items-center justify-center transition-colors"
                aria-label="Próximo"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative pl-6 sm:pl-8">
            <div className="w-[4px] gb-spectrum-rail absolute left-0 top-0 bottom-0" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {[0, 1].map((offset) => {
                const item = quotes[(quoteIdx + offset) % quotes.length];
                const isPrimary = offset === 0;
                return (
                  <div
                    key={`${item.id}-${offset}`}
                    onClick={() => !isPrimary && setQuoteIdx((quoteIdx + offset) % quotes.length)}
                    className={`${
                      isPrimary
                        ? 'lg:col-span-7 opacity-100'
                        : 'lg:col-span-5 opacity-45 hover:opacity-75 cursor-pointer'
                    } transition-opacity duration-300 flex flex-col justify-between bg-white/[0.04] border border-white/10 rounded-gbSm p-7 sm:p-8`}
                  >
                    <div>
                      <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-gb-tealSoft">
                        {item.dataDeclaracao}
                      </span>
                      <blockquote className="mt-4 text-[18px] sm:text-[21px] font-normal leading-relaxed text-white">
                        “{item.citacaoResumo}”
                      </blockquote>
                      <div className="mt-5 p-4 rounded-gbXs bg-black/25 border border-white/10 text-[13px] text-gb-brand100 leading-relaxed">
                        <strong className="font-mono text-[11px] uppercase tracking-wider text-amber-300 block mb-1">
                          O que aconteceu na prática:
                        </strong>
                        {item.confrontoFactual}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10">
                      <p className="text-[14px] font-medium text-white">{item.autorCargo}</p>
                      <p className="font-mono text-[12px] text-white/60 mt-0.5">Onde conferir: {item.fontePublica}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 15: Bottom Full-Bleed CTA Card
         ===================================================================== */}
      <section className="w-full gb-cta-backdrop py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1220px] mx-auto bg-gb-navy text-white rounded-gbSm p-8 sm:p-14 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl relative overflow-hidden">
          <div className="lg:col-span-7 relative z-10">
            <h2 className="text-[36px] sm:text-[48px] font-normal leading-[1.1] tracking-[-0.025em] text-white">
              Quer conferir os documentos com seus próprios olhos?
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#d2d2db] max-w-[52ch]">
              Tudo aberto, gratuito e sem precisar fazer cadastro. Veja os 43 contratos e editais em PDF, cada pagamento feito à construtora e os pedidos de informação prontos.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <button
                type="button"
                onClick={() => onOpenVault('documentos')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors"
              >
                <span>Ver Documentos em PDF</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/data/pagamentos_empenhos_cmt.csv"
                download
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-white border border-white/30 hover:border-white rounded-gbXs transition-colors"
              >
                <span>Baixar Planilha de Gastos</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <svg
              viewBox="0 0 260 220"
              className="w-52 sm:w-64 h-auto select-none"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ctaArrowBeam" x1="20" y1="200" x2="210" y2="35" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="55%" stopColor="#ffffff" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="ctaArrowStem" x1="205" y1="35" x2="205" y2="185" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
                  <stop offset="75%" stopColor="#ffffff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M95 35H202C209 35 214 40 214 47V63H95V35Z" fill="white" fillOpacity="0.92" />
              <rect x="186" y="35" width="28" height="145" rx="4" fill="url(#ctaArrowStem)" />
              <path d="M32 195L188 45L208 65L52 215L32 195Z" fill="url(#ctaArrowBeam)" />
            </svg>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 16: Midnight Navy Footer
         ===================================================================== */}
      <footer className="w-full bg-gb-navy text-white pt-16 pb-12 border-t border-white/10">
        <div className="max-w-gb mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row justify-between gap-12 pb-14 border-b border-white/10">
            <div className="max-w-[310px]">
              <BrandLogo variant="light" />
              <p className="mt-4 text-[13px] leading-relaxed text-[#d2d2db]/80">
                Portal cidadão independente criado para explicar de forma simples e com documentos oficiais a obra do Viaduto da BR-040 em Valparaíso de Goiás. Sem ligação com governos ou partidos.
              </p>

              <div className="mt-6 flex items-center gap-3.5">
                <div className="w-16 h-16 rounded-full border border-white/25 flex flex-col items-center justify-center text-center p-1">
                  <Lock className="w-3.5 h-3.5 text-gb-tealSoft mb-0.5" />
                  <span className="font-mono text-[9px] leading-tight text-white/85 uppercase">
                    Dados
                    <br />
                    Protegidos
                  </span>
                </div>
                <div className="w-16 h-16 rounded-full border border-white/25 flex flex-col items-center justify-center text-center p-1">
                  <Shield className="w-3.5 h-3.5 text-gb-brand300 mb-0.5" />
                  <span className="font-mono text-[9px] leading-tight text-white/85 uppercase">
                    100%
                    <br />
                    Oficial
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-[13px] flex-1 max-w-[870px]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-3.5">
                  Temas
                </p>
                <ul className="space-y-2.5 text-[#d2d2db]">
                  <li><a href="#pilar-orcamento" className="hover:text-gb-brand300">Começo sem projeto</a></li>
                  <li><a href="#pilar-orcamento" className="hover:text-gb-brand300">Falta de verba em 2024</a></li>
                  <li><a href="#pilar-rito" className="hover:text-gb-brand300">Escolha da empresa</a></li>
                  <li><a href="#pilar-engenharia" className="hover:text-gb-brand300">Etapas da construção</a></li>
                  <li><a href="#achados-carrossel" className="hover:text-gb-brand300">Troca no DNIT</a></li>
                  <li><button type="button" onClick={() => onOpenVault('prf')} className="hover:text-gb-brand300">Acidentes no trecho</button></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-3.5">
                  Documentos
                </p>
                <ul className="space-y-2.5 text-[#d2d2db]">
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">Edital de 2023</button></li>
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">Contrato Principal</button></li>
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">1ª Prorrogação</button></li>
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">2ª Prorrogação</button></li>
                  <li><button type="button" onClick={() => onOpenVault('documentos')} className="hover:text-gb-brand300">Gasto da Passarela</button></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-3.5">
                  Baixar Provas
                </p>
                <ul className="space-y-2.5 text-[#d2d2db]">
                  <li><a href="/data/pagamentos_empenhos_cmt.csv" download className="hover:text-gb-brand300">Planilha de Gastos</a></li>
                  <li><a href="/data/documentos_sha256.csv" download className="hover:text-gb-brand300">Lista dos 43 PDFs</a></li>
                  <li><a href="/data/audit_bundle.json" download className="hover:text-gb-brand300">Base Completa</a></li>
                  <li><button type="button" onClick={() => onOpenVault('despesas')} className="hover:text-gb-brand300">Ver Pagamentos</button></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-3.5">
                  Cobrar Órgãos
                </p>
                <ul className="space-y-2.5 text-[#d2d2db]">
                  <li><a href="#gerador-lai" className="hover:text-gb-brand300">Cobrar o DNIT</a></li>
                  <li><a href="#gerador-lai" className="hover:text-gb-brand300">Cobrar a Prefeitura</a></li>
                  <li><a href="https://falabr.cgu.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-gb-brand300">Site Fala.BR ↗</a></li>
                  <li><a href="https://pncp.gov.br" target="_blank" rel="noopener noreferrer" className="hover:text-gb-brand300">Portal Nacional ↗</a></li>
                </ul>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50 mb-3.5">
                  Compromisso
                </p>
                <p className="text-[12px] leading-relaxed text-white/65">
                  Todas as informações deste site vêm de documentos públicos oficiais e estão abertas à conferência de qualquer cidadão, imprensa ou órgão público.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[12px] text-white/60">
            <span>
              © 2026 Pronto Quando? • Transparência Cidadã em Linguagem Simples (Valparaíso de Goiás/GO)
            </span>
            <div className="flex items-center gap-6">
              <span>Direito de Acesso à Informação (Lei 12.527/2011)</span>
              <span>•</span>
              <span>Privacidade Respeitada (LGPD)</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
