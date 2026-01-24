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
- **MCPs**:
  - Use Supabase MCP for database management.
  - Use Vercel MCP for deployment management.
