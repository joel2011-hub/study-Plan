import express from 'express';
import type { Config } from '@netlify/server';
import { registerAiRoutes } from '../../backend/aiRoutes.ts';

const app = express();
app.use(express.json({ limit: '1mb' }));

registerAiRoutes(app);

app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(Number(process.env.PORT) || 3000);

// Only API requests reach the server; everything else is served as static files.
export const config: Config = { path: '/api/*' };
