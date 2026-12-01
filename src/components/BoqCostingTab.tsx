"use client";

import { AlertTriangle, Download, RotateCcw } from "lucide-react";
import type { ComplianceEvaluation, SMEProfile, TenderSample } from "@/types/tender";
import {
  buildBOQChecklistCsv,
  formatBDT,
  getBOQRiskFlag,
  triggerCsvDownload,
} from "@/lib/formatters";
import {
  boqRiskLabel,
  boqRiskToTone,
  StatusPill,
} from "@/components/StatusPill";

interface BoqCostingTabProps {
  tender: TenderSample;
  smeProfile: SMEProfile;
  evaluation: ComplianceEvaluation;
  rates: Record<string, number>;
  vatRate: number;
  aitRate: number;
  onRateChange: (itemId: string, nextRate: number) => void;
  onVatChange: (nextVat: number) => void;
  onAitChange: (nextAit: number) => void;
  onResetRates: () => void;
}

export function BoqCostingTab({
  tender,
  smeProfile,
  evaluation,
  rates,
  vatRate,
  aitRate,
  onRateChange,
  onVatChange,
  onAitChange,
  onResetRates,
}: BoqCostingTabProps) {
  const computedRows = tender.boqItems.map((item) => {
    const rawRate = rates[item.id] ?? item.defaultUnitRate;
    const unitRate = Number.isFinite(rawRate) && rawRate > 0 ? rawRate : 0;
    const lineTotal = item.quantity * unitRate;
    const flag = getBOQRiskFlag(unitRate, item.benchmarkRate);
    const variancePct =
      item.benchmarkRate > 0 && unitRate > 0
        ? ((unitRate - item.benchmarkRate) / item.benchmarkRate) * 100
        : null;

    return {
      item,
      unitRate,
      lineTotal,
      flag,
      variancePct,
    };
  });

  const subtotal = computedRows.reduce((acc, row) => acc + row.lineTotal, 0);
  const vatAmount = subtotal * (vatRate / 100);
  const aitAmount = subtotal * (aitRate / 100);
  const grandTotal = subtotal + vatAmount + aitAmount;
  const flaggedCount = computedRows.filter((r) => r.flag !== "OK").length;

  const handleExportCsv = () => {
    const csv = buildBOQChecklistCsv({
      tender,
      smeProfile,
      compliance: evaluation,
      items: tender.boqItems,
      rates,
      vatRate,
      aitRate,
    });
    triggerCsvDownload(`tenderlens-boq-${tender.tenderId}.csv`, csv);
  };

  return (
    <div className="space-y-5">
      {/* Header Strip & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-medium text-[#0F172A]">
            BOQ Costing &amp; Variance Ledger
          </h2>
          <p className="mt-0.5 text-xs text-[#475569]">
            IFT #{tender.tenderId} · Click any SME unit rate to recalculate bid totals and
            PPR-2008 anomaly flags.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onResetRates}
            className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#064E3B]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#475569]" strokeWidth={1.75} />
            Reset Rates
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded bg-[#064E3B] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#053D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-1"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            Export CSV Checklist
          </button>
        </div>
      </div>

      {/* Unified 4-Column Financial Summary Ledger */}
      <section className="grid grid-cols-1 divide-y divide-[#E2E8F0] overflow-hidden rounded-md border border-[#E2E8F0] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        <div className="p-4">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
            Base Subtotal
          </div>
          <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#0F172A]">
            {formatBDT(subtotal)}
          </div>
          <div className="font-mono-tabular mt-0.5 text-[11px] text-[#64748B]">
            Official Est {formatBDT(tender.estimatedCost)}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="boq-vat-pct"
              className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
            >
              VAT Rate (%)
            </label>
            <input
              id="boq-vat-pct"
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={vatRate}
              onChange={(e) => onVatChange(Math.max(0, Number(e.target.value) || 0))}
              className="font-mono-tabular w-16 rounded border border-transparent bg-[#F8FAFC] px-2 py-0.5 text-right text-xs font-medium text-[#0F172A] transition-colors hover:border-[#E2E8F0] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>
          <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#0F172A]">
            {formatBDT(vatAmount)}
          </div>
          <div className="font-mono-tabular mt-0.5 text-[11px] text-[#64748B]">
            {vatRate}% applied on base
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <label
              htmlFor="boq-ait-pct"
              className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]"
            >
              AIT Rate (%)
            </label>
            <input
              id="boq-ait-pct"
              type="number"
              min={0}
              max={100}
              step={0.5}
              value={aitRate}
              onChange={(e) => onAitChange(Math.max(0, Number(e.target.value) || 0))}
              className="font-mono-tabular w-16 rounded border border-transparent bg-[#F8FAFC] px-2 py-0.5 text-right text-xs font-medium text-[#0F172A] transition-colors hover:border-[#E2E8F0] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
            />
          </div>
          <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#0F172A]">
            {formatBDT(aitAmount)}
          </div>
          <div className="font-mono-tabular mt-0.5 text-[11px] text-[#64748B]">
            {aitRate}% statutory tax
          </div>
        </div>

        <div className="bg-[#ECFDF5]/60 p-4">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#065F46]">
            Grand Total (Incl. VAT &amp; AIT)
          </div>
          <div className="font-mono-tabular mt-1 text-lg font-semibold text-[#064E3B]">
            {formatBDT(grandTotal)}
          </div>
          <div className="font-mono-tabular mt-0.5 text-[11px] text-[#065F46]">
            {flaggedCount === 0
              ? "0 BOQ variance flags"
              : `${flaggedCount} BOQ variance flag${flaggedCount > 1 ? "s" : ""}`}
          </div>
        </div>
      </section>

      {flaggedCount > 0 && (
        <div className="flex items-center gap-2 rounded border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2 text-xs text-[#92400E]">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span>
            BOQ Variance: {flaggedCount} item{flaggedCount > 1 ? "s fall" : " falls"} outside
            benchmark range (&lt;80% abnormally low or &gt;125% above benchmark) or lack a unit
            rate.
          </span>
        </div>
      )}

      {/* Editable Financial Ledger Table */}
      <section className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] border-collapse text-left text-xs">
            <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <tr className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                <th className="px-4 py-2.5">Code</th>
                <th className="px-4 py-2.5">BOQ Item Description</th>
                <th className="px-3 py-2.5 text-right">Qty</th>
                <th className="px-3 py-2.5">Unit</th>
                <th className="px-4 py-2.5 text-right">Benchmark</th>
                <th className="px-4 py-2.5 text-right">SME Unit Rate</th>
                <th className="px-4 py-2.5 text-right">Line Total</th>
                <th className="px-4 py-2.5">BOQ Variance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {computedRows.map(({ item, unitRate, lineTotal, flag, variancePct }) => (
                <tr key={item.id} className="transition-colors hover:bg-[#F8FAFC]">
                  <td className="font-mono-tabular whitespace-nowrap px-4 py-3 font-medium text-[#064E3B]">
                    {item.itemCode}
                  </td>
                  <td className="px-4 py-3 text-[#0F172A]">{item.description}</td>
                  <td className="font-mono-tabular whitespace-nowrap px-3 py-3 text-right text-[#0F172A]">
                    {item.quantity.toLocaleString("en-IN")}
                  </td>
                  <td className="font-mono-tabular whitespace-nowrap px-3 py-3 text-[#64748B]">
                    {item.unit}
                  </td>
                  <td className="font-mono-tabular whitespace-nowrap px-4 py-3 text-right text-[#475569]">
                    {formatBDT(item.benchmarkRate)}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <input
                      type="number"
                      min={0}
                      step={10}
                      aria-label={`Unit rate for ${item.itemCode}`}
                      value={unitRate}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        onRateChange(item.id, Number.isFinite(val) && val >= 0 ? val : 0);
                      }}
                      className="font-mono-tabular w-28 rounded border border-transparent bg-[#F8FAFC] px-2.5 py-1.5 text-right text-xs font-medium text-[#0F172A] transition-colors hover:border-[#CBD5E1] focus:border-[#064E3B] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#064E3B]"
                    />
                  </td>
                  <td className="font-mono-tabular whitespace-nowrap px-4 py-3 text-right font-medium text-[#0F172A]">
                    {formatBDT(lineTotal)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <StatusPill
                        label={boqRiskLabel(flag)}
                        tone={boqRiskToTone(flag)}
                      />
                      {variancePct !== null && flag !== "OK" && (
                        <span className="font-mono-tabular whitespace-nowrap text-[11px] text-[#64748B]">
                          {variancePct > 0 ? "+" : ""}
                          {variancePct.toFixed(0)}%
                        </span>
                      )}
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
