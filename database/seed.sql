USE bible_study_tracker;

-- Optional sample records. Run only once to avoid duplicates.
INSERT INTO BibleStudy
  (Title, ScriptureReference, Topic, StudyDate, Notes, IsComplete)
VALUES
  ('John 3 Study', 'John 3:1-21', 'Salvation', '2026-11-29', 'Notes on the conversation with Nicodemus.', FALSE),
  ('Psalm 23 Study', 'Psalm 23', 'Trust', '2026-11-29', 'Notes about the Lord as shepherd.', TRUE);
