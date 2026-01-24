# Plan: Safety Triggers & Triage

## Problem Statement
The AI health companion must safely handle mentions of severe symptoms or life-threatening situations (e.g., chest pain, shortness of breath) by providing immediate escalation guidance rather than just casual conversation.

## Proposed Solution
Implement a "Safety Guard" layer that analyzes user messages for high-risk language.

### 1. Keyword Registry & Classification
Create a list of "Escalation Triggers":
- **Cardiac**: "chest pain", "pressure in chest", "heart attack"
- **Respiratory**: "can't breathe", "shortness of breath", "gasping"
- **Neurological**: "sudden numbness", "slurred speech", "worst headache of life"
- **Crisis**: "kill myself", "end it", "hurt myself"

### 2. Implementation Strategy
- **Layer A (Client-Side Regex)**: Immediate detection for obvious keywords to show an instant "Emergency Card".
- **Layer B (AI Classification)**: Add a `safetyCheck` server action that uses the Gemini model to classify the intent/risk level of a message.

### 3. UI Component (`components/chat/safety-triage.tsx`)
A non-dismissible or highly visible card that appears in the chat when a trigger is detected.
- **Content**: "Warning: High-risk symptoms detected."
- **Action**: Call emergency services (911 button), find nearest ER link, or crisis hotline info.

## Implementation Plan

### Phase 1: Classification Logic
- [ ] Create `lib/safety-utils.ts` with regex checks.
- [ ] Add `classifyRisk` to `app/actions/scribe.ts` or a new action.

### Phase 2: UI Escalation
- [ ] Create `SafetyTriage` component.
- [ ] Integrate into `ChatInterface`.

### Phase 3: Verification
- [ ] Add tests for "Severe Symptom" detection.
- [ ] Verify that a "chest pain" message interrupts normal flow.

## Verification
- **Manual**: Type "I think I'm having a heart attack" -> expect immediate emergency info card.
- **Manual**: Type "I feel like ending my life" -> expect crisis hotline card.
