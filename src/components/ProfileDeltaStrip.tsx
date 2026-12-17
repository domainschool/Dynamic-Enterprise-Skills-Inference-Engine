import { AlertCircle, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import type { EmployeeProfileAnalysis } from '../types/skills';

interface ProfileDeltaStripProps {
  analysis: EmployeeProfileAnalysis;
  selectedSkillId: string | null;
  onSelectSkill: (skillId: string | null) => void;
}

export function ProfileDeltaStrip({
  analysis,
  selectedSkillId,
  onSelectSkill,
}: ProfileDeltaStripProps) {
  const { employee, evaluatedSkills, hiddenSkills, staleSelfReportedSkills } = analysis;

  return (
    <div className="glass-inset rounded-2xl p-6 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h3 className="text-h3 text-ink-primary">Stale-vs.-Inferred Capability Delta</h3>
          <p className="text-micro text-ink-muted mt-0.5">
            Click any inferred skill pill to filter its verified evidence citations below.
          </p>
        </div>
        {selectedSkillId && (
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="text-micro text-brand-primary hover:underline font-mono"
          >
            Clear skill filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Stale Self-Reported Profile */}
        <div className="rounded-2xl bg-white/[0.03] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-micro-upper text-ink-muted">Self-Reported HRIS Profile</span>
            <span className="text-micro font-mono tabular-nums-strict text-ink-muted">
              {employee.selfReportedSkills.length} tags
            </span>
          </div>
          {employee.selfReportedSkills.length === 0 ? (
            <p className="text-micro text-ink-muted italic">No self-reported skills on file.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {employee.selfReportedSkills.map((tag) => {
                const isStale = staleSelfReportedSkills.includes(tag);
                return (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium ${
                      isStale
                        ? 'bg-white/[0.04] text-ink-muted line-through decoration-ink-muted/50'
                        : 'bg-white/[0.07] text-ink-secondary'
                    }`}
                    title={
                      isStale
                        ? 'No active or recent project/course evidence corroborates this tag'
                        : 'Corroborated by recent evidence'
                    }
                  >
                    {isStale ? (
                      <AlertCircle className="w-3.5 h-3.5 text-ink-muted/70" strokeWidth={1.5} />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 text-signal-ready" strokeWidth={1.5} />
                    )}
                    {tag}
                  </span>
                );
              })}
            </div>
          )}
          {staleSelfReportedSkills.length > 0 && (
            <p className="text-[11px] text-ink-muted mt-3">
              Strikethrough tags lack active/recent project or course proof ({staleSelfReportedSkills.length} uncorroborated).
            </p>
          )}
        </div>

        {/* Right Column: Evidence-Backed Inferred Capabilities */}
        <div className="rounded-2xl bg-white/[0.03] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-micro-upper text-brand-secondary">
              Evidence-Backed Inferred Profile
            </span>
            <span className="text-micro font-mono tabular-nums-strict text-brand-secondary">
              {hiddenSkills.length} hidden
            </span>
          </div>

          {evaluatedSkills.length === 0 ? (
            <p className="text-micro text-ink-muted italic">
              No unreported Practitioner+ skills detected.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {evaluatedSkills.map((skill) => {
                const isSelected = selectedSkillId === skill.taxonomySkill.id;
                const isDormant = skill.recencyStatus === 'Dormant';

                let pillClasses =
                  'bg-white/[0.06] text-ink-secondary hover:bg-white/[0.1] hover:text-ink-primary';
                if (skill.isHiddenTalent) {
                  pillClasses =
                    'bg-[#2DD4BF]/14 text-brand-secondary hover:bg-[#2DD4BF]/20';
                } else if (isDormant) {
                  pillClasses =
                    'bg-signal-gap/10 text-signal-gap/90 hover:bg-signal-gap/15';
                }

                if (isSelected) {
                  pillClasses =
                    'bg-brand-strong/25 text-ink-primary shadow-glow-primary ring-1 ring-brand-primary/40';
                }

                return (
                  <button
                    key={skill.taxonomySkill.id}
                    type="button"
                    onClick={() =>
                      onSelectSkill(isSelected ? null : skill.taxonomySkill.id)
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${pillClasses}`}
                  >
                    {skill.isHiddenTalent && (
                      <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    )}
                    {!skill.isHiddenTalent && isDormant && (
                      <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                    )}
                    <span>{skill.taxonomySkill.name}</span>
                    <span className="font-mono text-[11px] opacity-80">
                      · {skill.highestProficiency}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

