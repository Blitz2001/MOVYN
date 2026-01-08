-- 1. Drop existing policies to avoid conflicts
drop policy if exists "Users can view own profile" on profiles;
drop policy if exists "Users can update own profile" on profiles;
drop policy if exists "Users can insert own profile" on profiles;
drop policy if exists "Enable all for users based on id" on profiles;

-- 2. Create a single, powerful policy for ALL operations (Select, Insert, Update, Delete)
create policy "Users can manage own profile" on profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 3. Ensure RLS is enabled
alter table profiles enable row level security;
