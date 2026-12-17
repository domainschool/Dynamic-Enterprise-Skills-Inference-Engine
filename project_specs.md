# Project Specification (`project_specs.md`)
## Product: Dynamic Enterprise Skills-Inference Engine

---

## 1. What the User Can Send as Input

Users (Workforce Planners, Engineering/Delivery Managers, HR Admins, and Employees) can provide the following inputs:

- **Employee Profiles & Role Histories:** Employee identifiers, current titles, departments (`Cloud Engineering`, `FinOps & Risk`, `Data & Analytics`, `Product Operations`), tenure, and legacy/self-reported skill tags.
- **Activity Artifacts (Evidence Sources):** Raw timestamped project logs (Jira epics, PR reviews, incident postmortems, architecture docs), role transitions, and completed LMS courses/certifications, pasted or submitted via the **Live Inference Sandbox** or batch-ingested.
- **Strategic Initiatives & Target Role Requirements:** Selection of preset enterprise initiatives (e.g., *Zero-Trust Cloud & FinOps Modernization*, *Automated Regulatory & Audit Pipeline*, *Enterprise AI Copilot Rollout*), custom initiative skill/headcount targets, or live O\*NET occupation title searches (Tier 2+).
- **Search, Filter & Exploration Queries:** Free-text search by employee name, canonical skill, or keyword; filters by department, taxonomy category, recency status (`Active`, `Recent`, `Dormant`), and a `"Hidden Talent Only"` toggle.
- **Human-in-the-Loop Verification Actions:** Direct reviewer actions on any inferred skill citation—`Confirm Skill`, `Flag / Downgrade`, or proficiency/status adjustments—that immediately update the employee's skill ledger and recalculate organizational KPIs.
- **Export & Persona Controls (Tier 3):** Exporting initiative staffing briefs (CSV/JSON) and switching enterprise RBAC personas (`employee`, `manager`, `hr_admin`).

---

## 2. What Workflows Exist

1. **Ingestion & Normalization:**
   - Parse and normalize employee role histories, project logs, and course completion records into structured `ActivityArtifact` records with source type, timestamp, and behavioral depth signals (`exposure`, `execution`, `architecture_lead`).
2. **Taxonomy Grounding & Canonical Mapping:**
   - Map messy workplace shorthand to standardized canonical skill identifiers (`TaxonomySkill`) modeled after **Lightcast Open Skills** (`KS...` IDs, category, subcategory) and **O\*NET** occupation/skill profiles.
   - Tier 1 uses a rich, local canonical taxonomy (20+ enterprise skills); Tier 2 upgrades to live server-side O\*NET Web Services v2 & Lightcast Open Skills APIs with automatic cached fallback.
3. **Proficiency Inference, Recency Decay & Citation Extraction:**
   - Extract verbatim `quoteSnippet`, `extractedAction`, `inferredProficiency` (`Foundational`, `Practitioner`, `Advanced`), and `confidenceScore` (0–100) for every skill claim—enforcing **zero uncited claims**.
   - Apply deterministic recency decay multipliers based on the most recent supporting artifact:
     - `0–6 months`: `1.0x` (**Active**)
     - `7–18 months`: `0.85x` (**Recent**)
     - `19+ months`: `0.65x` (**Dormant — Refresh Recommended**)
   - Automatically detect **Hidden Talent** (Practitioner+ inferred skills absent from `selfReportedSkills`) and **Stale Profile Drift**.
4. **Supply-vs.-Demand Capability Gap Analysis:**
   - Compare current internal inferred supply against strategic initiative or target occupation requirements across three actionable buckets:
     - **Ready Now:** Meets `minProficiency` with `Active` or `Recent` status.
     - **Ramp-Up Pool:** One tier below `minProficiency`, or meets proficiency with `Dormant` status.
     - **Net Gap:** `max(0, headcountNeeded - Ready Now)`.
   - Provide expandable candidate rosters with direct jump-to-evidence links.
5. **Live Inference Sandbox:**
   - Allow users to select an existing employee (or create a temporary test employee), paste raw project logs or course completions, run real-time extraction (deterministic rule-based extractor in Tier 1; RAG + strict JSON-schema LLM extraction in Tier 2), preview cited skill extractions, and **Append to Employee Ledger** to watch Workforce Explorer and Capability Gap Matrix recalculate live.
6. **Human-in-the-Loop Verification & Governance:**
   - Enable immediate confirmation or flagging of evidence citations in the Forensic Profile Inspector, with full audit logging and RBAC route guards in Tier 3.

---

## 3. What Tools Are Being Used

- **Core Frontend Stack:** Vite, React, TypeScript (strict mode, zero `any`), Tailwind CSS, Lucide React (`strokeWidth={1.5}`), and `pnpm` (exclusive package manager).
- **Design System:** Strictly adhering to `instructions/design.md` (**The Forensic Talent Observatory**):
  - Deep obsidian `#0A0A0A` canvas with subtle ambient radial light fields (`#2563EB` and `#14B8A6`).
  - Glassmorphic surfaces (`bg-white/5`, `bg-white/[0.085]`, `backdrop-blur-xl`), generous padding (`p-6` to `p-8`), no heavy solid borders, and expansive soft colored glow **exclusively** on active/selected/focused elements.
  - Custom typography: `Inter` (tight display tracking `-0.025em` to `-0.03em`) + `JetBrains Mono` (tabular numerals, taxonomy IDs, evidence quotes).
  - No default Shadcn or unstyled component primitives.
- **Data & Analytics (Tier 2–3):**
  - **Taxonomy APIs:** O\*NET Web Services v2 (`X-API-Key`) and Lightcast Open Skills (OAuth2), with local cached taxonomy fallback.
  - **LLM Inference (Tier 2):** Server-side Gemini / OpenAI API via `.env` (`LLM_API_KEY`, `LLM_MODEL`) using structured JSON output.
  - **Persistence & Auth (Tier 3):** Supabase (PostgreSQL with Row-Level Security, Supabase Auth, `audit_logs`).
  - **Visualizations (Tier 3):** Recharts (Departmental Capability Radar, Supply vs. Demand Gap Bar, Skill Freshness & Decay Distribution).
- **Deployment & Tooling:** `gh-pages`, GitHub, and GitHub Pages.

---

## 4. What Outputs Are Expected

- **Workforce Explorer View:**
  - Top KPI summary strip with tabular numerals: *Employees Analyzed*, *Hidden Capabilities Found*, *Stale Profile Drift %*, and *Pending Reviews*.
  - Searchable/filterable Employee Roster with Hidden Talent and Dormant Skill indicators.
  - **Forensic Profile & Evidence Inspector** featuring the `ProfileDeltaStrip` (Stale Self-Reported vs. Evidence-Backed Inferred skills) and stacked `EvidenceCitationCard` items with verbatim quotes, source artifact metadata, decay badges, and `Confirm` / `Flag` controls.
- **Capability Gap Matrix View:**
  - Strategic Initiative selector (and O\*NET occupation search in Tier 2) with summary readiness metrics.
  - `InitiativeReadinessRow` list displaying segmented horizontal readiness bars (`Ready Now`, `Ramp-Up Pool`, `Net Gap`), status pills (`Surplus`, `Balanced`, `Critical Gap`), and expandable candidate drawers with one-click navigation to each candidate's evidence ledger.
- **Live Inference Sandbox View:**
  - Interactive artifact input form with sample presets, live extraction preview showing canonical taxonomy mapping, verbatim quote highlights, proficiency rationale, and an **Append to Employee Ledger** action that updates global state in real time.
- **Resilient UI States:**
  - Explicit loading skeletons, empty states, React Error Boundaries, and clear system mode indicators (`Local Mode` / `Cached Taxonomy Mode` / `Live API Mode`).

---

## 5. Where Data Is Stored

- **Tier 1 (MVP):** Structured local synthetic enterprise dataset (`src/data/mockEnterpriseData.ts` containing 20 canonical taxonomy skills, 12 synthetic employees across 4 departments, rich timestamped artifacts/evidence, and 3 strategic initiatives) managed in reactive client-side React state (with optional `localStorage` persistence for user verifications and sandbox additions).
- **Tier 2:** Server-side API layer with in-memory/cached taxonomy index and environment-configured external API credentials (`.env`, never exposed to the client).
- **Tier 3:** Multi-tenant Supabase (PostgreSQL) database with normalized tables (`organizations`, `employees`, `activity_artifacts`, `taxonomy_skills`, `inferred_skills`, `strategic_initiatives`, `initiative_requirements`, `audit_logs`) protected by Row-Level Security (RLS) scoped by `org_id`.

---

## 6. Where the System Will Be Deployed

- **Local Testing First:** All builds and tiers are verified locally via `pnpm run dev` and `pnpm run build` by the user before any remote push or deployment.
- **Static / Frontend Hosting:** **GitHub Pages** (`gh-pages` branch published from `dist` with `base: '/<repo-name>/'` in `vite.config.ts`) only after explicit user confirmation.
- **Backend / Database (Tier 2–3):** Configured server/cloud hosting and Supabase project, provisioned and deployed only after explicit user confirmation.

---

## 7. What "Done" Looks Like

- **Tier 1 (MVP) Acceptance Criteria:**
  - Full interactive **Forensic Talent Observatory** UI strictly matching `design.md` (colors, glassmorphism, typography, spacing, borders, and active-only glows).
  - All 3 primary views (**Workforce Explorer**, **Capability Gap Matrix**, **Live Inference Sandbox**) fully functional with deterministic scoring, recency decay, hidden talent detection, human-in-the-loop `Confirm`/`Flag` state updates, and live ledger appending.
  - Zero TypeScript errors (`tsc --noEmit` passes cleanly with strict mode and zero `any`).
  - Clean production build (`pnpm run build` succeeds with zero warnings/errors).
  - Living documentation (`explainer.md` and `Prompts.md`) updated.
  - Verified locally by the user before any GitHub push, deployment, or Tier 2 expansion.
- **Tier 2 & Tier 3 Acceptance Criteria (Post-MVP, Upon Confirmation):**
  - Secure server-side API routes, O\*NET/Lightcast integration, RAG + structured LLM extraction, Supabase RLS persistence, RBAC guards, and Recharts executive visualizations—each verified locally before moving forward.

