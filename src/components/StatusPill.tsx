import type { AuditStatus, BOQRiskFlag, DocumentStatus, OverallVerdict } from "@/types/tender";

type PillTone = "pass" | "fail" | "warning" | "neutral";

const TONE_CLASSES: Record<PillTone, string> = {
  pass: "bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]",
  fail: "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
  warning: "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
  neutral: "bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]",
};

export function StatusPill({
  label,
  tone,
  mono = true,
}: {
  label: string;
  tone: PillTone;
  mono?: boolean;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded border px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider ${
        mono ? "font-mono-tabular" : ""
      } ${TONE_CLASSES[tone]}`}
    >
      {label}
    </span>
  );
}

export function verdictToTone(verdict: OverallVerdict): PillTone {
  if (verdict === "GO") return "pass";
  if (verdict === "NO-GO") return "fail";
  return "warning";
}

export function auditStatusToTone(status: AuditStatus): PillTone {
  if (status === "PASS") return "pass";
  if (status === "FAIL") return "fail";
  return "warning";
}

export function docStatusToTone(status: DocumentStatus): PillTone {
  if (status === "VALID") return "pass";
  if (status === "EXPIRED") return "fail";
  return "warning";
}

export function boqRiskToTone(flag: BOQRiskFlag): PillTone {
  if (flag === "OK") return "pass";
  if (flag === "MISSING") return "fail";
  return "warning";
}

export function boqRiskLabel(flag: BOQRiskFlag): string {
  switch (flag) {
    case "OK":
      return "WITHIN RANGE";
    case "MISSING":
      return "RATE MISSING";
    case "LOW_OUTLIER":
      return "ABNORMALLY LOW";
    case "HIGH_OUTLIER":
      return "ABOVE BENCHMARK";
  }
}
