import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import pinoHttp from 'pino-http';
import dotenv from 'dotenv';
import { rateLimiter } from './utils/rateLimit.js';
import authRouter from './routes/auth.js';
import usersRouter from './routes/users.js';
import accountsRouter from './routes/accounts.js';
import scoringRouter from './routes/scoring.js';
import adminRouter from './routes/admin.js';
import webhookRouter from './routes/webhooks.js';

dotenv.config();

export async function createServer() {
  const app = express();
  app.use(helmet());
  const origins = (process.env.ALLOWED_ORIGINS || '').split(',').filter(Boolean);
  app.use(cors({ origin: origins, credentials: true }));
  app.use(express.json({ limit: '1mb' }));
  app.use(pinoHttp());
  app.use(rateLimiter);

  app.get('/health', (_req, res) => res.json({ ok: true }));

  app.use('/auth', authRouter);
  app.use('/users', usersRouter);
  app.use('/accounts', accountsRouter);
  app.use('/scoring', scoringRouter);
  app.use('/admin', adminRouter);
  app.use('/webhooks', webhookRouter);

  // error handler
  app.use((err: any, _req: any, res: any, _next: any) => {
    const status = err?.status || 500;
    res.status(status).json({ error: err?.message || 'Internal Server Error' });
  });

  return app;
}
