'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  FileCheck2,
  Scale,
  Wallet,
  Clock,
  Database,
  ShieldAlert,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { KpiSummary } from '@/types/audit';

interface NavbarProps {
  kpis: KpiSummary;
  onOpenVault: (initialTab?: 'achados' | 'documentos' | 'despesas' | 'prf') => void;
}

export function NavbarAndBanner({ kpis, onOpenVault }: NavbarProps) {
  const [openMenu, setOpenMenu] = useState<'eixos' | 'timeline' | 'provas' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <>
      {/* SECTION 1A: Top Announcement Strip in Plain Citizen Portuguese */}
      <div className="w-full bg-gb-purple text-white min-h-[39px] px-4 py-2 flex items-center justify-center text-center text-[13px] sm:text-[14px] leading-tight">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span className="font-medium">Situação da Obra Hoje</span>
          <span className="opacity-60">|</span>
          <span>
            {kpis.diasAtrasoDesdePrazoOriginal} dias de atraso e Governo Federal trocando de construtora na reta final →
          </span>
          <a
            href="#linha-do-tempo"
            className="underline underline-offset-4 font-medium hover:text-gb-brand100 transition-colors"
          >
            Entenda o histórico
          </a>
        </p>
      </div>

      {/* SECTION 1B: Sticky Primary Navbar (Single-line, Plain Language) */}
      <header
        ref={navRef}
        className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-[60px] border-b border-gb-border200"
      >
        <div className="max-w-gb mx-auto px-4 sm:px-8 h-[81px] flex items-center justify-between gap-3">
          {/* Left: Brand + Clear Everyday Links */}
          <div className="flex items-center gap-4 xl:gap-6 shrink-0">
            <a href="#" className="focus:outline-none shrink-0">
              <BrandLogo variant="dark" />
            </a>

            <nav className="hidden lg:flex items-center gap-3.5 xl:gap-4 text-[14px] text-gb-textPrimary whitespace-nowrap">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'eixos' ? null : 'eixos')}
                className="inline-flex items-center gap-1 py-2 hover:text-gb-purple transition-colors whitespace-nowrap"
              >
                <span>Temas</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'eixos' ? 'rotate-180 text-gb-purple' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'timeline' ? null : 'timeline')}
                className="inline-flex items-center gap-1 py-2 hover:text-gb-purple transition-colors whitespace-nowrap"
              >
                <span>Histórico</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'timeline' ? 'rotate-180 text-gb-purple' : ''
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'provas' ? null : 'provas')}
                className="inline-flex items-center gap-1 py-2 hover:text-gb-purple transition-colors whitespace-nowrap"
              >
                <span>Documentos</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'provas' ? 'rotate-180 text-gb-purple' : ''
                  }`}
                />
              </button>

              <a href="#execucao-financeira" className="py-2 hover:text-gb-purple transition-colors whitespace-nowrap">
                Gastos
              </a>

              <a href="#gerador-lai" className="py-2 hover:text-gb-purple transition-colors whitespace-nowrap">
                Cobrar Órgãos
              </a>
            </nav>
          </div>

          {/* Right: Proof Counter Pill + Clear Action Buttons */}
          <div className="hidden md:flex items-center gap-2 xl:gap-2.5 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={() => onOpenVault('documentos')}
              title="Ver os 43 contratos, editais e documentos oficiais salvos"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[18px] bg-white border border-gb-border100 shadow-gbPill hover:border-gb-border200 transition-all text-[12px] font-mono text-gb-navy tabular-nums whitespace-nowrap"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-gb-purple shrink-0" />
              <span>{kpis.totalDocumentosAuditados} PDFs oficiais</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenVault('despesas')}
              className="hidden 2xl:inline-block px-2 py-2 text-[14px] text-gb-textPrimary hover:text-gb-purple transition-colors whitespace-nowrap"
            >
              Pagamentos
            </button>

            <a
              href="#gerador-lai"
              className="px-3 py-2 text-[14px] font-medium text-gb-textPrimary border border-gb-border300 hover:border-gb-navy rounded-gbXs transition-colors whitespace-nowrap"
            >
              Pedir Respostas
            </a>

            <button
              type="button"
              onClick={() => onOpenVault('achados')}
              className="px-3.5 py-2 text-[14px] font-medium text-white bg-gb-purple hover:bg-gb-purple600 rounded-gbXs transition-colors whitespace-nowrap"
            >
              Tirar Dúvidas
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-gbXs text-gb-navy hover:bg-gb-brand50"
            aria-label="Abrir menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mega-Dropdown: Temas da Investigação (3-column accessible menu) */}
        {openMenu === 'eixos' && (
          <div className="hidden lg:block absolute left-0 right-0 top-[81px] bg-transparent z-50">
            <div className="max-w-gb mx-auto px-8 pt-2">
              <div className="relative bg-white rounded-gbSm shadow-gbDropdown border border-gb-border100 overflow-hidden grid grid-cols-12">
                <div className="w-1 gb-spectrum-rail absolute left-0 top-0 bottom-0" />
                <div className="col-span-4 p-6 border-r border-gb-border100 pl-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gb-textSubtle mb-4">
                    Entenda de Forma Simples
                  </p>
                  <div className="space-y-3">
                    <a
                      href="#pilar-orcamento"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-start gap-3 p-2.5 rounded-gbXs hover:bg-gb-brand25 transition-colors group"
                    >
                      <Wallet className="w-5 h-5 text-gb-purple shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[14px] font-medium text-gb-navy group-hover:text-gb-purple">
                          De onde veio e por que faltou dinheiro?
                        </p>
                        <p className="text-[12px] text-gb-textSubtle">
                          O erro no orçamento inicial e os R$ 1,20 milhão deixados no caixa em 2024.
                        </p>
                      </div>
                    </a>
                    <a
                      href="#pilar-rito"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-start gap-3 p-2.5 rounded-gbXs hover:bg-gb-brand25 transition-colors group"
                    >
                      <Scale className="w-5 h-5 text-gb-purple shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[14px] font-medium text-gb-navy group-hover:text-gb-purple">
                          Como escolheram a empresa e mudaram prazos?
                        </p>
                        <p className="text-[12px] text-gb-textSubtle">
                          A oferta R$ 2,11 milhões mais cara que venceu e o gasto extra na passarela.
                        </p>
                      </div>
                    </a>
                    <a
                      href="#pilar-engenharia"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-start gap-3 p-2.5 rounded-gbXs hover:bg-gb-brand25 transition-colors group"
                    >
                      <Database className="w-5 h-5 text-gb-purple shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[14px] font-medium text-gb-navy group-hover:text-gb-purple">
                          O que já foi feito e o que falta terminar?
                        </p>
                        <p className="text-[12px] text-gb-textSubtle">
                          Por que subiram as vigas, mas travaram na hora de asfaltar e sinalizar.
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="col-span-5 p-6 border-r border-gb-border100">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gb-textSubtle mb-4">
                    6 Temas Respondidos com Provas
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 text-[13px]">
                    {[
                      { num: 'Tema 1', label: 'Obra começou sem projeto pronto', tag: null },
                      { num: 'Tema 2', label: 'Dinheiro no caixa e eleições', tag: null },
                      { num: 'Tema 3', label: 'Escolha da construtora mais cara', tag: null },
                      { num: 'Tema 4', label: 'Todos os pagamentos mês a mês', tag: null },
                      { num: 'Tema 5', label: 'Ida para o DNIT e saída da empresa', tag: 'ATUAL' },
                      { num: 'Tema 6', label: '311 acidentes no trecho da obra', tag: 'TRÂNSITO' },
                    ].map((item) => (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenVault('achados');
                        }}
                        className="text-left p-2.5 rounded-gbXs hover:bg-gb-brand25 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-gb-purple">{item.num}</span>
                          {item.tag && (
                            <span className="px-1.5 py-0.5 text-[10px] font-mono tracking-[0.1em] uppercase bg-gb-brand50 text-gb-purple rounded-full">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-gb-navy mt-0.5">{item.label}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="col-span-3 p-6 bg-gb-brand25 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.14em] bg-gb-purple text-white rounded-full mb-3">
                      Novembro de 2026
                    </span>
                    <h4 className="text-[16px] font-medium text-gb-navy leading-snug">
                      Troca de construtora aos 85%
                    </h4>
                    <p className="text-[13px] text-gb-textMuted mt-2 leading-relaxed">
                      O Governo Federal decidiu encerrar o contrato com a empresa atual para contratar outra que termine os 15% finais.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenVault('achados');
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-[13px] text-gb-purple hover:text-gb-purple600"
                  >
                    <span>Entenda o que falta</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dropdown: Histórico */}
        {openMenu === 'timeline' && (
          <div className="hidden lg:block absolute left-0 right-0 top-[81px] z-50">
            <div className="max-w-gb mx-auto px-8 pt-2">
              <div className="relative bg-white rounded-gbSm shadow-gbDropdown border border-gb-border100 p-6 pl-7 max-w-xl">
                <div className="w-1 gb-spectrum-rail absolute left-0 top-0 bottom-0" />
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gb-textSubtle mb-3">
                  A História da Obra Ano a Ano (2023 – 2026)
                </p>
                <div className="grid grid-cols-2 gap-3 text-[13px]">
                  <a
                    href="#linha-do-tempo"
                    onClick={() => setOpenMenu(null)}
                    className="p-2.5 rounded-gbXs hover:bg-gb-brand25"
                  >
                    <p className="font-mono text-[11px] text-gb-purple">2023 • O Começo</p>
                    <p className="font-medium text-gb-navy">Licitação sem projeto e início da obra</p>
                  </a>
                  <a
                    href="#linha-do-tempo"
                    onClick={() => setOpenMenu(null)}
                    className="p-2.5 rounded-gbXs hover:bg-gb-brand25"
                  >
                    <p className="font-mono text-[11px] text-gb-purple">2024 • 1º Prazo Perdido</p>
                    <p className="font-medium text-gb-navy">Não entregou em julho e caixa secou</p>
                  </a>
                  <a
                    href="#linha-do-tempo"
                    onClick={() => setOpenMenu(null)}
                    className="p-2.5 rounded-gbXs hover:bg-gb-brand25"
                  >
                    <p className="font-mono text-[11px] text-gb-purple">2025 • Obra Parada &amp; DNIT</p>
                    <p className="font-medium text-gb-navy">Paralisação e ajuda do Governo Federal</p>
                  </a>
                  <a
                    href="#linha-do-tempo"
                    onClick={() => setOpenMenu(null)}
                    className="p-2.5 rounded-gbXs hover:bg-gb-brand25"
                  >
                    <p className="font-mono text-[11px] text-gb-purple">2026 • Saída da Empresa</p>
                    <p className="font-medium text-gb-navy">Novo atraso e troca de construtora</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dropdown: Documentos */}
        {openMenu === 'provas' && (
          <div className="hidden lg:block absolute left-0 right-0 top-[81px] z-50">
            <div className="max-w-gb mx-auto px-8 pt-2">
              <div className="relative bg-white rounded-gbSm shadow-gbDropdown border border-gb-border100 p-6 pl-7 max-w-lg">
                <div className="w-1 gb-spectrum-rail absolute left-0 top-0 bottom-0" />
                <div className="space-y-2.5 text-[13px]">
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenVault('documentos');
                    }}
                    className="w-full text-left p-2.5 rounded-gbXs hover:bg-gb-brand25 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-gb-navy">43 Documentos Originais em PDF</p>
                      <p className="text-[12px] text-gb-textSubtle">Edital, contratos assinados, prorrogações e estudos</p>
                    </div>
                    <Clock className="w-4 h-4 text-gb-purple" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenVault('despesas');
                    }}
                    className="w-full text-left p-2.5 rounded-gbXs hover:bg-gb-brand25 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-gb-navy">Todos os Pagamentos da Prefeitura (96 registros)</p>
                      <p className="text-[12px] text-gb-textSubtle">Cada parcela paga ou cancelada desde 2023</p>
                    </div>
                    <Wallet className="w-4 h-4 text-gb-purple" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenVault('prf');
                    }}
                    className="w-full text-left p-2.5 rounded-gbXs hover:bg-gb-brand25 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-gb-navy">Acidentes na BR-040 durante a obra</p>
                      <p className="text-[12px] text-gb-textSubtle">Dados da Polícia Rodoviária Federal (311 acidentes no trecho)</p>
                    </div>
                    <ShieldAlert className="w-4 h-4 text-gb-purple" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b border-gb-border200 px-6 py-5 space-y-4">
            <div className="flex flex-col space-y-2.5 text-[15px] text-gb-navy">
              <a href="#linha-do-tempo" onClick={() => setMobileOpen(false)} className="py-1.5">
                Histórico da Obra (2023–2026)
              </a>
              <a href="#pilar-orcamento" onClick={() => setMobileOpen(false)} className="py-1.5">
                De onde veio o dinheiro
              </a>
              <a href="#achados-carrossel" onClick={() => setMobileOpen(false)} className="py-1.5">
                12 Perguntas Respondidas
              </a>
              <a href="#gerador-lai" onClick={() => setMobileOpen(false)} className="py-1.5">
                Cobrar Prefeitura e DNIT
              </a>
            </div>
            <div className="pt-2 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenVault('documentos');
                }}
                className="w-full py-2.5 text-[14px] font-medium border border-gb-border300 rounded-gbXs text-gb-navy"
              >
                Ver 43 Documentos em PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenVault('achados');
                }}
                className="w-full py-2.5 text-[14px] font-medium bg-gb-purple text-white rounded-gbXs"
              >
                Tirar Todas as Dúvidas →
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
