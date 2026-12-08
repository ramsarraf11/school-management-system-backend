import express from 'express';
import cors from 'cors';

import { globalErrorHandler } from './middlewares/error.middleware';
import { initializeRoutes } from './routes/indexRoutes';

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is healthy' });
});

app.get('/', (_req, res) => {
  res.status(200).json({ status: 'OK', message: 'API is running' });
});

initializeRoutes(app);

app.use(globalErrorHandler);

export { app };