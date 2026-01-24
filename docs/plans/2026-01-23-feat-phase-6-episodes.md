# Plan: Phase 6 - Case Timeline (Episodes)

## Goal
Enable users to group their health entries into "Episodes" (cases), allowing for longitudinal tracking of specific health events (e.g., "Post-op Recovery", "Migraine Week").

## Proposed Changes

### 1. Database Schema (`public.health_episodes`)
Create a new table to define these groupings:
```sql
CREATE TABLE health_episodes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    start_date DATE DEFAULT CURRENT_DATE,
    end_date DATE, -- NULL means ongoing
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Update entries to link to an episode
ALTER TABLE entries ADD COLUMN episode_id UUID REFERENCES health_episodes(id);
```

### 2. Scribe Update
Enhance the `extractHealthData` scribe to detect if the current conversation belongs to an existing episode or should trigger a new one.

```typescript
// Proposed ExtractionSchema update
export const ExtractionSchema = z.object({
    // ... current fields
    episode_suggestion: z.object({
        type: z.enum(['new', 'link', 'none']),
        episode_name: z.string().optional(),
        reason: z.string().optional()
    }).nullable()
});
```

### 3. UI Changes
- **Dashboard**: Group the "Recent Activity" timeline by Episode.
- **Save Check-in**: Allow users to select an existing episode or "Start New Case" when saving.

## Verification Plan
1. **Migration**: Run the SQL and verify table creation via MCP.
2. **Scribe Test**: Verify that mentioning "recovery from my knee surgery" triggers an episode suggestion.
3. **Save Test**: Create a log and verify it links to a created episode in the DB.
