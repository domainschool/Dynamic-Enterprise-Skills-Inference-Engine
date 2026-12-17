import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Filter,
  Search,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import type {
  Department,
  EmployeeProfileAnalysis,
  TaxonomySkill,
  VerificationStatus,
  WorkforceKpis,
} from '../types/skills';
import { EvidenceCitationCard } from './EvidenceCitationCard';
import { ProfileDeltaStrip } from './ProfileDeltaStrip';

interface WorkforceExplorerProps {
  analyses: EmployeeProfileAnalysis[];
  kpis: WorkforceKpis;
  taxonomySkills: TaxonomySkill[];
  selectedEmployeeId: string;
  onSelectEmployee: (employeeId: string) => void;
  onUpdateVerification: (
    employeeId: string,
    evidenceId: string,
    status: VerificationStatus
  ) => void;
}

const DEPARTMENTS: Array<Department | 'All'> = [
  'All',
  'Cloud Engineering',
  'FinOps & Risk',
  'Data & Analytics',
  'Product Operations',
];

export function WorkforceExplorer({
  analyses,
  kpis,
  taxonomySkills,
  selectedEmployeeId,
  onSelectEmployee,
  onUpdateVerification,
}: WorkforceExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<Department | 'All'>('All');
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [hiddenOnly, setHiddenOnly] = useState(false);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [selectedEvidenceId, setSelectedEvidenceId] = useState<string | null>(null);

  const filteredAnalyses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return analyses.filter((analysis) => {
      if (departmentFilter !== 'All' && analysis.employee.department !== departmentFilter) {
        return false;
      }
      if (hiddenOnly && analysis.hiddenSkills.length === 0) {
        return false;
      }
      if (
        skillFilter !== 'All' &&
        !analysis.evaluatedSkills.some((s) => s.taxonomySkill.id === skillFilter)
      ) {
        return false;
      }
      if (q) {
        const matchesName = analysis.employee.name.toLowerCase().includes(q);
        const matchesTitle = analysis.employee.currentTitle.toLowerCase().includes(q);
        const matchesSkill = analysis.evaluatedSkills.some((s) =>
          s.taxonomySkill.name.toLowerCase().includes(q)
        );
        return matchesName || matchesTitle || matchesSkill;
      }
      return true;
    });
  }, [analyses, searchQuery, departmentFilter, skillFilter, hiddenOnly]);

  const activeAnalysis = useMemo(() => {
    return (
      filteredAnalyses.find((a) => a.employee.id === selectedEmployeeId) ??
      analyses.find((a) => a.employee.id === selectedEmployeeId) ??
      filteredAnalyses[0] ??
      analyses[0]
    );
  }, [analyses, filteredAnalyses, selectedEmployeeId]);

  const visibleEvidenceCards = useMemo(() => {
    if (!activeAnalysis) return [];
    const cards: Array<{
      evaluatedSkill: EmployeeProfileAnalysis['evaluatedSkills'][number];
      evidenceItem: EmployeeProfileAnalysis['evaluatedSkills'][number]['evidenceItems'][number];
    }> = [];

    for (const evaluatedSkill of activeAnalysis.evaluatedSkills) {
      if (selectedSkillId && evaluatedSkill.taxonomySkill.id !== selectedSkillId) {
        continue;
      }
      for (const evidenceItem of evaluatedSkill.evidenceItems) {
        cards.push({ evaluatedSkill, evidenceItem });
      }
    }
    return cards;
  }, [activeAnalysis, selectedSkillId]);

  return (
    <div className="space-y-6">
      {/* Top KPI Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-micro-upper text-ink-muted">Employees Analyzed</span>
            <Users className="w-4 h-4 text-brand-primary" strokeWidth={1.5} />
          </div>
          <div className="text-display tabular-nums-strict text-ink-primary">
            {kpis.totalEmployees}
          </div>
          <div className="text-micro text-ink-muted mt-1">Across 4 enterprise divisions</div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-micro-upper text-ink-muted">Hidden Capabilities</span>
            <Sparkles className="w-4 h-4 text-brand-secondary" strokeWidth={1.5} />
          </div>
          <div className="text-display tabular-nums-strict text-brand-secondary">
            {kpis.hiddenCapabilitiesCount}
          </div>
          <div className="text-micro text-ink-muted mt-1">
            Unreported Practitioner+ skills
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-micro-upper text-ink-muted">Stale Profile Drift</span>
            <AlertTriangle className="w-4 h-4 text-signal-gap" strokeWidth={1.5} />
          </div>
          <div className="text-display tabular-nums-strict text-signal-gap">
            {kpis.staleProfileDriftPct}%
          </div>
          <div className="text-micro text-ink-muted mt-1">
            Self-reported tags lacking recent proof
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-micro-upper text-ink-muted">Pending Human Reviews</span>
            <UserCheck className="w-4 h-4 text-signal-ramp" strokeWidth={1.5} />
          </div>
          <div className="text-display tabular-nums-strict text-signal-ramp">
            {kpis.pendingReviewsCount}
          </div>
          <div className="text-micro text-ink-muted mt-1">
            Citations awaiting manager sign-off
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="glass-panel rounded-2xl p-4 flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2"
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search employee, title, or canonical skill..."
            className="w-full glass-inset rounded-xl pl-10 pr-4 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-ink-muted" strokeWidth={1.5} />
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value as Department | 'All')}
            aria-label="Filter by department"
            className="glass-inset rounded-xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept} className="bg-[#0A0A0A] text-ink-primary">
                {dept === 'All' ? 'All Departments' : dept}
              </option>
            ))}
          </select>
        </div>

        <select
          value={skillFilter}
          onChange={(e) => setSkillFilter(e.target.value)}
          aria-label="Filter by canonical skill"
          className="glass-inset rounded-xl px-3.5 py-2.5 text-sm text-ink-primary max-w-[240px] focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
        >
          <option value="All" className="bg-[#0A0A0A] text-ink-primary">
            All Canonical Skills
          </option>
          {taxonomySkills.map((skill) => (
            <option key={skill.id} value={skill.id} className="bg-[#0A0A0A] text-ink-primary">
              {skill.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setHiddenOnly((prev) => !prev)}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
            hiddenOnly
              ? 'bg-[#2DD4BF]/20 text-brand-secondary shadow-glow-teal'
              : 'bg-white/[0.06] text-ink-secondary hover:bg-white/[0.1] hover:text-ink-primary'
          }`}
        >
          <Sparkles className="w-4 h-4" strokeWidth={1.5} />
          Hidden Talent Only
        </button>
      </section>

      {/* Two-Pane Forensic Explorer */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Pane: Employee Roster */}
        <div className="xl:col-span-4 space-y-3 max-h-[760px] overflow-y-auto pr-1">
          {filteredAnalyses.length === 0 ? (
            <div className="glass-panel rounded-2xl p-8 text-center">
              <p className="text-ink-secondary">No employees match the current filters.</p>
            </div>
          ) : (
            filteredAnalyses.map((analysis) => {
              const isSelected = activeAnalysis?.employee.id === analysis.employee.id;
              return (
                <button
                  key={analysis.employee.id}
                  type="button"
                  onClick={() => {
                    onSelectEmployee(analysis.employee.id);
                    setSelectedSkillId(null);
                    setSelectedEvidenceId(null);
                  }}
                  className={`w-full text-left rounded-2xl p-6 transition-all duration-200 ${
                    isSelected
                      ? 'glass-panel-raised shadow-glow-primary'
                      : 'glass-panel hover:bg-white/[0.08]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-h3 text-ink-primary">{analysis.employee.name}</div>
                      <div className="text-micro text-ink-secondary mt-0.5">
                        {analysis.employee.currentTitle}
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-ink-muted">
                      {analysis.employee.id}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    <span className="px-2.5 py-1 rounded-lg bg-white/[0.06] text-[11px] text-ink-secondary">
                      {analysis.employee.department}
                    </span>
                    {analysis.hiddenSkills.length > 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2DD4BF]/14 text-[11px] font-medium text-brand-secondary">
                        <Sparkles className="w-3 h-3" strokeWidth={1.5} />
                        {analysis.hiddenSkills.length} Hidden
                      </span>
                    )}
                    {analysis.dormantSkills.length > 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-signal-gap/12 text-[11px] font-medium text-signal-gap">
                        <Clock className="w-3 h-3" strokeWidth={1.5} />
                        {analysis.dormantSkills.length} Dormant
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Pane: Forensic Profile & Evidence Inspector */}
        <div className="xl:col-span-8">
          {activeAnalysis && (
            <div className="glass-panel rounded-3xl p-8">
              {/* Employee Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-h1 text-ink-primary">{activeAnalysis.employee.name}</h2>
                    <span className="px-3 py-1 rounded-full bg-white/[0.07] text-xs font-mono text-ink-secondary">
                      {activeAnalysis.employee.department}
                    </span>
                  </div>
                  <p className="text-ink-secondary mt-1">
                    {activeAnalysis.employee.currentTitle} · Tenure:{' '}
                    <span className="font-mono tabular-nums-strict text-ink-primary">
                      {activeAnalysis.employee.tenureMonths}m
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3 text-micro font-mono tabular-nums-strict">
                  <div className="glass-inset px-3.5 py-2 rounded-xl">
                    <span className="text-ink-muted">Confirmed: </span>
                    <span className="text-signal-ready">{activeAnalysis.confirmedCount}</span>
                  </div>
                  <div className="glass-inset px-3.5 py-2 rounded-xl">
                    <span className="text-ink-muted">Pending: </span>
                    <span className="text-signal-ramp">{activeAnalysis.pendingReviewCount}</span>
                  </div>
                </div>
              </div>

              {/* Signature Component: ProfileDeltaStrip */}
              <ProfileDeltaStrip
                analysis={activeAnalysis}
                selectedSkillId={selectedSkillId}
                onSelectSkill={setSelectedSkillId}
              />

              {/* Forensic Evidence Audit Trail */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-h2 text-ink-primary">
                  Skill Evidence Audit Trail ({visibleEvidenceCards.length})
                </h3>
                <span className="text-micro text-ink-muted">
                  Zero uncited claims · Recency-weighted
                </span>
              </div>

              <div className="space-y-6">
                {visibleEvidenceCards.map(({ evaluatedSkill, evidenceItem }) => (
                  <EvidenceCitationCard
                    key={evidenceItem.evidence.id}
                    evaluatedSkill={evaluatedSkill}
                    evidenceItem={evidenceItem}
                    isSelected={selectedEvidenceId === evidenceItem.evidence.id}
                    onSelect={() =>
                      setSelectedEvidenceId((prev) =>
                        prev === evidenceItem.evidence.id ? null : evidenceItem.evidence.id
                      )
                    }
                    onUpdateVerification={(evidenceId, status) =>
                      onUpdateVerification(activeAnalysis.employee.id, evidenceId, status)
                    }
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

