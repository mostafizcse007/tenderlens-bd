# TenderLens BD

**Aethermind 2026 · Track 2.5 · UN SDG 9.3**  
*Bilingual Bangladesh e-GP Tender Compliance, PPR-2008 Eligibility Audit & BOQ Risk Workspace for SMEs*

---

## Round 1 Static-Only Notice

> **Important Contest Compliance Notice (Round 1):**  
> Until **December 11, 2026 at 12:00 PM BST**, this repository is a **strictly static client-side frontend prototype** (`output: 'export'`).  
> - Zero backend routes (`src/app/api/**`), zero Server Actions, zero databases, zero Python scripts, and zero live LLM or OCR API calls exist in this Round 1 build.  
> - All tender ingestion, bilingual Bangla/English clause mapping, PPR-2008 eligibility checks, BOQ unit-rate calculations, CSV exports, and SME Document Vault states execute deterministically in browser React state using `src/data/mockTenders.ts`.

---

## Workspace Features (4 Core Tabs)

1. **Tender Scanner (`01`)**
   - Local `.pdf` dropzone (client-side metadata inspection only) and two pre-parsed Bangladesh e-GP tender samples:
     - **Sample 1:** LGED Rural Road Maintenance IFT (`e-GP ID 1048293`, bilingual Bangla/English clauses)
     - **Sample 2:** DPHE Water Supply Equipment Tender (`e-GP ID 1051940`)
   - 1.5-second 4-stage deterministic audit stepper (*Bilingual OCR → Clause Extraction → PPR-2008 Rule Audit → BOQ Check*) that loads the active tender into the workspace.
2. **Compliance Scorecard (`02`)**
   - Live `GO` / `NO-GO` / `FIX REQUIRED` verdict banner synchronized directly with the SME Document Vault.
   - Clause-by-clause PPR-2008 / e-GP ITT audit matrix covering Liquid Assets, Similar Work Experience, Annual Turnover, Trade License, e-TIN, BIN/VAT, and Bank Solvency.
3. **BOQ Costing & Risk Table (`03`)**
   - Inline editable SME unit rates and VAT/AIT percentages with real-time recalculation of line totals, Base Subtotal, VAT, AIT, and Grand Total in Bangladeshi lakh/crore format (`৳XX,XX,XXX`).
   - Automatic deterministic pricing risk flags (`OK`, `LOW OUTLIER`, `HIGH OUTLIER`, `MISSING RATE`) and client-side RFC-4180 `.csv` checklist export.
4. **SME Document Vault (`04`)**
   - Editable SME company profile, financial capacities, and 5-document statutory expiry tracker (`VALID`, `EXPIRING`, `EXPIRED`) with instant reactive feedback to the Compliance Scorecard.

---

## Local Development & Static Build

```bash
npm install
npm run dev      # Local dev server at http://localhost:3000
npm run lint     # ESLint verification
npx tsc --noEmit # TypeScript strict typecheck
npm run build    # Generates static export in ./out (zero env vars required)
```

---

## License

This project is licensed under the **MIT License** — see [LICENSE](./LICENSE).

---

## Rule 7.2 — AI & Development Tools Disclosure

In compliance with **Aethermind 2026 Rule 7.2**, we disclose the AI and developer tooling used in creating this Round 1 static prototype:
- **AI Coding Assistant:** Google Antigravity IDE / Gemini agent used for architecture planning, TypeScript/Next.js component scaffolding, Swiss editorial UI styling, and verification checks.
- **No Live Runtime AI in Round 1:** All OCR stages, PPR-2008 rule evaluations, and BOQ risk detections shown in the Round 1 application are **deterministic client-side simulations** over curated mock e-GP datasets (`src/data/mockTenders.ts`); no generative AI APIs or external inference endpoints are called at runtime.
