import { useMemo, useState } from 'react';
import { Calendar, Layers, ShieldAlert, Target, Users } from 'lucide-react';
import type {
  EmployeeProfileAnalysis,
  StrategicInitiative,
  TaxonomySkill,
} from '../types/skills';
import { computeInitiativeGapMatrix } from '../utils/skillScoring';
import { InitiativeReadinessRow } from './InitiativeReadinessRow';

interface CapabilityGapMatrixProps {
  initiatives: StrategicInitiative[];
  analyses: EmployeeProfileAnalysis[];
  taxonomyMap: Map<string, TaxonomySkill>;
  onInspectEmployee: (employeeId: string) => void;
}

export function CapabilityGapMatrix({
  initiatives,
  analyses,
  taxonomyMap,
  onInspectEmployee,
}: CapabilityGapMatrixProps) {
  const [selectedInitiativeId, setSelectedInitiativeId] = useState<string>(
    initiatives[0]?.id ?? ''
  );
  const [expandedSkillId, setExpandedSkillId] = useState<string | null>(null);

  const selectedInitiative = useMemo(
    () => initiatives.find((i) => i.id === selectedInitiativeId) ?? initiatives[0],
    [initiatives, selectedInitiativeId]
  );

  const gapRows = useMemo(() => {
    if (!selectedInitiative) return [];
    return computeInitiativeGapMatrix(selectedInitiative, analyses, taxonomyMap);
  }, [selectedInitiative, analyses, taxonomyMap]);

  const summary = useMemo(() => {
    let totalNeeded = 0;
    let totalReady = 0;
    let totalRamp = 0;
    let totalGap = 0;
    let criticalSkills = 0;

    for (const row of gapRows) {
      totalNeeded += row.requirement.headcountNeeded;
      totalReady += row.readyNow.length;
      totalRamp += row.rampUpPool.length;
      totalGap += row.netGap;
      if (row.status === 'Critical Gap') criticalSkills += 1;
    }

    return { totalNeeded, totalReady, totalRamp, totalGap, criticalSkills };
  }, [gapRows]);

  if (!selectedInitiative) return null;

  return (
    <div className="space-y-6">
      {/* Initiative Selector & Brief */}
      <section className="glass-panel rounded-3xl p-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-micro-upper text-brand-primary mb-2">
              <Target className="w-3.5 h-3.5" strokeWidth={1.5} />
              Strategic Initiative Target
            </div>
            <h2 className="text-h1 text-ink-primary">{selectedInitiative.name}</h2>
            <p className="text-ink-secondary mt-2">{selectedInitiative.description}</p>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-micro text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-mono">
                <Calendar className="w-3.5 h-3.5 text-signal-info" strokeWidth={1.5} />
                {selectedInitiative.targetQuarter}
              </span>
              <span>·</span>
              <span>Sponsor: {selectedInitiative.businessOwner}</span>
            </div>
          </div>

          <div className="w-full lg:w-80 shrink-0">
            <label
              htmlFor="initiative-select"
              className="block text-micro-upper text-ink-muted mb-2"
            >
              Switch Initiative
            </label>
            <select
              id="initiative-select"
              value={selectedInitiative.id}
              onChange={(e) => {
                setSelectedInitiativeId(e.target.value);
                setExpandedSkillId(null);
              }}
              className="w-full glass-inset rounded-xl px-4 py-3 text-sm text-ink-primary focus:outline-none focus:ring-1 focus:ring-brand-primary/50"
            >
              {initiatives.map((init) => (
                <option key={init.id} value={init.id} className="bg-[#0A0A0A] text-ink-primary">
                  {init.name} ({init.targetQuarter})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Summary Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/[0.06]">
          <div className="glass-inset rounded-2xl p-4">
            <div className="flex items-center justify-between text-micro text-ink-muted mb-1">
              <span>Target Headcount</span>
              <Layers className="w-3.5 h-3.5 text-signal-info" strokeWidth={1.5} />
            </div>
            <div className="text-h1 font-mono tabular-nums-strict text-ink-primary">
              {summary.totalNeeded}
            </div>
          </div>

          <div className="glass-inset rounded-2xl p-4">
            <div className="flex items-center justify-between text-micro text-ink-muted mb-1">
              <span>Ready Now Supply</span>
              <Users className="w-3.5 h-3.5 text-signal-ready" strokeWidth={1.5} />
            </div>
            <div className="text-h1 font-mono tabular-nums-strict text-signal-ready">
              {summary.totalReady}
            </div>
          </div>

          <div className="glass-inset rounded-2xl p-4">
            <div className="flex items-center justify-between text-micro text-ink-muted mb-1">
              <span>Ramp-Up Candidates</span>
              <Users className="w-3.5 h-3.5 text-signal-ramp" strokeWidth={1.5} />
            </div>
            <div className="text-h1 font-mono tabular-nums-strict text-signal-ramp">
              {summary.totalRamp}
            </div>
          </div>

          <div className="glass-inset rounded-2xl p-4">
            <div className="flex items-center justify-between text-micro text-ink-muted mb-1">
              <span>Net Capability Gap</span>
              <ShieldAlert className="w-3.5 h-3.5 text-signal-gap" strokeWidth={1.5} />
            </div>
            <div className="text-h1 font-mono tabular-nums-strict text-signal-gap">
              {summary.totalGap}
            </div>
          </div>
        </div>
      </section>

      {/* Capability Readiness Rows */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-h2 text-ink-primary">
            Required Capabilities ({gapRows.length})
          </h3>
          <span className="text-micro text-ink-muted">
            Click any capability row to inspect Ready Now &amp; Ramp-Up rosters
          </span>
        </div>

        {gapRows.map((row) => (
          <InitiativeReadinessRow
            key={row.requirement.taxonomySkillId}
            row={row}
            isExpanded={expandedSkillId === row.requirement.taxonomySkillId}
            onToggleExpand={() =>
              setExpandedSkillId((prev) =>
                prev === row.requirement.taxonomySkillId
                  ? null
                  : row.requirement.taxonomySkillId
              )
            }
            onInspectEmployee={onInspectEmployee}
          />
        ))}
      </section>
    </div>
  );
}

