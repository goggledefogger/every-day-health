---
title: Vitest Mocking for Nested Supabase Chains
category: test-failures
---

# Vitest Mocking for Nested Supabase Chains

## Symptom
When testing server actions that use Supabase's fluent query builder (e.g., `.from().select().eq().order().limit()`), the test fails with:
`TypeError: supabase.from(...).select(...).eq(...).order(...).limit is not a function`

## Root Cause
Simple `vi.fn().mockReturnThis()` works for one or two levels, but as chains grow (especially with `.limit()` or `.then()`), the mock object often lacks the specific next method in the chain, or fails to resolve to a Promise when `.limit()` is the terminal call.

## Solution
Implement a self-referencing `queryChain` object within the mock implementation. This ensures all possible query methods return a consistent interface and provides a fallback for terminal calls like `.limit()` or `.then()`.

### Implementation Pattern

```typescript
mockSupabase.from.mockImplementation((table: string) => {
    const queryChain = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        gte: vi.fn().mockReturnThis(),
        order: vi.fn().mockReturnThis(),
        // Terminal call with data resolution
        limit: vi.fn().mockImplementation(() => {
            if (table === 'appointments') return Promise.resolve({ data: mockData, error: null });
            return Promise.resolve({ data: [], error: null });
        }),
        // Ensure the object is awaitable even if limit isn't called
        then: (resolve: any) => resolve({ data: [], error: null })
    };
    return queryChain;
});
```

Used in: [full-journey.test.ts](file:///Users/danny/source/every-day-health/tests/lifecycles/full-journey.test.ts)
