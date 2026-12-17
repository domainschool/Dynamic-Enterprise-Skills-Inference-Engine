import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  PlusCircle,
  Sparkles,
  UserPlus,
  Wand2,
} from 'lucide-react';
import type {
  ActivityArtifact,
  ArtifactType,
  Department,
  Employee,
  ExtractedSkillDraft,
  TaxonomySkill,
} from '../types/skills';
import {
  extractSkillsFromText,
  SANDBOX_SAMPLE_PRESETS,
} from '../utils/mockExtractor';
import { REFERENCE_DATE_ISO } from '../utils/skillScoring';

interface LiveInferenceSandboxProps {
  employees: Employee[];
  taxonomySkills: TaxonomySkill[];
  onAppendToLedger: (params: {
    targetEmployeeId: string;
    newEmployee?: { name: string; currentTitle: string; department: Department };
    artifact: Omit<ActivityArtifact, 'id' | 'employeeId'>;
    drafts: ExtractedSkillDraft[];
  }) => void;
}

const DEPARTMENTS: Department[] = [
  'Cloud Engineering',
  'FinOps & Risk',
  'Data & Analytics',
  'Product Operations',
];

export function LiveInferenceSandbox({
  employees,
  taxonomySkills,
  onAppendToLedger,
}: LiveInferenceSandboxProps) {
  const [mode, setMode] = useState<'existing' | 'new'>('existing');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(
    employees[0]?.id ?? ''
  );
  const [newName, setNewName] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDepartment, setNewDepartment] = useState<Department>('Cloud Engineering');

  const [artifactType, setArtifactType] = useState<ArtifactType>('project_log');
  const [artifactTitle, setArtifactTitle] = useState(SANDBOX_SAMPLE_PRESETS[0].title);
  const [artifactDate, setArtifactDate] = useState(REFERENCE_DATE_ISO);
  const [rawText, setRawText] = useState(SANDBOX_SAMPLE_PRESETS[0].rawText);

  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  const extractedDrafts = useMemo(
    () => extractSkillsFromText(rawText, taxonomySkills),
    [rawText, taxonomySkills]
  );

  const canSubmit =
    extractedDrafts.length > 0 &&
    artifactTitle.trim().length > 0 &&
    (mode === 'existing'
      ? Boolean(selectedEmployeeId)
      : newName.trim().length > 0 && newTitle.trim().length > 0);

  const handleApplyPreset = (presetIndex: number) => {
    const preset = SANDBOX_SAMPLE_PRESETS[presetIndex];
    if (!preset) return;
    setArtifactType(preset.type);
    setArtifactTitle(preset.title);
    setRawText(preset.rawText);
    setSuccessBanner(null);
  };

  const handleSubmit = () => {
    if (!canSubmit) return;

    const highestDepth = extractedDrafts.some(
      (d) => d.inferredProficiency === 'Advanced'
    )
      ? 'architecture_lead'
      : extractedDrafts.some((d) => d.inferredProficiency === 'Practitioner')
      ? 'execution'
      : 'exposure';

    onAppendToLedger({
      targetEmployeeId: selectedEmployeeId,
      newEmployee:
        mode === 'new'
          ? {
              name: newName.trim(),
              currentTitle: newTitle.trim(),
              department: newDepartment,
            }
          : undefined,
      artifact: {
        type: artifactType,
        title: artifactTitle.trim(),
        date: artifactDate,
        rawText: rawText.trim(),
        depthSignal: highestDepth,
      },
      drafts: extractedDrafts,
    });

    const targetLabel =
      mode === 'new'
        ? newName.trim()
        : employees.find((e) => e.id === selectedEmployeeId)?.name ?? 'Employee';

    setSuccessBanner(
      `Appended ${extractedDrafts.length} cited skill inference(s) to ${targetLabel}'s ledger. Workforce Explorer & Capability Gap Matrix updated live.`
    );

    if (mode === 'new') {
      setNewName('');
      setNewTitle('');
      setMode('existing');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Left Pane: Input Form */}
      <section className="xl:col-span-6 glass-panel rounded-3xl p-8 space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 text-micro-upper text-brand-primary mb-2">
            <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.5} />
            Deterministic Local Extractor
          </div>
          <h2 className="text-h1 text-ink-primary">Live Inference Sandbox</h2>
          <p className="text-ink-secondary mt-1">
            Paste a raw Jira epic, PR review, postmortem, or LMS course capstone to test
            canonical taxonomy grounding and append directly to an employee&rsquo;s ledger.
          </p>
        </div>

        {/* Sample Presets */}
        <div>
          <span className="block text-micro-upper text-ink-muted mb-2.5">
            Quick Sample Artifacts
          </span>
          <div className="flex flex-wrap gap-2">
            {SANDBOX_SAMPLE_PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handleApplyPreset(idx)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] text-xs text-ink-secondary hover:bg-white/[0.1] hover:text-ink-primary transition-all"
              >
                <Wand2 className="w-3.5 h-3.5 text-brand-secondary" strokeWidth={1.5} />
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Target Employee Selector */}
        <div className="glass-inset rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('existing')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                mode === 'existing'
                  ? 'bg-brand-strong/20 text-brand-primary shadow-glow-primary'
                  : 'bg-white/[0.05] text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Existing Employee
            </button>
            <button
              type="button"
              onClick={() => setMode('new')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                mode === 'new'
                  ? 'bg-brand-strong/20 text-brand-primary shadow-glow-primary'
                  : 'bg-white/[0.05] text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" strokeWidth={1.5} />
              Temporary Test Employee
            </button>
          </div>

          {mode === 'existing' ? (
            <div>
              <label
                htmlFor="sandbox-employee"
                className="block text-micro text-ink-muted mb-1.5"
              >
                Select Employee Ledger
              </label>
              <select
                id="sandbox-employee"
                value={selectedEmployeeId}
                onChange={(e) => setSelectedEmployeeId(e.target.value)}
                className="w-full rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm text-ink-primary focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
              >
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id} className="bg-[#0A0A0A] text-ink-primary">
                    {emp.name} — {emp.currentTitle} ({emp.department})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Full Name (e.g., Maya Lin)"
                className="rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
              />
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Role Title (e.g., Staff Cloud Engineer)"
                className="rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
              />
              <select
                value={newDepartment}
                onChange={(e) => setNewDepartment(e.target.value as Department)}
                className="sm:col-span-2 rounded-xl bg-white/[0.06] px-4 py-2.5 text-sm text-ink-primary focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept} className="bg-[#0A0A0A] text-ink-primary">
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Artifact Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="artifact-type"
              className="block text-micro text-ink-muted mb-1.5"
            >
              Source Type
            </label>
            <select
              id="artifact-type"
              value={artifactType}
              onChange={(e) => setArtifactType(e.target.value as ArtifactType)}
              className="w-full glass-inset rounded-xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
            >
              <option value="project_log" className="bg-[#0A0A0A]">
                Project Log
              </option>
              <option value="course_completion" className="bg-[#0A0A0A]">
                Course Completion
              </option>
              <option value="role_history" className="bg-[#0A0A0A]">
                Role History
              </option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="artifact-date"
              className="block text-micro text-ink-muted mb-1.5"
            >
              Artifact Date (Recency Decay Anchor)
            </label>
            <input
              id="artifact-date"
              type="date"
              value={artifactDate}
              onChange={(e) => setArtifactDate(e.target.value)}
              className="w-full glass-inset rounded-xl px-3.5 py-2.5 text-sm font-mono text-ink-primary focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="artifact-title"
            className="block text-micro text-ink-muted mb-1.5"
          >
            Artifact Title / Ticket ID
          </label>
          <input
            id="artifact-title"
            type="text"
            value={artifactTitle}
            onChange={(e) => setArtifactTitle(e.target.value)}
            placeholder="e.g., EPIC-5104: Zero-Trust Mesh Migration"
            className="w-full glass-inset rounded-xl px-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
          />
        </div>

        <div>
          <label
            htmlFor="artifact-text"
            className="block text-micro text-ink-muted mb-1.5"
          >
            Raw Evidence Text
          </label>
          <textarea
            id="artifact-text"
            rows={5}
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              setSuccessBanner(null);
            }}
            placeholder="Paste project deliverables, PR reviews, or course notes..."
            className="w-full glass-inset rounded-2xl p-4 text-evidence text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
          />
        </div>

        {successBanner && (
          <div className="rounded-2xl bg-signal-ready/12 p-4 flex items-start gap-3 text-signal-ready text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>{successBanner}</span>
          </div>
        )}

        <button
          type="button"
          disabled={!canSubmit}
          onClick={handleSubmit}
          className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium transition-all ${
            canSubmit
              ? 'bg-brand-strong text-ink-primary shadow-glow-primary hover:bg-brand-primary hover:text-ink-inverse'
              : 'bg-white/[0.06] text-ink-muted opacity-45 pointer-events-none'
          }`}
        >
          <PlusCircle className="w-4 h-4" strokeWidth={1.5} />
          Append {extractedDrafts.length} Inferred Skill{extractedDrafts.length === 1 ? '' : 's'} to Employee Ledger
        </button>
      </section>

      {/* Right Pane: Real-Time Grounded Extraction Preview */}
      <section className="xl:col-span-6 glass-panel rounded-3xl p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-h2 text-ink-primary">
              Grounded Taxonomy Preview ({extractedDrafts.length})
            </h3>
            <p className="text-micro text-ink-muted mt-0.5">
              Every candidate skill is mapped to a Lightcast / O*NET ID with a verbatim quote.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#2DD4BF]/14 text-brand-secondary text-xs font-mono">
            LIVE PREVIEW
          </span>
        </div>

        {extractedDrafts.length === 0 ? (
          <div className="glass-inset rounded-2xl p-8 text-center">
            <Sparkles className="w-6 h-6 text-ink-muted mx-auto mb-3" strokeWidth={1.5} />
            <p className="text-ink-secondary">
              No canonical taxonomy skills matched yet.
            </p>
            <p className="text-micro text-ink-muted mt-1">
              Mention concrete tools or practices (e.g., Kubernetes, Terraform, FinOps, SOC2,
              RAG, OpenTelemetry, dbt) paired with action verbs.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {extractedDrafts.map((draft) => (
              <div key={draft.id} className="glass-inset rounded-2xl p-5">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="text-h3 text-ink-primary">
                      {draft.taxonomySkill.name}
                    </div>
                    <div className="text-micro font-mono text-ink-muted mt-0.5">
                      {draft.taxonomySkill.id} · {draft.taxonomySkill.category}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-xl bg-brand-strong/20 text-brand-primary text-xs font-medium">
                      {draft.inferredProficiency}
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-white/[0.06] text-ink-secondary text-xs font-mono tabular-nums-strict">
                      {draft.confidenceScore}%
                    </span>
                  </div>
                </div>

                <blockquote className="text-evidence text-ink-primary/90 pl-3 border-l-2 border-brand-secondary/50 mb-3">
                  &ldquo;{draft.quoteSnippet}&rdquo;
                </blockquote>

                <div className="text-micro text-ink-muted">
                  <span className="text-signal-info font-medium">Rationale: </span>
                  {draft.rationale}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

