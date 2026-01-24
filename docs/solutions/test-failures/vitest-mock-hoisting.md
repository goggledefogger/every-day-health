---
title: Vitest Mock Hoisting ReferenceError
category: test-failures
tags: [vitest, testing, mocking]
---

# Vitest Mock Hoisting ReferenceError

## Symptom
When running tests, an error occurs:
`ReferenceError: mockToast is not defined`
even though `mockToast` is defined in the test file *above* or *near* the `vi.mock` call.

## Root Cause
`vi.mock()` calls are **hoisted** to the very top of the file by the compiler (before any variable declarations).
If you define a variable `const mockToast = ...` and then try to use it inside `vi.mock(..., () => ({ toast: mockToast }))`, the mock factory runs *before* the variable initialization.

## Solution
Use `vi.hoisted()` to define variables that need to be accessed inside `vi.mock()`.

### Code Example

**Incorrect:**
```typescript
const mockToast = { error: vi.fn() };
vi.mock('sonner', () => ({ toast: mockToast })); // Fails
```

**Correct:**
```typescript
const { mockToast } = vi.hoisted(() => {
    return { mockToast: { error: vi.fn() } }
});
vi.mock('sonner', () => ({ toast: mockToast })); // Works
```

## Prevention
Always use `vi.hoisted()` when sharing variables between the test scope and the mock factory scope in Vitest.
