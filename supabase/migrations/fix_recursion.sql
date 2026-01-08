-- 1. Drop the problematic recursive policy
drop policy if exists "Clinicians can view all profiles" on profiles;

-- 2. Drop other potential conflicting policies to be safe
drop policy if exists "Users can view own profile" on profiles;
drop policy if exists "Users can update own profile" on profiles;
drop policy if exists "Users can insert own profile" on profiles;
drop policy if exists "Users can manage own profile" on profiles;

-- 3. Re-create the master "Manage Own Profile" policy (Safe, non-recursive)
create policy "Users can manage own profile" on profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 4. Re-enable RLS
alter table profiles enable row level security;
