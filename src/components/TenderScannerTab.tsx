"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Upload } from "lucide-react";
import type { TenderSample } from "@/types/tender";
import { formatBDT } from "@/lib/formatters";
import { StatusPill } from "@/components/StatusPill";

interface TenderScannerTabProps {
  samples: TenderSample[];
  activeTender: TenderSample;
  onScanComplete: (tender: TenderSample, customTenderToStore?: TenderSample) => void;
  createCustomTender: (fileName: string, fileSizeBytes: number) => TenderSample;
}

const SCAN_STAGES = [
  {
    id: 1,
    offsetMs: "000ms",
    durationMs: "375ms",
    title: "Bilingual OCR",
    detail: "Bangla Unicode & e-GP table extraction",
  },
  {
    id: 2,
    offsetMs: "375ms",
    durationMs: "375ms",
    title: "Clause Extraction",
    detail: "IFT / TDS eligibility thresholds mapped",
  },
  {
    id: 3,
    offsetMs: "750ms",
    durationMs: "375ms",
    title: "PPR-2008 Rule Audit",
    detail: "Liquidity, turnover & SME Vault verification",
  },
  {
    id: 4,
    offsetMs: "1125ms",
    durationMs: "375ms",
    title: "BOQ Check",
    detail: "Market benchmark & variance scan",
  },
];

const STAGE_DURATION_MS = 375; // 4 * 375ms = 1,500ms total

export function TenderScannerTab({
  samples,
  activeTender,
  onScanComplete,
  createCustomTender,
}: TenderScannerTabProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const [isDragging, setIsDragging] = useState(false);
  const [scanningLabel, setScanningLabel] = useState<string | null>(null);
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(-1);
  const [dropError, setDropError] = useState<string | null>(null);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const runDeterministicScan = (
    targetTender: TenderSample,
    label: string,
    customTender?: TenderSample
  ) => {
    clearTimers();
    setDropError(null);
    setScanningLabel(label);
    setCurrentStageIndex(0);

    SCAN_STAGES.forEach((_, idx) => {
      if (idx > 0) {
        const t = window.setTimeout(() => {
          setCurrentStageIndex(idx);
        }, idx * STAGE_DURATION_MS);
        timersRef.current.push(t);
      }
    });

    const completeTimer = window.setTimeout(() => {
      setCurrentStageIndex(SCAN_STAGES.length);
      const transitionTimer = window.setTimeout(() => {
        setScanningLabel(null);
        setCurrentStageIndex(-1);
        onScanComplete(targetTender, customTender);
      }, 200);
      timersRef.current.push(transitionTimer);
    }, SCAN_STAGES.length * STAGE_DURATION_MS);

    timersRef.current.push(completeTimer);
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") {
      setDropError("Invalid file type. Select a .pdf e-GP tender document.");
      return;
    }
    const generated = createCustomTender(file.name, file.size);
    runDeterministicScan(generated, file.name, generated);
  };

  const isScanning = scanningLabel !== null;

  return (
    <div className="space-y-6">
      {/* Document Dropzone */}
      <section className="rounded-md border border-[#E2E8F0] bg-white p-5">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-base font-medium text-[#0F172A]">
              IFT / TDS Document Ingestion
            </h2>
            <p className="mt-0.5 text-xs text-[#475569]">
              Drop a local Bangladesh e-GP PDF or run a pre-parsed procurement schedule below.
            </p>
          </div>
          <span className="font-mono-tabular text-[11px] text-[#64748B]">
            Client-side Round 1 simulation
          </span>
        </div>

        <div
          role="button"
          tabIndex={0}
          aria-label="Upload e-GP tender PDF"
          onClick={() => !isScanning && fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !isScanning) {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!isScanning) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (!isScanning) {
              handleFile(e.dataTransfer.files?.[0]);
            }
          }}
          className={`flex cursor-pointer items-center justify-between gap-4 rounded border border-dashed px-5 py-6 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#064E3B] ${
            isDragging
              ? "border-[#064E3B] bg-[#ECFDF5]"
              : "border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#064E3B]"
          } ${isScanning ? "pointer-events-none opacity-60" : ""}`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            className="hidden"
            onChange={(e) => {
              handleFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <div className="flex items-center gap-3.5">
            <Upload
              className="h-4 w-4 shrink-0 text-[#475569]"
              strokeWidth={1.75}
            />
            <div>
              <p className="text-sm font-medium text-[#0F172A]">
                Drop e-GP IFT / TDS PDF or browse local file
              </p>
              <p className="font-mono-tabular mt-0.5 text-xs text-[#64748B]">
                .pdf only · Metadata inspected locally · Zero external upload
              </p>
            </div>
          </div>
          <span className="hidden rounded border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] sm:inline-block">
            Select PDF
          </span>
        </div>

        {dropError && (
          <p className="mt-2.5 text-xs font-medium text-[#991B1B]">{dropError}</p>
        )}

        {/* 1.5s Deterministic Monospace Log Trace */}
        {isScanning && (
          <div
            aria-live="polite"
            className="mt-4 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4"
          >
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
              <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-wider text-[#064E3B]">
                PPR-2008 Deterministic Trace · 1500ms
              </span>
              <span className="font-mono-tabular text-[11px] text-[#475569]">
                {scanningLabel}
              </span>
            </div>

            <div className="space-y-1.5 font-mono-tabular text-xs">
              {SCAN_STAGES.map((stage, idx) => {
                const isDone = currentStageIndex > idx;
                const isActive = currentStageIndex === idx;
                return (
                  <div
                    key={stage.id}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded px-2 py-1 ${
                      isActive
                        ? "bg-white text-[#0F172A]"
                        : isDone
                        ? "text-[#0F172A]"
                        : "text-[#64748B]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-14 text-[11px] text-[#64748B]">
                        [{stage.offsetMs}]
                      </span>
                      <span className="inline-flex w-12 items-center gap-1 text-[11px] font-medium">
                        {isDone ? (
                          <span className="inline-flex items-center gap-1 text-[#065F46]">
                            <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                            PASS
                          </span>
                        ) : isActive ? (
                          <span className="text-[#064E3B]">EXEC</span>
                        ) : (
                          <span>WAIT</span>
                        )}
                      </span>
                      <span className="font-medium">{stage.title}</span>
                      <span className="hidden text-[#475569] sm:inline">
                        — {stage.detail}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#64748B]">
                      {isDone ? stage.durationMs : isActive ? "..." : "—"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 2 Sample e-GP Tenders */}
      <section>
        <div className="mb-3 flex items-baseline justify-between">
          <h3 className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
            Sample e-GP Procurement Schedules
          </h3>
          <span className="font-mono-tabular text-xs text-[#475569]">
            Loaded: IFT #{activeTender.tenderId}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {samples.map((sample) => {
            const isSelected = activeTender.id === sample.id;
            const liquidReq = sample.requirements.find((r) => r.key === "liquid_assets");
            const workReq = sample.requirements.find((r) => r.key === "similar_work");

            return (
              <div
                key={sample.id}
                className={`flex flex-col justify-between rounded-md border bg-white p-5 transition-colors ${
                  isSelected ? "border-[#064E3B]" : "border-[#E2E8F0]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono-tabular font-medium text-[#064E3B]">
                        IFT #{sample.tenderId}
                      </span>
                      <span className="text-[#64748B]">· {sample.agencyShort}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <StatusPill label={sample.procurementType} tone="neutral" />
                      {isSelected && <StatusPill label="ACTIVE" tone="pass" />}
                    </div>
                  </div>

                  <h4 className="mt-2.5 text-sm font-semibold leading-snug text-[#0F172A]">
                    {sample.titleEn}
                  </h4>
                  <p className="font-bn mt-1.5 text-xs text-[#475569]">
                    {sample.titleBn}
                  </p>

                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#E2E8F0] pt-3.5 text-xs">
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                        Package Ref
                      </dt>
                      <dd className="font-mono-tabular mt-0.5 text-[#0F172A]">
                        {sample.packageNo}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                        Closing Date
                      </dt>
                      <dd className="font-mono-tabular mt-0.5 text-[#0F172A]">
                        {sample.deadline}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                        Liquid Asset Threshold
                      </dt>
                      <dd className="font-mono-tabular mt-0.5 font-medium text-[#0F172A]">
                        {formatBDT(liquidReq?.requiredAmount ?? 0)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                        Similar Work Threshold
                      </dt>
                      <dd className="font-mono-tabular mt-0.5 font-medium text-[#0F172A]">
                        {formatBDT(workReq?.requiredAmount ?? 0)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5">
                  <span className="font-mono-tabular text-[11px] text-[#64748B]">
                    {sample.requirements.length} PPR-2008 clauses · {sample.boqItems.length} BOQ lines
                  </span>
                  <button
                    type="button"
                    disabled={isScanning}
                    onClick={() => runDeterministicScan(sample, sample.sourceLabel)}
                    className="rounded bg-[#064E3B] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#053D2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Scan &amp; Run PPR-2008 Audit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
