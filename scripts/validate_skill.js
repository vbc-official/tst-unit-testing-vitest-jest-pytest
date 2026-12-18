#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
