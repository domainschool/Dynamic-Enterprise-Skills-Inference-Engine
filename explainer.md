# Living Architecture & Domain Documentation (`explainer.md`)
## Dynamic Enterprise Skills-Inference Engine — Tier 1 MVP

---

## 1. Architecture Overview

The **Dynamic Enterprise Skills-Inference Engine** is built as a modular, strict-TypeScript React + Vite + Tailwind CSS application designed around **The Forensic Talent Observatory** design system (`instructions/design.md`).

### Directory Structure
- `src/types/skills.ts` — Strict domain interfaces (`TaxonomySkill`, `ActivityArtifact`, `SkillEvidence`, `Employee`, `StrategicInitiative`, `EvaluatedSkill`, `CapabilityGapRow`, `ExtractedSkillDraft`). Zero `any` types.
- `src/data/mockEnterpriseData.ts` — Synthetic enterprise dataset with 20 canonical Lightcast/O\*NET-modeled skills, 12 employees across 4 departments (`Cloud Engineering`, `FinOps & Risk`, `Data & Analytics`, `Product Operations`), timestamped project/course/role artifacts, and 3 strategic initiatives.
- `src/utils/skillScoring.ts` — Deterministic scoring engine for proficiency tiers, recency decay, Hidden Talent detection, Stale Profile Drift %, and supply-vs.-demand gap math.
- `src/utils/mockExtractor.ts` — Zero-dependency deterministic rule-based extractor mapping raw workplace text to canonical taxonomy IDs with verbatim sentence quotes and verb-based proficiency estimation.
- `src/components/` — Modular Observatory UI:
  - `Sidebar.tsx` — Glassmorphic left navigation rail with Local Taxonomy Mode status.
  - `WorkforceExplorer.tsx`, `ProfileDeltaStrip.tsx`, `EvidenceCitationCard.tsx` — Forensic employee audit trail and human-in-the-loop verification.
  - `CapabilityGapMatrix.tsx`, `InitiativeReadinessRow.tsx` — Segmented readiness bars and expandable candidate drawers.
  - `LiveInferenceSandbox.tsx` — Real-time extraction preview and ledger append workflow.
  - `ErrorBoundary.tsx` — Graceful fallback UI.

---

## 2. Core Domain Logic

### Deterministic Recency Decay
Every inferred skill is anchored to its most recent unflagged `ActivityArtifact` date:
- **0–6 months:** `1.0x` (**Active**)
- **7–18 months:** `0.85x` (**Recent**)
- **19+ months:** `0.65x` (**Dormant — Refresh Recommended**)

### Hidden Talent & Stale Profile Drift
- **Hidden Talent:** Flagged whenever an employee holds an unflagged `Practitioner` (tier 2) or `Advanced` (tier 3) inferred skill that is absent from their `selfReportedSkills`.
- **Stale Profile Drift %:** Percentage of `selfReportedSkills` across the workforce that lack corroborating Active/Recent project or course evidence.

### Capability Gap Analysis
For each required capability in a `StrategicInitiative`:
- **Ready Now:** Employees meeting `minProficiency` with `Active` or `Recent` status.
- **Ramp-Up Pool:** Employees one tier below `minProficiency`, OR meeting proficiency with `Dormant` status.
- **Net Gap:** `max(0, headcountNeeded - Ready Now)`.

