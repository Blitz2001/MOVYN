-- Programs: Clinicians Full Access
create policy "Clinicians can manage programs"
on programs
for all
using ( is_clinician() )
with check ( is_clinician() );

-- Programs: Public Read (Authenticated) - Simple for MVP allows patients to see titles
create policy "Authenticated users can view programs"
on programs
for select
using ( auth.role() = 'authenticated' );

-- Assignments: Clinicians Full Access
create policy "Clinicians can manage assignments"
on assignments
for all
using ( is_clinician() )
with check ( is_clinician() );

-- Assignments: Patients View Own
create policy "Patients can view own assignments"
on assignments
for select
using ( auth.uid() = user_id );

-- Exercises: Same as Programs
create policy "Clinicians can manage exercises"
on exercises for all using ( is_clinician() ) with check (is_clinician() );

create policy "Authenticated users can view exercises"
on exercises for select using ( auth.role() = 'authenticated' );
