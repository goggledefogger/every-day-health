---
title: AI SDK Streaming Mismatch (Text vs Data Protocol)
category: runtime-errors
tags: [ai-sdk, nextjs, streaming]
---

# AI SDK Streaming Mismatch

## Symptom
When using Vercel AI SDK (`ai` and `@ai-sdk/react`), the chat interface would not display stream output.
- Server returning `result.toTextStreamResponse()` (Status 200).
- Client `useChat` hook not updating messages or handling the stream.
- Attempting to use `result.toDataStreamResponse()` on the server caused a 500 error (`not a function`), indicating a version or package mismatch with `ai` SDK v6+.

## Root Cause
The `useChat` hook (from `@ai-sdk/react@3.x`) expects the **Data Stream Protocol** (prefixed with `0:`, `d:`, etc.) by default in newer versions, or has strict negotiation.
The server side `ai` package was configured to return a simple **Text Stream** (`toTextStreamResponse`), likely due to the specific provider (`@ai-sdk/google`) or version usage.
The mismatch between the client expecting a Data Stream and the server sending a Text Stream caused the client to silently fail or misinterpret the chunks.

## Solution
Implemented a **Manual Fetch** pattern in the client component (`ChatInterface`) to handle the text stream directly.

### 1. Robust Client Implementation
Instead of relying on `useChat` internals, we used standard `fetch` and `TextDecoder`:

```typescript
const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ messages }),
});

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const text = decoder.decode(value, { stream: true });
    // Append text to assistant message state
}
```

### 2. Server Side
Kept the working text stream response:
```typescript
// app/api/chat/route.ts
return result.toTextStreamResponse();
```

## Prevention
- When using `ai` SDK, ensure `ai` (core) and `@ai-sdk/react` (client) versions are strictly compatible.
- If `useChat` "magic" fails, falling back to standard web standards (`fetch` + `ReadableStream`) is a reliable fix.
