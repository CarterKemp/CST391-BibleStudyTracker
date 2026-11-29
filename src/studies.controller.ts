import type { Request, Response } from 'express';
import * as service from './studies.service';
import type { StudyInput } from './studies.model';

function readId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

function validDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0, 10) === value;
}

function parseStudy(value: unknown): StudyInput | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const x = value as Record<string, unknown>;
  if (typeof x.title !== 'string' || !x.title.trim() || x.title.trim().length > 100 ||
      typeof x.scriptureReference !== 'string' || !x.scriptureReference.trim() ||
      x.scriptureReference.trim().length > 100 ||
      (x.topic !== undefined && (typeof x.topic !== 'string' || x.topic.length > 100)) ||
      (x.notes !== undefined && typeof x.notes !== 'string') ||
      !validDate(x.studyDate) ||
      (x.isComplete !== undefined && typeof x.isComplete !== 'boolean')) return null;

  return {
    title: x.title.trim(),
    scriptureReference: x.scriptureReference.trim(),
    topic: typeof x.topic === 'string' ? x.topic.trim() : '',
    studyDate: x.studyDate,
    notes: typeof x.notes === 'string' ? x.notes : '',
    isComplete: x.isComplete === true
  };
}

export async function readStudies(_req: Request, res: Response): Promise<void> {
  try { res.json(await service.listStudies()); }
  catch (err) { console.error(err); res.status(500).json({ message: 'Unable to read studies.' }); }
}

export async function readStudy(req: Request, res: Response): Promise<void> {
  const id = readId(req.params.id);
  if (id === null) { res.status(400).json({ message: 'Invalid study ID.' }); return; }
  try {
    const study = await service.getStudy(id);
    if (!study) { res.status(404).json({ message: 'Study not found.' }); return; }
    res.json(study);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Unable to read study.' }); }
}

export async function createStudy(req: Request, res: Response): Promise<void> {
  const input = parseStudy(req.body);
  if (!input) { res.status(400).json({ message: 'Invalid study information.' }); return; }
  try {
    const study = await service.createStudy(input);
    res.status(201).location(`/api/studies/${study?.studyId}`).json(study);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Unable to create study.' }); }
}

export async function updateStudy(req: Request, res: Response): Promise<void> {
  const id = readId(req.params.id);
  if (id === null) { res.status(400).json({ message: 'Invalid study ID.' }); return; }
  const input = parseStudy(req.body);
  if (!input) { res.status(400).json({ message: 'Invalid study information.' }); return; }
  try {
    const study = await service.editStudy(id, input);
    if (!study) { res.status(404).json({ message: 'Study not found.' }); return; }
    res.json(study);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Unable to update study.' }); }
}

export async function deleteStudy(req: Request, res: Response): Promise<void> {
  const id = readId(req.params.id);
  if (id === null) { res.status(400).json({ message: 'Invalid study ID.' }); return; }
  try {
    const deleted = await service.deleteStudy(id);
    if (!deleted) { res.status(404).json({ message: 'Study not found.' }); return; }
    res.status(204).send();
  } catch (err) { console.error(err); res.status(500).json({ message: 'Unable to delete study.' }); }
}
