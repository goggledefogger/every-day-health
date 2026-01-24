---
title: Simulated Time Lifecycle Testing
category: test-failures
---

# Simulated Time Lifecycle Testing

## Symptom
Functional bugs that only appear across multiple days (e.g., incorrect weekly averages, failing trend deltas) were previously untestable without waiting for real time to pass.

## Root Cause
Integration tests were bound to the current system clock, making it impossible to simulate a "Week in the Life" in a single CI run.

## Solution
Leverage **Persona-based Lifecycle Simulations** with simulated time.

1. **Clock Manipulation**: Use `vi.useFakeTimers()` and `vi.setSystemTime(date)` to create multi-day scenarios.
2. **Mock Chaining**: Ensure Supabase mocks handle `gte` and `limit` correctly to simulate fetching subsets of the 7-day window.
3. **Persona Suites**: Create separate files for different user types:
   - `maintainer.test.ts`: Focuses on routine adherence.
   - `detective.test.ts`: Focuses on pattern recognition and triggers.

## Example
```typescript
it('verifies 7-day trend', async () => {
  const start = new Date('2026-01-01');
  vi.setSystemTime(start);
  // ... log Day 1
  vi.setSystemTime(addDays(start, 6));
  // ... verify Day 7 dashboard deltas
});
```

## Benefits
- **Zero Latency**: Test 30 days of health data in milliseconds.
- **Scenario Proofing**: Verify how the system handles complex "Detective" journeys (Trigger -> Flare -> Recovery).
