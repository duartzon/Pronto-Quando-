'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  ExternalLink,
  FileText,
  Scale,
  Wallet,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import type { AuditBundle, AuditFinding } from '@/types/audit';
import { formatBRL, formatBytes } from '@/lib/format';

interface EvidenceVaultModalProps {
  isOpen: boolean;
  initialTab: 'achados' | 'documentos' | 'despesas' | 'prf';
  selectedFinding: AuditFinding | null;
  data: AuditBundle;
  onClose: () => void;
  onClearFinding: () => void;
}

export function EvidenceVaultModal({
  isOpen,
  initialTab,
  selectedFinding,
  data,
  onClose,
  onClearFinding,
}: EvidenceVaultModalProps) {
  const [tab, setTab] = useState<'achados' | 'documentos' | 'despesas' | 'prf'>(initialTab);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setTab(selectedFinding ? 'achados' : initialTab);
  }, [initialTab, selectedFinding, isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const filteredDocs = data.documentosOficiais.filter(
    (d) =>
      !q ||
      d.titulo.toLowerCase().includes(q) ||
      d.instrumento.toLowerCase().includes(q) ||
      d.sha256.toLowerCase().includes(q)
  );

  const filteredDespesas = data.despesasRecentes.filter(
    (m) =>
      !q ||
      m.descricao.toLowerCase().includes(q) ||
      m.movimento.toLowerCase().includes(q) ||
      m.empenho.toLowerCase().includes(q) ||
      m.competencia.includes(q)
  );

  const filteredFindings = data.achados.filter(
    (a) =>
      !q ||
      a.pergunta.toLowerCase().includes(q) ||
      a.respostaCurta.toLowerCase().includes(q) ||
      a.detalhamentoTecnico.toLowerCase().includes(q) ||
      a.eixoNome.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-[100] bg-gb-navy/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative bg-white w-full max-w-5xl h-[100dvh] sm:h-auto sm:max-h-[90vh] rounded-none sm:rounded-gbMd shadow-2xl border border-gb-border200 flex flex-col overflow-hidden">
        <div className="h-[4px] w-full gb-spectrum-horizontal shrink-0" />

        {/* Header curto */}
        <div className="px-4 sm:px-5 py-3 border-b border-gb-border100 flex items-center justify-between gap-4 shrink-0">
          <h2 className="text-[17px] sm:text-[18px] font-semibold text-gb-navy">Provas Oficiais da Obra</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gb-bg text-gb-textSecondary hover:text-gb-navy"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Abas + Busca */}
        <div className="px-4 sm:px-5 py-2.5 bg-gb-bg border-b border-gb-border100 flex flex-col md:flex-row md:items-center justify-between gap-2.5 shrink-0">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
            {[
              { id: 'achados', label: '12 Dúvidas', Icon: Scale },
              { id: 'documentos', label: `${data.documentosOficiais.length} PDFs`, Icon: FileText },
              { id: 'despesas', label: `${data.despesasRecentes.length} Pagamentos`, Icon: Wallet },
              { id: 'prf', label: '311 Acidentes', Icon: ShieldAlert },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onClearFinding();
                  setTab(t.id as typeof tab);
                }}
                className={`inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-1.5 rounded-gbXs text-[12px] sm:text-[13px] font-medium transition-colors ${
                  tab === t.id
                    ? 'bg-gb-purple text-white'
                    : 'bg-white text-gb-textSecondary border border-gb-border200 hover:border-gb-navy'
                }`}
              >
                <t.Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-60">
            <Search className="w-4 h-4 text-gb-textLight absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar..."
              className="w-full pl-9 pr-3 py-1.5 rounded-gbXs border border-gb-border200 bg-white text-[13px] text-gb-navy focus:outline-none focus:border-gb-purple"
            />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-3">
          {/* ABA 1: 12 DÚVIDAS */}
          {tab === 'achados' && (
            <div className="space-y-3">
              {selectedFinding && (
                <div className="p-4 rounded-gbSm bg-gb-brand25 border-2 border-gb-purple">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[11px] font-semibold text-gb-purple">
                      #{selectedFinding.ordem} • {selectedFinding.eixoNome}
                    </span>
                    <button
                      type="button"
                      onClick={onClearFinding}
                      className="font-mono text-[11px] text-gb-textSubtle underline"
                    >
                      Mostrar todas
                    </button>
                  </div>
                  <h3 className="text-[16px] font-semibold text-gb-navy">{selectedFinding.pergunta}</h3>
                  <p className="mt-1 text-[14px] font-medium text-gb-purple">{selectedFinding.respostaCurta}</p>
                  <p className="mt-1.5 text-[13px] text-gb-textSecondary leading-snug">
                    {selectedFinding.detalhamentoTecnico}
                  </p>
                  <div className="mt-2.5 pt-2 border-t border-gb-brand100 flex flex-wrap justify-between gap-2 text-[11px] font-mono text-gb-textSubtle">
                    <span>{selectedFinding.baseLegal}</span>
                    <span className="text-gb-purple">{selectedFinding.fontePrimaria}</span>
                  </div>
                </div>
              )}

              {filteredFindings.map((ach) => {
                const doc = ach.documentoProvaId
                  ? data.documentosOficiais.find((d) => d.id === ach.documentoProvaId)
                  : null;
                return (
                  <div
                    key={ach.codigo}
                    className="p-4 rounded-gbSm border border-gb-border200 hover:border-gb-purple/60 transition-colors bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-[11px] text-gb-purple font-semibold">
                        #{ach.ordem} • {ach.eixoNome}
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-gb-navy tabular-nums">
                        {ach.metricaDestaque}
                      </span>
                    </div>
                    <h4 className="text-[15px] font-semibold text-gb-navy">{ach.pergunta}</h4>
                    <p className="mt-1 text-[13px] text-gb-textSecondary leading-snug">
                      {ach.detalhamentoTecnico}
                    </p>
                    <div className="mt-2.5 pt-2 border-t border-gb-border100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-mono text-gb-textSubtle">{ach.classificacaoJuridica}</span>
                      {doc ? (
                        <a
                          href={doc.urlPublicaBase}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-gb-purple hover:underline"
                        >
                          <span>Abrir PDF</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="font-mono text-gb-textMuted">{ach.fontePrimaria}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ABA 2: 43 PDFs */}
          {tab === 'documentos' && (
            <>
              {/* Mobile cards (sem rolagem horizontal forçada) */}
              <div className="md:hidden space-y-2.5">
                {filteredDocs.map((doc) => (
                  <div key={doc.id} className="p-3.5 rounded-gbSm border border-gb-border200 bg-white space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-gb-purple font-semibold">{doc.instrumento}</span>
                      <span className="font-mono text-[11px] text-gb-textSubtle tabular-nums">
                        {doc.paginas ? `${doc.paginas}p • ` : ''}
                        {formatBytes(doc.tamanhoBytes)}
                      </span>
                    </div>
                    <p className="text-[14px] font-medium text-gb-navy leading-snug">{doc.titulo}</p>
                    <div className="pt-2 border-t border-gb-border100 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-gb-textMuted">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        {doc.sha256.slice(0, 12)}…
                      </span>
                      <a
                        href={doc.urlPublicaBase}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-gb-purple hover:underline"
                      >
                        <span>Abrir PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block border border-gb-border200 rounded-gbSm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-gb-bg border-b border-gb-border200 font-mono text-[11px] uppercase text-gb-textSubtle">
                        <th className="py-2.5 px-3">Contrato</th>
                        <th className="py-2.5 px-3">Documento</th>
                        <th className="py-2.5 px-3 text-right">Tamanho</th>
                        <th className="py-2.5 px-3">SHA-256</th>
                        <th className="py-2.5 px-3 text-right">Link</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gb-border100">
                      {filteredDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-gb-brand25/60">
                          <td className="py-2 px-3 font-mono text-[11px] text-gb-purple whitespace-nowrap">
                            {doc.instrumento}
                          </td>
                          <td className="py-2 px-3 font-medium text-gb-navy">{doc.titulo}</td>
                          <td className="py-2 px-3 text-right font-mono text-[11px] text-gb-textSubtle whitespace-nowrap tabular-nums">
                            {doc.paginas ? `${doc.paginas}p • ` : ''}
                            {formatBytes(doc.tamanhoBytes)}
                          </td>
                          <td className="py-2 px-3 font-mono text-[11px] text-gb-textMuted">
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                              {doc.sha256.slice(0, 12)}…
                            </span>
                          </td>
                          <td className="py-2 px-3 text-right whitespace-nowrap">
                            <a
                              href={doc.urlPublicaBase}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[12px] text-gb-purple hover:underline"
                            >
                              <span>PDF</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* ABA 3: PAGAMENTOS */}
          {tab === 'despesas' && (
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3">
                <div className="p-2.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">RESERVADO LÍQUIDO</p>
                  <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-gb-navy tabular-nums">
                    {formatBRL(data.kpis.empenhadoMunicipalLiquidoReais)}
                  </p>
                </div>
                <div className="p-2.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">LIQUIDADO</p>
                  <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-gb-navy tabular-nums">
                    {formatBRL(data.kpis.liquidadoMunicipalLiquidoReais)}
                  </p>
                </div>
                <div className="p-2.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">PAGO NA CONTA</p>
                  <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-emerald-700 tabular-nums">
                    {formatBRL(data.kpis.pagoMunicipalLiquidoReais)}
                  </p>
                </div>
                <div className="p-2.5 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">DIFERENÇA P/ R$ 24 MI</p>
                  <p className="font-mono text-[13px] sm:text-[14px] font-semibold text-rose-600 tabular-nums">
                    -R$ 952,5 mil
                  </p>
                </div>
              </div>

              {/* Mobile cards para pagamentos */}
              <div className="md:hidden space-y-2.5">
                {filteredDespesas.map((m, idx) => (
                  <div key={idx} className="p-3.5 rounded-gbSm border border-gb-border200 bg-white space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-gb-textSubtle tabular-nums">{m.data} • {m.empenho}</span>
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-[10px] ${
                          m.movimento.includes('pago') && m.valorReais > 0
                            ? 'bg-emerald-50 text-emerald-800'
                            : m.valorReais < 0
                            ? 'bg-rose-50 text-rose-700'
                            : 'bg-gb-brand50 text-gb-purple'
                        }`}
                      >
                        {m.movimento}
                      </span>
                    </div>
                    <p
                      className={`font-mono text-[15px] font-semibold tabular-nums ${
                        m.valorReais < 0 ? 'text-rose-600' : 'text-gb-navy'
                      }`}
                    >
                      {formatBRL(m.valorReais)}
                    </p>
                    <p className="text-[12px] text-gb-textSecondary leading-snug">{m.descricao}</p>
                  </div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block border border-gb-border200 rounded-gbSm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[12px]">
                    <thead>
                      <tr className="bg-gb-bg border-b border-gb-border200 font-mono text-[11px] uppercase text-gb-textSubtle">
                        <th className="py-2 px-3">Data</th>
                        <th className="py-2 px-3">Tipo</th>
                        <th className="py-2 px-3">Empenho</th>
                        <th className="py-2 px-3 text-right">Valor</th>
                        <th className="py-2 px-3">Descrição</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gb-border100">
                      {filteredDespesas.map((m, idx) => (
                        <tr key={idx} className="hover:bg-gb-brand25/50">
                          <td className="py-2 px-3 font-mono whitespace-nowrap tabular-nums">{m.data}</td>
                          <td className="py-2 px-3 font-mono whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] ${
                                m.movimento.includes('pago') && m.valorReais > 0
                                  ? 'bg-emerald-50 text-emerald-800'
                                  : m.valorReais < 0
                                  ? 'bg-rose-50 text-rose-700'
                                  : 'bg-gb-brand50 text-gb-purple'
                              }`}
                            >
                              {m.movimento}
                            </span>
                          </td>
                          <td className="py-2 px-3 font-mono text-gb-textMuted whitespace-nowrap">
                            {m.empenho}
                          </td>
                          <td
                            className={`py-2 px-3 text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                              m.valorReais < 0 ? 'text-rose-600' : 'text-gb-navy'
                            }`}
                          >
                            {formatBRL(m.valorReais)}
                          </td>
                          <td className="py-2 px-3 text-gb-textSecondary max-w-[300px]" title={m.descricao}>
                            <span className="line-clamp-1">{m.descricao}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ABA 4: ACIDENTES PRF */}
          {tab === 'prf' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {data.prfResumoAnual.map((yr) => (
                <div key={yr.ano} className="p-4 rounded-gbSm border border-gb-border200 bg-white">
                  <p className="font-mono text-[12px] text-gb-purple font-semibold">{yr.ano}</p>
                  <p className="mt-1.5 text-[30px] font-normal text-gb-navy tabular-nums leading-none">
                    {yr.acidentesKm0a5}{' '}
                    <span className="text-[12px] font-mono text-gb-textSubtle">no trecho (km 0–5)</span>
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-gb-border100 space-y-1 font-mono text-[12px] text-gb-textSecondary tabular-nums">
                    <p>Total na cidade: {yr.acidentesTotal}</p>
                    <p className="text-rose-600 font-semibold">Mortes: {yr.mortos}</p>
                    <p>Feridos graves: {yr.feridosGraves}</p>
                    <p>Feridos leves: {yr.feridosLeves}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
