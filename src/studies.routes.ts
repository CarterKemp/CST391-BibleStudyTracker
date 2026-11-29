import { Router } from 'express';
import * as controller from './studies.controller';

export const studiesRouter = Router();
studiesRouter.get('/studies', controller.readStudies);
studiesRouter.get('/studies/:id', controller.readStudy);
studiesRouter.post('/studies', controller.createStudy);
studiesRouter.put('/studies/:id', controller.updateStudy);
studiesRouter.delete('/studies/:id', controller.deleteStudy);
