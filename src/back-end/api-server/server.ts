import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { secureHeaders } from 'hono/secure-headers';

import { logger } from '../../logger-utils/createLogger.ts';
import { sunnySpellsRouter } from './routes.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';

export const server = new Hono<{ Bindings: ApiServerEnvironment }>();

server.use('*', secureHeaders());

server.use(
  '/sunny-spells/*',
  cors({
    origin: (origin, context) =>
      origin === context.env.FRONTEND_ORIGIN ? origin : null,
    allowMethods: ['GET'],
    allowHeaders: ['Accept'],
  }),
);

server.route('/sunny-spells', sunnySpellsRouter);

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

export default server;
