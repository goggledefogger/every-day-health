# Plan: Day/Week in the Life Verification (Phase 7)

## Goal
Verify that the core Everyday Health experience remains robust and accurate over extended periods (days and weeks). We must ensure that a user can seamlessly check-in daily, see meaningful trends emerge, and use the "Detective" persona to uncover health correlations—all while maintaining a "Subdued Assistant" tone.

## Proposed Changes

### 1. Persona-Based Lifecycle Tests
Create a new integration test suite in `tests/lifecycles/` to simulate complete multi-day journeys.

- **[NEW] `tests/lifecycles/maintainer.test.ts`**:
  - Simulates 7 days of routine PT logging.
  - Verifies "Vitality" and "Pain" trends accurately reflect adherence.
  - Validates the "Subdued Assistant" tone remains brief and professional.

- **[NEW] `tests/lifecycles/detective.test.ts`**:
  - Simulates a complex 7-day flare cycle.
  - Day 1: Mention "Late night pizza (gluten)".
  - Day 3: Mention "Major flare-up, feeling terrible".
  - Verifies: Does Scribe link the flare to the previous trigger?
  - Verifies: Does the Dashboard allow viewing triggers and symptoms on the same timeline?

### 2. Contextual Memory Refinement (Carry-forward)
Enhance `app/actions/scribe.ts` to solve the "it" problem more gracefully.
- **Improved Context Lookup**: Fetch not just the last summary, but a list of *Active Symptoms* and *Recently Logged Triggers* from the last 72 hours.
- **Injection Logic**: Specifically tell the AI: *"Recent triggers logged: [Gluten]. Current active symptoms: [Knee Pain (Severity 3)]. If the user says 'it is flaring', assume they mean Knee Pain."*

### 3. Data Integrity & State Management
- **Lifecycle Reset Utility**: Create `lib/testing/reset-user.ts` for automated tests to clear a test user's history between runs.
- **Clock Jump Simulation**: Standardize the use of `vi.setSystemTime` in all lifecycle tests to simulate realistic timestamp gaps.

## Verification Plan

### Automated Tests
- `npm run test:lifecycles`: Runs the persona-based suites.
- `npm run test:actions`: Ensures the new carry-forward logic doesn't break extraction schema.

### Manual Verification
1. **The 3-Day Flare Check**:
   - Day 1: Log "Back pain is at a 4".
   - Day 2: Log "Doing my exercises, feeling same".
   - Day 3: Log "It's back down to a 2".
   - Verify: Scribe correctly maps "It" to "Back pain" on Day 3.
   - Verify: Dashboard shows the 4 -> 4 -> 2 trend line.
