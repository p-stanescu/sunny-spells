import { Hono } from 'hono';

import { validate } from '../../validation-utils/validate.ts';
import { generateR2SignedUrl } from '../adapters/object-storage/r2/generateR2SignedUrl.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';
import { SignedAssetUrlReqSchema } from './validation-schemas/SignedAssetUrlReqSchema.ts';

export const sunnySpellsRouter = new Hono<{
  Bindings: ApiServerEnvironment;
}>();

sunnySpellsRouter.get('/signed-asset-url', async (context) => {
  const { req, env } = context;

  context.header('Cache-Control', 'no-store');

  const signedAssetUrlReqValidationResult = validate(
    SignedAssetUrlReqSchema,
    req.query(),
  );

  if (signedAssetUrlReqValidationResult.ok === false) {
    return context.json(
      {
        ok: false,
        error: 'Invalid signed asset URL request',
      },
      400,
    );
  }

  const signedAssetUrlResult = await generateR2SignedUrl(env);

  if (signedAssetUrlResult.ok === false) {
    return context.json(
      {
        ok: false,
        error: 'A signed URL could not be generated',
      },
      500,
    );
  }

  return context.json(signedAssetUrlResult.value);
});
