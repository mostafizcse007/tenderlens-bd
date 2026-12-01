"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import type {
  DocumentStatus,
  SMEProfile,
  VaultDocument,
  WorkspaceTabId,
} from "@/types/tender";
import { formatBDT } from "@/lib/formatters";
import { docStatusToTone, StatusPill } from "@/components/StatusPill";

interface SmeVaultTabProps {
  smeProfile: SMEProfile;
  vaultDocs: VaultDocument[];
  onUpdateProfile: (patch: Partial<SMEProfile>) => void;
  onUpdateDoc: (docId: string, patch: Partial<VaultDocument>) => void;
  onResetDefaults: () => void;
  onNavigateTab: (tab: WorkspaceTabId) => void;
}

const STATUS_OPTIONS: DocumentStatus[] = ["VALID", "EXPIRING", "EXPIRED"];

export function SmeVaultTab({
  smeProfile,
  vaultDocs,
  onUpdateProfile,
  onUpdateDoc,
  onResetDefaults,
  onNavigateTab,
}: SmeVaultTabProps) {
  return (
    <div className="space-y-5">
      {/* Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-medium text-[#0F172A]">
            SME Qualification Vault
          </h2>
          <p className="mt-0.5 text-xs text-[#475569]">
            Changes to financial capacity or document status immediately update the PPR-2008
            Scorecard verdict in the top bar.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#064E3B]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#475569]" strokeWidth={1.75} />
            Reset Demo Defaults
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("scorecard")}
            className="inline-flex items-center gap-1.5 rounded bg-[#064E3B] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#053D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-1"
          >
            View Scorecard
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Editable SME Profile & Financial Capacities */}
      <section className="rounded-md border border-[#E2E8F0] bg-white p-5">
        <h3 className="border-b border-[#E2E8F0] pb-3 text-sm font-medium text-[#0F172A]">
          Bidder Credentials &amp; Financial Thresholds
        </h3>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="vault-company-name"
              className="block text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
            >
              Company Name
            </label>
            <input
              id="vault-company-name"
              type="text"
              value={smeProfile.companyName}
              onChange={(e) => onUpdateProfile({ companyName: e.target.value })}
              className="mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>

          <div>
            <label
              htmlFor="vault-egp-id"
              className="block text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
            >
              e-GP Registration ID
            </label>
            <input
              id="vault-egp-id"
              type="text"
              value={smeProfile.egpRegId}
              onChange={(e) => onUpdateProfile({ egpRegId: e.target.value })}
              className="font-mono-tabular mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>

          <div>
            <label
              htmlFor="vault-category"
              className="block text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
            >
              SME Category
            </label>
            <input
              id="vault-category"
              type="text"
              value={smeProfile.category}
              onChange={(e) => onUpdateProfile({ category: e.target.value })}
              className="mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="vault-liquid-assets"
                className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
              >
                Liquid Assets (BDT)
              </label>
              <span className="font-mono-tabular text-xs font-medium text-[#064E3B]">
                {formatBDT(smeProfile.liquidAssets)}
              </span>
            </div>
            <input
              id="vault-liquid-assets"
              type="number"
              min={0}
              step={100000}
              value={smeProfile.liquidAssets}
              onChange={(e) =>
                onUpdateProfile({
                  liquidAssets: Math.max(0, Number(e.target.value) || 0),
                })
              }
              className="font-mono-tabular mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="vault-similar-work"
                className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
              >
                Max Similar Work (BDT)
              </label>
              <span className="font-mono-tabular text-xs font-medium text-[#064E3B]">
                {formatBDT(smeProfile.similarWorkMax)}
              </span>
            </div>
            <input
              id="vault-similar-work"
              type="number"
              min={0}
              step={100000}
              value={smeProfile.similarWorkMax}
              onChange={(e) =>
                onUpdateProfile({
                  similarWorkMax: Math.max(0, Number(e.target.value) || 0),
                })
              }
              className="font-mono-tabular mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="vault-annual-turnover"
                className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
              >
                Annual Turnover (BDT)
              </label>
              <span className="font-mono-tabular text-xs font-medium text-[#064E3B]">
                {formatBDT(smeProfile.annualTurnover)}
              </span>
            </div>
            <input
              id="vault-annual-turnover"
              type="number"
              min={0}
              step={500000}
              value={smeProfile.annualTurnover}
              onChange={(e) =>
                onUpdateProfile({
                  annualTurnover: Math.max(0, Number(e.target.value) || 0),
                })
              }
              className="font-mono-tabular mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>
        </div>
      </section>

      {/* Statutory Document Expiry Ledger */}
      <section className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white">
        <div className="border-b border-[#E2E8F0] px-5 py-3.5">
          <h3 className="text-sm font-medium text-[#0F172A]">
            Statutory Document Expiry Ledger
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <tr className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                <th className="px-5 py-2.5">Statutory Document</th>
                <th className="px-4 py-2.5">Certificate Ref</th>
                <th className="px-4 py-2.5">Expiry Date</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-5 py-2.5">Vault State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {vaultDocs.map((doc) => (
                <tr key={doc.id} className="transition-colors hover:bg-[#F8FAFC]">
                  <td className="px-5 py-3">
                    <div className="font-medium text-[#0F172A]">{doc.name}</div>
                    <div className="text-[11px] text-[#64748B]">{doc.issuingAuthority}</div>
                  </td>
                  <td className="px-4 py-2.5">
                    <input
                      type="text"
                      aria-label={`${doc.name} reference number`}
                      value={doc.docNumber}
                      onChange={(e) => onUpdateDoc(doc.id, { docNumber: e.target.value })}
                      className="font-mono-tabular w-48 rounded border border-transparent bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
                    />
                  </td>
                  <td className="px-4 py-2.5">
                    <input
                      type="date"
                      aria-label={`${doc.name} expiry date`}
                      value={doc.expiryDate}
                      onChange={(e) => onUpdateDoc(doc.id, { expiryDate: e.target.value })}
                      className="font-mono-tabular rounded border border-transparent bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill label={doc.status} tone={docStatusToTone(doc.status)} />
                  </td>
                  <td className="px-5 py-2.5">
                    <div className="inline-flex rounded border border-[#E2E8F0] bg-[#F8FAFC] p-0.5">
                      {STATUS_OPTIONS.map((option) => {
                        const active = doc.status === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => onUpdateDoc(doc.id, { status: option })}
                            className={`font-mono-tabular rounded px-2.5 py-1 text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#064E3B] ${
                              active
                                ? "bg-[#064E3B] text-white"
                                : "text-[#475569] hover:text-[#0F172A]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
