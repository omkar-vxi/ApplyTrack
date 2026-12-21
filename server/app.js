import cors from 'cors';
import express from 'express';
import Application from './models/Application.js';
import createApplicationRoutes from './routes/applicationRoutes.js';
import healthRoutes from './routes/healthRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export function createApp({ applicationModel = Application } = {}) {
  const app = express();
  const allowedOrigins = new Set([
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ]);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) return callback(null, true);
        return callback(new Error('Origin is not allowed by CORS.'));
      },
    }),
  );
  app.use(express.json({ limit: '32kb' }));
  app.use('/api', healthRoutes);
  app.use('/api/applications', createApplicationRoutes(applicationModel));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
