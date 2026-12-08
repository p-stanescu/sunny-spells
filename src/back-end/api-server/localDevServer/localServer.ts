import { Hono } from 'hono';
import { secureHeaders } from 'hono/secure-headers';
import { z } from 'zod';

import { logger } from '../../../logger-utils/createLogger.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';
import { localDevRouter } from './localDevRoutes.ts';

export const localServer = new Hono<{ Bindings: ApiServerEnvironment }>();

localServer.use('*', secureHeaders());

localServer.route(
  z.string().min(1).parse(process.env.API_BASE_PATH),
  localDevRouter,
);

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
