import type { SMEProfile, TenderSample, VaultDocument } from "@/types/tender";

export const SAMPLE_TENDERS: TenderSample[] = [
  {
    id: "lged-road-2026",
    tenderId: "1048293",
    packageNo: "e-GP/LGED/DHAKA/2025-26/W-14",
    agency: "Local Government Engineering Department (LGED)",
    agencyShort: "LGED",
    titleEn:
      "Rehabilitation & Dense Bituminous Carpeting of Savar–Dhamrai Upazila Feeder Road (Ch. 0+000 to Ch. 4+250)",
    titleBn:
      "সাভার–ধামরাই উপজেলা সংযোগ সড়কের পুনর্বাসন ও ডেন্স বিটুমিনাস কার্পেটিং কাজ (চেইনেজ ০+০০০ হইতে ৪+২৫০)",
    procurementType: "Works",
    procurementMethod: "OTM (e-GP National)",
    location: "Savar Upazila, Dhaka",
    deadline: "2026-12-18 14:00 BST",
    estimatedCost: 14850000,
    vatRate: 7.5,
    aitRate: 5.0,
    sourceLabel: "e-GP Sample 01 · LGED Rural Road Maintenance IFT",
    requirements: [
      {
        key: "liquid_assets",
        labelEn: "Liquid Assets / Credit Line",
        labelBn: "তরল সম্পদ / ক্রেডিট লাইন",
        clauseRef: "PPR-2008 Rule 48(2) · ITT 15.1(b)",
        clauseExcerptEn:
          "Minimum liquid assets or working capital / credit line of BDT 45,00,000 verified by a scheduled bank.",
        clauseExcerptBn:
          "দরপত্রদাতার ন্যূনতম তরল সম্পদ অথবা ব্যাংক ক্রেডিট লাইন ৪৫,০০,০০০/- টাকা থাকিতে হইবে।",
        requiredAmount: 4500000,
      },
      {
        key: "similar_work",
        labelEn: "Similar Work Experience",
        labelBn: "সদৃশ কাজের অভিজ্ঞতা",
        clauseRef: "PPR-2008 Rule 48(3) · ITT 14.1(b)",
        clauseExcerptEn:
          "Satisfactory completion of at least 1 bituminous road rehabilitation contract valued at BDT 75,00,000+ within last 5 years.",
        clauseExcerptBn:
          "বিগত ৫ বৎসরে ন্যূনতম ৭৫,০০,০০০/- টাকা মূল্যের অন্তত ১টি সড়ক পুনর্বাসন কাজের সমাপ্তি সনদ।",
        requiredAmount: 7500000,
        requiredDocKey: "past_completion",
      },
      {
        key: "annual_turnover",
        labelEn: "Average Annual Turnover",
        labelBn: "গড় বার্ষিক টার্নওভার",
        clauseRef: "PPR-2008 Rule 48(4) · ITT 14.1(a)",
        clauseExcerptEn:
          "Minimum average annual construction turnover of BDT 1,50,00,000 over the best 3 years in the last 5 years.",
        clauseExcerptBn:
          "বিগত ৫ বৎসরের শ্রেষ্ঠ ৩ বৎসরের গড় বার্ষিক নির্মাণ টার্নওভার ন্যূনতম ১,৫০,০০,০০০/- টাকা।",
        requiredAmount: 15000000,
      },
      {
        key: "trade_license",
        labelEn: "Valid Trade License",
        labelBn: "হালনাগাদ ট্রেড লাইসেন্স",
        clauseRef: "PPR-2008 Rule 47(1)(a) · ITT 12.1(a)",
        clauseExcerptEn:
          "Up-to-date renewed Trade License covering Civil Engineering / Road Construction works.",
        clauseExcerptBn:
          "সিভিল ইঞ্জিনিয়ারিং/সড়ক নির্মাণ শ্রেণিভুক্ত হালনাগাদ ও নবায়নকৃত বৈধ ট্রেড লাইসেন্স।",
        requiredDocKey: "trade_license",
      },
      {
        key: "tin",
        labelEn: "e-TIN & Income Tax Clearance",
        labelBn: "ই-টিআইএন ও আয়কর সনদ",
        clauseRef: "PPR-2008 Rule 47(1)(b) · ITT 12.1(b)",
        clauseExcerptEn:
          "Valid 12-digit e-TIN Certificate with FY 2025–26 Income Tax Return submission proof.",
        clauseExcerptBn:
          "বৈধ ১২ ডিজিটের ই-টিআইএন সনদ এবং হালনাগাদ আয়কর রিটার্ন দাখিলের প্রমাণপত্র।",
        requiredDocKey: "tin",
      },
      {
        key: "bin_vat",
        labelEn: "BIN / VAT Registration",
        labelBn: "ভ্যাট নিবন্ধন (BIN)",
        clauseRef: "PPR-2008 Rule 47(1)(c) · ITT 12.1(c)",
        clauseExcerptEn:
          "Valid 13-digit Business Identification Number (BIN) issued by NBR.",
        clauseExcerptBn:
          "জাতীয় রাজস্ব বোর্ড (NBR) কর্তৃক প্রদত্ত ১৩ ডিজিটের বৈধ ভ্যাট নিবন্ধন সনদ।",
        requiredDocKey: "bin_vat",
      },
      {
        key: "bank_solvency",
        labelEn: "Bank Solvency Certificate",
        labelBn: "ব্যাংক সলভেন্সি সনদ",
        clauseRef: "PPR-2008 Rule 48(2)(c) · TDS 15.1",
        clauseExcerptEn:
          "Unconditional Bank Solvency Certificate issued within 28 days prior to tender submission deadline.",
        clauseExcerptBn:
          "দরপত্র দাখিলের পূর্ববর্তী ২৮ দিনের মধ্যে ইস্যুকৃত শর্তহীন ব্যাংক সলভেন্সি সনদ।",
        requiredDocKey: "bank_solvency",
      },
    ],
    boqItems: [
      {
        id: "lged-1",
        itemCode: "RW-01",
        description: "Roadway Earthwork Excavation & Subgrade Compaction (95% MDD)",
        unit: "m³",
        quantity: 1450,
        benchmarkRate: 420,
        defaultUnitRate: 435,
      },
      {
        id: "lged-2",
        itemCode: "RW-02",
        description: "Improved Sub-Base Course with Crushed Brick/Stone Aggregate (150mm)",
        unit: "m³",
        quantity: 980,
        benchmarkRate: 3450,
        defaultUnitRate: 3500,
      },
      {
        id: "lged-3",
        itemCode: "RW-03",
        description: "Water Bound Macadam (WBM) Base Course Compaction",
        unit: "m³",
        quantity: 740,
        benchmarkRate: 4850,
        defaultUnitRate: 3400, // Deliberate low outlier (<80% of benchmark)
      },
      {
        id: "lged-4",
        itemCode: "RW-04",
        description: "Bituminous Prime Coat (Cutback MC-30 @ 1.0 L/m²)",
        unit: "m²",
        quantity: 15800,
        benchmarkRate: 135,
        defaultUnitRate: 140,
      },
      {
        id: "lged-5",
        itemCode: "RW-05",
        description: "Dense Bituminous Carpeting (40mm Thick, 60/70 Grade Bitumen)",
        unit: "m²",
        quantity: 15800,
        benchmarkRate: 690,
        defaultUnitRate: 920, // Deliberate high outlier (>125% of benchmark)
      },
      {
        id: "lged-6",
        itemCode: "RW-06",
        description: "Thermoplastic Reflectorized Road Centerline & Edge Marking",
        unit: "Rm",
        quantity: 4250,
        benchmarkRate: 210,
        defaultUnitRate: 205,
      },
    ],
  },
  {
    id: "dphe-water-2026",
    tenderId: "1051940",
    packageNo: "e-GP/DPHE/RAJ/2025-26/G-08",
    agency: "Department of Public Health Engineering (DPHE)",
    agencyShort: "DPHE",
    titleEn:
      "Supply, Installation & Commissioning of Solar-Powered Submersible Pumping Units & uPVC Distribution Network",
    titleBn:
      "সৌরশক্তি চালিত সাবমার্সিবল পাম্পিং ইউনিট ও ইউপিভিসি পাইপলাইন সরবরাহ, স্থাপন ও কমিশনিং",
    procurementType: "Goods",
    procurementMethod: "OTM (e-GP National)",
    location: "Paba & Godagari Upazila, Rajshahi",
    deadline: "2026-12-22 15:00 BST",
    estimatedCost: 19200000,
    vatRate: 15.0,
    aitRate: 4.0,
    sourceLabel: "e-GP Sample 02 · DPHE Water Supply Equipment Tender",
    requirements: [
      {
        key: "liquid_assets",
        labelEn: "Liquid Assets / Credit Line",
        labelBn: "তরল সম্পদ / ক্রেডিট লাইন",
        clauseRef: "PPR-2008 Rule 48(2) · ITT 15.1(b)",
        clauseExcerptEn:
          "Minimum liquid assets or unconditional bank credit commitment of BDT 75,00,000.",
        clauseExcerptBn:
          "সরবরাহকারীর ন্যূনতম ৭৫,০০,০০০/- টাকার তরল সম্পদ বা ব্যাংক ক্রেডিট সুবিধা থাকিতে হইবে।",
        requiredAmount: 7500000,
      },
      {
        key: "similar_work",
        labelEn: "Similar Work Experience",
        labelBn: "সদৃশ সরবরাহ অভিজ্ঞতা",
        clauseRef: "PPR-2008 Rule 48(3) · ITT 14.1(b)",
        clauseExcerptEn:
          "Completion of at least 1 electro-mechanical water supply / solar pumping contract >= BDT 1,20,00,000.",
        clauseExcerptBn:
          "ন্যূনতম ১,২০,০০,০০০/- টাকা মূল্যের অনুরূপ পাম্পিং ও পানি সরবরাহ প্রকল্পের সমাপ্তি সনদ।",
        requiredAmount: 12000000,
        requiredDocKey: "past_completion",
      },
      {
        key: "annual_turnover",
        labelEn: "Average Annual Turnover",
        labelBn: "গড় বার্ষিক টার্নওভার",
        clauseRef: "PPR-2008 Rule 48(4) · ITT 14.1(a)",
        clauseExcerptEn:
          "Minimum average annual supply turnover of BDT 2,20,00,000 in the preceding 3 fiscal years.",
        clauseExcerptBn:
          "বিগত ৩ অর্থবৎসরের গড় বার্ষিক সরবরাহ টার্নওভার ন্যূনতম ২,২০,০০,০০০/- টাকা।",
        requiredAmount: 22000000,
      },
      {
        key: "trade_license",
        labelEn: "Valid Trade License",
        labelBn: "হালনাগাদ ট্রেড লাইসেন্স",
        clauseRef: "PPR-2008 Rule 47(1)(a) · ITT 12.1(a)",
        clauseExcerptEn:
          "Valid Trade License explicitly permitting Electro-Mechanical & Water Supply Equipment.",
        clauseExcerptBn:
          "ইলেকট্রো-মেকানিক্যাল ও পানি সরবরাহ যন্ত্রপাতি ব্যবসার বৈধ হালনাগাদ ট্রেড লাইসেন্স।",
        requiredDocKey: "trade_license",
      },
      {
        key: "tin",
        labelEn: "e-TIN & Income Tax Clearance",
        labelBn: "ই-টিআইএন ও আয়কর সনদ",
        clauseRef: "PPR-2008 Rule 47(1)(b) · ITT 12.1(b)",
        clauseExcerptEn:
          "Valid e-TIN Certificate and current fiscal year Income Tax Clearance Certificate.",
        clauseExcerptBn:
          "হালনাগাদ আয়কর পরিশোধ সনদসহ বৈধ ই-টিআইএন (e-TIN) সনদপত্র।",
        requiredDocKey: "tin",
      },
      {
        key: "bin_vat",
        labelEn: "BIN / VAT Registration",
        labelBn: "ভ্যাট নিবন্ধন (BIN)",
        clauseRef: "PPR-2008 Rule 47(1)(c) · ITT 12.1(c)",
        clauseExcerptEn:
          "Valid 13-digit NBR BIN Certificate and Mushak 9.1 compliance history.",
        clauseExcerptBn:
          "জাতীয় রাজস্ব বোর্ডের ১৩ ডিজিটের বৈধ ভ্যাট (BIN) নিবন্ধন সনদ।",
        requiredDocKey: "bin_vat",
      },
      {
        key: "bank_solvency",
        labelEn: "Bank Solvency Certificate",
        labelBn: "ব্যাংক সলভেন্সি সনদ",
        clauseRef: "PPR-2008 Rule 48(2)(c) · TDS 15.1",
        clauseExcerptEn:
          "Scheduled Bank Solvency Certificate matching the package liquidity requirement.",
        clauseExcerptBn:
          "নির্ধারিত তারল্য সক্ষমতার স্বপক্ষে তফসিলি ব্যাংকের হালনাগাদ সলভেন্সি সনদ।",
        requiredDocKey: "bank_solvency",
      },
    ],
    boqItems: [
      {
        id: "dphe-1",
        itemCode: "WS-01",
        description: "7.5 HP Solar Submersible Turbine Pump Set (SS-304 Impeller)",
        unit: "Nos",
        quantity: 12,
        benchmarkRate: 325000,
        defaultUnitRate: 330000,
      },
      {
        id: "dphe-2",
        itemCode: "WS-02",
        description: "Mono-Crystalline Solar PV Array (9.6 kWp) with MPPT Controller",
        unit: "Sets",
        quantity: 12,
        benchmarkRate: 510000,
        defaultUnitRate: 515000,
      },
      {
        id: "dphe-3",
        itemCode: "WS-03",
        description: "uPVC Class-D Pressure Pipe (110mm Dia, BSTI Certified)",
        unit: "Rm",
        quantity: 6400,
        benchmarkRate: 780,
        defaultUnitRate: 760,
      },
      {
        id: "dphe-4",
        itemCode: "WS-04",
        description: "Automatic Inline Chlorine Dosing & Residual Monitoring Unit",
        unit: "Nos",
        quantity: 12,
        benchmarkRate: 92000,
        defaultUnitRate: 128000, // Deliberate high outlier
      },
      {
        id: "dphe-5",
        itemCode: "WS-05",
        description: "Borehole Testing, Pressure Hydro-Test & Commissioning",
        unit: "Lot",
        quantity: 12,
        benchmarkRate: 65000,
        defaultUnitRate: 0, // Deliberate missing rate
      },
    ],
  },
];

export const DEFAULT_SME_PROFILE: SMEProfile = {
  companyName: "Padma Civil & Infra Ltd.",
  egpRegId: "eGP-SME-40918",
  category: "Class-A Civil & Electro-Mechanical SME",
  liquidAssets: 5200000,
  similarWorkMax: 8500000,
  annualTurnover: 16500000,
};

export const DEFAULT_VAULT_DOCS: VaultDocument[] = [
  {
    id: "doc-trade",
    key: "trade_license",
    name: "Trade License (DNCC)",
    issuingAuthority: "Dhaka North City Corporation",
    docNumber: "TRAD/DNCC/048219/2026",
    expiryDate: "2027-06-30",
    status: "VALID",
  },
  {
    id: "doc-tin",
    key: "tin",
    name: "e-TIN & Income Tax Clearance",
    issuingAuthority: "National Board of Revenue (NBR)",
    docNumber: "TIN-5849-2011-7742",
    expiryDate: "2027-06-30",
    status: "VALID",
  },
  {
    id: "doc-bin",
    key: "bin_vat",
    name: "BIN / VAT Registration (13-Digit)",
    issuingAuthority: "NBR VAT Online",
    docNumber: "BIN-002948172-0103",
    expiryDate: "2027-12-31",
    status: "VALID",
  },
  {
    id: "doc-solvency",
    key: "bank_solvency",
    name: "Bank Solvency Certificate",
    issuingAuthority: "Sonali Bank PLC · Corporate Branch",
    docNumber: "SBL/CORP/SOLV/2026-119",
    expiryDate: "2026-12-10",
    status: "EXPIRING",
  },
  {
    id: "doc-pcc",
    key: "past_completion",
    name: "Past Completion Certificates",
    issuingAuthority: "LGED District Executive Engineer",
    docNumber: "LGED/PCC/2025-882",
    expiryDate: "2028-03-31",
    status: "VALID",
  },
];

export function createCustomPdfTender(fileName: string, fileSizeBytes: number): TenderSample {
  const base = SAMPLE_TENDERS[0];
  const sizeKb = Math.max(1, Math.round(fileSizeBytes / 1024));
  const cleanTitle = fileName.replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim();

  return {
    ...base,
    id: `custom-${fileName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    tenderId: "1053712",
    packageNo: "e-GP/LOCAL-PDF/2025-26/SCAN-01",
    titleEn: cleanTitle
      ? `${cleanTitle} (Client-Side Simulated e-GP Extraction)`
      : "Uploaded Tender Document (Client-Side Simulated Extraction)",
    titleBn: "আপলোডকৃত পিডিএফ দরপত্র দলিল (রাউন্ড ১ ক্লায়েন্ট-সাইড সিমুলেশন)",
    sourceLabel: `Local PDF: ${fileName} (${sizeKb} KB · Round 1 Simulated Audit)`,
  };
}
