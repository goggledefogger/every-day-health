---
status: pending
priority: p3
tags: [code-review, tech-debt]
---
# Problem Statement
`ChatInterface` uses a manual implementation of `fetch` and `TextDecoder` to handle the chat stream because of integration issues with the `ai` SDK's `useChat` hook and the API response format. While reliable, this bypasses the benefits of the `ai` SDK (automatic state management, optimistic updates, tool calling support).

# Proposed Solutions
1. Investigate the root cause of `useChat` failing with the standard `toDataStreamResponse` (likely version mismatch or header issue).
2. Refactor `ChatInterface` to use `useChat` once resolved.
