-- Align program_exercises with Part 2.2 of Completion Plan
-- Note: We are altering the existing table or recreating it. Recreating is safer for primay key changes.

DROP TABLE IF EXISTS program_exercises;

CREATE TABLE program_exercises (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY, -- Adding ID for easier handling
    program_id uuid REFERENCES programs(id) ON DELETE CASCADE,
    exercise_id uuid REFERENCES exercises(id) ON DELETE CASCADE,
    week_number int NOT NULL,
    day_number int NOT NULL, -- 1-7 (or generic A/B/C logic, lets stick to 1-7 for simplicity)
    sort_order int DEFAULT 1, -- 'order' is a reserved keyword
    sets text, -- Changed to text to allow "3 x" or "3"
    reps text, -- Changed to text to allow "10" or "30s" or "Failure"
    notes_for_clinician text
);

-- RLS
ALTER TABLE program_exercises ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clinicians can manage program content" 
ON program_exercises FOR ALL 
USING (is_clinician());

CREATE POLICY "Authenticated users can view program content" 
ON program_exercises FOR SELECT 
USING (auth.role() = 'authenticated');
