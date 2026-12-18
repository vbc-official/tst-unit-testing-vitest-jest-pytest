import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "102",
  "slug": "tst-unit-testing-vitest-jest-pytest",
  "title": "Fast, Isolated Unit Testing with Vitest, Jest, or Pytest",
  "description": "Designs fast, deterministic, and isolated unit tests using Vitest, Jest, or Pytest with clear Arrange-Act-Assert structure, boundary parameterization, and strict test-double discipline.",
  "category": "Testing, Debugging & Quality",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Unit",
      "detail": "Function, class, or module path and its public API or contract."
    },
    {
      "field": "Test Framework",
      "detail": "Vitest, Jest, or Pytest configuration and existing test conventions in the repo."
    },
    {
      "field": "Edge Cases",
      "detail": "Known boundary values, empty/null inputs, error conditions, and domain invariants."
    },
    {
      "field": "External Dependencies",
      "detail": "Clocks, randomness, environment variables, or I/O ports that must be injected or stubbed."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Identify Public Contract and Seams",
      "actions": [
        "List the inputs, outputs, side effects, and error conditions of the unit under test.",
        "Identify non-deterministic dependencies (Date.now, Math.random, UUID, HTTP clients) that need injection or fake timers."
      ]
    },
    {
      "stepTitle": "Structure Parameterized Happy and Edge Cases",
      "actions": [
        "Use `it.each` (Vitest/Jest) or `@pytest.mark.parametrize` (Pytest) for tabular boundary and equivalence-class cases.",
        "Include empty collections, zero/negative numbers, max-length strings, Unicode, and malformed inputs."
      ]
    },
    {
      "stepTitle": "Isolate Non-Determinism and External I/O",
      "actions": [
        "Use fake timers (`vi.useFakeTimers()`, `jest.useFakeTimers()`, or `freezegun`) for time-dependent logic.",
        "Reset all mocks, spies, and module state in `beforeEach` / `afterEach` or Pytest fixtures."
      ]
    },
    {
      "stepTitle": "Assert Outcomes and Error Contracts",
      "actions": [
        "Assert exact return values, thrown error types/messages, and state transitions.",
        "Avoid brittle snapshot assertions on large objects when targeted property assertions are clearer."
      ]
    },
    {
      "stepTitle": "Verify Speed and Isolation",
      "actions": [
        "Run the test file in isolation and with randomized order (e.g., `pytest-randomly` or `--sequence.shuffle`) to prove zero shared-state coupling.",
        "Confirm execution completes in sub-second time without warnings or open handles."
      ]
    }
  ],
  "rules": [
    "AAA Rule: Visually separate Arrange, Act, and Assert blocks; avoid multiple Act phases in one test.",
    "No Shared Mutable State: Never share mutable objects across test cases without cloning or factory helpers.",
    "1-Behavior-1-Test Rule: A test failure should point unambiguously to a single broken requirement."
  ],
  "pitfalls": [
    "Over-mocking internal methods so the test only verifies that mocks return what they were told to return.",
    "Using real `setTimeout` or `time.sleep` in unit tests, causing slow runs and CI flakiness.",
    "Testing implementation details (private fields, exact SQL string formatting) that break on safe refactors."
  ],
  "checklist": [
    "Isolated unit test suite covering happy path, boundary values, and error paths.",
    "Zero real network, disk, or wall-clock sleep calls in unit tests.",
    "Clean fixture/factory helpers with per-test state reset.",
    "All unit tests passing in randomized execution order."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
