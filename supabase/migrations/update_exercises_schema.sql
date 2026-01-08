-- Rename title to name to match spec, or just add name if title is preferred. Let's match spec.
ALTER TABLE exercises RENAME COLUMN title TO name;

-- Add new fields
ALTER TABLE exercises ADD COLUMN body_region text CHECK (body_region IN ('Neck', 'Back', 'Knee', 'Hip', 'Ankle', 'Shoulder', 'General'));
ALTER TABLE exercises ADD COLUMN difficulty text CHECK (difficulty IN ('Easy', 'Medium', 'Advanced'));
ALTER TABLE exercises ADD COLUMN reps_or_time text; -- e.g. "10 reps" or "30s"
ALTER TABLE exercises ADD COLUMN safety_note text;
ALTER TABLE exercises ADD COLUMN status text CHECK (status IN ('draft', 'active', 'archived')) DEFAULT 'draft';
ALTER TABLE exercises ADD COLUMN created_by uuid REFERENCES profiles(id); -- Optional linkage to creator

-- Rename video_url to media_url if desired, or just map mentally. User asked for media_url.
ALTER TABLE exercises RENAME COLUMN video_url TO media_url;
