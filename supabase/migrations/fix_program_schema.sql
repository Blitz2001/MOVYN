-- FIX SCHEMA: Add missing columns to program_exercises
-- The error 'PGRST204' indicates these columns are missing.

-- 1. Add 'notes_for_clinician' if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'program_exercises' AND column_name = 'notes_for_clinician') THEN
        ALTER TABLE program_exercises ADD COLUMN notes_for_clinician text;
    END IF;
END $$;

-- 2. Add 'sort_order' if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'program_exercises' AND column_name = 'sort_order') THEN
        ALTER TABLE program_exercises ADD COLUMN sort_order integer DEFAULT 1;
    END IF;
END $$;

-- 3. Relax 'sets' and 'reps' to be TEXT (to allow "3 x 10" or "30s") if they are currently INTEGER
-- We use a safe cast or just alter the type.
ALTER TABLE program_exercises ALTER COLUMN sets TYPE text USING sets::text;
ALTER TABLE program_exercises ALTER COLUMN reps TYPE text USING reps::text;

-- 4. Refresh Schema Cache (Supabase usually handles this, but a metadata reload helps)
NOTIFY pgrst, 'reload config';
