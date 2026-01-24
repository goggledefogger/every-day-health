---
status: pending
priority: p2
tags: [code-review, tech-debt]
---
# Problem Statement
The project currently contains both `proxy.ts` (Next.js 16 requirement) and `utils/supabase/middleware.ts` (legacy). This creates confusion about where session logic resides.

# Proposed Solutions
1. Move the `updateSession` helper logic from `utils/supabase/middleware.ts` into a dedicated utility or directly into `proxy.ts`.
2. Delete `utils/supabase/middleware.ts` and ensure it is not referenced in any `import` statements.
3. Verify that the logout and protected route redirects still function correctly in `proxy.ts`.
