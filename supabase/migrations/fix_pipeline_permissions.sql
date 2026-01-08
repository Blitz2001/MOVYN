-- UNBLOCK ENTIRE PIPELINE (Programs, Content, Assignments)
-- This applies the same "Emergency Fix" to the rest of the tables so you don't hit errors later.

-- 1. Programs
ALTER TABLE programs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage programs" ON programs;
DROP POLICY IF EXISTS "Authenticated users can view programs" ON programs;
DROP POLICY IF EXISTS "Allow authenticated to manage programs" ON programs;

CREATE POLICY "Allow authenticated to manage programs" 
ON programs 
FOR ALL 
USING (auth.role() = 'authenticated') 
WITH CHECK (auth.role() = 'authenticated');

-- 2. Program Exercises (The content)
ALTER TABLE program_exercises ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage program content" ON program_exercises;
DROP POLICY IF EXISTS "Authenticated users can view program content" ON program_exercises;
DROP POLICY IF EXISTS "Allow authenticated to manage content" ON program_exercises;

CREATE POLICY "Allow authenticated to manage content" 
ON program_exercises 
FOR ALL 
USING (auth.role() = 'authenticated') 
WITH CHECK (auth.role() = 'authenticated');

-- 3. Assignments (The patient link)
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Clinicians can manage assignments" ON assignments;
DROP POLICY IF EXISTS "Allow authenticated to manage assignments" ON assignments;

CREATE POLICY "Allow authenticated to manage assignments" 
ON assignments 
FOR ALL 
USING (auth.role() = 'authenticated') 
WITH CHECK (auth.role() = 'authenticated');

-- Ensure Patients can still VIEW their own assignments (for the Dashboard)
DROP POLICY IF EXISTS "Patients can view own assignments" ON assignments;
CREATE POLICY "Patients can view own assignments" 
ON assignments 
FOR SELECT 
USING (auth.uid() = user_id);
