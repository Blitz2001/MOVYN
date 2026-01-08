-- 1. Create a secure helper function to check role
-- SECURITY DEFINER means it runs with the privileges of the creator (postgres), bypassing RLS on 'profiles'
CREATE OR REPLACE FUNCTION is_clinician() 
RETURNS boolean AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 
    FROM profiles 
    WHERE id = auth.uid() 
    AND role = 'clinician'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Apply to EXERCISES
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage exercises" ON exercises;
DROP POLICY IF EXISTS "Authenticated users can view exercises" ON exercises;

CREATE POLICY "Clinicians can manage exercises" 
ON exercises FOR ALL 
USING ( is_clinician() ) 
WITH CHECK ( is_clinician() );

CREATE POLICY "Authenticated users can view exercises" 
ON exercises FOR SELECT 
USING ( auth.role() = 'authenticated' );

-- 3. Apply to PROGRAMS
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage programs" ON programs;
DROP POLICY IF EXISTS "Authenticated users can view programs" ON programs;

CREATE POLICY "Clinicians can manage programs" 
ON programs FOR ALL 
USING ( is_clinician() ) 
WITH CHECK ( is_clinician() );

CREATE POLICY "Authenticated users can view programs" 
ON programs FOR SELECT 
USING ( auth.role() = 'authenticated' );

-- 4. Apply to PROGRAM_EXERCISES
ALTER TABLE program_exercises ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage program content" ON program_exercises;
DROP POLICY IF EXISTS "Authenticated users can view program content" ON program_exercises;

CREATE POLICY "Clinicians can manage program content" 
ON program_exercises FOR ALL 
USING ( is_clinician() ) 
WITH CHECK ( is_clinician() );

CREATE POLICY "Authenticated users can view program content" 
ON program_exercises FOR SELECT 
USING ( auth.role() = 'authenticated' );

-- 5. Fix Assignments as well (Crucial for Step 9.3)
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage assignments" ON assignments;

CREATE POLICY "Clinicians can manage assignments"
ON assignments FOR ALL
USING ( is_clinician() )
WITH CHECK ( is_clinician() );

-- Ensure Patients can VIEW their own assignments
CREATE POLICY "Patients can view own assignments"
ON assignments FOR SELECT
USING ( auth.uid() = user_id );
