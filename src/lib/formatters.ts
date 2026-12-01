import type {
  AuditRow,
  AuditStatus,
  BOQItem,
  BOQRiskFlag,
  ComplianceEvaluation,
  OverallVerdict,
  SMEProfile,
  TenderSample,
  VaultDocument,
} from "@/types/tender";

/**
 * Formats a numeric amount in Bangladeshi Taka using standard lakh/crore grouping (3,2,2),
 * e.g., 4500000 -> "৳45,00,000".
 */
export function formatBDT(amount: number): string {
  if (!Number.isFinite(amount)) return "৳0";
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "-" : "";
  const digits = Math.abs(rounded).toString();

  if (digits.length <= 3) {
    return `${sign}৳${digits}`;
  }

  const lastThree = digits.slice(-3);
  const remaining = digits.slice(0, -3);
  const groupedRemaining = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ",");

  return `${sign}৳${groupedRemaining},${lastThree}`;
}

function docStatusToAuditStatus(doc: VaultDocument | undefined): AuditStatus {
  if (!doc || doc.status === "EXPIRED") return "FAIL";
  if (doc.status === "EXPIRING") return "EXPIRING";
  return "PASS";
}

export function evaluateCompliance(
  tender: TenderSample,
  smeProfile: SMEProfile,
  vaultDocs: VaultDocument[]
): ComplianceEvaluation {
  const docMap = new Map(vaultDocs.map((d) => [d.key, d]));

  const rows: AuditRow[] = tender.requirements.map((req) => {
    if (req.key === "liquid_assets") {
      const required = req.requiredAmount ?? 0;
      const actual = smeProfile.liquidAssets;
      const solvencyDoc = docMap.get("bank_solvency");

      let status: AuditStatus = actual >= required ? "PASS" : "FAIL";
      let remediation = "Meets minimum liquid asset / credit line requirement.";

      if (actual < required) {
        remediation = `Shortfall of ${formatBDT(required - actual)}. Update Liquid Assets or arrange bank credit line.`;
      } else if (solvencyDoc?.status === "EXPIRED") {
        status = "FAIL";
        remediation = "Financial amount meets threshold, but Bank Solvency Certificate is EXPIRED.";
      }

      return {
        key: req.key,
        labelEn: req.labelEn,
        labelBn: req.labelBn,
        clauseRef: req.clauseRef,
        clauseExcerptEn: req.clauseExcerptEn,
        clauseExcerptBn: req.clauseExcerptBn,
        requiredDisplay: `>= ${formatBDT(required)}`,
        smeDisplay: formatBDT(actual),
        status,
        remediation,
      };
    }

    if (req.key === "similar_work") {
      const required = req.requiredAmount ?? 0;
      const actual = smeProfile.similarWorkMax;
      const pccDoc = docMap.get("past_completion");

      let status: AuditStatus = actual >= required ? "PASS" : "FAIL";
      let remediation = "Single-contract experience meets PPR-2008 threshold.";

      if (actual < required) {
        remediation = `Experience gap of ${formatBDT(required - actual)} on largest completed contract.`;
      } else if (pccDoc?.status === "EXPIRED") {
        status = "FAIL";
        remediation = "Past Completion Certificate is marked EXPIRED in SME Vault.";
      } else if (pccDoc?.status === "EXPIRING") {
        status = "EXPIRING";
        remediation = "Amount qualifies, but Past Completion dossier is marked EXPIRING.";
      }

      return {
        key: req.key,
        labelEn: req.labelEn,
        labelBn: req.labelBn,
        clauseRef: req.clauseRef,
        clauseExcerptEn: req.clauseExcerptEn,
        clauseExcerptBn: req.clauseExcerptBn,
        requiredDisplay: `>= ${formatBDT(required)}`,
        smeDisplay: `${formatBDT(actual)} (${pccDoc?.status ?? "MISSING"})`,
        status,
        remediation,
      };
    }

    if (req.key === "annual_turnover") {
      const required = req.requiredAmount ?? 0;
      const actual = smeProfile.annualTurnover;
      const status: AuditStatus = actual >= required ? "PASS" : "FAIL";

      return {
        key: req.key,
        labelEn: req.labelEn,
        labelBn: req.labelBn,
        clauseRef: req.clauseRef,
        clauseExcerptEn: req.clauseExcerptEn,
        clauseExcerptBn: req.clauseExcerptBn,
        requiredDisplay: `>= ${formatBDT(required)}`,
        smeDisplay: formatBDT(actual),
        status,
        remediation:
          status === "PASS"
            ? "Average annual turnover exceeds required minimum."
            : `Turnover shortfall of ${formatBDT(required - actual)}.`,
      };
    }

    const linkedDoc = req.requiredDocKey ? docMap.get(req.requiredDocKey) : undefined;
    const status = docStatusToAuditStatus(linkedDoc);

    let remediation = "Verified valid in SME Document Vault.";
    if (status === "EXPIRING") {
      remediation = `Expires ${linkedDoc?.expiryDate ?? "soon"} — renew or refresh before tender closing.`;
    } else if (status === "FAIL") {
      remediation = `Document is EXPIRED (${linkedDoc?.expiryDate ?? "N/A"}). Renewal mandatory before e-GP submission.`;
    }

    return {
      key: req.key,
      labelEn: req.labelEn,
      labelBn: req.labelBn,
      clauseRef: req.clauseRef,
      clauseExcerptEn: req.clauseExcerptEn,
      clauseExcerptBn: req.clauseExcerptBn,
      requiredDisplay: "VALID (Active)",
      smeDisplay: linkedDoc
        ? `${linkedDoc.status} · Exp ${linkedDoc.expiryDate}`
        : "MISSING",
      status,
      remediation,
    };
  });

  const passCount = rows.filter((r) => r.status === "PASS").length;
  const expiringCount = rows.filter((r) => r.status === "EXPIRING").length;
  const failCount = rows.filter((r) => r.status === "FAIL").length;

  let verdict: OverallVerdict = "GO";
  let headline = "Eligible for e-GP Submission";
  let actionSummary =
    "All PPR-2008 financial thresholds and statutory SME Vault documents pass verification.";

  if (failCount > 0) {
    verdict = "NO-GO";
    headline = "Disqualification Risk Detected";
    actionSummary = `${failCount} mandatory requirement${failCount > 1 ? "s" : ""} failed. Submitting as-is risks automatic rejection under PPR-2008.`;
  } else if (expiringCount > 0) {
    verdict = "FIX REQUIRED";
    headline = "Action Required Before Submission";
    actionSummary = `Financial criteria pass, but ${expiringCount} vault document${expiringCount > 1 ? "s are" : " is"} expiring before award/closing.`;
  }

  return {
    verdict,
    rows,
    passCount,
    expiringCount,
    failCount,
    headline,
    actionSummary,
  };
}

export function getBOQRiskFlag(unitRate: number, benchmarkRate: number): BOQRiskFlag {
  if (!Number.isFinite(unitRate) || unitRate <= 0) {
    return "MISSING";
  }
  if (unitRate < benchmarkRate * 0.8) {
    return "LOW_OUTLIER";
  }
  if (unitRate > benchmarkRate * 1.25) {
    return "HIGH_OUTLIER";
  }
  return "OK";
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildBOQChecklistCsv(params: {
  tender: TenderSample;
  smeProfile: SMEProfile;
  compliance: ComplianceEvaluation;
  items: BOQItem[];
  rates: Record<string, number>;
  vatRate: number;
  aitRate: number;
}): string {
  const { tender, smeProfile, compliance, items, rates, vatRate, aitRate } = params;

  const lines: (string | number)[][] = [
    ["TenderLens BD — BOQ & PPR-2008 Compliance Checklist"],
    ["Tender ID", tender.tenderId, "Package No", tender.packageNo],
    ["Procuring Entity", tender.agency, "Deadline", tender.deadline],
    ["SME Bidder", smeProfile.companyName, "e-GP Reg ID", smeProfile.egpRegId],
    ["Overall Compliance Verdict", compliance.verdict, "Pass / Expiring / Fail", `${compliance.passCount} / ${compliance.expiringCount} / ${compliance.failCount}`],
    [],
    ["Item Code", "Description", "Unit", "Quantity", "Benchmark Rate (BDT)", "SME Unit Rate (BDT)", "Line Total (BDT)", "Risk Flag"],
  ];

  let subtotal = 0;

  for (const item of items) {
    const unitRate = rates[item.id] ?? item.defaultUnitRate;
    const safeRate = Number.isFinite(unitRate) && unitRate > 0 ? unitRate : 0;
    const lineTotal = item.quantity * safeRate;
    subtotal += lineTotal;
    const flag = getBOQRiskFlag(safeRate, item.benchmarkRate);

    lines.push([
      item.itemCode,
      item.description,
      item.unit,
      item.quantity,
      item.benchmarkRate,
      safeRate,
      Math.round(lineTotal),
      flag,
    ]);
  }

  const vatAmount = subtotal * (vatRate / 100);
  const aitAmount = subtotal * (aitRate / 100);
  const grandTotal = subtotal + vatAmount + aitAmount;

  lines.push(
    [],
    ["", "", "", "", "", "Base Subtotal (BDT)", Math.round(subtotal), formatBDT(subtotal)],
    ["", "", "", "", "", `Estimated VAT (${vatRate}%)`, Math.round(vatAmount), formatBDT(vatAmount)],
    ["", "", "", "", "", `Estimated AIT (${aitRate}%)`, Math.round(aitAmount), formatBDT(aitAmount)],
    ["", "", "", "", "", "Grand Total (BDT)", Math.round(grandTotal), formatBDT(grandTotal)],
    [],
    ["PPR-2008 Clause Audit Summary"],
    ["Requirement", "Clause Reference", "Tender Threshold", "SME Vault", "Status", "Remediation"]
  );

  for (const row of compliance.rows) {
    lines.push([
      row.labelEn,
      row.clauseRef,
      row.requiredDisplay,
      row.smeDisplay,
      row.status,
      row.remediation,
    ]);
  }

  return lines.map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");
}

export function triggerCsvDownload(filename: string, csvContent: string): void {
  const blob = new Blob(["\uFEFF" + csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
