-- Create tables for Everyday Health

-- Enable RLS
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;

-- Entries Table
create table entries (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  raw_text text, -- Transcript or manual text
  ai_summary text,
  tags text[], -- Array of strings
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table entries enable row level security;

create policy "Users can view their own entries" on entries
  for select using (auth.uid() = user_id);

create policy "Users can insert their own entries" on entries
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own entries" on entries
  for update using (auth.uid() = user_id);

-- Daily Metrics Table
create table daily_metrics (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  entry_id uuid references entries(id) on delete cascade not null,
  sleep_quality int check (sleep_quality between 1 and 5),
  sleep_duration numeric(4, 2), -- Hours
  energy_level int check (energy_level between 1 and 5),
  nutrition_quality int check (nutrition_quality between 1 and 5),
  activity_level text check (activity_level in ('low', 'medium', 'high')),
  overall_pain int check (overall_pain between 1 and 5),
  date date default CURRENT_DATE, -- The date this metric applies to
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table daily_metrics enable row level security;

create policy "Users can view their own metrics" on daily_metrics
  for select using (auth.uid() = user_id);

create policy "Users can insert their own metrics" on daily_metrics
  for insert with check (auth.uid() = user_id);

-- Symptom Events Table
create table symptom_events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  entry_id uuid references entries(id) on delete cascade not null,
  name text not null,
  severity int check (severity between 1 and 5),
  location text,
  onset_date timestamp with time zone,
  duration text, -- e.g. "2 hours"
  notes text,
  confidence_score numeric(3, 2), -- 0.00 to 1.00
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table symptom_events enable row level security;

create policy "Users can view their own symptoms" on symptom_events
  for select using (auth.uid() = user_id);

create policy "Users can insert their own symptoms" on symptom_events
  for insert with check (auth.uid() = user_id);

-- Treatment Events Table
create table treatment_events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  entry_id uuid references entries(id) on delete cascade not null,
  type text not null, -- 'medication', 'pt', 'other'
  name text not null,
  dose text,
  time timestamp with time zone,
  response text, -- 'better', 'worse', 'none'
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table treatment_events enable row level security;

create policy "Users can view their own treatments" on treatment_events
  for select using (auth.uid() = user_id);

create policy "Users can insert their own treatments" on treatment_events
  for insert with check (auth.uid() = user_id);
