```markdown
# Design System Specification (`design.md`)
## Product: Dynamic Enterprise Skills-Inference Engine

---

## 1. Design Concept & Philosophy

### Core Metaphor: **The Forensic Talent Observatory**
Enterprise workforce intelligence fails when it looks like a static HR spreadsheet or a noisy social profile. Instead, the **Dynamic Enterprise Skills-Inference Engine** is designed as a **Forensic Talent Observatory**—a calm, high-precision analytical environment where raw organizational signals (project logs, role transitions, completed courses) are brought into focus, cross-examined against canonical skill taxonomies (Lightcast Open Skills & O\*NET), and weighed for recency and real-world depth.

While the reference inspiration calls for a hyper-minimalist, cinematic dark mode with `#0A0A0A` depth, glassmorphic surfaces (`backdrop-blur-xl`, `bg-white/5`), radial ambient lighting, tight display tracking, generous padding, and soft colored glow exclusively on active focus, **enterprise auditability requires disciplined legibility**. In this system, atmospheric glass and borderless spatial separation frame the workspace, while crisp typographic hierarchy, monospace evidence anchors, and calibrated semantic signals keep high-stakes staffing and capability decisions trustworthy.

### UX Principles (3 Foundational Rules)
1. **Evidence Before Assertion (Zero Uncited Claims):** Every inferred skill and proficiency tier must visibly link back to its underlying artifact snippet, taxonomy ID, and recency weight. No skill badge exists as an unsupported label.
2. **Temporal Truth Over Static Labels:** Interfaces must distinguish *recent, active execution* from *historical or dormant capability* at a glance, preventing leaders from treating a two-year-old mention or stale self-report as current readiness.
3. **Calm Precision Under High Dimensionality:** Complex multi-employee, multi-skill capability matrices should reveal signal progressively—keeping default views uncluttered and expanding raw evidence, rubrics, and candidate lists on demand.

---

## 2. Color System & Semantic Tokens

### Surface & Backgrounds
Designed around a deep obsidian canvas (`#0A0A0A`) illuminated by subtle, low-opacity ambient radial light fields (`#1D4ED8` indigo-cobalt in the upper-left viewport and `#0F766E` deep teal in the lower-right) to create spatial depth without visual clutter. Solid borders are avoided in favor of surface luminance shifts, subtle inner highlights, and glassmorphic blur.

| Token Name | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#0A0A0A` | `hsl(0, 0%, 4%)` | Primary application viewport base layer |
| `--bg-ambient-primary` | `rgba(37, 99, 235, 0.09)` | `hsla(221, 83%, 53%, 0.09)` | Soft radial glow behind primary analytical focus areas |
| `--bg-ambient-secondary` | `rgba(20, 184, 166, 0.07)` | `hsla(173, 80%, 40%, 0.07)` | Secondary radial depth wash for capability & taxonomy views |
| `--surface-glass-card` | `rgba(255, 255, 255, 0.05)` | `hsla(0, 0%, 100%, 0.05)` | Default glassmorphic card & panel surface (`backdrop-filter: blur(24px)`) |
| `--surface-glass-raised` | `rgba(255, 255, 255, 0.085)` | `hsla(0, 0%, 100%, 0.085)` | Elevated drawers, active cards, and hover/focus states |
| `--surface-glass-inset` | `rgba(6, 8, 12, 0.65)` | `hsla(220, 33%, 3%, 0.65)` | Recessed containers for raw log snippets, code/JSON payloads, and filters |
| `--surface-overlay` | `rgba(5, 5, 7, 0.78)` | `hsla(240, 17%, 2%, 0.78)` | Modal backdrops and secondary drawer scrims |

### Brand Primary & Secondary
| Token Name | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--brand-primary` | `#60A5FA` | `hsl(213, 94%, 68%)` | Primary interactive accent, active navigation indicator, primary actions |
| `--brand-primary-strong` | `#3B82F6` | `hsl(217, 91%, 60%)` | Active selection highlights and active-state ambient shadow source |
| `--brand-secondary` | `#2DD4BF` | `hsl(171, 77%, 50%)` | Taxonomy grounding, verified evidence links, and "Hidden Talent" discovery |
| `--brand-secondary-muted` | `rgba(45, 212, 191, 0.14)` | `hsla(171, 77%, 50%, 0.14)` | Subtle glass tint behind taxonomy tags and match highlights |

### Semantic Signals (Calibrated for Enterprise Analytics)
Rather than garish default warning/error banners, semantic tokens use muted translucent fills paired with crisp, legible foreground accents:

| Token Name | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--signal-ready` | `#34D399` | `hsl(160, 67%, 52%)` | Verified active capability, "Ready Now" supply, confirmed evidence |
| `--signal-ready-bg` | `rgba(52, 211, 153, 0.12)` | `hsla(160, 67%, 52%, 0.12)` | Soft surface fill for active/ready status pills |
| `--signal-ramp` | `#FBBF24` | `hsl(43, 96%, 56%)` | "Ramp-Up Pool", recent-but-aging skills (`0.85x` decay), pending review |
| `--signal-ramp-bg` | `rgba(251, 191, 36, 0.12)` | `hsla(43, 96%, 56%, 0.12)` | Soft surface fill for ramp-up and attention states |
| `--signal-gap` | `#FB7185` | `hsl(351, 95%, 71%)` | Critical capability deficit, flagged/disputed evidence, stale/dormant risk |
| `--signal-gap-bg` | `rgba(251, 113, 133, 0.12)` | `hsla(351, 95%, 71%, 0.12)` | Soft surface fill for capability gaps and flagged items |
| `--signal-info` | `#93C5FD` | `hsl(213, 97%, 78%)` | Informational metadata, O\*NET/Lightcast reference notes, decay rules |

### Text Hierarchy
| Token Name | Hex | HSL | Usage Role |
| :--- | :--- | :--- | :--- |
| `--text-primary` | `#F8FAFC` | `hsl(210, 40%, 98%)` | Primary headings, active titles, and primary metric values |
| `--text-secondary` | `#CBD5E1` | `hsl(214, 32%, 81%)` | Body copy, skill descriptions, and analytical summaries |
| `--text-muted` | `#8492A6` | `hsl(215, 16%, 58%)` | Timestamps, secondary metadata, captions, and inactive labels |
| `--text-inverse` | `#0A0A0A` | `hsl(0, 0%, 4%)` | Text placed atop high-luminance primary/ready pills or buttons |

### Contrast & Accessibility Rationale
- **WCAG AA / AAA Compliance:** Primary text (`#F8FAFC`) and secondary text (`#CBD5E1`) over `#0A0A0A` and glass surfaces achieve well above **14:1** and **10:1** contrast ratios respectively (exceeding WCAG AAA for normal and large text).
- **Muted Text Floor:** `--text-muted` (`#8492A6`) is tuned above `4.5:1` on dark glass surfaces for standard legibility, and tabular numeric alignment (`font-variant-numeric: tabular-nums`) is enforced on all scores, headcounts, and percentages so columns never jitter during state updates.
- **Color + Icon/Label Redundancy:** Every semantic status (Ready, Ramp-Up, Gap, Confirmed, Flagged, Dormant) pairs color with an explicit text label and a crisp `1.5px` stroke icon—never relying on color alone.

---

## 3. Typography & Scale

### Font Families
- **Display & UI Sans:** `"Inter"`, `"Plus Jakarta Sans"`, or system sans stack (`"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`) for clean modern readability.
- **Monospace / Forensic Metadata:** `"JetBrains Mono"` or `"Fira Code"` (`"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`) for taxonomy IDs (`KS1200...`), timestamps, confidence scores, decay multipliers (`0.85x`), and raw evidence quotes.
- **Iconography:** `"Lucide Icons"` rendered at `1.5px` stroke width (`strokeWidth={1.5}`), sized `16px`–`20px` in UI controls and `14px` inside inline evidence tags.

### Type Scale Hierarchy
Display and heading levels use **tight letter-spacing** (`-0.025em` to `-0.03em`) for a refined, modern editorial-observatory feel; body text remains relaxed and scannable; monospace tags use slight positive tracking (`+0.02em`) for clarity.

| Role | Font Family | Size | Weight | Letter-Spacing | Line-Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | Sans | `2.25rem` (`36px`) | `600` (SemiBold) | `-0.03em` | `1.15` |
| **H1 (Page Title)** | Sans | `1.5rem` (`24px`) | `600` (SemiBold) | `-0.025em` | `1.25` |
| **H2 (Section / Drawer Title)** | Sans | `1.125rem` (`18px`) | `600` (SemiBold) | `-0.02em` | `1.35` |
| **H3 (Card / Group Heading)** | Sans | `0.9375rem` (`15px`) | `600` (SemiBold) | `-0.015em` | `1.4` |
| **Body (Primary Copy)** | Sans | `0.875rem` (`14px`) | `400` (Regular) | `-0.005em` | `1.6` |
| **Evidence / Monospace** | Mono | `0.8125rem` (`13px`) | `400` / `500` | `+0.01em` | `1.55` |
| **Caption / Micro-Label** | Sans / Mono | `0.75rem` (`12px`) | `500` (Medium) | `+0.02em` (uppercase labels `+0.08em`) | `1.4` |

---

## 4. Spatial System & Elevation

### Grid & Base Unit
- **Base Unit:** `4px` (`0.25rem`) incremental scale, with an **8px rhythm** (`2x`, `4x`, `6x`, `8x`) governing major layout spacing.
- **Viewport Layout:** Responsive 12-column analytical grid on desktop (`max-w-[1440px]`), collapsing cleanly to single-column and slide-over drawers on tablet and mobile viewports.

### Component Spacing & Padding
Generous internal spacing prevents glassmorphic cards from feeling cramped or visually noisy:
- **Outer Workspace Padding:** `p-6` to `p-8` (`24px`–`32px`) around main view containers.
- **Primary Cards, Panels & Modals:** `p-8` (`32px`) on primary analytical cards, drawers, and modals; `p-6` (`24px`) on compact sub-cards and list rows.
- **Grid & Stack Gutters:** `gap-6` (`24px`) between primary cards/panes; `gap-4` (`16px`) between related metadata rows and action controls.

### Elevation & Depth
Instead of hard `1px solid` borders everywhere, depth is established through **glass surfaces, subtle top-edge sheen, backdrop blur, and soft colored glow exclusively on active states**:

- **Border Radius Scale:**
  - `rounded-xl` (`12px`): Action buttons, input fields, filter pills, and small badges.
  - `rounded-2xl` (`16px`): Sub-panels, evidence blocks, and table rows.
  - `rounded-3xl` (`24px`): Primary glass cards, drawers, navigation rail containers, and modals.
  - `rounded-full`: Status dots, avatar rings, and pill toggles.
- **Border / Stroke Rule:** **No heavy solid borders.** Containers use `border: none` or an ultra-subtle hairline light catch (`rgba(255, 255, 255, 0.08)`) only where needed to separate overlapping glass layers—never thick opaque frames.
- **Shadow & Blur Tokens:**
  - **Glass Blur:** `backdrop-filter: blur(24px)` (`backdrop-blur-xl`) on cards, sidebars, drawers, and modals.
  - **Rest / Passive Depth:** Ambient radial background gradients + subtle inner top highlight (`inset 0 1px 0 0 rgba(255, 255, 255, 0.08)`), with zero heavy drop shadows on inactive items.
  - **Active Element Glow (Exclusive to Active/Selected/Focused States):** Soft, expansive colored drop-shadow applied *only* when a card, tab, candidate row, or primary CTA is active/focused:
    - Primary/Active Glow: `0 16px 40px -12px rgba(59, 130, 246, 0.28)`
    - Verified/Ready Glow: `0 14px 36px -12px rgba(52, 211, 153, 0.22)`
    - Gap/Alert Focus Glow: `0 14px 36px -12px rgba(251, 113, 133, 0.22)`

---

## 5. Signature UI Components

### 1. Forensic Evidence Citation Card (`EvidenceCitationCard`)
* **Purpose:** Connects every inferred skill and proficiency score directly to its source artifact (project log, role history, or course) and canonical taxonomy entry so reviewers can audit why a skill was inferred.
* **Anatomical Layout:**
  - **Header Row:** Canonical skill name + taxonomy code (`KS1200...`) on the left; proficiency pill (`Foundational` / `Practitioner` / `Advanced`) and decay badge (`1.0x Active` / `0.85x Recent` / `0.65x Dormant`) on the right.
  - **Evidence Body:** Recessed dark glass quote block (`--surface-glass-inset`) displaying the exact `quoteSnippet` and extracted action verb, paired with artifact metadata (source type icon, artifact title, date, and confidence score).
  - **Action Footer:** Subtle human-in-the-loop controls (`Confirm Skill`, `Flag / Adjust`) plus current verification status.
* **State Behavior:**
  - *Default:* `bg-white/5`, `backdrop-blur-xl`, `p-6`, no outer drop-shadow.
  - *Hover:* Shifts to `bg-white/[0.08]`, subtly brightens the quote inset.
  - *Active / Selected:* `bg-white/[0.09]` with expansive active shadow (`0 16px 40px -12px rgba(59, 130, 246, 0.25)`) and highlighted source artifact link.
  - *Disabled:* `opacity-45`, `pointer-events-none`, no glow.
* **How It Improves UX:** Eliminates "black-box AI skepticism" by placing proof and recency right beside the skill claim, allowing a manager or employee to verify or challenge an inference in seconds.

### 2. Stale-vs.-Inferred Delta Strip (`ProfileDeltaStrip`)
* **Purpose:** Visually contrasts an employee's stale self-reported skill tags against evidence-backed inferred skills, immediately spotlighting **Hidden Talent** (unreported real skills) and **Stale Claims** (self-reported tags lacking recent project/course proof).
* **Anatomical Layout:**
  - Two-column comparison strip inside the employee profile header: Left column lists **Self-Reported Profile** tags; right column lists **Inferred Capabilities** grouped into *Hidden / Unreported*, *Aligned*, and *Dormant*.
* **State Behavior:**
  - *Default:* Unreported high-proficiency skills display a subtle teal accent (`--brand-secondary`) with a `"Hidden Talent"` tag; stale/uncorroborated self-reports appear muted.
  - *Hover:* Highlights matching taxonomy links across both columns.
  - *Active:* Selected skill pill triggers the expansive active glow and scrolls/filters the Evidence Citation list to matching proof.
  - *Disabled:* Empty state renders a quiet placeholder message (`"No unreported Practitioner+ skills detected"`).
* **How It Improves UX:** Compresses a multi-page profile audit into a single scannable comparison, helping talent leads uncover overlooked internal specialists without manual spreadsheet cross-checking.

### 3. Initiative Readiness Bar & Drawer (`InitiativeReadinessRow`)
* **Purpose:** Represents a single required skill for a strategic initiative, comparing required headcount against `Ready Now`, `Ramp-Up Pool`, and `Net Gap` with expandable candidate inspection.
* **Anatomical Layout:**
  - **Summary Row:** Skill name + required proficiency floor + target headcount (`Need: 6`) on the left; segmented horizontal readiness bar (`Ready Now` in emerald, `Ramp-Up Pool` in amber, `Net Gap` in rose) and status pill (`Surplus` / `Balanced` / `Critical Gap`) on the right.
  - **Expanded Drawer (`p-8`):** Lists specific employees categorized as *Ready Now* or *Ramp-Up Candidates* along with their proficiency tier, recency status, and quick link to open their evidence drawer.
* **State Behavior:**
  - *Default:* `bg-white/5`, `backdrop-blur-xl`, `p-6`, compact row height.
  - *Hover:* `bg-white/[0.08]`, cursor pointer, subtle chevron rotation cue.
  - *Active / Expanded:* `bg-white/[0.09]`, expansive colored shadow matched to status (emerald glow for Ready/Surplus, amber for Ramp-Up, rose for Critical Gap), revealing the candidate roster.
  - *Disabled:* Unavailable/zero-requirement filter states appear muted (`opacity-45`) with no interactive expansion.
* **How It Improves UX:** Turns abstract capability gaps into concrete staffing action—showing not just *where* a shortage exists, but *who* inside the company can fill it now or ramp up quickly.

---

## 6. Layout Architecture & Screen Flow Blueprint

### Main Shell Structure
- **Global Backdrop:** `#0A0A0A` base with subtle radial ambient gradients (`#2563EB` and `#14B8A6` at low opacity) fixed behind the viewport.
- **Left Navigation Rail (`w-64` on desktop, collapsible drawer on mobile):** Glassmorphic vertical panel (`bg-white/5`, `backdrop-blur-xl`, `p-6`, `rounded-3xl` inset or full-height glass rail) housing:
  - Product mark: **Dynamic Enterprise Skills-Inference Engine**
  - Primary views: **Workforce Explorer**, **Capability Gap Matrix**, **Live Inference Sandbox**
  - Environment / Taxonomy status indicator (e.g., Lightcast / O\*NET / Local Mode)
- **Top Header Bar:** Displays the active view title (`H1`), global search/filter bar or persona/view context, and clean action triggers—keeping controls minimal so data surfaces dominate.
- **Primary Workspace Canvas:** Generous `p-8` container hosting the active view and slide-over evidence/candidate inspection panels.

### Key Screen Walkthrough: **Workforce Explorer (Primary Workflow)**
1. **Top KPI Strip:** Four glass metric cards (`p-6`, `rounded-2xl`) with tabular figures showing *Employees Analyzed*, *Hidden Capabilities Found*, *Stale Profile Drift %*, and *Pending Reviews*.
2. **Filter & Search Bar:** Glass filter strip (`p-4`, `rounded-2xl`) with search input, department selector, skill filter, and a `"Hidden Talent Only"` toggle.
3. **Left Pane — Employee Roster:** Scrollable list of glass employee cards (`p-6`, `rounded-2xl`) displaying name, role, department, and compact badges for hidden or dormant skills. Selecting an employee applies the active glow and loads their profile on the right.
4. **Right Pane — Forensic Profile & Evidence Inspector (`p-8`, `rounded-3xl`):**
   - Renders the `ProfileDeltaStrip` at the top so reviewers immediately see unreported vs. self-reported skills.
   - Below that, renders stacked `EvidenceCitationCard` items (`gap-6`) showing exact quotes, dates, decay multipliers, and `Confirm` / `Flag` actions that immediately update state and KPIs.

---

## 7. Design Rule (Non-Negotiable Constraints)

- **Do NOT use default Shadcn styles** or unstyled default component primitives. Every component must follow this design system's custom tokens and layout grammar.
- **Strictly honor the typography, shadow, and border constraints in this file:**
  - Use the defined sans and monospace font families, tight display tracking, and tabular numerals.
  - Keep surfaces on `#0A0A0A` with ambient radial depth and glassmorphic panels (`backdrop-blur-xl`, `bg-white/5` / `bg-white/[0.085]`).
  - Maintain generous padding (`p-6` to `p-8`) and avoid heavy solid borders.
  - Apply expansive soft colored drop-shadows **only** on active, selected, or focused elements.

```