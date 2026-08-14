import { Hono } from 'hono';

import { validate } from '../../validation-utils/validate.ts';
import { generateSignedAssetUrl } from '../application/generate-signed-asset-url/generateSignedAssetUrl.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';
import { SignedAssetUrlSchema } from './validation-schemas/SignedAssetUrlSchema.ts';

export const router = new Hono<{ Bindings: ApiServerEnvironment }>();

router.get('/health', (context) => {
  return context.json({
    ok: true,
    service: 'local-api-server',
  });
});

router.get('/signed-asset-url', async (context) => {
  const { req, env } = context;

  context.header('Cache-Control', 'no-store');

  const signedAssetUrlValidationResult = validate(
    SignedAssetUrlSchema,
    req.query(),
  );

  if (signedAssetUrlValidationResult.ok === false) {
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
