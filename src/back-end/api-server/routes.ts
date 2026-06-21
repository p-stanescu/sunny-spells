import { Hono } from 'hono';

export const router = new Hono();

router.get('/health', (c) => {
  return c.json({
    ok: true,
    service: 'local-api-server',
  });
});
