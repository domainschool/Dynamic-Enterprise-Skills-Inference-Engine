import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { CapabilityGapRow } from '../types/skills';

interface InitiativeReadinessRowProps {
  row: CapabilityGapRow;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onInspectEmployee: (employeeId: string) => void;
}

export function InitiativeReadinessRow({
  row,
  isExpanded,
  onToggleExpand,
  onInspectEmployee,
}: InitiativeReadinessRowProps) {
  const { requirement, taxonomySkill, readyNow, rampUpPool, netGap, status } = row;
  const totalSlots = Math.max(requirement.headcountNeeded, readyNow.length + rampUpPool.length, 1);
  const readyPct = Math.min(100, (readyNow.length / totalSlots) * 100);
  const rampPct = Math.min(100 - readyPct, (rampUpPool.length / totalSlots) * 100);
  const gapPct = Math.min(100 - readyPct - rampPct, (netGap / totalSlots) * 100);

  const statusPillClass =
    status === 'Surplus' || status === 'Balanced'
      ? 'bg-signal-ready/12 text-signal-ready'
      : 'bg-signal-gap/12 text-signal-gap';

  const expandedGlowClass =
    status === 'Critical Gap'
      ? 'shadow-glow-gap'
      : status === 'Surplus' || status === 'Balanced'
      ? 'shadow-glow-ready'
      : 'shadow-glow-ramp';

  return (
    <div
      className={`rounded-2xl transition-all duration-200 ${
        isExpanded
          ? `glass-panel-raised ${expandedGlowClass}`
          : 'glass-panel hover:bg-white/[0.08]'
      }`}
    >
      {/* Summary Row */}
      <button
        type="button"
        onClick={onToggleExpand}
        className="w-full text-left p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-h3 text-ink-primary">{taxonomySkill.name}</h3>
            <span className="text-micro font-mono text-ink-muted">{taxonomySkill.id}</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 mt-1.5 text-micro text-ink-secondary">
            <span>
              Floor:{' '}
              <strong className="text-ink-primary font-medium">
                {requirement.minProficiency}+
              </strong>
            </span>
            <span className="text-ink-muted">·</span>
            <span className="font-mono tabular-nums-strict">
              Need: {requirement.headcountNeeded}
            </span>
            <span className="text-ink-muted">·</span>
            <span>{taxonomySkill.category}</span>
          </div>
        </div>

        {/* Segmented Horizontal Readiness Bar & Status Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 lg:w-[460px] shrink-0">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[11px] font-mono tabular-nums-strict mb-1.5">
              <span className="text-signal-ready">Ready: {readyNow.length}</span>
              <span className="text-signal-ramp">Ramp: {rampUpPool.length}</span>
              <span className="text-signal-gap">Gap: {netGap}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden flex">
              {readyPct > 0 && (
                <div
                  className="h-full bg-signal-ready transition-all duration-300"
                  style={{ width: `${readyPct}%` }}
                />
              )}
              {rampPct > 0 && (
                <div
                  className="h-full bg-signal-ramp transition-all duration-300"
                  style={{ width: `${rampPct}%` }}
                />
              )}
              {gapPct > 0 && (
                <div
                  className="h-full bg-signal-gap transition-all duration-300"
                  style={{ width: `${gapPct}%` }}
                />
              )}
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-medium ${statusPillClass}`}
            >
              {status === 'Critical Gap' ? (
                <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
              {status}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-ink-muted transition-transform duration-200 ${
                isExpanded ? 'rotate-180 text-ink-primary' : ''
              }`}
              strokeWidth={1.5}
            />
          </div>
        </div>
      </button>

      {/* Expanded Candidate Roster Drawer */}
      {isExpanded && (
        <div className="px-8 pb-8 pt-2">
          <div className="glass-inset rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ready Now Pool */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-micro-upper text-signal-ready">
                  Ready Now ({readyNow.length})
                </span>
                <span className="text-[11px] text-ink-muted">
                  Meets {requirement.minProficiency}+ · Active/Recent
                </span>
              </div>
              {readyNow.length === 0 ? (
                <p className="text-micro text-ink-muted italic py-3">
                  No internal employees currently meet this readiness bar.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {readyNow.map((candidate) => (
                    <div
                      key={candidate.employee.id}
                      className="rounded-xl bg-white/[0.04] p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink-primary truncate">
                            {candidate.employee.name}
                          </span>
                          {candidate.evaluatedSkill.isHiddenTalent && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-[#2DD4BF]/15 text-brand-secondary">
                              <Sparkles className="w-2.5 h-2.5" strokeWidth={1.5} />
                              Hidden
                            </span>
                          )}
                        </div>
                        <div className="text-micro text-ink-muted truncate">
                          {candidate.employee.department} · {candidate.reason}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectEmployee(candidate.employee.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/[0.06] text-xs text-brand-primary hover:bg-brand-strong/20 transition-all shrink-0"
                      >
                        Inspect
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ramp-Up Pool */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-micro-upper text-signal-ramp">
                  Ramp-Up &amp; Refresh Pool ({rampUpPool.length})
                </span>
                <span className="text-[11px] text-ink-muted">
                  1 tier below or Dormant
                </span>
              </div>
              {rampUpPool.length === 0 ? (
                <p className="text-micro text-ink-muted italic py-3">
                  No adjacent ramp-up or dormant candidates identified.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {rampUpPool.map((candidate) => (
                    <div
                      key={candidate.employee.id}
                      className="rounded-xl bg-white/[0.04] p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink-primary truncate">
                            {candidate.employee.name}
                          </span>
                          {candidate.evaluatedSkill.recencyStatus === 'Dormant' && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] bg-signal-gap/15 text-signal-gap">
                              <Clock className="w-2.5 h-2.5" strokeWidth={1.5} />
                              Dormant
                            </span>
                          )}
                        </div>
                        <div className="text-micro text-ink-muted truncate">
                          {candidate.employee.department} · {candidate.reason}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onInspectEmployee(candidate.employee.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/[0.06] text-xs text-brand-primary hover:bg-brand-strong/20 transition-all shrink-0"
                      >
                        Inspect
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

