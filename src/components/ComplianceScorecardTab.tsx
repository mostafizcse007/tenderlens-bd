"use client";

import { ArrowRight } from "lucide-react";
import type { ComplianceEvaluation, TenderSample, WorkspaceTabId } from "@/types/tender";
import { auditStatusToTone, StatusPill, verdictToTone } from "@/components/StatusPill";

interface ComplianceScorecardTabProps {
  tender: TenderSample;
  evaluation: ComplianceEvaluation;
  onNavigateTab: (tab: WorkspaceTabId) => void;
}

export function ComplianceScorecardTab({
  tender,
  evaluation,
  onNavigateTab,
}: ComplianceScorecardTabProps) {
  const accentBorder =
    evaluation.verdict === "GO"
      ? "border-l-[#065F46]"
      : evaluation.verdict === "NO-GO"
      ? "border-l-[#991B1B]"
      : "border-l-[#92400E]";

  const responsivenessLabel =
    evaluation.verdict === "GO"
      ? "Responsive · Eligible for e-GP Submission"
      : evaluation.verdict === "NO-GO"
      ? "Non-Responsive · PPR-2008 Disqualification Risk"
      : "Conditionally Responsive · Renewal Required Before Closing";

  return (
    <div className="space-y-5">
      {/* Compact Verdict & Tender Context Strip */}
      <section
        className={`rounded-md border border-[#E2E8F0] border-l-4 bg-white p-5 ${accentBorder}`}
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusPill
                label={evaluation.verdict}
                tone={verdictToTone(evaluation.verdict)}
              />
              <span className="text-sm font-medium text-[#0F172A]">
                {responsivenessLabel}
              </span>
            </div>

            <p className="mt-1.5 text-xs text-[#475569]">{evaluation.actionSummary}</p>

            <div className="mt-3.5 border-t border-[#E2E8F0] pt-3">
              <div className="font-mono-tabular text-[11px] text-[#64748B]">
                IFT #{tender.tenderId} · {tender.packageNo} · {tender.agencyShort}
              </div>
              <h2 className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                {tender.titleEn}
              </h2>
              <p className="font-bn mt-1 text-xs text-[#475569]">{tender.titleBn}</p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
            <div className="font-mono-tabular flex items-center gap-3 text-xs">
              <span className="text-[#065F46]">
                <strong>{evaluation.passCount}</strong> Pass
              </span>
              <span className="text-[#CBD5E1]">/</span>
              <span className="text-[#92400E]">
                <strong>{evaluation.expiringCount}</strong> Expiring
              </span>
              <span className="text-[#CBD5E1]">/</span>
              <span className="text-[#991B1B]">
                <strong>{evaluation.failCount}</strong> Fail
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab("vault")}
                className="rounded border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#064E3B]"
              >
                Resolve in SME Vault
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab("boq")}
                className="inline-flex items-center gap-1.5 rounded bg-[#064E3B] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#053D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-1"
              >
                Inspect BOQ
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PPR-2008 Clause-by-Clause Eligibility Matrix */}
      <section className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E8F0] px-5 py-3.5">
          <h3 className="text-sm font-medium text-[#0F172A]">
            PPR-2008 Eligibility Matrix
          </h3>
          <span className="text-xs text-[#64748B]">
            Synchronized live with SME Document Vault
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <tr className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                <th className="px-5 py-2.5">Criterion &amp; Bilingual Clause</th>
                <th className="px-4 py-2.5">PPR-2008 Clause</th>
                <th className="px-4 py-2.5 text-right">Threshold</th>
                <th className="px-4 py-2.5 text-right">SME Vault</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-5 py-2.5">Finding</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {evaluation.rows.map((row) => (
                <tr key={row.key} className="align-top transition-colors hover:bg-[#F8FAFC]">
                  <td className="max-w-sm px-5 py-3.5">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-medium text-[#0F172A]">{row.labelEn}</span>
                      <span className="font-bn text-[11px] text-[#064E3B]">
                        {row.labelBn}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#475569]">
                      {row.clauseExcerptEn}
                    </p>
                    <p className="font-bn mt-0.5 text-[11px] text-[#475569]">
                      {row.clauseExcerptBn}
                    </p>
                  </td>
                  <td className="font-mono-tabular whitespace-nowrap px-4 py-3.5 text-[11px] text-[#475569]">
                    {row.clauseRef}
                  </td>
                  <td className="font-mono-tabular whitespace-nowrap px-4 py-3.5 text-right font-medium text-[#0F172A]">
                    {row.requiredDisplay}
                  </td>
                  <td className="font-mono-tabular whitespace-nowrap px-4 py-3.5 text-right text-[#0F172A]">
                    {row.smeDisplay}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusPill
                      label={row.status}
                      tone={auditStatusToTone(row.status)}
                    />
                  </td>
                  <td className="max-w-xs px-5 py-3.5 text-xs leading-relaxed text-[#475569]">
                    {row.remediation}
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
