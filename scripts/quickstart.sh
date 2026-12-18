#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="102"
SKILL_SLUG="tst-unit-testing-vitest-jest-pytest"
REPO_URL="https://github.com/vbc-official/tst-unit-testing-vitest-jest-pytest.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Unit" "Function, class, or module path and its public API or contract."
  printf '  - %s: %s\n' "Test Framework" "Vitest, Jest, or Pytest configuration and existing test conventions in the repo."
  printf '  - %s: %s\n' "Edge Cases" "Known boundary values, empty/null inputs, error conditions, and domain invariants."
  printf '  - %s: %s\n' "External Dependencies" "Clocks, randomness, environment variables, or I/O ports that must be injected or stubbed."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Isolated unit test suite covering happy path, boundary values, and error paths."
  printf '%s\n' "2. [ ] Zero real network, disk, or wall-clock sleep calls in unit tests."
  printf '%s\n' "3. [ ] Clean fixture/factory helpers with per-test state reset."
  printf '%s\n' "4. [ ] All unit tests passing in randomized execution order."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
