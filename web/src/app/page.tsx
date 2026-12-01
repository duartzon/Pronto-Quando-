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
        <HeroShowcase
          data={auditData}
          onOpenVault={handleOpenVault}
          onSelectFinding={handleSelectFinding}
        />

        <SectionHolderOne
          data={auditData}
          onOpenVault={handleOpenVault}
          onSelectFinding={handleSelectFinding}
        />

        <DarkGradientStatsBand kpis={auditData.kpis} onOpenVault={handleOpenVault} />

        <SectionHolderTwo data={auditData} onOpenVault={handleOpenVault} />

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
