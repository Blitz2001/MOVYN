-- 1. Enable RLS on pain_logs (if not already enabled)
alter table pain_logs enable row level security;

-- 2. Drop existing potential conflict policies
drop policy if exists "Users can manage own pain logs" on pain_logs;
drop policy if exists "Users can insert own pain logs" on pain_logs;
drop policy if exists "Users can view own pain logs" on pain_logs;

-- 3. Create a single master policy for Patients (Manage Own Logs)
create policy "Users can manage own pain logs" on pain_logs
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Clinician Policy (View All Logs)
create policy "Clinicians can view all pain logs" on pain_logs
  for select
  using (
    exists (select 1 from profiles where id = auth.uid() and role = 'clinician')
  );
