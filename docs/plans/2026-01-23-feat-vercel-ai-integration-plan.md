# Plan: Vercel Engineering & AI Cloud Integration (Phase 7+)

## Goal
Optimize "Everyday Health" by leveraging Vercel's 2026 performance and AI infrastructure. We will treat Vercel as our **Intelligent Compute & Edge Layer**, while keeping Supabase as our **System of Record** (Data/Auth).

## Strategic Component Mapping
- **Auth**: Keep **Supabase Auth**. We will use Vercel **Edge Middleware** for ultra-fast session validation before hits reach the server.
- **AI Database**: Keep **Supabase (pgvector)**. There is no need for a separate AI database (like Pinecone) as Supabase handles our health-record embeddings natively.
- **Compute**: Use **Vercel Serverless/Edge Functions** for the Orchestrator and Scribe logic.

## Proposed Changes

### 1. AI SDK v6: Streaming & Agentic Skills
Upgrade the Scribe and Researcher agents to the latest SDK.
- **Generative UI**: Use `streamUI` to deliver interactive elements (like the [Appointment Card](file:///Users/danny/source/every-day-health/components/dashboard/appointment-prep-card.tsx)) directly to the chat without a full page refresh.
- **Agent Skills**: Implement `bash-tool` skills inside Vercel's sandboxed runtime for the **Analyst Agent** to perform complex calculation tasks on historical CSV exports.

### 2. Vercel AI Gateway
Implement a global proxy for all LLM traffic.
- **Observability**: Track token usage and costs for Gemini 2.5 Flash.
- **Resiliency**: Enable automatic fallback to OpenAI or Anthropic if Google’s API experiences latency, ensuring the "Subdued Assistant" is always responsive.

### 3. Vercel Background Tasks (Long-Running Analysis)
The **Analyst Agent** (Phase 7) requires significant compute periods to correlate 30-day trends.
- **Implementation**: Move heavy trend analysis to **Vercel Background Tasks** (15min limit) to avoid blocking the main UI thread.

### 4. Edge Middleware Auth Refresh
- **Refactor**: Move the Supabase session refresh logic into Vercel's **Edge Runtime** middleware.
- **Benefit**: Reduces TTFB (Time to First Byte) by 200ms+ by validating sessions at the edge nearest the user.

## Verification Plan

### Automated Tests
- `tests/vercel/ai-gateway.test.ts`: Verify that requests are successfully routed through the Vercel proxy.
- `tests/vercel/edge-auth.test.ts`: Verify that auth cookies are correctly parsed by the Edge Middleware.

### Manual Verification
1. Check the **Vercel AI Dashboard** while using the app to see real-time performance metrics.
2. Trigger a heavy analysis request and verify the UI remains responsive while the background task handles the computation.
