---
title: Next.js 16 Proxy Migration
category: build-errors
---

# Next.js 16 Proxy Migration

## Symptom
The application failed to run middleware logic, resulting in 404s or "Unauthorized" errors even after implementation. Terminal logs showed:
`⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.`

## Root Cause
Next.js 16 (Turbopack) deprecated the `middleware.ts` file convention. Authentication and session logic placed in `middleware.ts` was ignored by the server.

## Solution
1. **Rename File**: Move `middleware.ts` to `proxy.ts` in the project root.
2. **Rename Export**: Change the exported function name from `middleware` to `proxy`.
3. **Update Imports**: Ensure `NextResponse` and `NextRequest` are used correctly within the new file.

Example:
```typescript
// proxy.ts
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
    // ... logic
    return NextResponse.next()
}
```
