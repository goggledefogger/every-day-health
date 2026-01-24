# Plan: Appointment Assistant & Medication Tracking (Phase 7)

## Goal
Transform "Everyday Health" from a daily logger into a proactive health assistant. This phase introduces support for preparing for medical appointments (prep lists, clinician summaries) and tracking complex medication schedules (e.g., 3x daily), while ensuring these work seamlessly in the "Day/Week in the Life" verification layer.

## Proposed Changes

### 1. Database Schema
Extend the schema to support planning and persistent schedules.

#### [NEW] `appointments` table
- `id`: UUID (Primary Key)
- `user_id`: UUID (Reference)
- `type`: TEXT (e.g., "MRI", "General Revision", "PT")
- `date`: TIMESTAMP
- `prep_instructions`: JSONB (List of prep items)
- `notes`: TEXT
- `status`: TEXT ('upcoming', 'completed', 'cancelled')

#### [NEW] `medication_schedules` table
- `id`: UUID (Primary Key)
- `user_id`: UUID (Reference)
- `medication_name`: TEXT
- `frequency`: TEXT (e.g., "3x daily")
- `dosage`: TEXT
- `start_date`: DATE
- `end_date`: DATE
- `is_active`: BOOLEAN

### 2. Scribe Intent Recognition
Enhance `app/actions/scribe.ts` to detect "Planning" vs "Logging" intents.

- **Appointment Detection**: Identify when a user mentions a future visit.
- **Medication Planning**: Identify when a user describes a *prescription* or *schedule*, not just a one-time dose.
- **Researcher Agent Integration**: When an appointment is detected (e.g., "MRI"), the assistant should provide standardized prep instructions based on medical best practices (Subdued & Calming tone).

### 3. Dashboard UI Enhancements
- **[NEW] Medication Planner Card**: Show active schedules and today's adherence.
- **[NEW] Appointment Summary Card**: Show upcoming appointments with clickable "Prep Checklist".
- **Enhanced Export**: The clinician report will now include "Upcoming Appointments" and "Active Med Schedules" alongside the daily metrics.

### 4. Lifecycle Verification (The "Full Journey")
Create a new integration test suite: `tests/lifecycles/full-journey.test.ts`.

**Scenario: The MRI Week**
- **Day 1**: User logs a new infection. AI suggests "Antibiotic 3x daily". Med schedule starts.
- **Day 3**: User mentions "MRI today". AI provides prep list. User exports "Visit Summary" with flare data and med logs.
- **Day 5**: Follow-up check-in. Adherence check on antibiotics.
- **Day 7**: Verify the Dashboard reflects the full sequence accurately (Fever flare -> Antibiotic start -> Med adherence -> Recovery).

## Verification Plan

### Automated Tests
- `npm run test:lifecycles`: Runs the new `full-journey` suite.
- `app/actions/scribe.test.ts`: Update to assert appointment/schedule extraction.

### Manual Verification
1. Log "I have an MRI tomorrow". Verify prep instructions appear.
2. Log "I need to take Amoxicillin twice a day". Verify the med card appears on the dashboard.
3. Open Clinician Report and verify that "Post-op Knee Recovery" (Phase 6) and "MRI Prep" are both present.
