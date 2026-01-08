-- Create EXERCISE_LOGS table
create table exercise_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references profiles(id) on delete cascade not null,
  assignment_id uuid references assignments(id) on delete cascade not null,
  exercise_id uuid references exercises(id) on delete cascade not null,
  week_number int not null,
  day_number int not null,
  completed_at timestamp with time zone default timezone('utc', now()) not null,
  unique(user_id, assignment_id, exercise_id, week_number, day_number, completed_at) -- Prevent double logging same second? Actually, unique on (user_id, assignment_id, exercise_id, week, day, date(completed_at)) is better for "once per day". 
  -- For now, let's just allow inserts. We can handle "uncheck" by deleting.
);

-- RLS
alter table exercise_logs enable row level security;

-- Patients can manage their own logs
create policy "Users can manage own exercise logs" on exercise_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Clinicians can view logs (via checking if they are a clinician)
create policy "Clinicians can view all exercise logs" on exercise_logs
  for select using (
    exists (select 1 from profiles where id = auth.uid() and role = 'clinician')
  );
