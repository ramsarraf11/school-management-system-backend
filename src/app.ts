import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import path from 'path';
import methodOverride from 'method-override';
import session from 'express-session';
import flash from 'connect-flash';

import { globalErrorHandler } from './middlewares/error.middleware';
import { initializeRoutes } from './routes/indexRoutes';

const app: Application = express();

// ==========================================
// Standard Middleware
// ==========================================
app.use(cors({
  origin: '*', // Adjust for production usage
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// ==========================================
// Session & Flash Middleware
// ==========================================
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key', // Ensure this comes from Env in prod
  resave: false,
  saveUninitialized: true,
}));
app.use(flash());

// ==========================================
// Routes
// ==========================================
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'Server is healthy' });
});

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'API is running' });
});

// Mount application routes
initializeRoutes(app);

// ==========================================
// Error Handling
// ==========================================
app.use(globalErrorHandler);

export { app };