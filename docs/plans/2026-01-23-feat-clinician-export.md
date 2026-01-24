# Plan: Clinician Export (Phase 6)

## Goal
Provide a way for users to share a professional, compressed summary of their health week with their doctor.

## Proposed Changes

### 1. Server Action: `exportReport`
Create `app/actions/report.ts` to generate a formatted summary.
- **Aggregation**: Group by date, but highlight significant symptoms.
- **Format**: For MVP, a high-density HTML view or a Markdown/Text blob that can be copied/printed.

### 2. UI: "Export for Doctor"
- Add a button to the Dashboard header: `Export to Clinician`.
- Clicking identifies the current view range (e.g. Last 7 Days).
- Opens a Dialog with the report and a "Copy to Clipboard" or "Print" option.

### 3. Report Specifics
- **Vitality Trends**: Weekly average vs previous week.
- **Critical Symptom Log**: Any "Severity 4+" events listed prominently.
- **Treatment Adherence**: List of medications/treatments logged.

## Verification Plan
- [x] Report Generation: Fetch data for a mock user and verify aggregation.
- [x] UI Verification: Manually verify Dialog opens.
- [x] Copy to Clipboard: Verify clipboard content.
