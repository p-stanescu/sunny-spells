import { Hono } from 'hono';

import { validate } from '../../validation-utils/validate.ts';
import { generateSignedAssetUrl } from '../application/generate-signed-asset-url/generateSignedAssetUrl.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';
import { SignedAssetUrlReqSchema } from './validation-schemas/SignedAssetUrlReqSchema.ts';

export const router = new Hono<{ Bindings: ApiServerEnvironment }>();

router.get('/signed-asset-url', async (context) => {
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

  const signedAssetUrlResult = await generateSignedAssetUrl(env);

  if (signedAssetUrlResult.ok === false) {
    return context.json(
      {
        ok: false,
        error: 'A signed URL could not be generated',
      },
      500,
    );
  }

  return context.json({
    ok: true,
    data: signedAssetUrlResult.value,
  });
});
