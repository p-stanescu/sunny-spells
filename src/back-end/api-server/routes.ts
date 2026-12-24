import { Hono } from 'hono';

import { logger } from '../../shared-utils/logger/createLogger.ts';
import { validate } from '../../shared-utils/validation/validate.ts';
import { generateR2SignedUrl } from '../adapters/object-storage/r2/generateR2SignedUrl.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';
import { R2SignedUrlReqSchema } from './validation-schemas/R2SignedUrlReqSchema.ts';

export const sunnySpellsRouter = new Hono<{
  Bindings: ApiServerEnvironment;
}>();

const signedUrlPath = '/r2-signed-url';

sunnySpellsRouter.get(signedUrlPath, async (context) => {
  const { req, env } = context;

  context.header('Cache-Control', 'no-store');

  const r2SignedUrlReqValidationResult = validate(
    R2SignedUrlReqSchema,
    req.queries(),
  );

  if (r2SignedUrlReqValidationResult.ok === false) {
    logger.error('R2 signed URL request failed validation', {
      error: r2SignedUrlReqValidationResult.error,
    });

    return context.json(
      {
        ok: false,
        error: 'Invalid R2 signed URL request',
      },
      400,
    );
  }

  const r2SignedUrlResult = await generateR2SignedUrl(env);

  if (r2SignedUrlResult.ok === false) {
    logger.error('R2 signed URL generation failed', {
      error: r2SignedUrlResult.error,
    });

    return context.json(
      {
        ok: false,
        error: 'An R2 signed URL could not be generated',
      },
      500,
    );
  }

  logger.info('Successfully handled R2 signed URL request', {
    asset: r2SignedUrlReqValidationResult.value.asset,
  });

  return context.json(r2SignedUrlResult.value);
});

sunnySpellsRouter.all(signedUrlPath, (context) => {
  context.header('Allow', 'GET, HEAD, OPTIONS');

  return context.json({ ok: false, error: 'Method not allowed' }, 405);
});
