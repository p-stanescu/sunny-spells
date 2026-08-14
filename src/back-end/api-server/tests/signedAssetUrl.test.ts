import { describe, expect, it } from 'vitest';

import { server } from '../server.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';

const validEnvironment: ApiServerEnvironment = {
  CLOUDFLARE_ACCOUNT_ID: 'test-account-id',
  R2_ACCESS_KEY_ID: 'test-access-key-id',
  R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
  WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
};

describe('GET /sunny-spells/signed-asset-url', () => {
  it('should reject a request without an asset', async () => {
    const response = await server.request(
      '/sunny-spells/signed-asset-url',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(400);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Invalid signed asset URL request',
    });
  });

  it('should reject an unknown asset', async () => {
    const response = await server.request(
      '/sunny-spells/signed-asset-url?asset=unknown-asset',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(400);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Invalid signed asset URL request',
    });
  });

  it('should generate a signed URL for the weather data cache asset', async () => {
    const response = await server.request(
      '/sunny-spells/signed-asset-url?asset=weather-data-cache',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');

    const responseBody = (await response.json()) as {
      ok: boolean;
      data: {
        url: string;
        expiresAt: string;
      };
    };

    const signedUrl = new URL(responseBody.data.url);

    expect(responseBody.ok).toBe(true);
    expect(responseBody.data.expiresAt).toEqual(expect.any(String));
    expect(signedUrl.pathname).toBe(
      '/test-weather-data/geo-location-weather-data.json',
    );
    expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');
  });

  it('should return an internal error when an unexpected exception occurs', async () => {
    const response = await server.request(
      '/sunny-spells/signed-asset-url?asset=weather-data-cache',
    );

    expect(response.status).toBe(500);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Internal server error',
    });
  });
});
