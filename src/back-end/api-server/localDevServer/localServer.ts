import { Hono } from 'hono';
import { secureHeaders } from 'hono/secure-headers';

import { logger } from '../../../shared-utils/logger/createLogger.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';
import { localDevRouter } from './localDevRoutes.ts';

export const localServer = new Hono<{ Bindings: ApiServerEnvironment }>();

const apiBasePath = process.env.API_BASE_PATH;

if (!apiBasePath) {
  throw new Error('API_BASE_PATH environment variable is required');
}

localServer.use('*', secureHeaders());

localServer.route(apiBasePath, localDevRouter);

/*
Final safety net for unexpected errors thrown during Hono request processing.
Expected failures should be handled by the route before reaching this boundary.
*/
localServer.onError((error, context) => {
  logger.error('Unexpected local API server error', { error });

  return context.json(
    {
      ok: false,
      error: 'Internal server error',
    },
    500,
  );
});
