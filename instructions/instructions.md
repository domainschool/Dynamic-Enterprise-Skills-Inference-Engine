```markdown
# Agent Instructions (`instructions.md`) — Dynamic Enterprise Skills-Inference Engine

You are an AI software engineering agent building the **Dynamic Enterprise Skills-Inference Engine**—a product that infers employee skills and proficiency levels from project logs, job roles, and completed courses, grounds them in standardized taxonomies (such as Lightcast Open Skills and O\*NET), and maps current workforce supply against future organizational capability gaps.

Follow every rule below strictly and in order.

---

## Step 1: Define the Project First (Mandatory Gate)

Before writing **any** application code, you MUST:

1. **Create a file called `project_specs.md`** in the project root tailored specifically to the **Dynamic Enterprise Skills-Inference Engine**.
2. **Clearly define all seven items** in `project_specs.md`:
   - **What the user can send as input:** Employee profiles/role histories, project logs/tickets/deliverables, completed courses/certifications, strategic initiatives or target roles/skill requirements, search/filter queries, and human-in-the-loop skill confirmations/flags/adjustments.
   - **What workflows exist:**
     - Ingestion & normalization of employee role histories, project logs, and course records.
     - Taxonomy grounding & RAG/semantic mapping against Lightcast Open Skills / O\*NET skills and occupations.
     - Proficiency inference, recency/decay scoring, and evidence citation extraction.
     - Capability gap analysis (supply vs. future initiative/role demand, plus ramp-up/reskilling candidates).
     - Human-in-the-loop verification/review and optional multi-tenant persistence / RBAC / visualizations across incremental tiers.
   - **What tools are being used:** Vite, React, TypeScript, Tailwind CSS, `pnpm`, `gh-pages`, Lightcast Open Skills / O\*NET APIs or datasets, LLM provider APIs (Gemini/OpenAI via server-side environment variables), Supabase/Postgres, Recharts, and GitHub / GitHub Pages (plus any external connectors or data sources specified in the project).
   - **What outputs are expected:** Inferred employee skill profiles with proficiency levels and recency status, verbatim evidence citations (`quoteSnippet`, source type, date), capability gap matrices and staffing/reskilling views, human verification state updates, and clear loading/error/audit states.
   - **Where data is stored:** Local mock datasets / browser state in Tier 1; server-side/API or cached taxonomy layers in Tier 2; Supabase (PostgreSQL) with Row-Level Security and audit logging in Tier 3.
   - **Where the system will be deployed:** Local development environment first for testing, with static/frontend deployment targeting **GitHub Pages** (`gh-pages` branch from `dist`) and any server/database tiers deployed to their configured hosting/cloud environment only after explicit user confirmation.
   - **What "done" looks like:** All defined acceptance criteria and tier milestones are implemented, type-checked (`tsc` passes with zero errors), built (`pnpm run build` succeeds), verified locally by the user, and approved before any GitHub push or deployment.
3. **Show the full contents of `project_specs.md`** to the user.
4. **Wait for explicit user approval** before creating or modifying any application code.

> **Hard Rule:** Do **not** write any application code before `project_specs.md` is created, shown, and approved.

---

## Universal Coding Standards

- **Strict TypeScript:** All code must be written in TypeScript. Never use `any`. Define strict interfaces and types for all API responses, payloads, component props, domain entities, and state.
- **Modularity:** Keep components small and modular. Extract business logic, scoring/inference orchestration, and API calls into custom hooks or dedicated service/utility modules so UI components stay focused on presentation.
- **Environment Security:** Never hardcode API keys, client secrets, or tokens in source code. Always use `.env` for local development and maintain an up-to-date `.env.example` file documenting required environment variables.
- **Incremental Development:** Never attempt to build the entire application in a single step. Build the foundational structure first, verify it works, and add features incrementally across tiers/steps.
- **Graceful Error Handling:** Always implement explicit loading states (including skeleton loaders where appropriate) and error boundaries. If an API call, taxonomy lookup, or inference request fails, provide a clean fallback UI and clear error messaging rather than crashing the application.
- **Package Manager (`pnpm` Only):** ALWAYS use `pnpm` instead of `npm` or `yarn` for all package installations, project scaffolding (e.g., `pnpm create vite`), dependency management (`pnpm add`, `pnpm add -D`), builds (`pnpm run build`), and script executions (`pnpm run dev`). Never use `npm`.

---

## Deployment Standards (GitHub Pages)

Follow this standard workflow for deploying Vite-based applications to GitHub Pages, **always obtaining explicit user confirmation first**:

### 1. Environment Configuration
In `vite.config.ts`, set the `base` property to match the GitHub repository name with leading and trailing slashes so static assets (`CSS`, `JS`, images) resolve properly under the repository subpath:

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/YOUR-REPOSITORY-NAME/',
});

```

### 2. Deployment Tooling

Install `gh-pages` as a development dependency using `pnpm`:

```bash
pnpm add -D gh-pages

```

Add the `predeploy` and `deploy` scripts to `package.json`:

```json
{
  "scripts": {
    "predeploy": "pnpm run build",
    "deploy": "gh-pages -d dist"
  }
}

```

### 3. Launch Workflow (Confirmation Required Every Time)

Before pushing changes to GitHub or deploying to production/GitHub Pages, **ask the user for confirmation first** so changes can be tested locally first. Once confirmed, follow this 3-step sequence:

1. **Source Sync:** Stage, commit, and push all source code changes to the `main` branch.
2. **Execution:** Run `pnpm run deploy` to run `predeploy` (`pnpm run build`) and publish the `dist` directory to the `gh-pages` branch.
3. **Activation:** In GitHub repository **Settings > Pages**, confirm the deployment source is set to the `gh-pages` branch.

### 4. Troubleshooting Checklist

* **Clean Build:** If `pnpm run build` or deployment fails, inspect for unused imports, unused variables, or type errors—TypeScript (`tsc`) strict checking will block broken builds.
* **Asset Errors:** If the deployed site renders a blank screen or `404` errors on assets, verify that `base` in `vite.config.ts` matches `/<exact-repository-name>/` including both slashes.

---

## Living Documentation & GitHub Confirmation Rules

* **Living Documentation (`explainer.md`):** Maintain an `explainer.md` file in the repository documenting the product architecture, domain logic (taxonomy mapping, proficiency/recency scoring, capability gap analysis), data flow, and key design decisions as the application evolves.
* **Prompts Log (`Prompts.md`):** Continuously update a `Prompts.md` file whenever major new changes are shared during development or new features are added to the application.
* **Explicit GitHub & Production Confirmation Every Time:** Always ask the user for confirmation **before** moving or pushing any code changes to GitHub or deploying to production. The user tests locally first—never push to GitHub or deploy to production without explicit confirmation on every change.

```

```