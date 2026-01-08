-- 1. Drop the problematic recursive policies
drop policy if exists "Clinicians can view all profiles" on profiles;
drop policy if exists "Clinicians can view all pain logs" on pain_logs;

-- 2. Create a generic function to check "is_clinician" safely
-- SECURITY DEFINER means this function runs with admin privileges, bypassing RLS.
-- This breaks the infinite loop.
create or replace function public.is_clinician()
returns boolean as $$
begin
  return exists (
    select 1 from profiles
    where id = auth.uid()
    and role = 'clinician'
  );
end;
$$ language plpgsql security definer;

-- 3. Re-create the policies using the safe function
create policy "Clinicians can view all profiles"
on profiles for select
using (
  auth.uid() = id  -- Users can always see themselves
  or
  is_clinician()   -- Clinicians can see everyone
);

create policy "Clinicians can view all pain logs"
on pain_logs for select
using (
  auth.uid() = user_id -- Users can see their own logs
  or
  is_clinician()       -- Clinicians can see everyone's logs
);
