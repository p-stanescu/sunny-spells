import { Hono } from 'hono';

export const router = new Hono();

router.get('/health', (context) => {
  return context.json({
    ok: true,
    service: 'local-api-server',
  });
});

router.get('/signed-asset-url', (context) => {
  const { asset } = context.req.query();

  if (asset !== 'weather-data-cache') {
    return context.json(
      {
        ok: false,
        error: 'Unknown asset',
      },
      400,
    );
  }

  return context.json(
    {
      ok: false,
      error: 'Signed asset URL generation is not implemented',
    },
    501,
  );
});
