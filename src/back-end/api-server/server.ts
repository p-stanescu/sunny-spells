import { Hono } from 'hono';

import { logger } from '../../logger-utils/createLogger.ts';
import { localDevRouter } from './localDevRoutes.ts';
import { router } from './routes.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';

export const server = new Hono<{ Bindings: ApiServerEnvironment }>();

server.route('/', router);
server.route('/dev', localDevRouter);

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
