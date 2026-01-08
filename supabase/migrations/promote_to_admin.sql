-- Run this to make YOURSELF an admin
-- It updates the profile matching your current auth ID
update profiles
set role = 'clinician'
where id = auth.uid();

-- verify it worked
select * from profiles where id = auth.uid();
