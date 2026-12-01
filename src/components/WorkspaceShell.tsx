"use client";

import { useMemo, useState } from "react";
import {
  createCustomPdfTender,
  DEFAULT_SME_PROFILE,
  DEFAULT_VAULT_DOCS,
  SAMPLE_TENDERS,
} from "@/data/mockTenders";
import { evaluateCompliance, formatBDT } from "@/lib/formatters";
import type {
  SMEProfile,
  TenderSample,
  VaultDocument,
  WorkspaceTabId,
} from "@/types/tender";
import { StatusPill, verdictToTone } from "@/components/StatusPill";
import { TenderScannerTab } from "@/components/TenderScannerTab";
import { ComplianceScorecardTab } from "@/components/ComplianceScorecardTab";
import { BoqCostingTab } from "@/components/BoqCostingTab";
import { SmeVaultTab } from "@/components/SmeVaultTab";

const TABS: {
  id: WorkspaceTabId;
  label: string;
  shortNum: string;
}[] = [
  { id: "scanner", label: "Tender Scanner", shortNum: "01" },
  { id: "scorecard", label: "Compliance Scorecard", shortNum: "02" },
  { id: "boq", label: "BOQ Costing & Risk", shortNum: "03" },
  { id: "vault", label: "SME Document Vault", shortNum: "04" },
];

function formatClosingCountdown(deadline: string): string {
  // Deadline format: "YYYY-MM-DD HH:mm BST"
  const datePart = deadline.split(" ")[0];
  const closingMs = Date.parse(`${datePart}T14:00:00+06:00`);
  const refMs = Date.parse("2026-12-01T23:00:00+06:00");
  if (!Number.isFinite(closingMs)) return deadline;
  const days = Math.max(0, Math.ceil((closingMs - refMs) / (1000 * 60 * 60 * 24)));
  return `${days}d remaining · ${datePart}`;
}

export function WorkspaceShell() {
  const [activeTab, setActiveTab] = useState<WorkspaceTabId>("scanner");
  const [customTender, setCustomTender] = useState<TenderSample | null>(null);
  const [activeTenderId, setActiveTenderId] = useState<string>(SAMPLE_TENDERS[0].id);

  const [smeProfile, setSmeProfile] = useState<SMEProfile>(DEFAULT_SME_PROFILE);
  const [vaultDocs, setVaultDocs] = useState<VaultDocument[]>(DEFAULT_VAULT_DOCS);

  const [boqRatesByTender, setBoqRatesByTender] = useState<
    Record<string, Record<string, number>>
  >({});
  const [taxOverrides, setTaxOverrides] = useState<
    Record<string, { vatRate: number; aitRate: number }>
  >({});

  const activeTender = useMemo(() => {
    if (customTender && customTender.id === activeTenderId) {
      return customTender;
    }
    return SAMPLE_TENDERS.find((t) => t.id === activeTenderId) ?? SAMPLE_TENDERS[0];
  }, [activeTenderId, customTender]);

  const evaluation = useMemo(
    () => evaluateCompliance(activeTender, smeProfile, vaultDocs),
    [activeTender, smeProfile, vaultDocs]
  );

  const currentBoqRates = boqRatesByTender[activeTender.id] ?? {};
  const currentTaxes = taxOverrides[activeTender.id] ?? {
    vatRate: activeTender.vatRate,
    aitRate: activeTender.aitRate,
  };

  const handleScanComplete = (
    tender: TenderSample,
    newCustomTender?: TenderSample
  ) => {
    if (newCustomTender) {
      setCustomTender(newCustomTender);
    }
    setActiveTenderId(tender.id);
    setActiveTab("scorecard");
  };

  const handleRateChange = (itemId: string, nextRate: number) => {
    setBoqRatesByTender((prev) => ({
      ...prev,
      [activeTender.id]: {
        ...(prev[activeTender.id] ?? {}),
        [itemId]: nextRate,
      },
    }));
  };

  const handleResetRates = () => {
    setBoqRatesByTender((prev) => {
      const copy = { ...prev };
      delete copy[activeTender.id];
      return copy;
    });
    setTaxOverrides((prev) => {
      const copy = { ...prev };
      delete copy[activeTender.id];
      return copy;
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0F172A]">
      {/* Slim 52px Sticky Top Utility Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex min-h-[52px] max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:flex-nowrap sm:px-6 sm:py-0">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#064E3B] text-[10px] font-semibold text-white"
            >
              TL
            </span>
            <h1 className="text-sm font-semibold tracking-tight text-[#0F172A]">
              TenderLens BD
            </h1>
            <span className="hidden h-3.5 w-px bg-[#E2E8F0] md:inline-block" />
            <span className="hidden text-xs text-[#64748B] md:inline">
              e-GP Eligibility &amp; BOQ Audit
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                IFT
              </span>
              <span className="font-mono-tabular font-medium text-[#0F172A]">
                #{activeTender.tenderId}
              </span>
              <span className="text-[#64748B]">· {activeTender.agencyShort}</span>
            </div>

            <span className="hidden h-3.5 w-px bg-[#E2E8F0] md:inline-block" />

            <span className="font-mono-tabular hidden text-[#475569] md:inline">
              {formatClosingCountdown(activeTender.deadline)}
            </span>

            <span className="hidden h-3.5 w-px bg-[#E2E8F0] lg:inline-block" />

            <span className="font-mono-tabular hidden text-[#475569] lg:inline">
              Liquidity {formatBDT(smeProfile.liquidAssets)}
            </span>

            <StatusPill
              label={evaluation.verdict}
              tone={verdictToTone(evaluation.verdict)}
            />
          </div>
        </div>

        {/* Clean 4-Tab Navigation Strip */}
        <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
          <nav
            aria-label="Workspace Tabs"
            className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#064E3B] ${
                    isActive
                      ? "border-[#064E3B] text-[#064E3B]"
                      : "border-transparent text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  <span className="font-mono-tabular text-[11px] text-[#64748B]">
                    {tab.shortNum}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Workspace Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === "scanner" && (
          <TenderScannerTab
            samples={SAMPLE_TENDERS}
            activeTender={activeTender}
            onScanComplete={handleScanComplete}
            createCustomTender={createCustomPdfTender}
          />
        )}

        {activeTab === "scorecard" && (
          <ComplianceScorecardTab
            tender={activeTender}
            evaluation={evaluation}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === "boq" && (
          <BoqCostingTab
            tender={activeTender}
            smeProfile={smeProfile}
            evaluation={evaluation}
            rates={currentBoqRates}
            vatRate={currentTaxes.vatRate}
            aitRate={currentTaxes.aitRate}
            onRateChange={handleRateChange}
            onVatChange={(vatRate) =>
              setTaxOverrides((prev) => ({
                ...prev,
                [activeTender.id]: {
                  vatRate,
                  aitRate: currentTaxes.aitRate,
                },
              }))
            }
            onAitChange={(aitRate) =>
              setTaxOverrides((prev) => ({
                ...prev,
                [activeTender.id]: {
                  vatRate: currentTaxes.vatRate,
                  aitRate,
                },
              }))
            }
            onResetRates={handleResetRates}
          />
        )}

        {activeTab === "vault" && (
          <SmeVaultTab
            smeProfile={smeProfile}
            vaultDocs={vaultDocs}
            onUpdateProfile={(patch) =>
              setSmeProfile((prev) => ({ ...prev, ...patch }))
            }
            onUpdateDoc={(docId, patch) =>
              setVaultDocs((prev) =>
                prev.map((d) => (d.id === docId ? { ...d, ...patch } : d))
              )
            }
            onResetDefaults={() => {
              setSmeProfile(DEFAULT_SME_PROFILE);
              setVaultDocs(DEFAULT_VAULT_DOCS);
            }}
            onNavigateTab={setActiveTab}
          />
        )}
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-[11px] text-[#64748B] sm:px-6">
          <span>
            TenderLens BD · Aethermind 2026 · Track 2.5 · UN SDG 9.3
          </span>
          <span className="font-mono-tabular">
            Static Round 1 · Client-Side PPR-2008 Audit · MIT
          </span>
        </div>
      </footer>
    </div>
  );
}
