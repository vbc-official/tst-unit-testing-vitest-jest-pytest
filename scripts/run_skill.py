#!/usr/bin/env python3
"""Python runner and input validator for tst-unit-testing-vitest-jest-pytest."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
