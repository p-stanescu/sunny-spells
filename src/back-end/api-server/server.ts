import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { methodNotAllowed } from 'hono/method-not-allowed';
import { secureHeaders } from 'hono/secure-headers';

import { logger } from '../../shared-utils/logger/createLogger.ts';
import { sunnySpellsRouter } from './routes.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';

export const server = new Hono<{ Bindings: ApiServerEnvironment }>();

const apiBasePath = process.env.API_BASE_PATH;

if (!apiBasePath) {
  throw new Error('API_BASE_PATH environment variable is required');
}

server.use(
  '*',
  secureHeaders(),
  cors({
    origin: (_origin, context) => context.env.FRONTEND_ORIGIN,
    allowMethods: ['GET'],
  }),
  methodNotAllowed({
    app: server,
    onMethodNotAllowed: (context, methods) =>
      context.json({ ok: false, error: 'Method not allowed' }, 405, {
        // CORS handles OPTIONS before the request reaches the router.
        Allow: [...methods, 'OPTIONS'].join(', '),
      }),
  }),
);

server.route(apiBasePath, sunnySpellsRouter);

server.notFound((context) =>
  context.json({ ok: false, error: 'Route not found' }, 404),
);

/*
Final safety net for unexpected errors thrown during Hono request processing.
Expected failures should be handled by the route before reaching this boundary.
*/
server.onError((error, context) => {
  logger.error('Unexpected API server error', { error });

  return context.json(
    {
      ok: false,
      error: 'Internal server error',
    },
    500,
  );
});
