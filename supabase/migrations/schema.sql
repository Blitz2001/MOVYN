-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. PROFILES Table (Extends Supabase Auth)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  role text check (role in ('patient', 'clinician')) default 'patient',
  full_name text,
  created_at timestamp with time zone default timezone('utc', now()) not null
);

-- 2. PROGRAMS Table (Rehab Templates)
create table programs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  duration_weeks int,
  created_at timestamp with time zone default timezone('utc', now()) not null
);

-- 3. EXERCISES Table (Library)
create table exercises (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  video_url text,
  instructions text,
  created_at timestamp with time zone default timezone('utc', now()) not null
);

-- 4. PROGRAM_EXERCISES (Join Table)
create table program_exercises (
  program_id uuid references programs(id) on delete cascade,
  exercise_id uuid references exercises(id) on delete cascade,
  week_number int,
  day_number int,
  sets int,
  reps int,
  primary key (program_id, exercise_id, week_number, day_number)
);

-- 5. ASSIGNMENTS (Linking Patients to Programs)
create table assignments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade,
  program_id uuid references programs(id) on delete cascade,
  start_date date default current_date,
  status text check (status in ('active', 'completed', 'paused')) default 'active'
);

-- 6. PAIN_LOGS (Daily Tracking)
create table pain_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade,
  pain_level int check (pain_level between 0 and 10),
  notes text,
  log_date date default current_date
);

-- RLS POLICIES (Security)
alter table profiles enable row level security;
alter table programs enable row level security;
alter table exercises enable row level security;
alter table pain_logs enable row level security;

-- Users can read their own profile
create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

-- Users can insert their own profile (Required for Onboarding)
create policy "Users can insert own profile" on profiles
  for insert with check (auth.uid() = id);

-- Clinicians can view all profiles (Simplified for Phase 2)
create policy "Clinicians can view all profiles" on profiles
  for select using (
    exists (select 1 from profiles where id = auth.uid() and role = 'clinician')
  );
