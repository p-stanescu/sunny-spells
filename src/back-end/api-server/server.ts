import { Hono } from 'hono';
import { cors } from 'hono/cors';

import { logger } from '../../logger-utils/createLogger.ts';
import { getFrontendOrigin } from './getFrontendOrigin.ts';
import { sunnySpellsRouter } from './routes.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';

export const server = new Hono<{ Bindings: ApiServerEnvironment }>();

server.use(
  '/sunny-spells/*',
  cors({
    origin: (origin, context) => {
      const frontendOrigin = getFrontendOrigin(context.env?.FRONTEND_ORIGIN);

      return origin === frontendOrigin ? frontendOrigin : undefined;
    },
    allowMethods: ['GET'],
    allowHeaders: ['Accept'],
    maxAge: 600,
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
