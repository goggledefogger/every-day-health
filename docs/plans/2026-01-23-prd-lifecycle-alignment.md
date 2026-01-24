# Plan: PRD & Lifecycle Alignment (Vercel Integration)

## Purpose
This document maps the **Vercel Engineering Plan** (Phase 7+) directly to the success metrics and core user flows defined in the **[PRD](file:///Users/danny/source/every-day-health/docs/PRD.md)**.

## 1. Goal: "Make Tracking Effortless" (PRD 5.1.6)
**Engineering Fix**: AI SDK v6 (Generative UI)
- **Day-in-the-life**: When a user mentions a medication or appointment, the assistant streams a **Rich Interactive Card** directly into the chat.
- **Why it matters**: It replaces the "interrogation" phase. The user sees exactly what was captured (PRD 8.1.195) in a premium, glassmorphic UI, confirming data without leaving the conversation.
- **Metric Impact**: Improves **Tracking Coverage** (target: 4+ categories) by making complex data entry feel like a casual confirmation.

## 2. Goal: "Response Time < 2 Seconds" (PRD 8.1.197)
**Engineering Fix**: Vercel AI Gateway & Edge Middleware
- **Day-in-the-life**: Using **Edge Middleware** for Supabase auth reduces initial load time (TTFB). The **AI Gateway** enables caching of common health prep queries (e.g., "MRI prep instructions").
- **Why it matters**: The "Subdued Assistant" must be quiet but fast. Latency breaks the "conversational" illusion.
- **Metric Impact**: Drives **Activation** (60%+) by ensuring the first few check-ins are instant and frictionless.

## 3. Persona: "The Detective" (PRD 4.2)
**Engineering Fix**: Vercel Background Tasks
- **Week-in-the-life**: Correlating 30 days of "Gluten" vs "Pain Flareups" is computationally expensive.
- **Why it matters**: The PRD requires "Pattern recognition" (Goal 74). By offloading this to a 15-minute **Background Task**, we can run deep longitudinal analysis without taxing the user's browser or the main server action.
- **Metric Impact**: Critical for **Retention (D30)** (target: 25%), as users only see high-value "Detective" insights after a week of consistent tracking.

## 4. Principle: "Safe & Appropriately Scoped" (PRD 3.5)
**Engineering Fix**: AI Gateway Failover
- **Engineering Reality**: If a specific LLM provider goes down, the assistant might fail to provide a safety disclaimer or route to urgent care (PRD 12.2.386).
- **Why it matters**: The AI Gateway ensures **Redundancy**. If Gemini is unavailable, we fallback to a secondary model to ensure the "Safety Triggers" are always online.

## Summary Checklist
- [x] **Generative UI** → Effortless Tracking
- [x] **Edge Middleware** → <1s Dashboard Load
- [x] **Background Tasks** → Detective Persona (Pattern Recognition)
- [x] **AI Gateway** → Reliable Safety & Disclaimers
