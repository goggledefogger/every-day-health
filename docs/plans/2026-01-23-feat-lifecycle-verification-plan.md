# Plan: Day/Week in the Life Verification (Phase 7)

## Goal
Ensure "Everyday Health" behaves as a robust, subdued assistant across a full user lifecycle. We must prove that the app can handle both the **Maintainer's** routine and the **Detective's** complex pattern recognition as defined in the [PRD](file:///Users/danny/source/every-day-health/docs/PRD.md).

## Proposed Changes

### 1. Contextual Carry-forward Memory
Modify `app/actions/scribe.ts` to solve the "it" problem.
- **Logic**: Fetch active symptoms/meds from the last 3 days.
- **Context Injection**: Pre-pend to the prompt: *"Recent Context: User is tracking [Knee Pain (Severity 3), Vitamin D]. Case: [Knee Rehab]. If the user says 'it is worse' or 'taken', assume they refer to these active items."*
- **Subdued Tone Constraint**: Explicitly instruct the AI in the system prompt to remain a "quiet observer" and avoid over-interrogation, matching PRD Principle #1.

### 2. Persona-based Lifecycle Tests
Create specialized integration tests in `tests/lifecycles/`:
- **Maintainer Flow (`maintainer.test.ts`)**:
  - 7 Days of PT exercise logging + quiet check-ins.
  - Verify: "Vitality" trend reflects consistent activity.
- **Detective Flow (`detective.test.ts`)**:
  - Day 1: Mention "Gluten" + Day 3: "Flare-up".
  - Verify: The system correctly extracts both and the Dashboard allows viewing them on the same timeline.
  - Verify: Carry-forward works (user says "it's flaring" on Day 3 without re-mentioning Gluten).

### 3. Data Management & Reset
- **`vi.setSystemTime`**: Use for all lifecycle tests to simulate realistic timestamp gaps.
- **Auto-Cleanup**: Implement a `test:clean` script to purge test users/data from Supabase to ensure a fresh "Life" starts every run.

## Technical Considerations
- **Prompt Size**: We will only carry forward *active* keywords (names of symptoms/meds), not full chat history, to save on tokens and latency.

## Verification Plan
### Automated Tests
- `npm run test:lifecycles`: Executes both persona suites.
- **Tone Snapshot**: Verify assistant responses against a "subdued tone" baseline.

### Manual Verification
1. Start a "Knee Rehab" episode.
2. Log "did my exercises" on Day 1.
3. Log "knee is better" on Day 2.
4. Verify the Dashboard shows the correlation between PT and Pain improvement.
