-- 1. Ensure RLS is enabled
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;

-- 2. DROP existing policies to avoid conflicts
DROP POLICY IF EXISTS "Clinicians can manage exercises" ON exercises;
DROP POLICY IF EXISTS "Authenticated users can view exercises" ON exercises;

-- 3. Re-create Policies (Explicitly)
CREATE POLICY "Clinicians can manage exercises"
ON exercises
FOR ALL
USING (
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'clinician'
)
WITH CHECK (
  (SELECT role FROM profiles WHERE id = auth.uid()) = 'clinician'
);

CREATE POLICY "Authenticated users can view exercises"
ON exercises
FOR SELECT
USING ( auth.role() = 'authenticated' );

-- 4. Verify Columns (Ensure migration ran)
-- This is idempotent (safe to run)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'exercises' AND column_name = 'body_region') THEN
        ALTER TABLE exercises ADD COLUMN body_region text;
    END IF;
    -- Cleanup old columns if they exist and aren't needed, or just leave them.
END $$;
