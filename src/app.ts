import express from 'express';
import router from './routes/index.ts';

const app = express();
const PATH = '/api/v0';

app.use(express.json());

app.use(PATH, router);

export default app;