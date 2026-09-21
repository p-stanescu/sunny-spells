import { Hono } from 'hono';

import { validate } from '../../validation-utils/validate.ts';
import { generateR2SignedUrl } from '../adapters/object-storage/r2/generateR2SignedUrl.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';
import { R2SignedUrlReqSchema } from './validation-schemas/R2SignedUrlReqSchema.ts';

export const sunnySpellsRouter = new Hono<{
  Bindings: ApiServerEnvironment;
}>();

sunnySpellsRouter.get('/r2-signed-url', async (context) => {
  const { req, env } = context;

  context.header('Cache-Control', 'no-store');

  const r2SignedUrlReqValidationResult = validate(
    R2SignedUrlReqSchema,
    req.query(),
  );

  if (r2SignedUrlReqValidationResult.ok === false) {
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
    return context.json(
      {
        ok: false,
        error: 'An R2 signed URL could not be generated',
      },
      500,
    );
  }

  return context.json(r2SignedUrlResult.value);
});
