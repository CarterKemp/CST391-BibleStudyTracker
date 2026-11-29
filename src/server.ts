import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { studiesRouter } from './studies.routes';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', studiesRouter);
app.get('/', (_req, res) => res.json({ name: 'Bible Study Tracker API', status: 'running' }));
app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }));

const port = Number(process.env.PORT) || 5001;
app.listen(port, () => console.log(`Bible Study Tracker API listening on http://localhost:${port}`));
