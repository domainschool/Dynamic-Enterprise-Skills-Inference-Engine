import type {
  ExtractedSkillDraft,
  ProficiencyLevel,
  TaxonomySkill,
} from '../types/skills';

interface SkillKeywordRule {
  taxonomySkillId: string;
  keywords: string[];
}

const SKILL_KEYWORD_RULES: SkillKeywordRule[] = [
  {
    taxonomySkillId: 'KS120076F95D23Q945',
    keywords: ['kubernetes', 'k8s', 'eks', 'helm', 'istio', 'pod', 'container', 'cluster'],
  },
  {
    taxonomySkillId: 'KS1261Z68KSQP1X700',
    keywords: ['terraform', 'opentofu', 'iac', 'infrastructure as code', 'landing zone', 'drift'],
  },
  {
    taxonomySkillId: 'KS440W865CDCEQ0091',
    keywords: ['zero-trust', 'zero trust', 'mtls', 'spiffe', 'spire', 'opa', 'micro-segmentation', 'least-privilege'],
  },
  {
    taxonomySkillId: 'KS1242X6K9L2P88102',
    keywords: ['finops', 'cost optimization', 'cloud spend', 'rightsizing', 'savings plan', 'unit-cost', 'showback', 'karpenter'],
  },
  {
    taxonomySkillId: 'KS1258M7V4R1B99214',
    keywords: ['soc2', 'sox', 'itgc', 'audit vault', 'compliance engine', 'control evidence', 'walkthrough'],
  },
  {
    taxonomySkillId: 'KS4419Q2W8N3K77401',
    keywords: ['data governance', 'pii', 'lineage', 'data catalog', 'schema contract', 'stewardship'],
  },
  {
    taxonomySkillId: 'KS4420R5T9M6J11820',
    keywords: ['llm', 'rag', 'vector', 'pgvector', 'embedding', 'copilot', 'retrieval', 'generative ai'],
  },
  {
    taxonomySkillId: 'KS1279C4D1P8X33412',
    keywords: ['incident', 'sev-1', 'sev1', 'postmortem', 'slo', 'error budget', 'outage', 'sre'],
  },
  {
    taxonomySkillId: 'KS1288F3H7L5Q66290',
    keywords: ['opentelemetry', 'otel', 'prometheus', 'grafana', 'distributed tracing', 'observability', 'telemetry'],
  },
  {
    taxonomySkillId: 'KS4431K8V2N9W44501',
    keywords: ['guardrail', 'hallucination', 'red-team', 'prompt evaluation', 'eval harness', 'prompt-injection'],
  },
  {
    taxonomySkillId: 'KS1294P6B3M1Y77812',
    keywords: ['dbt', 'airflow', 'elt', 'dag', 'data pipeline', 'snowflake'],
  },
  {
    taxonomySkillId: 'KS1302L9X4R8T22905',
    keywords: ['stakeholder', 'executive', 'qbr', 'c-suite', 'vp', 'alignment', 'roadmap'],
  },
  {
    taxonomySkillId: 'KS1315N2Q7V6C55190',
    keywords: ['cspm', 'wiz', 'prisma', 'aws config', 'misconfiguration', 'posture'],
  },
  {
    taxonomySkillId: 'KS1328W5M9K3D88421',
    keywords: ['sql', 'cohort', 'semantic layer', 'kpi'],
  },
  {
    taxonomySkillId: 'KS1334J6T1H8P44710',
    keywords: ['python', 'async', 'api connector', 'automation pipeline', 'runbook'],
  },
  {
    taxonomySkillId: 'KS1349B8R4F2L99034',
    keywords: ['regulatory risk', 'risk modeling', 'vendor risk', 'risk scoring'],
  },
  {
    taxonomySkillId: 'KS1356D1Y7N5W66318',
    keywords: ['change management', 'rollout', 'enablement', 'pilot users', 'training cohort'],
  },
  {
    taxonomySkillId: 'KS1362V4K9Q2X11580',
    keywords: ['devsecops', 'sbom', 'cosign', 'sast', 'dast', 'github actions', 'ci/cd'],
  },
  {
    taxonomySkillId: 'KS1378M3P6C8R55240',
    keywords: ['a/b test', 'experimentation', 'funnel', 'adoption telemetry'],
  },
  {
    taxonomySkillId: 'KS1385T9L2H4B77609',
    keywords: ['okta', 'entra', 'iam', 'rbac', 'access certification', 'privileged access'],
  },
];

const ADVANCED_VERBS = [
  'architected',
  'led',
  'designed',
  'spearheaded',
  'established',
  'authored',
  'owned',
  'orchestrated',
];

const PRACTITIONER_VERBS = [
  'built',
  'deployed',
  'implemented',
  'resolved',
  'automated',
  'instrumented',
  'optimized',
  'migrated',
  'integrated',
  'configured',
];

const FOUNDATIONAL_VERBS = [
  'completed',
  'assisted',
  'shadowed',
  'attended',
  'documented',
  'supported',
  'reviewed',
  'learned',
];

function inferProficiencyFromSentence(sentence: string): {
  proficiency: ProficiencyLevel;
  action: string;
  confidence: number;
  rationale: string;
} {
  const lower = sentence.toLowerCase();

  for (const verb of ADVANCED_VERBS) {
    if (lower.includes(verb)) {
      const capitalized = verb.charAt(0).toUpperCase() + verb.slice(1);
      return {
        proficiency: 'Advanced',
        action: capitalized,
        confidence: 93,
        rationale: `Architecture/leadership verb "${verb}" detected in direct evidence snippet.`,
      };
    }
  }

  for (const verb of PRACTITIONER_VERBS) {
    if (lower.includes(verb)) {
      const capitalized = verb.charAt(0).toUpperCase() + verb.slice(1);
      return {
        proficiency: 'Practitioner',
        action: capitalized,
        confidence: 88,
        rationale: `Independent execution verb "${verb}" detected in direct evidence snippet.`,
      };
    }
  }

  for (const verb of FOUNDATIONAL_VERBS) {
    if (lower.includes(verb)) {
      const capitalized = verb.charAt(0).toUpperCase() + verb.slice(1);
      return {
        proficiency: 'Foundational',
        action: capitalized,
        confidence: 81,
        rationale: `Exposure/learning verb "${verb}" detected in direct evidence snippet.`,
      };
    }
  }

  return {
    proficiency: 'Foundational',
    action: 'Referenced',
    confidence: 74,
    rationale: 'Canonical skill signal matched without explicit lead/execution verb; assigned Foundational floor.',
  };
}

export function extractSkillsFromText(
  rawText: string,
  taxonomySkills: TaxonomySkill[]
): ExtractedSkillDraft[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];

  const taxonomyMap = new Map<string, TaxonomySkill>();
  for (const skill of taxonomySkills) {
    taxonomyMap.set(skill.id, skill);
  }

  // Split into clean sentences for verbatim quote extraction
  const sentences = trimmed
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const drafts: ExtractedSkillDraft[] = [];
  const matchedSkillIds = new Set<string>();

  for (const rule of SKILL_KEYWORD_RULES) {
    const taxonomySkill = taxonomyMap.get(rule.taxonomySkillId);
    if (!taxonomySkill || matchedSkillIds.has(rule.taxonomySkillId)) continue;

    for (const sentence of sentences) {
      const lower = sentence.toLowerCase();
      const matchedKeyword = rule.keywords.find((kw) => lower.includes(kw));
      if (matchedKeyword) {
        matchedSkillIds.add(rule.taxonomySkillId);
        const inferred = inferProficiencyFromSentence(sentence);
        drafts.push({
          id: `DRAFT-${rule.taxonomySkillId}-${drafts.length + 1}`,
          taxonomySkill,
          quoteSnippet: sentence,
          extractedAction: inferred.action,
          inferredProficiency: inferred.proficiency,
          confidenceScore: inferred.confidence,
          rationale: `${inferred.rationale} Grounded via "${matchedKeyword}" → ${taxonomySkill.id}.`,
        });
        break;
      }
    }
  }

  return drafts;
}

export const SANDBOX_SAMPLE_PRESETS: Array<{
  label: string;
  type: 'project_log' | 'role_history' | 'course_completion';
  title: string;
  rawText: string;
}> = [
  {
    label: 'Zero-Trust & FinOps Epic',
    type: 'project_log',
    title: 'EPIC-5104: Multi-Cluster mTLS & Spot Rightsizing',
    rawText:
      'Architected zero-trust mTLS policies across 8 production Kubernetes clusters using OPA Gatekeeper. Built automated Terraform Karpenter rightsizing rules that lowered cloud spend by $68k/month.',
  },
  {
    label: 'AI Copilot RAG & Guardrails',
    type: 'project_log',
    title: 'AI-412: Enterprise RAG Citation & Eval Harness',
    rawText:
      'Designed a hybrid pgvector RAG pipeline with strict JSON citations for internal compliance docs. Implemented prompt-injection guardrails and hallucination eval harness in Python.',
  },
  {
    label: 'SOC2 Automation Capstone',
    type: 'course_completion',
    title: 'LMS-604: Continuous Compliance & Data Governance',
    rawText:
      'Completed hands-on capstone mapping Wiz CSPM posture alerts and Okta IAM access certifications into an automated SOC2 ITGC audit vault. Assisted with dbt PII lineage tagging.',
  },
];

