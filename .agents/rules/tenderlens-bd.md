---
trigger: always_on
---
# TenderLens BD — Round 1 Rules (Aethermind 2026)

## 1. Hard Contest Compliance (Disqualification Guardrail)
- **STRICTLY STATIC FRONTEND ONLY until Dec 11, 2026 at 12:00 PM BST.**
- NEVER create `src/app/api/**`, Server Actions (`'use server'`), Supabase clients, database schemas, Python files, or live LLM/OCR API calls during Round 1.
- All tender scans, PPR-2008 eligibility checks, BOQ calculations, and vault states MUST run client-side from `src/data/mockTenders.ts` and React state.
- Export static-friendly Next.js (`output: 'export'` or pure client components deployable to Vercel with zero env vars).

## 2. Visual Design System (Swiss Editorial Gov-Tech — No AI Slop)
- **Zero neon gradients, zero glassmorphism, zero dark-purple SaaS clichés.**
- **Palette:** Matte archival paper background (`#F8F9FA`), pure white cards (`#FFFFFF`) with crisp `1px solid #E2E8F0` hairline borders, deep emerald ink primary (`#064E3B`), slate charcoal text (`#0F172A`), muted metadata (`#475569`), semantic status pills (`#065F46` Pass, `#991B1B` Fail, `#92400E` Expiring).
- **Typography:** `Inter` + `Noto Sans Bengali` for bilingual Bangla/English copy; `JetBrains Mono` with `tabular-nums` for all BDT amounts, Tender IDs, dates, and PPR-2008 clause numbers.

## 3. Engineering Discipline (Simplicity First)
- Minimum code that solves the 4 core screens. No speculative abstractions, no auth flows, no settings pages, no unused components.
- Every BDT currency figure must use Bangladeshi lakh/crore formatting (e.g., `৳45,00,000`).
