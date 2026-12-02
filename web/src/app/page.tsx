'use client';

import React, { useState } from 'react';
import auditBundleRaw from '@/data/audit_bundle.json';
import type { AuditBundle, AuditFinding } from '@/types/audit';
import { NavbarAndBanner } from '@/components/NavbarAndBanner';
import { HeroShowcase } from '@/components/HeroShowcase';
import { SectionHolderOne } from '@/components/SectionHolderOne';
import { DarkGradientStatsBand } from '@/components/DarkGradientStatsBand';
import { SectionHolderTwo } from '@/components/SectionHolderTwo';
import { BottomSections } from '@/components/BottomSections';
import { EvidenceVaultModal } from '@/components/EvidenceVaultModal';

const auditData = auditBundleRaw as unknown as AuditBundle;

export default function HomePage() {
  const [vaultOpen, setVaultOpen] = useState(false);
  const [vaultTab, setVaultTab] = useState<'achados' | 'documentos' | 'despesas' | 'prf'>('achados');
  const [selectedFinding, setSelectedFinding] = useState<AuditFinding | null>(null);

  function handleOpenVault(initialTab: 'achados' | 'documentos' | 'despesas' | 'prf' = 'achados') {
    setSelectedFinding(null);
    setVaultTab(initialTab);
    setVaultOpen(true);
  }

  function handleSelectFinding(finding: AuditFinding) {
    setSelectedFinding(finding);
    setVaultTab('achados');
    setVaultOpen(true);
  }

  return (
    <div className="min-h-screen flex flex-col bg-gb-bg text-gb-textPrimary">
      <NavbarAndBanner kpis={auditData.kpis} onOpenVault={handleOpenVault} />

      <main className="flex-1">
        {/* Abertura + Placar Executivo */}
        <HeroShowcase
          data={auditData}
          onOpenVault={handleOpenVault}
          onSelectFinding={handleSelectFinding}
        />

        {/* Cap. 1: Impacto na Sua Vida (Rotina, Bolso, Segurança + PRF) + Cap. 2: História (Linha do Tempo + Promessa x Realidade) */}
        <SectionHolderOne data={auditData} onOpenVault={handleOpenVault} />

        {/* Cap. 3: Dinheiro, Prazos e Contratos (3 KPIs + Grade 2x2 Unificada) */}
        <DarkGradientStatsBand data={auditData} onOpenVault={handleOpenVault} />

        {/* Cap. 4: 12 Dúvidas Respondidas */}
        <SectionHolderTwo
          data={auditData}
          onOpenVault={handleOpenVault}
          onSelectFinding={handleSelectFinding}
        />

        {/* Cap. 5: Conclusão + Cobrar + Provas para Baixar + Rodapé */}
        <BottomSections data={auditData} onOpenVault={handleOpenVault} />
      </main>

      <EvidenceVaultModal
        isOpen={vaultOpen}
        initialTab={vaultTab}
        selectedFinding={selectedFinding}
        data={auditData}
        onClose={() => setVaultOpen(false)}
        onClearFinding={() => setSelectedFinding(null)}
      />
    </div>
  );
}
