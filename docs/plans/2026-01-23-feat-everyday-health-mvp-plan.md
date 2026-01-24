---
title: feat: Everyday Health MVP
type: feat
date: 2026-01-23
---

# Everyday Health MVP Plan

## Overview

Build the MVP for "Everyday Health", an AI-powered conversational health companion that helps users track daily health through natural conversation. The goal is low-friction tracking for maintenance, recovery, and symptom clarity.

## Problem Statement

Users find traditional health tracking burdensome (forms, distinct fields). They lose insights because they stop tracking. Everyday Health aims to capture structured data from unstructured natural language (voice/text).

## Proposed Solution

A mobile-first responsive web application where users check in by talking/typing. An AI agent parses the input into structured metrics (Sleep, Pain, Symptoms, etc.), categorizes them, and surfaces trends.

## Technical Approach

### Architecture

### Architecture

- **Frontend**: Next.js 14+ (App Router), React, TailwindCSS, Shadcn/UI (for "subdued" aesthetic). Phone-centric UI.
- **Backend**: Next.js Server Actions / API Routes.
- **Database**: PostgreSQL (Supabase) for relational data (users, metrics) + JSONB for flexible symptom events.
- **AI/LLM**: **Google Gemini 2.5 Flash** (via Vercel AI SDK).
  - Selected for speed ("Flash") and long context window (health history).
- **Agent Framework**: **Vercel AI SDK (Core)** with Custom Orchestration.
  - *Recommendation*: Lightweight, type-safe, and integrates natively with Next.js/TypeScript. Avoids the overhead of heavy frameworks like LangChain for this specific "Orchestrator -> Worker" flow.
- **Auth**: Supabase Auth.
- **Deployment**: Vercel.

### Implementation Phases

#### Phase 1: Foundation & Setup
- [ ] Initialize Next.js project with TypeScript, Tailwind, Shadcn/UI.
- [ ] Set up Database Schema (Users, Entries, DailyMetrics, SymptomEvents).
- [ ] Configure Authentication.
- [ ] Create basic Layout (Shell, Navigation).

#### Phase 2: Core Check-in Flow (Text First)
- [ ] Implement Chat Interface (Bubble UI).
- [ ] Build "Scribe" Agent (System Prompt + Zod Schema for storage).
- [ ] Implement "Save/Confirm" UI (Editable Chips for extracted data).
- [ ] Store structured data in DB.

#### Phase 3: Dashboard & Visualization
- [ ] Build Dashboard View.
- [ ] Implement simple charts (Recharts) for Sleep, Pain, Energy.
- [ ] Create Timeline Feed (List of past entries with summaries).

#### Phase 4: Voice Input (Bonus/MVP+)
- [ ] Implement Web Speech API or Whisper integration for Voice-to-Text.

#### Phase 5: Polish & Safety
- [ ] Add Disclaimers & Safety Triggers (Keywords for escalation).
- [ ] Refine "Subdued" Design (Colors, Typography).
- [ ] Mobile responsiveness testing.

## Acceptance Criteria

### Functional Requirements
- [ ] User can sign up/login.
- [ ] User can type a check-in ("My knee hurts today").
- [ ] System extracts `knee_pain: 3/5` and prompts validation.
- [ ] User can save the entry.
- [ ] Dashboard shows the new data point on a graph.
- [ ] Timeline shows the history.

### Non-Functional Requirements
- [ ] "Subdued" aesthetic (Calm colors, minimal gamification).
- [ ] Mobile-first responsive design.
- [ ] Response time < 2s for chat.

## Success Metrics
- Successful end-to-end check-in (Input -> Structure -> Save).
- Accuracy of extraction (user doesn't edit often).

## Dependencies
- OpenAI/Anthropic API Key.
- Supabase Project.

## References
- `docs/PRD.md` (Product Requirements Document)
