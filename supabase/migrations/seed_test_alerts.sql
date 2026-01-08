-- 1. Create a Fake "High Pain" Patient
insert into profiles (id, email, full_name, role)
values (
  '00000000-0000-0000-0000-000000000001', 
  'pain@test.com', 
  'Test Patient (High Pain)', 
  'patient'
) on conflict (id) do nothing;

-- Log a level 9 pain for them (Today)
insert into pain_logs (user_id, pain_level, notes, log_date)
values (
  '00000000-0000-0000-0000-000000000001', 
  9, 
  'Severe pain after sitting', 
  current_date
);


-- 2. Create a Fake "Inactive" Patient
insert into profiles (id, email, full_name, role)
values (
  '00000000-0000-0000-0000-000000000002', 
  'ghost@test.com', 
  'Test Patient (Inactive)', 
  'patient'
) on conflict (id) do nothing;

-- Log entry 5 days ago (Trigger inactivity alert)
insert into pain_logs (user_id, pain_level, notes, log_date)
values (
  '00000000-0000-0000-0000-000000000002', 
  3, 
  'Feeling okay', 
  current_date - 5
);
