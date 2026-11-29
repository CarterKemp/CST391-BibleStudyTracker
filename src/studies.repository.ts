import type { ResultSetHeader } from 'mysql2';
import { db } from './database';
import type { BibleStudy, StudyInput } from './studies.model';

const columns = 'StudyID, Title, ScriptureReference, Topic, StudyDate, Notes, IsComplete';

export async function listStudies(): Promise<BibleStudy[]> {
  const [rows] = await db.query<BibleStudy[]>(
    `SELECT ${columns} FROM BibleStudy ORDER BY StudyID ASC`
  );
  return rows;
}

export async function findStudy(studyId: number): Promise<BibleStudy | null> {
  const [rows] = await db.execute<BibleStudy[]>(
    `SELECT ${columns} FROM BibleStudy WHERE StudyID = ?`, [studyId]
  );
  return rows[0] ?? null;
}

export async function insertStudy(data: StudyInput): Promise<number> {
  const [result] = await db.execute<ResultSetHeader>(
    `INSERT INTO BibleStudy
     (Title, ScriptureReference, Topic, StudyDate, Notes, IsComplete)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [data.title, data.scriptureReference, data.topic, data.studyDate,
      data.notes, data.isComplete ? 1 : 0]
  );
  return result.insertId;
}

export async function updateStudy(studyId: number, data: StudyInput): Promise<boolean> {
  const [result] = await db.execute<ResultSetHeader>(
    `UPDATE BibleStudy SET Title = ?, ScriptureReference = ?, Topic = ?,
     StudyDate = ?, Notes = ?, IsComplete = ? WHERE StudyID = ?`,
    [data.title, data.scriptureReference, data.topic, data.studyDate,
      data.notes, data.isComplete ? 1 : 0, studyId]
  );
  return result.affectedRows > 0;
}

export async function removeStudy(studyId: number): Promise<boolean> {
  const [result] = await db.execute<ResultSetHeader>(
    'DELETE FROM BibleStudy WHERE StudyID = ?', [studyId]
  );
  return result.affectedRows > 0;
}
