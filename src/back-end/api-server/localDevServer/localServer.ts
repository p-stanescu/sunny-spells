import { Hono } from 'hono';
import { secureHeaders } from 'hono/secure-headers';

import { logger } from '../../../logger-utils/createLogger.ts';
import { apiBasePath } from '../apiRouteConfiguration.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';
import { localDevRouter } from './localDevRoutes.ts';

export const localServer = new Hono<{ Bindings: ApiServerEnvironment }>();

localServer.use('*', secureHeaders());

localServer.route(apiBasePath, localDevRouter);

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
