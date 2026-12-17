import type {
  ActivityArtifact,
  CandidateMatch,
  CapabilityGapRow,
  Employee,
  EmployeeProfileAnalysis,
  EvaluatedSkill,
  GapStatus,
  ProficiencyLevel,
  RecencyStatus,
  StrategicInitiative,
  TaxonomySkill,
  WorkforceKpis,
} from '../types/skills';

// Reference date anchored to current enterprise evaluation date (2026-12-16)
export const REFERENCE_DATE_ISO = '2026-12-16';

export const PROFICIENCY_TIER: Record<ProficiencyLevel, number> = {
  Foundational: 1,
  Practitioner: 2,
  Advanced: 3,
};

export function calculateMonthsAgo(dateIso: string, referenceIso: string = REFERENCE_DATE_ISO): number {
  const ref = new Date(referenceIso);
  const target = new Date(dateIso);
  if (Number.isNaN(ref.getTime()) || Number.isNaN(target.getTime())) {
    return 0;
  }
  const yearDiff = ref.getFullYear() - target.getFullYear();
  const monthDiff = ref.getMonth() - target.getMonth();
  const dayDiff = ref.getDate() - target.getDate();
  const totalMonths = yearDiff * 12 + monthDiff + (dayDiff < 0 ? -0.5 : 0);
  return Math.max(0, Math.round(totalMonths));
}

export function getRecencyDecay(monthsAgo: number): {
  status: RecencyStatus;
  multiplier: number;
  label: string;
} {
  if (monthsAgo <= 6) {
    return { status: 'Active', multiplier: 1.0, label: '1.0x Active' };
  }
  if (monthsAgo <= 18) {
    return { status: 'Recent', multiplier: 0.85, label: '0.85x Recent' };
  }
  return { status: 'Dormant', multiplier: 0.65, label: '0.65x Dormant' };
}

function normalizeSkillLabel(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function isSkillInSelfReported(taxonomySkill: TaxonomySkill, selfReportedSkills: string[]): boolean {
  const targetNorm = normalizeSkillLabel(taxonomySkill.name);
  return selfReportedSkills.some((tag) => {
    const tagNorm = normalizeSkillLabel(tag);
    return (
      tagNorm === targetNorm ||
      targetNorm.includes(tagNorm) ||
      (tagNorm.length > 4 && tagNorm.includes(targetNorm))
    );
  });
}

export function analyzeEmployeeProfile(
  employee: Employee,
  artifacts: ActivityArtifact[],
  taxonomyMap: Map<string, TaxonomySkill>
): EmployeeProfileAnalysis {
  const artifactMap = new Map<string, ActivityArtifact>();
  for (const artifact of artifacts) {
    artifactMap.set(artifact.id, artifact);
  }

  // Group non-flagged evidence by taxonomySkillId (keep flagged visible in evidenceItems,
  // but exclude flagged items from boosting proficiency)
  const grouped = new Map<string, EvaluatedSkill['evidenceItems']>();

  let pendingReviewCount = 0;
  let confirmedCount = 0;
  let flaggedCount = 0;

  for (const ev of employee.inferredEvidence) {
    if (ev.verifiedByHuman === 'pending') pendingReviewCount += 1;
    if (ev.verifiedByHuman === 'confirmed') confirmedCount += 1;
    if (ev.verifiedByHuman === 'flagged') flaggedCount += 1;

    const artifact = artifactMap.get(ev.artifactId);
    if (!artifact) continue;

    const monthsAgo = calculateMonthsAgo(artifact.date);
    const decay = getRecencyDecay(monthsAgo);

    const existing = grouped.get(ev.taxonomySkillId) ?? [];
    existing.push({
      evidence: ev,
      artifact,
      monthsAgo,
      recencyStatus: decay.status,
      decayMultiplier: decay.multiplier,
    });
    grouped.set(ev.taxonomySkillId, existing);
  }

  const evaluatedSkills: EvaluatedSkill[] = [];

  for (const [skillId, items] of grouped.entries()) {
    const taxonomySkill = taxonomyMap.get(skillId);
    if (!taxonomySkill) continue;

    // Sort evidence items most recent first
    items.sort((a, b) => b.artifact.date.localeCompare(a.artifact.date));

    const activeItems = items.filter((item) => item.evidence.verifiedByHuman !== 'flagged');
    const scoringPool = activeItems.length > 0 ? activeItems : items;

    let highestProficiency: ProficiencyLevel = 'Foundational';
    let highestTier = 1;
    for (const item of scoringPool) {
      const tier = PROFICIENCY_TIER[item.evidence.inferredProficiency];
      if (tier > highestTier) {
        highestTier = tier;
        highestProficiency = item.evidence.inferredProficiency;
      }
    }

    // If all evidence for this skill was flagged, downgrade effective tier to Foundational
    if (activeItems.length === 0) {
      highestProficiency = 'Foundational';
      highestTier = 1;
    }

    const mostRecentItem = scoringPool[0];
    const decay = getRecencyDecay(mostRecentItem.monthsAgo);
    const effectiveScore = Number((highestTier * decay.multiplier).toFixed(2));
    const isSelfReported = isSkillInSelfReported(taxonomySkill, employee.selfReportedSkills);
    const isHiddenTalent =
      activeItems.length > 0 && highestTier >= 2 && !isSelfReported;

    evaluatedSkills.push({
      taxonomySkill,
      highestProficiency,
      proficiencyTier: highestTier,
      effectiveScore,
      decayMultiplier: decay.multiplier,
      recencyStatus: decay.status,
      mostRecentDate: mostRecentItem.artifact.date,
      monthsAgo: mostRecentItem.monthsAgo,
      isHiddenTalent,
      isSelfReported,
      evidenceItems: items,
    });
  }

  // Sort evaluated skills: Hidden Talent first, then effectiveScore desc
  evaluatedSkills.sort((a, b) => {
    if (a.isHiddenTalent !== b.isHiddenTalent) return a.isHiddenTalent ? -1 : 1;
    return b.effectiveScore - a.effectiveScore;
  });

  const hiddenSkills = evaluatedSkills.filter((s) => s.isHiddenTalent);
  const dormantSkills = evaluatedSkills.filter((s) => s.recencyStatus === 'Dormant');

  // Self-reported skills that have NO corroborating active/recent evidence
  const staleSelfReportedSkills = employee.selfReportedSkills.filter((tag) => {
    const tagNorm = normalizeSkillLabel(tag);
    const hasCorroboration = evaluatedSkills.some((ev) => {
      const nameNorm = normalizeSkillLabel(ev.taxonomySkill.name);
      const matches =
        nameNorm === tagNorm ||
        nameNorm.includes(tagNorm) ||
        (tagNorm.length > 4 && tagNorm.includes(nameNorm));
      return matches && ev.recencyStatus !== 'Dormant';
    });
    return !hasCorroboration;
  });

  return {
    employee,
    evaluatedSkills,
    hiddenSkills,
    dormantSkills,
    staleSelfReportedSkills,
    pendingReviewCount,
    confirmedCount,
    flaggedCount,
  };
}

export function computeWorkforceKpis(analyses: EmployeeProfileAnalysis[]): WorkforceKpis {
  const totalEmployees = analyses.length;
  let hiddenCapabilitiesCount = 0;
  let pendingReviewsCount = 0;
  let totalSelfReported = 0;
  let totalStaleSelfReported = 0;

  for (const analysis of analyses) {
    hiddenCapabilitiesCount += analysis.hiddenSkills.length;
    pendingReviewsCount += analysis.pendingReviewCount;
    totalSelfReported += analysis.employee.selfReportedSkills.length;
    totalStaleSelfReported += analysis.staleSelfReportedSkills.length;
  }

  const staleProfileDriftPct =
    totalSelfReported > 0 ? Math.round((totalStaleSelfReported / totalSelfReported) * 100) : 0;

  return {
    totalEmployees,
    hiddenCapabilitiesCount,
    staleProfileDriftPct,
    pendingReviewsCount,
  };
}

export function computeInitiativeGapMatrix(
  initiative: StrategicInitiative,
  analyses: EmployeeProfileAnalysis[],
  taxonomyMap: Map<string, TaxonomySkill>
): CapabilityGapRow[] {
  return initiative.requiredCapabilities.map((requirement) => {
    const taxonomySkill = taxonomyMap.get(requirement.taxonomySkillId) ?? {
      id: requirement.taxonomySkillId,
      name: requirement.taxonomySkillId,
      category: 'General',
      subcategory: 'Uncategorized',
      description: '',
    };

    const minTier = PROFICIENCY_TIER[requirement.minProficiency];
    const readyNow: CandidateMatch[] = [];
    const rampUpPool: CandidateMatch[] = [];

    for (const analysis of analyses) {
      const match = analysis.evaluatedSkills.find(
        (s) => s.taxonomySkill.id === requirement.taxonomySkillId
      );
      if (!match) continue;

      const hasUnflaggedEvidence = match.evidenceItems.some(
        (item) => item.evidence.verifiedByHuman !== 'flagged'
      );
      if (!hasUnflaggedEvidence) continue;

      if (match.proficiencyTier >= minTier && match.recencyStatus !== 'Dormant') {
        readyNow.push({
          employee: analysis.employee,
          evaluatedSkill: match,
          bucket: 'ready',
          reason: `${match.highestProficiency} (${match.recencyStatus}, ${match.decayMultiplier}x)`,
        });
      } else if (
        (match.proficiencyTier >= minTier && match.recencyStatus === 'Dormant') ||
        match.proficiencyTier === minTier - 1
      ) {
        const reason =
          match.recencyStatus === 'Dormant'
            ? `${match.highestProficiency} — Dormant (${match.monthsAgo}m ago), quick refresh`
            : `${match.highestProficiency} (${match.recencyStatus}) — 1 tier below ${requirement.minProficiency}`;
        rampUpPool.push({
          employee: analysis.employee,
          evaluatedSkill: match,
          bucket: 'ramp',
          reason,
        });
      }
    }

    readyNow.sort((a, b) => b.evaluatedSkill.effectiveScore - a.evaluatedSkill.effectiveScore);
    rampUpPool.sort((a, b) => b.evaluatedSkill.effectiveScore - a.evaluatedSkill.effectiveScore);

    const netGap = Math.max(0, requirement.headcountNeeded - readyNow.length);

    let status: GapStatus = 'Balanced';
    if (netGap > 0) {
      status = 'Critical Gap';
    } else if (readyNow.length > requirement.headcountNeeded) {
      status = 'Surplus';
    }

    return {
      requirement,
      taxonomySkill,
      readyNow,
      rampUpPool,
      netGap,
      status,
    };
  });
}

