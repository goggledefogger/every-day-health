---
title: Dashboard Unauthorized and Missing Tables
category: database-issues
---

# Dashboard Unauthorized and Missing Tables

## Symptom
Dashboard failed to load data, throwing an "Unauthorized" error or a Supabase error code `PGRST205` ("Could not find the table 'public.daily_metrics'").

## Root Cause
1. **Auth**: The user was not logged in, and no redirect logic existed.
2. **Schema**: The remote Supabase database did not have the required tables (`daily_metrics`, `entries`, etc.).
3. **Permissions**: Even after table creation, the `authenticated` role lacked `SELECT` permissions due to default RLS settings.

## Solution
1. **Auth Flow**: Implement a standard Supabase login/signup flow and update `proxy.ts` to protect `/dashboard`.
2. **Schema Sync**: Run `supabase/schema.sql` against the remote database.
3. **Permission Grant**: Explicitly grant permissions via MCP or SQL Editor:
   ```sql
   GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
   NOTIFY pgrst, 'reload schema';
   ```
