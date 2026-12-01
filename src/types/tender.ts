export type WorkspaceTabId = "scanner" | "scorecard" | "boq" | "vault";

export type DocumentStatus = "VALID" | "EXPIRING" | "EXPIRED";

export type AuditStatus = "PASS" | "FAIL" | "EXPIRING";

export type OverallVerdict = "GO" | "NO-GO" | "FIX REQUIRED";

export type RequirementKey =
  | "liquid_assets"
  | "similar_work"
  | "annual_turnover"
  | "trade_license"
  | "tin"
  | "bin_vat"
  | "bank_solvency";

export type VaultDocumentKey =
  | "trade_license"
  | "tin"
  | "bin_vat"
  | "bank_solvency"
  | "past_completion";

export interface TenderRequirement {
  key: RequirementKey;
  labelEn: string;
  labelBn: string;
  clauseRef: string;
  clauseExcerptEn: string;
  clauseExcerptBn: string;
  requiredAmount?: number;
  requiredDocKey?: VaultDocumentKey;
}

export interface BOQItem {
  id: string;
  itemCode: string;
  description: string;
  unit: string;
  quantity: number;
  benchmarkRate: number;
  defaultUnitRate: number;
}

export interface TenderSample {
  id: string;
  tenderId: string;
  packageNo: string;
  agency: string;
  agencyShort: string;
  titleEn: string;
  titleBn: string;
  procurementType: "Works" | "Goods";
  procurementMethod: string;
  location: string;
  deadline: string;
  estimatedCost: number;
  vatRate: number;
  aitRate: number;
  sourceLabel: string;
  requirements: TenderRequirement[];
  boqItems: BOQItem[];
}

export interface SMEProfile {
  companyName: string;
  egpRegId: string;
  category: string;
  liquidAssets: number;
  similarWorkMax: number;
  annualTurnover: number;
}

export interface VaultDocument {
  id: string;
  key: VaultDocumentKey;
  name: string;
  issuingAuthority: string;
  docNumber: string;
  expiryDate: string;
  status: DocumentStatus;
}

export interface AuditRow {
  key: RequirementKey;
  labelEn: string;
  labelBn: string;
  clauseRef: string;
  clauseExcerptEn: string;
  clauseExcerptBn: string;
  requiredDisplay: string;
  smeDisplay: string;
  status: AuditStatus;
  remediation: string;
}

export interface ComplianceEvaluation {
  verdict: OverallVerdict;
  rows: AuditRow[];
  passCount: number;
  expiringCount: number;
  failCount: number;
  headline: string;
  actionSummary: string;
}

export type BOQRiskFlag = "OK" | "LOW_OUTLIER" | "HIGH_OUTLIER" | "MISSING";
