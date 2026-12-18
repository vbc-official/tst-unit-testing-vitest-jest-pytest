# Fast, Isolated Unit Testing with Vitest, Jest, or Pytest (Viết Unit Test nhanh, cô lập với Vitest, Jest và Pytest)

> **Category / Danh mục:** Testing, Debugging & Quality | **Repository:** `vbc-official/tst-unit-testing-vitest-jest-pytest` | **License:** MIT

- **EN:** Designs fast, deterministic, and isolated unit tests using Vitest, Jest, or Pytest with clear Arrange-Act-Assert structure, boundary parameterization, and strict test-double discipline.
- **VI:** **Viết Unit Test nhanh, cô lập với Vitest, Jest và Pytest** - Thiết kế unit test nhanh, ổn định và cô lập bằng Vitest, Jest hoặc Pytest theo cấu trúc Arrange-Act-Assert, tham số hóa biên và kiểm soát chặt test double.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Fast, Isolated Unit Testing with Vitest, Jest, or Pytest** (**Viết Unit Test nhanh, cô lập với Vitest, Jest và Pytest**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Implementing new business logic, pure functions, parsers, validators, or domain state transitions.
- Replacing slow, brittle integration-heavy tests with fast millisecond unit tests.
- Expanding coverage on edge cases, error paths, and boundary conditions.

**Sample Prompts (EN / VI):**
- *"Use `tst-unit-testing-vitest-jest-pytest` to execute Fast, Isolated Unit Testing with Vitest, Jest, or Pytest for my current project."*
- *"Áp dụng skill `tst-unit-testing-vitest-jest-pytest` (Viết Unit Test nhanh, cô lập với Vitest, Jest và Pytest) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Fast, Isolated Unit Testing with Vitest, Jest, or Pytest."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Unit tests must run in milliseconds with zero network, filesystem, or real database dependencies.
- Test observable behavior and return contracts rather than private implementation details or internal call counts.
- Keep each test focused on one behavior with clear Arrange-Act-Assert (AAA) separation.
- Use fakes or in-memory stubs at architectural boundaries instead of mocking every internal helper.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Unit** | Function, class, or module path and its public API or contract. |
| **Test Framework** | Vitest, Jest, or Pytest configuration and existing test conventions in the repo. |
| **Edge Cases** | Known boundary values, empty/null inputs, error conditions, and domain invariants. |
| **External Dependencies** | Clocks, randomness, environment variables, or I/O ports that must be injected or stubbed. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Unit": "<Function, class, or module path and its public A>",
  "Test Framework": "<Vitest, Jest, or Pytest configuration and existi>",
  "Edge Cases": "<Known boundary values, empty/null inputs, error >",
  "External Dependencies": "<Clocks, randomness, environment variables, or I/>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Identify Public Contract and Seams
  - List the inputs, outputs, side effects, and error conditions of the unit under test.
  - Identify non-deterministic dependencies (Date.now, Math.random, UUID, HTTP clients) that need injection or fake timers.

### Step 2: Structure Parameterized Happy and Edge Cases
  - Use `it.each` (Vitest/Jest) or `@pytest.mark.parametrize` (Pytest) for tabular boundary and equivalence-class cases.
  - Include empty collections, zero/negative numbers, max-length strings, Unicode, and malformed inputs.

### Step 3: Isolate Non-Determinism and External I/O
  - Use fake timers (`vi.useFakeTimers()`, `jest.useFakeTimers()`, or `freezegun`) for time-dependent logic.
  - Reset all mocks, spies, and module state in `beforeEach` / `afterEach` or Pytest fixtures.

### Step 4: Assert Outcomes and Error Contracts
  - Assert exact return values, thrown error types/messages, and state transitions.
  - Avoid brittle snapshot assertions on large objects when targeted property assertions are clearer.

### Step 5: Verify Speed and Isolation
  - Run the test file in isolation and with randomized order (e.g., `pytest-randomly` or `--sequence.shuffle`) to prove zero shared-state coupling.
  - Confirm execution completes in sub-second time without warnings or open handles.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- AAA Rule: Visually separate Arrange, Act, and Assert blocks; avoid multiple Act phases in one test.
- No Shared Mutable State: Never share mutable objects across test cases without cloning or factory helpers.
- 1-Behavior-1-Test Rule: A test failure should point unambiguously to a single broken requirement.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Over-mocking internal methods so the test only verifies that mocks return what they were told to return.
- [!] Using real `setTimeout` or `time.sleep` in unit tests, causing slow runs and CI flakiness.
- [!] Testing implementation details (private fields, exact SQL string formatting) that break on safe refactors.

### Verification Checklist
- [ ] Isolated unit test suite covering happy path, boundary values, and error paths.
- [ ] Zero real network, disk, or wall-clock sleep calls in unit tests.
- [ ] Clean fixture/factory helpers with per-test state reset.
- [ ] All unit tests passing in randomized execution order.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/tst-unit-testing-vitest-jest-pytest.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\tst-unit-testing-vitest-jest-pytest` (Windows) or `~/.gemini/config/plugins/tst-unit-testing-vitest-jest-pytest` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/tst-unit-testing-vitest-jest-pytest/` into `.agents/skills/tst-unit-testing-vitest-jest-pytest` or `.claude/skills/tst-unit-testing-vitest-jest-pytest`.

### Repository Layout / Cấu trúc tệp
```text
tst-unit-testing-vitest-jest-pytest/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/tst-unit-testing-vitest-jest-pytest/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
