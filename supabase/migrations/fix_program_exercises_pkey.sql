-- FIX SCHEMA: Restore ID column and fix PK constraints
-- Error 42703: "column program_exercises.id does not exist" -> The ID column is missing?!
-- Error 23505: "duplicate key value violates unique constraint" -> The PK is too strict.

-- 1. Ensure 'id' column exists (It acts as the primary key usually)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'program_exercises' AND column_name = 'id') THEN
        ALTER TABLE program_exercises ADD COLUMN id uuid DEFAULT gen_random_uuid();
    END IF;
END $$;

-- 2. Drop the strict Primary Key (which might be composite) and use 'id' as PK
ALTER TABLE program_exercises DROP CONSTRAINT IF EXISTS program_exercises_pkey;
ALTER TABLE program_exercises ADD PRIMARY KEY (id);

-- 3. Add a permissive unique constraint if we want to prevent EXACT duplicates, 
-- but actually, for a builder, we might want to allow the same exercise twice if they really want it.
-- For now, let's just make sure the PK is 'id' so deletions work.

-- 4. Verify other columns just in case
-- notes_for_clinician, sort_order should be there from previous fix.
