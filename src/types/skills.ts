export type ProficiencyLevel = 'Foundational' | 'Practitioner' | 'Advanced';

export type ArtifactType = 'project_log' | 'role_history' | 'course_completion';

export type DepthSignal = 'exposure' | 'execution' | 'architecture_lead';

export type VerificationStatus = 'pending' | 'confirmed' | 'flagged';

export type Department =
  | 'Cloud Engineering'
  | 'FinOps & Risk'
  | 'Data & Analytics'
  | 'Product Operations';

export type RecencyStatus = 'Active' | 'Recent' | 'Dormant';

export type GapStatus = 'Surplus' | 'Balanced' | 'Critical Gap';

export type ActiveView = 'workforce' | 'gap-matrix' | 'sandbox' | 'about';

export interface TaxonomySkill {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  onetRef?: string;
}

export interface ActivityArtifact {
  id: string;
  employeeId: string;
  type: ArtifactType;
  title: string;
  date: string; // ISO date string YYYY-MM-DD
  rawText: string;
  depthSignal: DepthSignal;
}

export interface SkillEvidence {
  id: string;
  taxonomySkillId: string;
  artifactId: string;
  quoteSnippet: string;
  extractedAction: string;
  inferredProficiency: ProficiencyLevel;
  confidenceScore: number; // 0-100
  verifiedByHuman: VerificationStatus;
}

export interface Employee {
  id: string;
  name: string;
  currentTitle: string;
  department: Department;
  tenureMonths: number;
  selfReportedSkills: string[];
  inferredEvidence: SkillEvidence[];
}

export interface RequiredCapability {
  taxonomySkillId: string;
  minProficiency: ProficiencyLevel;
  headcountNeeded: number;
}

export interface StrategicInitiative {
  id: string;
  name: string;
  targetQuarter: string;
  businessOwner: string;
  description: string;
  requiredCapabilities: RequiredCapability[];
}

export interface EvaluatedSkill {
  taxonomySkill: TaxonomySkill;
  highestProficiency: ProficiencyLevel;
  proficiencyTier: number; // 1 | 2 | 3
  effectiveScore: number; // proficiencyTier * decayMultiplier
  decayMultiplier: number; // 1.0 | 0.85 | 0.65
  recencyStatus: RecencyStatus;
  mostRecentDate: string;
  monthsAgo: number;
  isHiddenTalent: boolean;
  isSelfReported: boolean;
  evidenceItems: Array<{
    evidence: SkillEvidence;
    artifact: ActivityArtifact;
    monthsAgo: number;
    recencyStatus: RecencyStatus;
    decayMultiplier: number;
  }>;
}

export interface EmployeeProfileAnalysis {
  employee: Employee;
  evaluatedSkills: EvaluatedSkill[];
  hiddenSkills: EvaluatedSkill[];
  dormantSkills: EvaluatedSkill[];
  staleSelfReportedSkills: string[];
  pendingReviewCount: number;
  confirmedCount: number;
  flaggedCount: number;
}

export interface CandidateMatch {
  employee: Employee;
  evaluatedSkill: EvaluatedSkill;
  bucket: 'ready' | 'ramp';
  reason: string;
}

export interface CapabilityGapRow {
  requirement: RequiredCapability;
  taxonomySkill: TaxonomySkill;
  readyNow: CandidateMatch[];
  rampUpPool: CandidateMatch[];
  netGap: number;
  status: GapStatus;
}

export interface WorkforceKpis {
  totalEmployees: number;
  hiddenCapabilitiesCount: number;
  staleProfileDriftPct: number;
  pendingReviewsCount: number;
}

export interface ExtractedSkillDraft {
  id: string;
  taxonomySkill: TaxonomySkill;
  quoteSnippet: string;
  extractedAction: string;
  inferredProficiency: ProficiencyLevel;
  confidenceScore: number;
  rationale: string;
}

