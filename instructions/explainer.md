# NAME OF THE PRODUCT: Dynamic Enterprise Skills-Inference Engine

## 1. The Business Problem

In large, multi-division enterprises—such as global financial institutions, healthcare networks, or industrial manufacturers—strategic initiatives regularly stall because **internal talent allocation relies on stale, self-reported skill profiles** (often 12 to 24 months out of date). When leadership launches a regulatory transformation, an ERP migration, or an AI platform rollout, Talent Management and Workforce Planning teams face a specific operational bottleneck:

* **Ghost Capabilities & Blind Spots:** Employees either overstate buzzwords during annual reviews or neglect to update HRIS skill tags after mastering new tools, workflows, or compliance frameworks on live projects. Meanwhile, quiet upskilling happening inside Jira tickets, pull requests, clinical or operational runbooks, and completed training modules goes completely untracked.
* **Costly External Over-Hiring & Project Delays:** Without verifiable, evidence-backed visibility into who actually holds a skill *and at what proficiency level*, delivery leads default to expensive external contractors, slow cross-team staffing approvals, or miss compliance and transformation milestones—while capable internal staff sit in lower-leverage roles.

---

## 2. The Industry Logic

To build a credible prototype of the **Dynamic Enterprise Skills-Inference Engine**, students will learn how **Workforce Intelligence**, **Talent Taxonomies**, and **Capability Gap Modeling** operate inside real enterprises:

* **Standardized Taxonomies & Crosswalks:** Raw project logs use messy internal shorthand (for example, `"k8s-prod-hotfix"`, `"SOX-ITGC-walkthrough"`, or `"FHIR-r4-mapping"`). Mapping free-text evidence to standardized skill identifiers—such as **Lightcast Open Skills** (34,600+ standardized skills organized into Skill, Sub-Category, and Category hierarchies) and **O*NET** occupation/skill profiles—turns fragmented notes into queryable workforce analytics.
* **Proficiency Inference vs. Keyword Matching:** Mentioning a tool once in a meeting note is not the same as owning a complex deliverable or completing a verified course. Students will model **evidence weight, recency, and depth** (for example, distinguishing awareness/exposure from independent execution or architecture/leadership) and apply **skill decay** when a skill has not appeared in recent work or learning records.
* **Supply-vs.-Demand Capability Gap Analysis:** Enterprises do not just count skills today; they compare **current inferred supply** against **projected future role and initiative requirements** (mapped via occupation/skill demand profiles) to flag critical shortages, single-point-of-failure experts, and high-fit internal reskilling paths.
* **Architectural Pattern — Scheduled Batch Pipeline + Retrieval-Augmented Grounding (RAG) + Evidence-Backed Scoring:**
Rather than letting an LLM hallucinate arbitrary skill labels, the recommended prototype uses a **scheduled ingestion & inference pipeline** paired with **taxonomy-grounded retrieval (RAG / semantic lookup)**:
1. **Ingest & Normalize:** Pull synthetic project logs, role histories, and course completions on a scheduled batch run.
2. **Ground in Taxonomy:** Retrieve candidate canonical skills and definitions from the taxonomy (Lightcast Open Skills / O*NET) so every inferred skill ties to a stable ID and hierarchy.
3. **Infer & Score with Citations:** Use an LLM to extract skill evidence and proficiency signals *strictly grounded* in the source log snippets and taxonomy definitions, returning structured JSON with **source citations** (auditability is mandatory in HR/workforce systems).
4. **Aggregate & Gap-Map:** Roll up individual inferences into an employee skill ledger, compute decay-adjusted proficiency, and compare team/division supply against target capability profiles.



---

## 3. The Data Source

For a student or solo builder prototyping via vibe coding, you can combine **real public taxonomy/occupation reference data** with **rich synthetic enterprise activity logs**:

* **Canonical Skills & Occupation Reference Data (Real / Low-Barrier):**
* **Lightcast Open Skills / Skills Taxonomy:** Provides standardized skills, skill types (specialized, common, certifications), hierarchical categories/subcategories, and skill metadata. Lightcast offers free/open access tiers and interactive taxonomy exploration/APIs (subject to registration and rate/usage terms).
* **O*NET Web Services API / O*NET Database:** A U.S. Department of Labor / O*NET program REST API and downloadable database covering occupations, required skills, work activities, and tools/technologies—well suited for mapping roles and target capability profiles.


* **Synthetic Prototype Dataset (Mock / Vibe-Coded):**
* Generate a realistic JSON/CSV dataset of **25–50 synthetic employees** across 3–4 departments (for example, Cloud Engineering, FinOps & Risk, Data/Analytics, and Product Operations), each with:
* **Job Role History:** Previous titles, tenure dates, and department transfers.
* **Project Logs:** Timestamped task/ticket/PR/deliverable summaries with varying depth and recency.
* **Completed Courses:** Course titles, completion dates, and assessment/capstone notes.
* **Target Future Initiatives:** A small set of upcoming enterprise initiatives (for example, `"Zero-Trust Cloud & FinOps Modernization"` or `"Automated Compliance & Audit Reporting"`) listing required skills and target proficiency levels.




* **Where Real Production Data Comes From (In an Enterprise):**
* **Workday / SAP SuccessFactors (HRIS):** Authoritative job titles, reporting lines, org units, and historical role changes.
* **Jira / Linear / GitHub / GitLab / Confluence / ServiceNow:** Project logs, epics, code commits/PR reviews, incident postmortems, and technical documentation (typically accessed via enterprise APIs or data warehouses with strict permission scoping).
* **Cornerstone / Degreed / Coursera Enterprise / Workday Learning (LMS):** Verified course completions, certifications, and learning hours.
* **Paid Market/Skills APIs:** Enterprise licenses to commercial skills intelligence APIs (such as full Lightcast APIs for job postings, title normalization, and skill extraction at enterprise scale).



| Data Layer | Prototype Source (Vibe Coding) | Enterprise Production Source |
| --- | --- | --- |
| **Skill & Role Taxonomy** | Lightcast Open Skills / O*NET Web Services API + cached local JSON subset | Licensed Lightcast Taxonomy / Classification APIs + internal custom enterprise skills |
| **Employee Roles** | Synthetic JSON role history table | HRIS (Workday, SAP SuccessFactors) |
| **Project Activity** | Synthetic project/ticket/PR logs with timestamps | Jira, GitHub/GitLab, Confluence, ServiceNow, warehouse tables |
| **Learning Records** | Synthetic course completion & capstone dataset | Enterprise LMS (Degreed, Cornerstone, Workday Learning) |
| **Future Demand** | Synthetic initiative skill matrices | Strategic Workforce Planning / PMO / Job architecture specs |

---

# Why Your Company Has No Idea What Its People Actually Know (And How to Vibe-Code a Fix)

*A teaching primer for builders learning AI-assisted product engineering, domain modeling, and enterprise software architecture.*

## The Invisible Inventory Inside Every Company

Ask a VP of Engineering, Operations, or Finance at a 5,000-person company a deceptively simple question:

> *"How many people do we have right now who can lead a cloud cost-optimization sprint while coordinating with InfoSec and Finance—and how strong are they?"*

In most large organizations, nobody can answer that question with confidence.

Not because the company lacks smart people. Usually, the talent is already sitting inside the organization. The problem is **visibility**. Most enterprises treat employee skills like a static annual form: an employee fills out a profile once a year—or when they first join—and then spends the next eighteen months shipping systems, debugging outages, writing runbooks, automating workflows, and finishing specialized courses.

Meanwhile, the HR skill profile sits frozen in amber.

At the same time, companies spend millions on external consultants or delay strategic projects because leaders cannot see who has real, recent, hands-on capability versus who merely checked a box two years ago.

This gap is the exact design space for the **Dynamic Enterprise Skills-Inference Engine**—a focused AI Micro-SaaS concept that reads **project logs, job roles, and completed courses**, maps real evidence to a **standard skills taxonomy** (like Lightcast Open Skills or O*NET), estimates **proficiency and recency**, and highlights **future capability gaps**.

If you are teaching students how to build serious AI software with **vibe coding** (rapid, iterative AI-assisted development), this problem is gold. Why? Because building a toy chatbot takes twenty minutes, whereas building a **trustworthy, auditable, domain-grounded inference engine** forces students to confront the exact engineering and product challenges that separate demos from real software.

---

## What "Vibe Coding" Gets Right—and Where It Needs Guardrails

Vibe coding—partnering with an AI coding assistant to scaffold UIs, wire APIs, generate synthetic datasets, and iterate rapidly on workflows—dramatically lowers the friction to a working prototype. A solo builder or student team can stand up a clean web app in an afternoon:

* An **Employee & Evidence Explorer** showing inferred skills, proficiency tiers, and the exact project logs or courses that triggered each inference.
* A **Capability Gap Dashboard** comparing current team supply against upcoming organizational initiatives.
* A **Synthetic Data & Taxonomy Playground** where you can test how changing a project log or course completion shifts an employee's inferred profile.

Left completely unguided, however, vibe coding has a classic failure mode: **plausible-looking nonsense**.

If you tell an AI coding assistant *"Build an app that infers employee skills from project logs and shows skill gaps,"* it will happily invent fake skill names, guess proficiency scores with zero explanation, and display confident charts built on shaky logic. In an enterprise setting—especially anything touching HR, staffing, or career growth—unexplained black-box scores create distrust fast.

Our job as product builders and educators is to teach students to pair **speed of iteration** with **structure, grounding, and explainability**:

1. **Ground outputs in a canonical taxonomy** rather than free-floating AI guesses.
2. **Require evidence citations** for every inferred skill and proficiency level.
3. **Separate deterministic scoring/aggregation rules** (recency decay, threshold rules, gap math) from probabilistic LLM extraction.

---

## Inside the Pipeline: How Skills Should Actually Be Inferred

Before writing a single prompt or component, walk students through the end-to-end logic of the pipeline so the AI assistant is implementing a clear architecture rather than improvising one.

### Step 1: Normalize the Vocabulary (Taxonomy Grounding)

In raw workplace text, the same capability shows up in dozens of disguises:

* `"Built Terraform modules for AWS ECS"`
* `"Wrote IaC pipelines for staging & prod"`
* `"Fixed drift in cloud infra"`

If your system stores raw strings as separate skills, analytics break immediately. Instead, you ground extracted capabilities against a structured taxonomy such as **Lightcast Open Skills** or **O*NET**:

* Each skill gets a **canonical name**, **category/subcategory**, and **identifier**.
* When the LLM proposes a skill from a project log or course, it matches or retrieves the closest canonical taxonomy entry rather than inventing synonyms.

### Step 2: Extract Evidence, Not Just Keywords

A word appearing in a log is weak signal; *how* the person engaged with it is much stronger signal. Teach students to structure LLM extraction around **evidence items**, such as:

* **Source type:** Project log, role transition, or completed course.
* **Action / Role in the artifact:** Did the employee design/lead/implement/troubleshoot, or merely attend/read/assist?
* **Date / Recency:** Was this 2 weeks ago or 30 months ago?
* **Quote / Snippet:** The exact line or summary justifying the inference.

### Step 3: Estimate Proficiency & Apply Decay

Proficiency should never be a mystical number pulled out of thin air. In a v1 prototype, a simple, transparent rubric works well:

* **Foundational / Emerging:** Completed a relevant course or supported a task under guidance.
* **Practitioner / Working:** Independently delivered features, analyses, or operational tasks across real work items.
* **Advanced / Lead:** Designed architecture/workflows, resolved complex or cross-team problems, or mentored/reviewed others' work.

Add a **recency/decay factor** so a skill used actively in the last 6 months carries more weight than one untouched for three years—while still keeping historical experience visible so managers see *dormant* skills that could be refreshed quickly.

### Step 4: Map Supply Against Future Capability Gaps

The real business payoff isn't just a pretty profile card—it's **decision support**. Suppose an organization plans a major initiative over the next two quarters requiring 6 people at *Practitioner+* level in **Cloud Cost Optimization**, 4 in **Data Governance**, and 3 in **Incident Response**.

By aggregating inferred proficiency across employees and comparing against target requirements, the app can surface:

* **Ready Now:** Employees already meeting the target proficiency.
* **Ramp-Up Candidates:** Employees close to the bar (e.g., strong adjacent skills or completed coursework) who can bridge the gap with targeted coaching or shadow assignments.
* **True Gaps:** Skills where internal supply falls short, signaling where hiring, external enablement, or training investment is needed.

---

## A Classroom Build Roadmap for Students

If you are using this as a teaching project across a workshop, sprint, or semester module, sequence the build so students feel momentum early while mastering core engineering habits:

1. **Phase 1 — Data & Taxonomy Foundation:** Create a small, realistic synthetic dataset of employees, project logs, role histories, and completed courses, alongside a sample slice of O*NET / Lightcast Open Skills data. Inspect edge cases (ambiguous abbreviations, outdated skills, multi-skill tasks).
2. **Phase 2 — Evidence-Backed Extraction Engine:** Build the scheduled/batch inference function using Retrieval-Augmented / taxonomy-grounded lookup and strict JSON schema output so every skill tag includes an **evidence quote**, **source reference**, and **proficiency rationale**.
3. **Phase 3 — Scoring & Gap Visualization:** Implement deterministic proficiency aggregation, recency weighting, and an initiative capability-gap view with drill-down proof.
4. **Phase 4 — Human-in-the-Loop Feedback & Ethics Check:** Add a way for an employee or manager to **confirm, adjust, or flag** an inferred skill—and discuss privacy, surveillance boundaries, and bias in automated profiling.

---

## Why Domain Knowledge Is the Real Superpower for Tech Professionals

As AI tools make generating code, UIs, and boilerplate faster every year, **raw syntax speed is becoming a commodity**. Almost anyone with an AI coding assistant can generate a dashboard, an API route, or a database schema in minutes.

What AI cannot replace—and what separates great product builders, architects, and engineers from order-takers—is **deep domain knowledge**.

Here is why domain mastery matters more than ever for tech professionals:

* **Domain knowledge defines the *right* problem:** Without understanding how workforce planning, compliance, staffing, or operational bottlenecks actually work in an enterprise, you can easily build a technically slick tool that solves a non-problem or creates friction for users.
* **Domain knowledge shapes the data model and edge cases:** Knowing that a two-year-old certification is not equal to recent production execution, or that an employee's job title often lags behind their actual day-to-day work, is a **domain insight**—and it directly dictates your schema, prompts, and scoring rules.
* **Domain knowledge lets you audit AI outputs:** When an LLM produces an inference, domain fluency lets you spot subtle errors immediately—like confusing a tool mention with true mastery, or missing a critical prerequisite skill.
* **Domain knowledge builds trust in high-stakes environments:** Enterprises adopt software when it respects real-world constraints: auditability, explainability, role clarity, and human agency. Those guardrails come from domain understanding, not just clever prompting.

For students and practicing technologists alike, the winning formula is clear: **use AI and vibe coding to build fast, and use domain knowledge to build things that actually matter and hold up in the real world.**