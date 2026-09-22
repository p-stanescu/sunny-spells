import { beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../logger-utils/createLogger.ts';
import { server } from '../server.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';

vi.mock('../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

const validEnvironment: ApiServerEnvironment = {
  FRONTEND_ORIGIN: 'https://sunny-spells.pages.dev',
  CLOUDFLARE_ACCOUNT_ID: 'test-account-id',
  R2_ACCESS_KEY_ID: 'test-access-key-id',
  R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
  WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
};

describe('GET /sunny-spells/r2-signed-url', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should reject a request without an asset', async () => {
    const response = await server.request(
      '/sunny-spells/r2-signed-url',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(400);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Invalid R2 signed URL request',
    });

    expect(logger.error).toHaveBeenCalledWith(
      'R2 signed URL request failed validation',
      { error: expect.any(Error) },
    );
  });

  it('should reject an unknown asset', async () => {
    const response = await server.request(
      '/sunny-spells/r2-signed-url?asset=unknown-asset',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(400);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Invalid R2 signed URL request',
    });
  });

  it('should generate a signed URL for the weather data cache asset', async () => {
    const response = await server.request(
      '/sunny-spells/r2-signed-url?asset=weather-data-cache',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('Cache-Control')).toBe('no-store');

    const responseBody = (await response.json()) as {
      url: string;
      expiresAt: string;
    };

    const signedUrl = new URL(responseBody.url);

    expect(responseBody.expiresAt).toEqual(expect.any(String));
    expect(signedUrl.pathname).toBe(
      '/test-weather-data/geo-location-weather-data.json',
    );
    expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');

    expect(logger.info).toHaveBeenCalledWith(
      'Successfully handled R2 signed URL request',
      { asset: 'weather-data-cache' },
    );
  });

  it('should return an internal error when an unexpected exception occurs', async () => {
    const response = await server.request(
      '/sunny-spells/r2-signed-url?asset=weather-data-cache',
    );

    expect(response.status).toBe(500);

    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Internal server error',
    });
  });
});
