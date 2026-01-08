-- Allow Clinicians to VIEW ALL profiles (so they can populate the dashboard)
create policy "Clinicians can view all profiles"
on profiles for select
using (
  exists (
    select 1 from profiles
    where id = auth.uid()
    and role = 'clinician'
  )
);

-- Allow Clinicians to VIEW ALL pain logs
create policy "Clinicians can view all pain logs"
on pain_logs for select
using (
  exists (
    select 1 from profiles
    where id = auth.uid()
    and role = 'clinician'
  )
);
