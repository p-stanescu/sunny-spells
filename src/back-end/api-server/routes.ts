// src/back-end/api-server/routes/localDataRoutes.ts
import { Hono } from 'hono';

export const devRouter = new Hono();

devRouter.get('/health', (c) => {
  return c.json({
    ok: true,
    service: 'local-api-server',
  });
});

devRouter.get('/dev/weather-cache', async (c) => {
  // Later this can read your locally generated JSON/cache files
  return c.json({
    message: 'Local weather cache route ready',
  });
});
