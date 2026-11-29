import * as repository from './studies.repository';
import { toApi, type StudyInput } from './studies.model';

export const listStudies = async () =>
  (await repository.listStudies()).map(toApi);

export const getStudy = async (id: number) => {
  const study = await repository.findStudy(id);
  return study ? toApi(study) : null;
};

export const createStudy = async (data: StudyInput) => {
  const id = await repository.insertStudy(data);
  return getStudy(id);
};

export const editStudy = async (id: number, data: StudyInput) => {
  const updated = await repository.updateStudy(id, data);
  return updated ? getStudy(id) : null;
};

export const deleteStudy = (id: number) => repository.removeStudy(id);
