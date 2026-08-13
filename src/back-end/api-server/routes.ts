import { Hono } from 'hono';

import { validate } from '../../validation-utils/validate.ts';
import { generateSignedAssetUrl } from '../application/generate-signed-asset-url/generateSignedAssetUrl.ts';
import type { ApiServerEnvironment } from './types/apiServerEnvironmentTypes.ts';
import { SignedAssetUrlSchema } from './validation-schemas/SignedAssetUrlSchema.ts';

const SIGNED_URL_EXPIRY_IN_SECONDS = 6 * 60 * 60;

const WEATHER_DATA_CACHE_OBJECT_KEY = 'geo-location-weather-data.json';

export const router = new Hono<{ Bindings: ApiServerEnvironment }>();

router.get('/health', (context) => {
  return context.json({
    ok: true,
    service: 'local-api-server',
  });
});

router.get('/signed-asset-url', async (context) => {
  const { req: request } = context;

  context.header('Cache-Control', 'no-store');

  const signedAssetUrlValidationResult = validate(
    SignedAssetUrlSchema,
    request.query(),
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

  const {
    env: {
      CLOUDFLARE_ACCOUNT_ID: accountId,
      R2_ACCESS_KEY_ID: accessKeyId,
      R2_SECRET_ACCESS_KEY: secretAccessKey,
      WEATHER_DATA_BUCKET_NAME: bucketName,
    },
  } = context;

  const signedAssetUrlResult = await generateSignedAssetUrl({
    accountId,
    accessKeyId,
    secretAccessKey,
    bucketName,
    objectKey: WEATHER_DATA_CACHE_OBJECT_KEY,
    expiresInSeconds: SIGNED_URL_EXPIRY_IN_SECONDS,
  });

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
