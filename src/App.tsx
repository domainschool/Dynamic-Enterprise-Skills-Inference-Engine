import { useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { CapabilityGapMatrix } from './components/CapabilityGapMatrix';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LiveInferenceSandbox } from './components/LiveInferenceSandbox';
import { Sidebar } from './components/Sidebar';
import { WorkforceExplorer } from './components/WorkforceExplorer';
import {
  ACTIVITY_ARTIFACTS,
  INITIAL_EMPLOYEES,
  STRATEGIC_INITIATIVES,
  TAXONOMY_SKILLS,
} from './data/mockEnterpriseData';
import type {
  ActiveView,
  ActivityArtifact,
  Department,
  Employee,
  ExtractedSkillDraft,
  SkillEvidence,
  TaxonomySkill,
  VerificationStatus,
} from './types/skills';
import {
  analyzeEmployeeProfile,
  computeWorkforceKpis,
} from './utils/skillScoring';

const VIEW_HEADERS: Record<ActiveView, { title: string; subtitle: string }> = {
  workforce: {
    title: 'Workforce Explorer',
    subtitle: 'Evidence-backed employee capabilities vs. stale HRIS self-reported profiles',
  },
  'gap-matrix': {
    title: 'Capability Gap Matrix',
    subtitle: 'Internal supply vs. strategic initiative demand with Ready Now & Ramp-Up rosters',
  },
  sandbox: {
    title: 'Live Inference Sandbox',
    subtitle: 'Test canonical taxonomy grounding and append new evidence citations in real time',
  },
  about: {
    title: 'About & Learning Hub',
    subtitle: 'Complete domain primer, architecture, consulting valuations, career strategy & prompt runway',
  },
};

export function App() {
  const [activeView, setActiveView] = useState<ActiveView>('workforce');
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [artifacts, setArtifacts] = useState<ActivityArtifact[]>(ACTIVITY_ARTIFACTS);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(
    INITIAL_EMPLOYEES[0]?.id ?? ''
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const taxonomyMap = useMemo(() => {
    const map = new Map<string, TaxonomySkill>();
    for (const skill of TAXONOMY_SKILLS) {
      map.set(skill.id, skill);
    }
    return map;
  }, []);

  const analyses = useMemo(
    () =>
      employees.map((emp) => analyzeEmployeeProfile(emp, artifacts, taxonomyMap)),
    [employees, artifacts, taxonomyMap]
  );

  const kpis = useMemo(() => computeWorkforceKpis(analyses), [analyses]);

  const handleUpdateVerification = (
    employeeId: string,
    evidenceId: string,
    status: VerificationStatus
  ) => {
    setEmployees((prev) =>
      prev.map((emp) => {
        if (emp.id !== employeeId) return emp;
        return {
          ...emp,
          inferredEvidence: emp.inferredEvidence.map((ev) =>
            ev.id === evidenceId ? { ...ev, verifiedByHuman: status } : ev
          ),
        };
      })
    );
  };

  const handleInspectEmployeeFromMatrix = (employeeId: string) => {
    setSelectedEmployeeId(employeeId);
    setActiveView('workforce');
  };

  const handleAppendToLedger = (params: {
    targetEmployeeId: string;
    newEmployee?: { name: string; currentTitle: string; department: Department };
    artifact: Omit<ActivityArtifact, 'id' | 'employeeId'>;
    drafts: ExtractedSkillDraft[];
  }) => {
    const timestamp = Date.now();
    const employeeId = params.newEmployee
      ? `EMP-${String(employees.length + 1).padStart(2, '0')}`
      : params.targetEmployeeId;

    const newArtifactId = `ART-${timestamp}`;
    const newArtifact: ActivityArtifact = {
      id: newArtifactId,
      employeeId,
      ...params.artifact,
    };

    const newEvidenceItems: SkillEvidence[] = params.drafts.map((draft, idx) => ({
      id: `EV-${timestamp}-${idx + 1}`,
      taxonomySkillId: draft.taxonomySkill.id,
      artifactId: newArtifactId,
      quoteSnippet: draft.quoteSnippet,
      extractedAction: draft.extractedAction,
      inferredProficiency: draft.inferredProficiency,
      confidenceScore: draft.confidenceScore,
      verifiedByHuman: 'pending',
    }));

    setArtifacts((prev) => [newArtifact, ...prev]);

    if (params.newEmployee) {
      const createdEmployee: Employee = {
        id: employeeId,
        name: params.newEmployee.name,
        currentTitle: params.newEmployee.currentTitle,
        department: params.newEmployee.department,
        tenureMonths: 1,
        selfReportedSkills: [],
        inferredEvidence: newEvidenceItems,
      };
      setEmployees((prev) => [createdEmployee, ...prev]);
      setSelectedEmployeeId(employeeId);
    } else {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === employeeId
            ? {
                ...emp,
                inferredEvidence: [...newEvidenceItems, ...emp.inferredEvidence],
              }
            : emp
        )
      );
      setSelectedEmployeeId(employeeId);
    }
  };

  const header = VIEW_HEADERS[activeView];

  return (
    <ErrorBoundary>
      <div className="min-h-screen ambient-observatory-bg text-ink-primary flex">
        <Sidebar
          activeView={activeView}
          onSelectView={setActiveView}
          pendingReviewsCount={kpis.pendingReviewsCount}
          mobileOpen={mobileNavOpen}
          onToggleMobile={() => setMobileNavOpen((prev) => !prev)}
        />

        <main className="flex-1 min-w-0 p-6 lg:p-8 max-w-[1440px] mx-auto w-full">
          {/* Top Header Bar */}
          <header className="flex flex-wrap items-center justify-between gap-4 mb-8 pl-12 lg:pl-0">
            <div>
              <h1 className="text-h1 text-ink-primary">{header.title}</h1>
              <p className="text-sm text-ink-secondary mt-1">{header.subtitle}</p>
            </div>

            <div className="glass-panel rounded-2xl px-4 py-2.5 flex items-center gap-3 text-micro">
              <span className="w-2 h-2 rounded-full bg-signal-ready" />
              <span className="text-ink-secondary">Dynamic Enterprise Skills-Inference Engine</span>
              <span className="text-ink-muted font-mono">Tier 1 MVP</span>
            </div>
          </header>

          {activeView === 'workforce' && (
            <WorkforceExplorer
              analyses={analyses}
              kpis={kpis}
              taxonomySkills={TAXONOMY_SKILLS}
              selectedEmployeeId={selectedEmployeeId}
              onSelectEmployee={setSelectedEmployeeId}
              onUpdateVerification={handleUpdateVerification}
            />
          )}

          {activeView === 'gap-matrix' && (
            <CapabilityGapMatrix
              initiatives={STRATEGIC_INITIATIVES}
              analyses={analyses}
              taxonomyMap={taxonomyMap}
              onInspectEmployee={handleInspectEmployeeFromMatrix}
            />
          )}

          {activeView === 'sandbox' && (
            <LiveInferenceSandbox
              employees={employees}
              taxonomySkills={TAXONOMY_SKILLS}
              onAppendToLedger={handleAppendToLedger}
            />
          )}

          {activeView === 'about' && <AboutPage />}
        </main>
      </div>
    </ErrorBoundary>
  );
}

export default App;

