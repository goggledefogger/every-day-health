# CLAUDE.md

## Project Information
- Project Tracker: GitHub Issues
- Language: TypeScript/Node (Assumed, update as needed)

## Conventions
- Use conventional commits (feat:, fix:, docs:, etc.)
- Use .agent/workflows for planning, working, reviewing, and compounding.

## Commands
- `/plan`: Create implementation plans
- `/work`: Execute plans
- `/review`: Review code
- `/compound`: Document learnings

## Tech Stack & Architecture
- **Framework**: Next.js 14+ (App Router)
- **AI**: Vercel AI SDK (Core) with **Google Gemini 2.5 Flash** (`gemini-2.5-flash`)
  - Selected for speed and large context window.
  - Use `google('gemini-2.5-flash')` in server actions/routes.
- **Database**: Supabase (PostgreSQL + JSONB)
- **UI**: TailwindCSS + Shadcn/UI (Neutral base)
- **Styling**: Vanilla CSS for deep customization. Avoid Tailwind for logic-heavy UI components.

## Agentic Patterns
- **Scribe Intent**: Differentiate between "Logging" (symptoms/metrics) and "Planning" (appointments/med schedules).
- **Subdued Assistant**: Maintain a quiet, professional tone. Avoid diagnosis; focus on patterns and preparation.
- **Context Carry-forward**: Scribe should reference the last 72 hours of entries to resolve ambiguous terms like "it" or "better".

## Testing Patterns
- **Lifecycle Simulations**: Use `tests/lifecycles/*.test.ts` to simulate multi-day health journeys (Maintainer vs Detective personas).
- **Time Manipulation**: Use `vi.setSystemTime` in all lifecycle tests to simulate chronological gaps.
- **Mock Chaining**: Use the queryChain pattern (described in docs/solutions) for complex Supabase mocks.
