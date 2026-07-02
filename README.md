# Everyday Health

An AI-powered conversational health companion. Instead of filling out forms, you
talk or type naturally about your day — sleep, pain, energy, symptoms — and a
"scribe" agent extracts that into structured metrics you can review and save.

The tone is deliberately subdued: a calm observer, not a gamified cheerleader.

## Tech stack

- **Framework**: Next.js 16 (App Router)
- **AI**: Vercel AI SDK with Google Gemini 2.5 Flash
- **Database**: Supabase (Postgres) with Row Level Security
- **UI**: Tailwind CSS + shadcn/ui

## Getting started

Create a `.env.local` with:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
GOOGLE_GENERATIVE_AI_API_KEY=your-gemini-key   # server-only, never exposed to the browser
```

Then apply the database schema in `supabase/schema.sql` to your Supabase project
and run the dev server:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `app/api/chat/route.ts` — streaming chat endpoint (Gemini)
- `app/actions/scribe.ts` — server action that extracts structured health data from a conversation
- `lib/schemas.ts` — Zod schemas for the extracted data
- `supabase/schema.sql` — tables and RLS policies for health data
- `docs/PRD.md` — product requirements

## Status

Early MVP. See `task.md` for the current roadmap. Persisting confirmed check-ins
to Supabase is not yet wired up.

## License

MIT — see [LICENSE](./LICENSE).
