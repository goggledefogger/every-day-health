# Plan: Vercel Intelligence Layer (Phase 8)

## Goal
Upgrade the "Everyday Health" experience by leveraging Vercel AI SDK v6. This move transitions our chat from plain text into a **Generative UI** experience, where medical cards and preparation checklists are streamed directly into the conversation.

## Proposed Changes

### 1. Vercel AI SDK v6 (Generative UI)
- **Refactor `ChatInterface`**: Switch from manual save-dialogs to a streaming model using `useChat` and `ai/rsc`.
- **Component Injection**: When the Scribe identifies an appointment, use `streamUI` to immediately render the `AppointmentPrepCard` in the user's chat history.
- **Immediate Confirmation**: Users can check off preparation items directly within the chat bubble instead of switching to the dashboard.

### 2. Vercel AI Gateway (Observability)
- **Centralized Proxy**: route all `extractHealthData` calls through the Vercel AI Gateway.
- **Metrics**: Track token consumption, model latencies, and implement fallback strategies for high-uptime.

### 3. Edge Auth Refresh
- **Refactor `middleware.ts`**: Implement the Supabase session validation in the Vercel Edge Runtime to achieve the <1s Dashboard load target (PRD).

## Verification Plan

### Automated Tests
- `tests/vercel/generative-ui.test.ts`: Verify that the Scribe intent for appointments correctly triggers the `streamUI` response.

### Manual Verification
1. Open chat.
2. Type "My MRI is at 9am tomorrow".
3. Verify: The prep card appears **instantly** in the chat flow.
