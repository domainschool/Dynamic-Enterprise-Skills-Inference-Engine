# Vibe-Coding Build Prompts: Dynamic Enterprise Skills-Inference Engine

Use these prompts sequentially inside your AI coding environment (Lovable, Cursor, Claude Code, Antigravity, Bolt, etc.). Each prompt builds directly on the previous state without breaking existing UI flows.

---

## Tier 1 — MVP 1: Zero-Config Frontend, Local Mock Data & Immediate State Logic

*Goal: Stand up the complete user experience, domain data structures, deterministic scoring logic, and auditability UI with zero external API keys or backend configuration.*

### Prompt 1.1: Project Scaffold, Domain Types & Synthetic Enterprise Dataset

```text
Build a clean, enterprise-grade web application called "Dynamic Enterprise Skills-Inference Engine" using React, TypeScript, and Tailwind CSS (with Lucide icons). Do not connect any external APIs yet—use structured local mock data in `src/data/mockEnterpriseData.ts`.

First, define strict TypeScript interfaces in `src/types/skills.ts`:
1. `TaxonomySkill`: `id` (e.g., "KS120076F95D23Q945"), `name`, `category`, `subcategory`, `description`.
2. `ActivityArtifact`: `id`, `employeeId`, `type` ("project_log" | "role_history" | "course_completion"), `title`, `date` (ISO string), `rawText`, `depthSignal` ("exposure" | "execution" | "architecture_lead").
3. `SkillEvidence`: `id`, `taxonomySkillId`, `artifactId`, `quoteSnippet`, `extractedAction`, `inferredProficiency` ("Foundational" | "Practitioner" | "Advanced"), `confidenceScore` (0-100), `verifiedByHuman` ("pending" | "confirmed" | "flagged").
4. `Employee`: `id`, `name`, `currentTitle`, `department` ("Cloud Engineering" | "FinOps & Risk" | "Data & Analytics" | "Product Operations"), `tenureMonths`, `selfReportedSkills` (string array showing stale profile tags), `inferredEvidence` (SkillEvidence array).
5. `StrategicInitiative`: `id`, `name`, `targetQuarter`, `businessOwner`, `requiredCapabilities`: array of `{ taxonomySkillId: string, minProficiency: "Foundational" | "Practitioner" | "Advanced", headcountNeeded: number }`.

Populate `src/data/mockEnterpriseData.ts` with:
- 20 realistic canonical skills modeled after Lightcast Open Skills & O*NET (covering Cloud Infrastructure, FinOps, Data Governance, SOC2/SOX Compliance, LLM Engineering, Incident Response, Stakeholder Alignment).
- 12 synthetic employees across the 4 departments with realistic stale `selfReportedSkills` vs. rich `ActivityArtifact` records (Jira epics, PR reviews, incident postmortems, LMS course capstones) and pre-linked `SkillEvidence` items spanning recent (last 3 months) to older (24+ months ago) dates.
- 3 Strategic Initiatives (e.g., "Zero-Trust Cloud & FinOps Modernization", "Automated Regulatory & Audit Pipeline", "Enterprise AI Copilot Rollout").

Create the top-level app shell with a left navigation sidebar switching between 3 views:
1. "Workforce Explorer"
2. "Capability Gap Matrix"
3. "Live Inference Sandbox"

```

### Prompt 1.2: Deterministic Proficiency, Recency Decay & Workforce Explorer UI

```text
Create a deterministic scoring utility in `src/utils/skillScoring.ts` that calculates an employee's effective skill profile from their `SkillEvidence` and `ActivityArtifact` timestamps:
- Map proficiency levels to numeric tiers: Foundational = 1, Practitioner = 2, Advanced = 3.
- Apply a transparent recency decay multiplier based on the most recent artifact date for that skill:
  - 0–6 months old: `1.0x` ("Active")
  - 7–18 months old: `0.85x` ("Recent")
  - 19+ months old: `0.65x` ("Dormant — Refresh Recommended")
- Flag "Hidden Talent" whenever an employee has a Practitioner or Advanced inferred skill that is completely missing from their `selfReportedSkills` array.

Now build the "Workforce Explorer" view:
- Top KPI summary bar: Total Employees Analyzed, Hidden Capabilities Discovered (count of un-reported Practitioner+ skills), Stale Profile Drift %, and Pending Human Reviews.
- Search and filter bar by Employee Name, Department, Canonical Skill, or "Hidden Talent Only" toggle.
- Two-pane layout:
  - Left pane: Employee directory cards showing current role, department, and badges for "Hidden Skills Found" and "Dormant Skills".
  - Right pane (Employee Evidence Drawer): Displays side-by-side comparison of "Stale Self-Reported Profile" vs. "Evidence-Backed Inferred Profile". Clicking any inferred skill expands an Audit Trail showing the exact `quoteSnippet`, source artifact type/date, recency status, and interactive buttons to "Confirm Skill" or "Flag / Downgrade" that immediately update React state and recalculate KPIs.

```

### Prompt 1.3: Capability Gap Matrix & Interactive Sandbox (Mock Rule-Based Extractor)

```text
Build the remaining two views using immediate client-side state:

1. "Capability Gap Matrix" view:
- Dropdown selector to pick one of the 3 `StrategicInitiative` targets.
- For each required capability in the selected initiative, compare `headcountNeeded` against current internal supply calculated from `skillScoring.ts`:
  - "Ready Now": Employees meeting `minProficiency` with "Active" or "Recent" status.
  - "Ramp-Up Pool": Employees one tier below `minProficiency` OR meeting proficiency with "Dormant" status.
  - "Net Gap": `max(0, headcountNeeded - Ready Now)`.
- Render a clean comparison table with color-coded status pills ("Surplus", "Balanced", "Critical Gap") and an expandable "View Matched Talent & Ramp-Up Candidates" drawer for each skill row so managers can see who is ready and why.

2. "Live Inference Sandbox" view:
- Allow a user or student to select an existing employee (or create a temporary test employee) and paste a new raw project log, ticket summary, or completed course description.
- Implement a fast, zero-dependency local keyword/phrase matcher in `src/utils/mockExtractor.ts` that maps phrases in the pasted text to our 20 canonical `TaxonomySkill` entries, estimates proficiency based on action verbs ("architected/led" -> Advanced, "built/deployed/resolved" -> Practitioner, "completed course/assisted" -> Foundational), and lets the user click "Append to Employee Ledger" to immediately watch the Workforce Explorer and Capability Gap Matrix update in real time.

```

---

## Tier 2 — MVP 2: Live Server-Side APIs, Real Taxonomy Feeds & Grounded LLM Inference

*Goal: Replace mock extraction and static taxonomy snippets with secure server-side routes, O*NET / Lightcast Open Skills integration, loading skeletons, and strict JSON-grounded LLM inference via `.env`.*

### Prompt 2.1: Environment Setup, Server-Side API Layer & Loading Skeletons

```text
Refactor the application to introduce a secure server-side API layer (Next.js App Router API routes or Express/Node backend endpoints) so API keys never touch the browser.

1. Create `.env.example` and configure server-side environment variables:
   - `LLM_API_KEY` (for Gemini or OpenAI)
   - `LLM_MODEL` (e.g., `gemini-2.5-flash` or `gpt-4o-mini`)
   - `ONET_API_KEY` (for O*NET Web Services v2 `X-API-Key` header)
   - `LIGHTCAST_CLIENT_ID` and `LIGHTCAST_CLIENT_SECRET` (optional OAuth2 credentials for Lightcast Open Skills API)
2. Build a reusable `SkeletonLoader` component set (table row skeletons, employee card skeletons, and evidence drawer pulse states) and wire async loading + error boundary states across Workforce Explorer, Capability Gap Matrix, and the Live Inference Sandbox.
3. Add a system status indicator pill in the top header showing whether the app is running in "Live API Mode" or gracefully falling back to "Cached Taxonomy Mode" if third-party keys are omitted.

```

### Prompt 2.2: Asynchronous O*NET & Lightcast Open Skills Taxonomy Integration

```text
Create a server-side taxonomy service (`src/server/taxonomyService.ts`) and `/api/taxonomy/search` endpoint that grounds skills against live workforce standards:

1. Integrate O*NET Web Services REST endpoints (`https://services.onetcenter.org/ws/...` using the `X-API-Key` header) to fetch occupation skill requirements, work activities, and Hot Technologies for target enterprise roles, including a 250ms retry backoff on HTTP 429 rate limits.
2. Add an adapter for Lightcast Open Skills (handling OAuth2 token caching with `client_id` / `client_secret` and querying canonical skill IDs, categories, and descriptions), with automatic fallback to our local canonical taxonomy JSON if credentials are not configured.
3. Upgrade the "Capability Gap Matrix" so users can either choose a preset Strategic Initiative OR search a real O*NET occupation title (e.g., "Information Security Analysts" or "Software Developers") to dynamically populate target capability benchmarks asynchronously.

```

### Prompt 2.3: Taxonomy-Grounded LLM Inference Endpoint (RAG + Strict Structured Output)

```text
Replace the Tier 1 mock keyword extractor in the "Live Inference Sandbox" and add a "Batch Re-Index Employee" button by creating `/api/inference/extract`:

1. Retrieval-Augmented Grounding Step: Before calling the LLM, retrieve the top 15 candidate `TaxonomySkill` definitions (from the live taxonomy service or cached index) relevant to the incoming `ActivityArtifact` text so the model must map skills to verified canonical IDs rather than inventing labels.
2. Strict JSON Schema Prompting: Call the configured LLM (`LLM_API_KEY`) using structured JSON output mode. Instruct the model to:
   - Extract ONLY skills explicitly supported by the text.
   - Return `taxonomySkillId`, `canonicalName`, `quoteSnippet` (verbatim substring from input), `extractedAction`, `inferredProficiency` ("Foundational" | "Practitioner" | "Advanced"), `confidenceScore` (0-100), and `rationale`.
   - Reject vague buzzwords that lack behavioral evidence.
3. Validate the LLM JSON payload server-side against our TypeScript schema before returning it to the client. Display streaming/step-by-step progress states ("1. Retrieving Canonical Taxonomy -> 2. Extracting Evidence Citations -> 3. Calculating Recency-Adjusted Proficiency") in the UI.

```

---

## Tier 3 — Scaling for Enterprises: Persistent Postgres/Supabase, RBAC Guards & Executive Visualizations

*Goal: Make the prototype multi-tenant, persistent, audit-compliant, and visually compelling for enterprise leadership reviews.*

### Prompt 3.1: Supabase / Postgres Persistence Schema & Row-Level Security

```text
Migrate state persistence from in-memory arrays to Supabase (PostgreSQL) so inferred skill ledgers, human verifications, and initiatives persist across sessions:

1. Generate SQL migration scripts (`supabase/migrations/001_skills_engine.sql`) with normalized tables:
   - `organizations` (`id`, `name`, `industry`, `created_at`)
   - `employees` (`id`, `org_id`, `email`, `full_name`, `current_title`, `department`, `self_reported_skills` jsonb)
   - `activity_artifacts` (`id`, `org_id`, `employee_id`, `type`, `title`, `occurred_at`, `raw_text`, `source_system`)
   - `taxonomy_skills` (`id`, `source` ["lightcast" | "onet" | "custom"], `name`, `category`, `subcategory`, `description`)
   - `inferred_skills` (`id`, `org_id`, `employee_id`, `taxonomy_skill_id`, `artifact_id`, `quote_snippet`, `proficiency`, `confidence_score`, `verification_status`, `verified_by`, `updated_at`)
   - `strategic_initiatives` and `initiative_requirements`
2. Enable Row-Level Security (RLS) policies scoping all queries strictly by `org_id`.
3. Create a one-click "Seed Demo Enterprise Data" server action so instructors and students can populate a fresh database with the 12 synthetic employees and initiatives in one click.

```

### Prompt 3.2: Authentication & Role-Based Middleware Route Guards

```text
Implement enterprise authentication and role-based access control (RBAC) using Supabase Auth and Next.js middleware:

1. Support three distinct enterprise personas via a role-aware session (plus a quick "Demo Persona Switcher" banner for classroom testing):
   - `employee`: Can view their own inferred skill ledger, self-reported profile, and confirm/dispute evidence citations—cannot view peers' raw logs.
   - `manager`: Can view team-level inferred capabilities, approve/verify team skill evidence, and run initiative staffing searches.
   - `hr_admin`: Full access to organization-wide Capability Gap Matrix, batch inference triggers, and custom initiative creation.
2. Add server-side middleware guards protecting `/api/inference/*`, `/api/admin/*`, and restricted dashboard routes, returning clean `401/403` JSON responses and graceful UI permission notices when an unauthorized persona attempts a restricted action.
3. Log all human-in-the-loop skill confirmations/overrides to an `audit_logs` table (`actor_id`, `inferred_skill_id`, `previous_status`, `new_status`, `timestamp`) for HR compliance auditability.

```

### Prompt 3.3: Executive Recharts Visualizations & Unified Dark Mode Theme

```text
Upgrade the analytics experience and visual polish across the entire app:

1. Integrate `Recharts` to add three interactive, responsive visualizations:
   - **Departmental Capability Radar Chart:** Compares average inferred proficiency across core capability pillars (Cloud, Security/Compliance, Data, AI/Automation, Leadership) by department.
   - **Supply vs. Demand Gap Bar Chart:** Stacked horizontal bar chart in the Capability Gap Matrix showing `Ready Now` (emerald), `Ramp-Up Pool` (amber), and `Net Gap` (rose) for each required skill.
   - **Skill Freshness & Decay Distribution:** Area/bar breakdown showing Active (0–6m), Recent (7–18m), and Dormant (19m+) skills across the organization.
2. Implement a unified Light / Dark Mode theme toggle in the top navigation bar (persisted in `localStorage` and respecting `prefers-color-scheme`), ensuring all Tailwind surfaces, borders, Recharts axes/tooltips, and evidence highlight badges maintain high contrast in both themes.
3. Add a CSV/JSON "Export Initiative Staffing Brief" button on the Capability Gap Matrix that downloads a clean summary of matched internal candidates, proficiency tiers, and evidence citations.

```