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
  Info,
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
      a.detalhamentoTecnico.toLowerCase().includes(q) ||
      a.eixoNome.toLowerCase().includes(q) ||
      a.codigo.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-[100] bg-gb-navy/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] rounded-gbMd shadow-2xl border border-gb-border200 flex flex-col overflow-hidden">
        <div className="h-[4px] w-full gb-spectrum-horizontal" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-gb-border100 flex items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-gb-purple">
              Consulta Aberta para Todos os Moradores
            </p>
            <h2 className="text-[20px] font-semibold text-gb-navy">
              Perguntas Respondidas, Documentos em PDF, Pagamentos e Acidentes
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gb-bg text-gb-textSecondary hover:text-gb-navy"
            aria-label="Fechar janela"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs + Search Bar */}
        <div className="px-6 py-3 bg-gb-bg border-b border-gb-border100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'achados', label: `12 Perguntas`, Icon: Scale },
              { id: 'documentos', label: `${data.documentosOficiais.length} Arquivos em PDF`, Icon: FileText },
              { id: 'despesas', label: `Pagamentos (${data.despesasRecentes.length})`, Icon: Wallet },
              { id: 'prf', label: `Acidentes na BR (311)`, Icon: ShieldAlert },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onClearFinding();
                  setTab(t.id as typeof tab);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-gbXs text-[13px] font-medium transition-colors ${
                  tab === t.id
                    ? 'bg-gb-purple text-white'
                    : 'bg-white text-gb-textSecondary border border-gb-border200 hover:border-gb-navy'
                }`}
              >
                <t.Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gb-textLight absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar palavra, data ou valor..."
              className="w-full pl-9 pr-3 py-1.5 rounded-gbXs border border-gb-border200 bg-white text-[13px] text-gb-navy focus:outline-none focus:border-gb-purple"
            />
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {/* TAB 1: 12 PERGUNTAS RESPONDIDAS */}
          {tab === 'achados' && (
            <div className="space-y-4">
              {selectedFinding && (
                <div className="p-5 rounded-gbSm bg-gb-brand25 border-2 border-gb-purple">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[12px] font-semibold text-gb-purple">
                      Pergunta selecionada • {selectedFinding.eixoNome}
                    </span>
                    <button
                      type="button"
                      onClick={onClearFinding}
                      className="font-mono text-[11px] text-gb-textSubtle underline"
                    >
                      Ver todas as 12 perguntas
                    </button>
                  </div>
                  <h3 className="text-[18px] font-semibold text-gb-navy">{selectedFinding.pergunta}</h3>
                  <p className="mt-2 text-[14px] text-gb-textSecondary leading-relaxed">
                    {selectedFinding.detalhamentoTecnico}
                  </p>
                  <div className="mt-3 pt-3 border-t border-gb-brand100 flex flex-wrap justify-between gap-2 text-[12px]">
                    <span className="text-gb-navy"><strong>Regra aplicável:</strong> {selectedFinding.baseLegal}</span>
                    <span className="text-gb-purple font-medium">Prova: {selectedFinding.fontePrimaria}</span>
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
                    className="p-5 rounded-gbSm border border-gb-border200 hover:border-gb-purple/60 transition-colors bg-white"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[12px] font-semibold text-gb-purple">#{ach.ordem}</span>
                        <span className="font-mono text-[11px] text-gb-textSubtle">{ach.eixoNome}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-50 text-amber-900 border border-amber-200">
                        {ach.classificacaoJuridica}
                      </span>
                    </div>
                    <h4 className="text-[16px] font-semibold text-gb-navy">{ach.pergunta}</h4>
                    <p className="mt-2 text-[14px] leading-relaxed text-gb-textSecondary">
                      {ach.detalhamentoTecnico}
                    </p>
                    <div className="mt-3 pt-3 border-t border-gb-border100 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                      <span className="text-gb-textSubtle">{ach.baseLegal}</span>
                      {doc ? (
                        <a
                          href={doc.urlPublicaBase}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-gb-purple hover:underline"
                        >
                          <span>Abrir documento original em PDF</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-gb-textMuted">{ach.fontePrimaria}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 2: 43 ARQUIVOS EM PDF */}
          {tab === 'documentos' && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-gbXs bg-gb-brand25 border border-gb-brand100 flex items-start gap-2.5 text-[12px] text-gb-textSecondary">
                <Info className="w-4 h-4 text-gb-purple shrink-0 mt-0.5" />
                <span>
                  Todos estes arquivos foram baixados direto do Portal da Transparência de Valparaíso. O <strong>código de autenticidade</strong> confirma que o arquivo não sofreu nenhuma alteração.
                </span>
              </div>

              <div className="border border-gb-border200 rounded-gbSm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[13px]">
                    <thead>
                      <tr className="bg-gb-bg border-b border-gb-border200 font-mono text-[11px] uppercase text-gb-textSubtle">
                        <th className="py-3 px-4">A qual contrato pertence</th>
                        <th className="py-3 px-4">Nome do arquivo</th>
                        <th className="py-3 px-4 text-right">Tamanho</th>
                        <th className="py-3 px-4">Código de autenticidade</th>
                        <th className="py-3 px-4 text-right">Arquivo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gb-border100">
                      {filteredDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-gb-brand25/60">
                          <td className="py-2.5 px-4 font-mono text-[11px] text-gb-purple whitespace-nowrap">
                            {doc.instrumento}
                          </td>
                          <td className="py-2.5 px-4 font-medium text-gb-navy">{doc.titulo}</td>
                          <td className="py-2.5 px-4 text-right font-mono text-[12px] text-gb-textSubtle whitespace-nowrap tabular-nums">
                            {doc.paginas ? `${doc.paginas} pág • ` : ''}
                            {formatBytes(doc.tamanhoBytes)}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[11px] text-gb-textMuted">
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                              {doc.sha256.slice(0, 14)}…
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right whitespace-nowrap">
                            <a
                              href={doc.urlPublicaBase}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[12px] text-gb-purple hover:underline"
                            >
                              <span>Abrir PDF</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PAGAMENTOS FEITOS À CONSTRUTORA */}
          {tab === 'despesas' && (
            <div>
              <div className="p-3.5 rounded-gbXs bg-gb-brand25 border border-gb-brand100 flex items-start gap-2.5 text-[12px] text-gb-textSecondary mb-4">
                <Info className="w-4 h-4 text-gb-purple shrink-0 mt-0.5" />
                <span>
                  <strong>Como entender a tabela:</strong> Primeiro a Prefeitura <em>reserva</em> o dinheiro no papel (Empenho), depois um engenheiro <em>confere</em> o que foi feito (Liquidação) e, por fim, o <em>dinheiro cai na conta</em> da empresa (Pagamento).
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">RESERVADO (APÓS CORTES)</p>
                  <p className="font-mono text-[15px] font-semibold text-gb-navy tabular-nums">
                    {formatBRL(data.kpis.empenhadoMunicipalLiquidoReais)}
                  </p>
                </div>
                <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">OBRA CONFERIDA</p>
                  <p className="font-mono text-[15px] font-semibold text-gb-navy tabular-nums">
                    {formatBRL(data.kpis.liquidadoMunicipalLiquidoReais)}
                  </p>
                </div>
                <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">PAGO DE VERDADE NA CONTA</p>
                  <p className="font-mono text-[15px] font-semibold text-emerald-700 tabular-nums">
                    {formatBRL(data.kpis.pagoMunicipalLiquidoReais)}
                  </p>
                </div>
                <div className="p-3 rounded-gbXs bg-gb-bg border border-gb-border100">
                  <p className="font-mono text-[10px] text-gb-textSubtle">ANUNCIADO (&quot;R$ 24 MILHÕES&quot;)</p>
                  <p className="font-mono text-[15px] font-semibold text-rose-600 tabular-nums">
                    -R$ 952,5 mil
                  </p>
                </div>
              </div>

              <div className="border border-gb-border200 rounded-gbSm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[12px]">
                    <thead>
                      <tr className="bg-gb-bg border-b border-gb-border200 font-mono text-[11px] uppercase text-gb-textSubtle">
                        <th className="py-2.5 px-3">Data</th>
                        <th className="py-2.5 px-3">O que aconteceu</th>
                        <th className="py-2.5 px-3">Nº do Registro</th>
                        <th className="py-2.5 px-3 text-right">Valor (R$)</th>
                        <th className="py-2.5 px-3">Descrição anotada pela Prefeitura</th>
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
                            {m.empenho} • {m.ficha}
                          </td>
                          <td
                            className={`py-2 px-3 text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                              m.valorReais < 0 ? 'text-rose-600' : 'text-gb-navy'
                            }`}
                          >
                            {formatBRL(m.valorReais)}
                          </td>
                          <td className="py-2 px-3 text-gb-textSecondary max-w-[310px]" title={m.descricao}>
                            <span className="line-clamp-2 leading-snug break-words">{m.descricao}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ACIDENTES NA BR-040 */}
          {tab === 'prf' && (
            <div className="space-y-5">
              <div className="p-4 rounded-gbSm bg-rose-50/70 border border-rose-200 text-[13px] text-rose-950 leading-relaxed">
                <strong>O peso da demora no trânsito (Polícia Rodoviária Federal, 2024 a 2026):</strong> De todos os 439 acidentes registrados na BR-040 dentro de Valparaíso de Goiás, <strong>311 (mais de 70%)</strong> aconteceram exatamente nos <strong>5 primeiros quilômetros</strong> — trecho onde ficam o canteiro da obra e os retornos provisórios próximos ao Shopping Sul.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.prfResumoAnual.map((yr) => (
                  <div key={yr.ano} className="p-5 rounded-gbSm border border-gb-border200 bg-white">
                    <p className="font-mono text-[12px] text-gb-purple font-semibold">ANO DE {yr.ano}</p>
                    <p className="mt-2 text-[32px] font-normal text-gb-navy tabular-nums">
                      {yr.acidentesKm0a5}{' '}
                      <span className="text-[13px] font-mono text-gb-textSubtle">acidentes perto da obra</span>
                    </p>
                    <div className="mt-3 pt-3 border-t border-gb-border100 space-y-1 font-mono text-[12px] text-gb-textSecondary tabular-nums">
                      <p>Total na BR-040 na cidade: {yr.acidentesTotal}</p>
                      <p className="text-rose-600 font-semibold">Pessoas que perderam a vida: {yr.mortos}</p>
                      <p>Feridos graves: {yr.feridosGraves}</p>
                      <p>Feridos leves: {yr.feridosLeves}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
