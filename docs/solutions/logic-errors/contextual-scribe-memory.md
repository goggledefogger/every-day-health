---
title: Contextual Scribe Memory Pattern
category: logic-errors
---

# Contextual Scribe Memory Pattern

## Symptom
The AI Scribe fails to resolve ambiguous terms like "it", "better", or "same" because it lacks context from previous days. For example, a user saying "It's flaring up again" on Day 3 results in a high-severity log with no symptom name.

## Root Cause
The Scribe agent was stateless. Each check-in was treated as an isolated event, losing the longitudinal continuity required for the "Detective" persona.

## Solution
Implement a **Contextual Carry-forward** mechanism.

1. **Fetch Recent Context**: Before calling the LLM, fetch the `ai_summary` of the last 2-3 entries for the user.
2. **Dynamic Prompt Injection**: Inject this history into the `system` or `user` prompt.
   ```typescript
   const recentContext = await getRecentContext(userId);
   // Prompt: "Recent context: User is tracking Knee Rehab. resolve 'it' to Knee Pain."
   ```
3. **Implicit Linking**: This allows the AI to correctly map "it" to the previously established symptom or episode.

## Benefits
- **Reduced Friction**: Users don't need to re-state their entire medical history every day.
- **Improved Accuracy**: Higher confidence scores for longitudinal tracking.
- **Persona Alignment**: Directly supports the "Detective" persona's need for correlation.
