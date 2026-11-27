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
      {/* Section 1: Announcement Bar + Sticky Navbar with Mega-Dropdown */}
      <NavbarAndBanner kpis={auditData.kpis} onOpenVault={handleOpenVault} />

      <main className="flex-1">
        {/* Section 2: Hero + Interactive 3-Tab Showcase Frame & Floating Forensic Agent Card */}
        <HeroShowcase data={auditData} onOpenVault={handleOpenVault} />

        {/* Sections 3, 4, 5A, 5B, 5C & 6 wrapped in Left 4px Spectrum Rail Holder 1 */}
        <SectionHolderOne
          data={auditData}
          onOpenVault={handleOpenVault}
          onSelectFinding={handleSelectFinding}
        />

        {/* Sections 7 & 8: Combined Dark Purple-Navy Gradient Metrics Strip + 2 White Action Cards */}
        <DarkGradientStatsBand kpis={auditData.kpis} onOpenVault={handleOpenVault} />

        {/* Sections 9, 10 & 11 wrapped in Left 4px Spectrum Rail Holder 2 */}
        <SectionHolderTwo data={auditData} onOpenVault={handleOpenVault} />

        {/* Sections 12, 13, 14, 15 + Section 16 Footer */}
        <BottomSections
          data={auditData}
          onOpenVault={handleOpenVault}
          onSelectFinding={handleSelectFinding}
        />
      </main>

      {/* Full Interactive Evidence Vault & Ledger Modal */}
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
