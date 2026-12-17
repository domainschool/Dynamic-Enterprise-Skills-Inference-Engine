import {
  BookOpen,
  Briefcase,
  Check,
  Clock,
  FileCode2,
  Flag,
  Sparkles,
} from 'lucide-react';
import type {
  ActivityArtifact,
  EvaluatedSkill,
  SkillEvidence,
  VerificationStatus,
} from '../types/skills';

interface EvidenceCitationCardProps {
  evaluatedSkill: EvaluatedSkill;
  evidenceItem: {
    evidence: SkillEvidence;
    artifact: ActivityArtifact;
    monthsAgo: number;
    recencyStatus: 'Active' | 'Recent' | 'Dormant';
    decayMultiplier: number;
  };
  isSelected: boolean;
  onSelect: () => void;
  onUpdateVerification: (evidenceId: string, status: VerificationStatus) => void;
}

const ARTIFACT_TYPE_META: Record<
  ActivityArtifact['type'],
  { label: string; icon: typeof FileCode2 }
> = {
  project_log: { label: 'Project Log', icon: FileCode2 },
  role_history: { label: 'Role History', icon: Briefcase },
  course_completion: { label: 'Course Completion', icon: BookOpen },
};

export function EvidenceCitationCard({
  evaluatedSkill,
  evidenceItem,
  isSelected,
  onSelect,
  onUpdateVerification,
}: EvidenceCitationCardProps) {
  const { evidence, artifact, monthsAgo, recencyStatus, decayMultiplier } = evidenceItem;
  const { taxonomySkill, isHiddenTalent } = evaluatedSkill;
  const typeMeta = ARTIFACT_TYPE_META[artifact.type];
  const TypeIcon = typeMeta.icon;

  const decayBadgeClass =
    recencyStatus === 'Active'
      ? 'bg-signal-ready/12 text-signal-ready'
      : recencyStatus === 'Recent'
      ? 'bg-signal-ramp/12 text-signal-ramp'
      : 'bg-signal-gap/12 text-signal-gap';

  const proficiencyBadgeClass =
    evidence.inferredProficiency === 'Advanced'
      ? 'bg-brand-strong/20 text-brand-primary'
      : evidence.inferredProficiency === 'Practitioner'
      ? 'bg-brand-secondary/15 text-brand-secondary'
      : 'bg-white/[0.08] text-ink-secondary';

  return (
    <article
      onClick={onSelect}
      className={`rounded-2xl p-6 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'glass-panel-raised shadow-glow-primary'
          : 'glass-panel hover:bg-white/[0.08]'
      }`}
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-h3 text-ink-primary">{taxonomySkill.name}</h4>
            {isHiddenTalent && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#2DD4BF]/15 text-brand-secondary">
                <Sparkles className="w-3 h-3" strokeWidth={1.5} />
                Hidden Talent
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-1 text-micro text-ink-muted font-mono">
            <span>{taxonomySkill.id}</span>
            <span>·</span>
            <span className="font-sans">{taxonomySkill.category}</span>
            {taxonomySkill.onetRef && (
              <>
                <span>·</span>
                <span>O*NET {taxonomySkill.onetRef}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-3 py-1 rounded-xl text-xs font-medium ${proficiencyBadgeClass}`}
          >
            {evidence.inferredProficiency}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-mono tabular-nums-strict ${decayBadgeClass}`}
          >
            <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
            {decayMultiplier.toFixed(2)}x {recencyStatus}
          </span>
        </div>
      </div>

      {/* Recessed Forensic Evidence Quote Block */}
      <div className="glass-inset rounded-2xl p-5 mb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="inline-flex items-center gap-2 text-micro text-signal-info">
            <TypeIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span className="font-medium">{typeMeta.label}:</span>
            <span className="text-ink-secondary">{artifact.title}</span>
          </div>
          <div className="flex items-center gap-3 text-micro font-mono tabular-nums-strict text-ink-muted">
            <span>{artifact.date} ({monthsAgo}m ago)</span>
            <span>Conf: {evidence.confidenceScore}%</span>
          </div>
        </div>

        <blockquote className="text-evidence text-ink-primary/95 pl-3.5 border-l-2 border-brand-primary/40">
          &ldquo;{evidence.quoteSnippet}&rdquo;
        </blockquote>

        <div className="mt-3 flex flex-wrap items-center gap-2 text-micro text-ink-muted">
          <span className="text-micro-upper">Extracted Action:</span>
          <span className="font-mono text-ink-secondary bg-white/[0.06] px-2.5 py-0.5 rounded-lg">
            {evidence.extractedAction}
          </span>
        </div>
      </div>

      {/* Human-in-the-Loop Action Footer */}
      <div
        className="flex flex-wrap items-center justify-between gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-micro">
          <span className="text-ink-muted">Audit Status:</span>
          {evidence.verifiedByHuman === 'confirmed' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-signal-ready/12 text-signal-ready font-medium">
              <Check className="w-3 h-3" strokeWidth={1.5} />
              Confirmed
            </span>
          )}
          {evidence.verifiedByHuman === 'pending' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-signal-ramp/12 text-signal-ramp font-medium">
              <Clock className="w-3 h-3" strokeWidth={1.5} />
              Pending Review
            </span>
          )}
          {evidence.verifiedByHuman === 'flagged' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-signal-gap/12 text-signal-gap font-medium">
              <Flag className="w-3 h-3" strokeWidth={1.5} />
              Flagged / Downgraded
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdateVerification(evidence.id, 'confirmed')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              evidence.verifiedByHuman === 'confirmed'
                ? 'bg-signal-ready/20 text-signal-ready shadow-glow-ready'
                : 'bg-white/[0.06] text-ink-secondary hover:bg-signal-ready/15 hover:text-signal-ready'
            }`}
          >
            <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
            Confirm Skill
          </button>
          <button
            type="button"
            onClick={() => onUpdateVerification(evidence.id, 'flagged')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              evidence.verifiedByHuman === 'flagged'
                ? 'bg-signal-gap/20 text-signal-gap shadow-glow-gap'
                : 'bg-white/[0.06] text-ink-secondary hover:bg-signal-gap/15 hover:text-signal-gap'
            }`}
          >
            <Flag className="w-3.5 h-3.5" strokeWidth={1.5} />
            Flag / Downgrade
          </button>
        </div>
      </div>
    </article>
  );
}

