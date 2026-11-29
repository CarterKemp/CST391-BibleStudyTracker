import type { RowDataPacket } from 'mysql2';

// Database field names intentionally match the Milestone 1 ER diagram.
export interface BibleStudy extends RowDataPacket {
  StudyID: number;
  Title: string;
  ScriptureReference: string;
  Topic: string;
  StudyDate: string;
  Notes: string;
  IsComplete: number; // MySQL BOOLEAN is stored as TINYINT(1).
}

// REST requests use camelCase; the repository maps to MySQL column names.
export interface StudyInput {
  title: string;
  scriptureReference: string;
  topic: string;
  studyDate: string;
  notes: string;
  isComplete: boolean;
}

export function toApi(study: BibleStudy) {
  return {
    studyId: study.StudyID,
    title: study.Title,
    scriptureReference: study.ScriptureReference,
    topic: study.Topic,
    studyDate: study.StudyDate,
    notes: study.Notes,
    isComplete: Boolean(study.IsComplete)
  };
}
