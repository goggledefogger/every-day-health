---
status: pending
priority: p2
tags: [code-review, ux]
---
# Problem Statement
Currently, `save-checkin-dialog.tsx` and `chat-interface.tsx` use `window.alert()` to notify users of errors (e.g., failed save, failed message send). This disrupts the user flow and feels unpolished for a production application.

# Proposed Solutions
1. Install a Toast component (e.g., `sonner` or shadcn/ui `toast`).
2. Replace `alert()` calls with `toast.error()` calls.
3. Add `Toaster` to the root layout.
