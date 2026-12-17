import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CONSULTING_BREAKDOWN,
  DOMAIN_GLOSSARY,
  VIBE_CODING_PROMPTS,
} from '../data/aboutContent';

type AboutSectionId =
  | 'problem'
  | 'domain'
  | 'architecture'
  | 'stakeholders'
  | 'valuations'
  | 'career'
  | 'prompts'
  | 'enhancements';

const SECTIONS: Array<{
  id: AboutSectionId;
  label: string;
  icon: typeof Compass;
}> = [
  { id: 'problem', label: '1. Problem & Core Concept', icon: Compass },
  { id: 'domain', label: '2. Required Domain Knowledge', icon: Award },
  { id: 'architecture', label: '3. Data Flow & Architecture', icon: Database },
  { id: 'stakeholders', label: '4. Stakeholders & Personas', icon: Users },
  { id: 'valuations', label: '5. Commercial Valuations', icon: DollarSign },
  { id: 'career', label: '6. College & Resume Strategy', icon: Briefcase },
  { id: 'prompts', label: '7. AI Vibe-Coding Prompts', icon: Code2 },
  { id: 'enhancements', label: '8. Further Enhancements', icon: Sparkles },
];

export function AboutPage() {
  const [activeSection, setActiveSection] = useState<AboutSectionId>('problem');
  const [openPromptCode, setOpenPromptCode] = useState<string>('1.1');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(id);
      setTimeout(() => {
        setCopiedCode((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Section Rail */}
      <aside className="lg:col-span-4 xl:col-span-3 space-y-2 lg:sticky lg:top-6">
        <div className="glass-panel rounded-3xl p-4 space-y-1.5">
          <div className="flex items-center gap-2 px-3 py-2 text-micro-upper text-ink-muted">
            <BookOpen className="w-3.5 h-3.5 text-brand-primary" strokeWidth={1.5} />
            Learning Guide
          </div>
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-strong/20 text-ink-primary shadow-glow-primary'
                    : 'bg-transparent text-ink-secondary hover:bg-white/[0.06] hover:text-ink-primary'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-brand-primary' : 'text-ink-muted'
                  }`}
                  strokeWidth={1.5}
                />
                <span className="truncate">{section.label}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Content Canvas */}
      <section className="lg:col-span-8 xl:col-span-9 glass-panel rounded-3xl p-8">
        {/* 1. Problem & Core Concept */}
        {activeSection === 'problem' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-strong/20 flex items-center justify-center">
                <Compass className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-primary">Section 01</div>
                <h2 className="text-h1 text-ink-primary">
                  The Business Problem: Invisible Internal Talent
                </h2>
              </div>
            </div>

            <p className="text-ink-secondary leading-relaxed">
              In large, multi-division enterprises—financial institutions, healthcare networks,
              and global tech organizations—strategic transformations regularly stall because{' '}
              <strong className="text-ink-primary font-medium">
                internal talent allocation relies on stale, self-reported HRIS profiles
              </strong>{' '}
              that are 12 to 24 months out of date.
            </p>

            {/* Visual Problem Flow */}
            <div className="glass-inset rounded-2xl p-6">
              <div className="text-micro-upper text-ink-muted mb-4">The Enterprise Failure Loop</div>
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
                <div className="flex-1 rounded-xl bg-signal-gap/12 px-4 py-3.5 text-center">
                  <div className="text-sm font-medium text-signal-gap">
                    Stale Self-Reported Profiles
                  </div>
                  <div className="text-[11px] text-ink-muted mt-1">
                    Frozen HR tags &amp; annual review buzzwords
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-ink-muted mx-auto shrink-0 rotate-90 md:rotate-0" strokeWidth={1.5} />
                <div className="flex-1 rounded-xl bg-signal-ramp/12 px-4 py-3.5 text-center">
                  <div className="text-sm font-medium text-signal-ramp">
                    Ghost Capabilities &amp; Blind Spots
                  </div>
                  <div className="text-[11px] text-ink-muted mt-1">
                    Quiet upskilling in Jira, PRs &amp; courses goes unseen
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-ink-muted mx-auto shrink-0 rotate-90 md:rotate-0" strokeWidth={1.5} />
                <div className="flex-1 rounded-xl bg-signal-gap/12 px-4 py-3.5 text-center">
                  <div className="text-sm font-medium text-signal-gap">
                    Over-Hiring &amp; Stalled Initiatives
                  </div>
                  <div className="text-[11px] text-ink-muted mt-1">
                    Millions spent on contractors while internal staff sit idle
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/[0.04] p-5">
                <h3 className="text-h3 text-brand-secondary mb-2">The Solution</h3>
                <p className="text-sm text-ink-secondary">
                  Continuously infer employee skills and proficiency levels from real work
                  artifacts (project logs, role transitions, completed courses), ground every
                  label in standardized taxonomies (Lightcast Open Skills &amp; O*NET), apply
                  transparent recency decay, and map supply against future strategic initiatives.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] p-5">
                <h3 className="text-h3 text-brand-primary mb-2">Why Auditability Matters</h3>
                <p className="text-sm text-ink-secondary">
                  In HR and workforce planning, black-box AI scores create immediate distrust.
                  Every inferred skill in this platform enforces{' '}
                  <strong className="text-ink-primary font-medium">Evidence Before Assertion</strong>:
                  a verbatim quote snippet, source artifact date, taxonomy ID, and human-in-the-loop
                  Confirm/Flag controls.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. Required Domain Knowledge */}
        {activeSection === 'domain' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#2DD4BF]/15 flex items-center justify-center">
                <Award className="w-5 h-5 text-brand-secondary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-secondary">Section 02</div>
                <h2 className="text-h1 text-ink-primary">
                  Required Domain Knowledge &amp; Key Concepts
                </h2>
              </div>
            </div>

            <p className="text-ink-secondary">
              As AI coding tools make syntax generation a commodity,{' '}
              <strong className="text-ink-primary font-medium">domain mastery</strong> is what
              separates a toy chatbot from a trustworthy enterprise product. Master these six
              Workforce Intelligence concepts before building or extending this engine:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DOMAIN_GLOSSARY.map((item) => (
                <div key={item.term} className="glass-inset rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-h3 text-ink-primary">{item.term}</h3>
                    <span className="px-2.5 py-0.5 rounded-lg bg-brand-strong/15 text-brand-primary text-[11px] font-mono shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">{item.definition}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Data Flow & Architecture */}
        {activeSection === 'architecture' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-strong/20 flex items-center justify-center">
                <Database className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-primary">Section 03</div>
                <h2 className="text-h1 text-ink-primary">
                  High-Level Data Flow &amp; Architecture
                </h2>
              </div>
            </div>

            <p className="text-ink-secondary">
              The engine deliberately separates{' '}
              <strong className="text-ink-primary font-medium">
                probabilistic extraction (LLM / NLP)
              </strong>{' '}
              from{' '}
              <strong className="text-ink-primary font-medium">
                deterministic scoring &amp; gap math
              </strong>{' '}
              so workforce decisions remain reproducible and auditable.
            </p>

            {/* 4-Stage Pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  step: 'STAGE 01',
                  title: 'Ingest & Normalize',
                  desc: 'Pull project logs (Jira/GitHub/PRs), HRIS role histories (Workday), and LMS completions into structured ActivityArtifact records with ISO timestamps.',
                },
                {
                  step: 'STAGE 02',
                  title: 'Taxonomy Grounding (RAG)',
                  desc: 'Retrieve candidate canonical skills from Lightcast Open Skills & O*NET so extracted skills bind to stable IDs (e.g., KS120076F95D23Q945) instead of free-text synonyms.',
                },
                {
                  step: 'STAGE 03',
                  title: 'Evidence-Backed Inference',
                  desc: 'Extract verbatim quoteSnippet, behavioral action verb, proficiency tier (Foundational / Practitioner / Advanced), and confidence score with strict JSON schema validation.',
                },
                {
                  step: 'STAGE 04',
                  title: 'Decay Scoring & Gap Mapping',
                  desc: 'Apply deterministic recency decay (1.0x / 0.85x / 0.65x), flag Hidden Talent, compute Ready Now vs. Ramp-Up pools, and capture human Confirm/Flag verifications.',
                },
              ].map((stage) => (
                <div key={stage.step} className="glass-inset rounded-2xl p-5">
                  <div className="text-micro font-mono text-brand-secondary mb-1">{stage.step}</div>
                  <h3 className="text-h3 text-ink-primary mb-2">{stage.title}</h3>
                  <p className="text-sm text-ink-secondary">{stage.desc}</p>
                </div>
              ))}
            </div>

            {/* Prototype vs Production Data Table */}
            <div className="glass-inset rounded-2xl p-5 overflow-x-auto">
              <div className="text-micro-upper text-ink-muted mb-3">
                Prototype (Tier 1–2) vs. Enterprise Production Sources
              </div>
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-micro-upper text-ink-muted border-b border-white/[0.06]">
                    <th className="pb-2.5 pr-4">Data Layer</th>
                    <th className="pb-2.5 pr-4">Prototype Source</th>
                    <th className="pb-2.5">Enterprise Production</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05] text-ink-secondary">
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-ink-primary">Skill Taxonomy</td>
                    <td className="py-2.5 pr-4">Lightcast Open Skills / O*NET API + local JSON</td>
                    <td className="py-2.5">Licensed Lightcast Classification API + custom skills</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-ink-primary">Employee Roles</td>
                    <td className="py-2.5 pr-4">Synthetic JSON role history</td>
                    <td className="py-2.5">Workday / SAP SuccessFactors (HRIS)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-ink-primary">Project Activity</td>
                    <td className="py-2.5 pr-4">Timestamped synthetic logs &amp; Sandbox input</td>
                    <td className="py-2.5">Jira, GitHub/GitLab, Confluence, ServiceNow</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-ink-primary">Learning Records</td>
                    <td className="py-2.5 pr-4">Synthetic course &amp; capstone dataset</td>
                    <td className="py-2.5">Degreed, Cornerstone, Coursera Enterprise</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Stakeholders & Personas */}
        {activeSection === 'stakeholders' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-strong/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-primary">Section 04</div>
                <h2 className="text-h1 text-ink-primary">Stakeholders &amp; User Personas</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  role: 'Strategic Workforce Planners & HRBP',
                  access: 'Org-Wide (hr_admin)',
                  usage:
                    'Use the Capability Gap Matrix to forecast quarterly initiative readiness, quantify Net Gaps before opening external requisitions, and identify high-ROI reskilling cohorts.',
                },
                {
                  role: 'Engineering & Delivery Managers',
                  access: 'Team-Level (manager)',
                  usage:
                    'Use the Workforce Explorer to uncover Hidden Talent on their teams, verify or downgrade inferred evidence citations, and staff critical projects from Ready Now rosters.',
                },
                {
                  role: 'Individual Employees',
                  access: 'Self-Only (employee)',
                  usage:
                    'Review their own inferred skill ledger, confirm newly acquired project capabilities without manual form-filling, and dispute inaccurate or outdated inferences.',
                },
                {
                  role: 'CHRO / CIO / CFO Sponsors',
                  access: 'Executive Analytics',
                  usage:
                    'Track Stale Profile Drift %, contractor spend avoidance, and division-level capability readiness across multi-quarter transformation roadmaps.',
                },
              ].map((persona) => (
                <div key={persona.role} className="glass-inset rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-h3 text-ink-primary">{persona.role}</h3>
                    <span className="px-2.5 py-0.5 rounded-lg bg-white/[0.07] text-[11px] font-mono text-brand-secondary">
                      {persona.access}
                    </span>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">{persona.usage}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Commercial Valuations */}
        {activeSection === 'valuations' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-signal-ready/15 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-signal-ready" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-signal-ready">Section 05</div>
                <h2 className="text-h1 text-ink-primary">
                  Commercial Valuations: Consulting Build Estimate
                </h2>
              </div>
            </div>

            <p className="text-ink-secondary">
              If a Fortune 500 enterprise hired a tier-1 technology consultancy (e.g., Accenture,
              Deloitte, BCG X, or a specialized AI systems integrator) to design, build, integrate,
              and deploy a production-grade version of this platform, here is the realistic market
              breakdown:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-inset rounded-2xl p-5">
                <div className="text-micro-upper text-ink-muted">Total Estimated Cost</div>
                <div className="text-h1 font-mono tabular-nums-strict text-signal-ready mt-1">
                  $240k – $420k
                </div>
                <div className="text-micro text-ink-muted mt-1">Production multi-tenant build</div>
              </div>
              <div className="glass-inset rounded-2xl p-5">
                <div className="text-micro-upper text-ink-muted">Typical Timeline</div>
                <div className="text-h1 font-mono tabular-nums-strict text-brand-primary mt-1">
                  19 – 25 Weeks
                </div>
                <div className="text-micro text-ink-muted mt-1">Discovery through pilot launch</div>
              </div>
              <div className="glass-inset rounded-2xl p-5">
                <div className="text-micro-upper text-ink-muted">Annual Enterprise ROI</div>
                <div className="text-h1 font-mono tabular-nums-strict text-brand-secondary mt-1">
                  $1.2M+ / yr
                </div>
                <div className="text-micro text-ink-muted mt-1">Avoided contractor spend &amp; faster staffing</div>
              </div>
            </div>

            <div className="space-y-3">
              {CONSULTING_BREAKDOWN.map((row) => (
                <div
                  key={row.phase}
                  className="glass-inset rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-h3 text-ink-primary">{row.phase}</div>
                    <p className="text-micro text-ink-secondary mt-1">{row.details}</p>
                  </div>
                  <div className="flex sm:flex-col items-end gap-2 sm:gap-0.5 shrink-0 font-mono tabular-nums-strict">
                    <span className="text-sm font-medium text-signal-ready">{row.cost}</span>
                    <span className="text-micro text-ink-muted">{row.weeks}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. College & Resume Strategy */}
        {activeSection === 'career' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-strong/20 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-primary">Section 06</div>
                <h2 className="text-h1 text-ink-primary">
                  College Application &amp; Resume Differentiation
                </h2>
              </div>
            </div>

            <p className="text-ink-secondary">
              Admissions officers and hiring managers see hundreds of generic to-do apps and
              ungrounded ChatGPT wrappers. Building and explaining this project proves{' '}
              <strong className="text-ink-primary font-medium">
                systems thinking, domain fluency, and responsible AI engineering
              </strong>
              .
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-inset rounded-2xl p-5">
                <h3 className="text-h3 text-brand-secondary mb-2">
                  For College Applications (CS / Data Science / Business)
                </h3>
                <ul className="space-y-2 text-sm text-ink-secondary list-disc list-inside">
                  <li>Demonstrates solving a real Fortune 500 operational bottleneck, not a toy prompt.</li>
                  <li>Highlights ethical AI guardrails: zero uncited claims, human-in-the-loop verification, and anti-surveillance boundaries.</li>
                  <li>Shows interdisciplinary mastery combining HR/economics taxonomies (O*NET, Lightcast) with full-stack TypeScript engineering.</li>
                </ul>
              </div>
              <div className="glass-inset rounded-2xl p-5">
                <h3 className="text-h3 text-brand-primary mb-2">
                  For Tech / PM / Consulting Resumes
                </h3>
                <ul className="space-y-2 text-sm text-ink-secondary list-disc list-inside">
                  <li>Talk fluently in interviews about separating deterministic scoring (recency decay) from probabilistic LLM extraction.</li>
                  <li>Showcase strict TypeScript architecture, RAG taxonomy grounding, and WCAG-compliant dark glass UI design.</li>
                  <li>Quantify impact: uncovering Hidden Talent and cutting external staffing blind spots.</li>
                </ul>
              </div>
            </div>

            <div className="glass-inset rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-micro-upper text-ink-muted">
                  Ready-to-Use Resume Bullet Points
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `• Architected the Dynamic Enterprise Skills-Inference Engine (React, TypeScript, Tailwind CSS) to infer evidence-backed employee skills from project logs and courses, grounded in Lightcast Open Skills & O*NET taxonomies.\n• Engineered a deterministic recency-decay scoring model (1.0x/0.85x/0.65x) and supply-vs.-demand Capability Gap Matrix with human-in-the-loop verification to surface Hidden Talent and quantify initiative staffing readiness.`,
                      'resume-bullets'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.07] text-xs text-ink-secondary hover:text-ink-primary transition-all"
                >
                  {copiedCode === 'resume-bullets' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-signal-ready" strokeWidth={1.5} />
                      <span className="text-signal-ready">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Copy Bullets</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-evidence text-ink-secondary space-y-2">
                <p>
                  &bull; Architected the Dynamic Enterprise Skills-Inference Engine (React,
                  TypeScript, Tailwind CSS) to infer evidence-backed employee skills from project
                  logs and courses, grounded in Lightcast Open Skills &amp; O*NET taxonomies.
                </p>
                <p>
                  &bull; Engineered a deterministic recency-decay scoring model (1.0x/0.85x/0.65x)
                  and supply-vs.-demand Capability Gap Matrix with human-in-the-loop verification to
                  surface Hidden Talent and quantify initiative staffing readiness.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 7. AI Vibe-Coding Prompts */}
        {activeSection === 'prompts' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-strong/20 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-primary">Section 07</div>
                <h2 className="text-h1 text-ink-primary">AI Vibe-Coding Prompt Runway</h2>
              </div>
            </div>

            <p className="text-ink-secondary">
              Click any prompt block below to inspect the exact sequential instructions from{' '}
              <code className="font-mono text-brand-secondary">prompts.md</code> used to build this
              application across Tier 1 (MVP), Tier 2 (Live APIs), and Tier 3 (Enterprise).
            </p>

            <div className="space-y-3">
              {VIBE_CODING_PROMPTS.map((item) => {
                const isOpen = openPromptCode === item.code;
                const isCopied = copiedCode === item.code;
                return (
                  <div
                    key={item.code}
                    className={`rounded-2xl transition-all duration-200 ${
                      isOpen
                        ? 'glass-panel-raised shadow-glow-primary'
                        : 'glass-inset hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 p-4">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenPromptCode((prev) => (prev === item.code ? '' : item.code))
                        }
                        className="flex items-center gap-3 text-left flex-1 min-w-0"
                      >
                        <span className="px-2.5 py-1 rounded-lg bg-brand-strong/20 text-brand-primary font-mono text-xs font-medium shrink-0">
                          {item.code}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-ink-primary truncate">
                            Prompt {item.code}: {item.title}
                          </div>
                          <div className="text-[11px] font-mono text-ink-muted">{item.tier}</div>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCopy(item.prompt, item.code)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] text-xs text-ink-secondary hover:bg-white/[0.12] hover:text-ink-primary transition-all"
                          title="Copy prompt to clipboard"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-signal-ready" strokeWidth={1.5} />
                              <span className="text-signal-ready">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                              <span className="hidden sm:inline">Copy</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenPromptCode((prev) => (prev === item.code ? '' : item.code))
                          }
                          className="p-1.5 rounded-lg text-ink-muted hover:text-ink-primary"
                          aria-label="Toggle prompt"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-ink-primary' : ''
                            }`}
                            strokeWidth={1.5}
                          />
                        </button>
                      </div>
                    </div>

                    {isOpen && (
                      <div className="px-4 pb-4">
                        <pre className="glass-inset rounded-xl p-5 text-evidence text-ink-primary/90 whitespace-pre-wrap overflow-x-auto">
                          {item.prompt}
                        </pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 8. Further Enhancements */}
        {activeSection === 'enhancements' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#2DD4BF]/15 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-brand-secondary" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-micro-upper text-brand-secondary">Section 08</div>
                <h2 className="text-h1 text-ink-primary">Further Enhancements &amp; Roadmap</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  tier: 'TIER 2',
                  title: 'Live O*NET & Lightcast Open Skills APIs',
                  desc: 'Connect server-side REST adapters with OAuth2 token caching and 429 retry backoff so managers can benchmark against any live U.S. DOL O*NET occupation.',
                },
                {
                  tier: 'TIER 2',
                  title: 'RAG-Grounded LLM Structured Extraction',
                  desc: 'Replace the local keyword matcher with a two-stage RAG pipeline that retrieves top-15 taxonomy candidates and enforces strict JSON citation schemas.',
                },
                {
                  tier: 'TIER 3',
                  title: 'Supabase PostgreSQL, RLS & Audit Logs',
                  desc: 'Persist multi-tenant skill ledgers with Row-Level Security scoped by org_id, role-based middleware (employee / manager / hr_admin), and immutable compliance logs.',
                },
                {
                  tier: 'TIER 3',
                  title: 'Executive Recharts & Staffing Brief Exports',
                  desc: 'Add Departmental Capability Radar charts, Skill Freshness Decay curves, and one-click CSV/JSON Initiative Staffing Brief downloads.',
                },
                {
                  tier: 'FUTURE',
                  title: 'Internal Mobility & Mentorship Graph',
                  desc: 'Automatically pair Dormant or Ramp-Up candidates with Advanced internal mentors who have recently shipped production artifacts in the same taxonomy skill.',
                },
                {
                  tier: 'FUTURE',
                  title: 'Live HRIS & Jira Webhook Connectors',
                  desc: 'Stream anonymized PR reviews, Jira epic completions, and Coursera/Degreed certificates via scheduled batch ETL pipelines with employee opt-in controls.',
                },
              ].map((item) => (
                <div key={item.title} className="glass-inset rounded-2xl p-5">
                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-white/[0.07] text-[11px] font-mono text-brand-primary mb-2">
                    {item.tier}
                  </span>
                  <h3 className="text-h3 text-ink-primary mb-1.5">{item.title}</h3>
                  <p className="text-sm text-ink-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

