---
name: tst-unit-testing-vitest-jest-pytest
description: >-
  Use when: Implementing new business logic, pure functions, parsers, validators, or domain state transitions. Designs fast, deterministic, and isolated unit tests using Vitest, Jest, or Pytest with clear Arrange-Act-Assert structure, boundary parameterization, and strict test-double discipline. Produces: Isolated unit test suite covering happy path, boundary values, and error paths. | Kích hoạt khi cần: Viết Unit Test nhanh, cô lập với Vitest, Jest và Pytest - Thiết kế unit test nhanh, ổn định và cô lập bằng Vitest, Jest hoặc Pytest theo cấu trúc Arrange-Act-Assert, tham số hóa biên và kiểm soát chặt test double..
---

# Fast, Isolated Unit Testing with Vitest, Jest, or Pytest (Viết Unit Test nhanh, cô lập với Vitest, Jest và Pytest)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Testing, Debugging & Quality | **Repository:** `vbc-official/tst-unit-testing-vitest-jest-pytest`
> **VI Summary:** Thiết kế unit test nhanh, ổn định và cô lập bằng Vitest, Jest hoặc Pytest theo cấu trúc Arrange-Act-Assert, tham số hóa biên và kiểm soát chặt test double.

## 1. When to Use / Khi nào kích hoạt
- Implementing new business logic, pure functions, parsers, validators, or domain state transitions.
- Replacing slow, brittle integration-heavy tests with fast millisecond unit tests.
- Expanding coverage on edge cases, error paths, and boundary conditions.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Unit tests must run in milliseconds with zero network, filesystem, or real database dependencies.
- Test observable behavior and return contracts rather than private implementation details or internal call counts.
- Keep each test focused on one behavior with clear Arrange-Act-Assert (AAA) separation.
- Use fakes or in-memory stubs at architectural boundaries instead of mocking every internal helper.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Unit** | Function, class, or module path and its public API or contract. |
| **Test Framework** | Vitest, Jest, or Pytest configuration and existing test conventions in the repo. |
| **Edge Cases** | Known boundary values, empty/null inputs, error conditions, and domain invariants. |
| **External Dependencies** | Clocks, randomness, environment variables, or I/O ports that must be injected or stubbed. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- AAA Rule: Visually separate Arrange, Act, and Assert blocks; avoid multiple Act phases in one test.
- No Shared Mutable State: Never share mutable objects across test cases without cloning or factory helpers.
- 1-Behavior-1-Test Rule: A test failure should point unambiguously to a single broken requirement.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Over-mocking internal methods so the test only verifies that mocks return what they were told to return.
- [!] Using real `setTimeout` or `time.sleep` in unit tests, causing slow runs and CI flakiness.
- [!] Testing implementation details (private fields, exact SQL string formatting) that break on safe refactors.

### Verification Checklist
- [ ] Isolated unit test suite covering happy path, boundary values, and error paths.
- [ ] Zero real network, disk, or wall-clock sleep calls in unit tests.
- [ ] Clean fixture/factory helpers with per-test state reset.
- [ ] All unit tests passing in randomized execution order.
