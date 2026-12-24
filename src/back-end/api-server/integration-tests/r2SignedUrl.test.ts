import { beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';

import { logger } from '../../../shared-utils/logger/createLogger.ts';
import { server } from '../server.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';

vi.mock('../../../shared-utils/logger/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

const validEnvironment: ApiServerEnvironment = {
  API_BASE_PATH: z.string().min(1).parse(process.env.API_BASE_PATH),
  FRONTEND_ORIGIN: 'https://sunny-spells.pages.dev',
  R2_ENDPOINT: 'https://r2.example.test',
  R2_ACCESS_KEY_ID: 'test-access-key-id',
  R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
  WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
  WEATHER_DATA_CACHE_OBJECT_KEY: 'test-weather-data.json',
};

describe('GET API signed URL', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should generate a signed URL for the weather data cache asset', async () => {
      const response = await server.request(
        `${process.env.API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
        undefined,
        validEnvironment,
      );

      const responseBody = (await response.json()) as {
        url: string;
        expiresAt: string;
      };

      expect(response.status).toBe(200);
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');
      expect(response.headers.get('Cache-Control')).toBe('no-store');

      const signedUrl = new URL(responseBody.url);

      expect(responseBody.expiresAt).toEqual(expect.any(String));
      expect(signedUrl.origin).toBe(validEnvironment.R2_ENDPOINT);
      expect(signedUrl.pathname).toBe(
        `/test-weather-data/${validEnvironment.WEATHER_DATA_CACHE_OBJECT_KEY}`,
      );
      expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully handled R2 signed URL request',
        { asset: 'weather-data-cache' },
      );
    });
  });

  describe('failure test cases', () => {
    it('should reject a request without an asset', async () => {
      const response = await server.request(
        `${process.env.API_BASE_PATH}/r2-signed-url`,
        undefined,
        validEnvironment,
      );

      const responseBody = await response.json();

      expect(response.status).toBe(400);
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');

      expect(responseBody).toStrictEqual({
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
        `${process.env.API_BASE_PATH}/r2-signed-url?asset=unknown-asset`,
        undefined,
        validEnvironment,
      );

      const responseBody = await response.json();

      expect(response.status).toBe(400);

      expect(responseBody).toStrictEqual({
        ok: false,
        error: 'Invalid R2 signed URL request',
      });
    });

    it('should log and return an internal error when signed URL generation fails', async () => {
      const invalidEnvironment = {
        ...validEnvironment,
        R2_ENDPOINT: 'invalid endpoint',
      };

      const response = await server.request(
        `${process.env.API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
        undefined,
        invalidEnvironment,
      );

      const responseBody = await response.json();

      expect(response.status).toBe(500);
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');

      expect(responseBody).toStrictEqual({
        ok: false,
        error: 'An R2 signed URL could not be generated',
      });

      expect(logger.error).toHaveBeenCalledWith(
        'R2 signed URL generation failed',
        { error: expect.any(Error) },
      );
    });

    it('should return an internal error when an unexpected exception occurs', async () => {
      const response = await server.request(
        `${process.env.API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
      );

      const responseBody = await response.json();

      expect(response.status).toBe(500);
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');

      expect(responseBody).toStrictEqual({
        ok: false,
        error: 'Internal server error',
      });
    });
  });
});

describe('API response headers', () => {
  it('protects unmatched routes', async () => {
    const response = await server.request(
      '/missing',
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(404);
    expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');
  });

  it('protects CORS preflight responses', async () => {
    const response = await server.request(
      `${process.env.API_BASE_PATH}/r2-signed-url`,
      {
        method: 'OPTIONS',
        headers: {
          Origin: validEnvironment.FRONTEND_ORIGIN,
          'Access-Control-Request-Method': 'GET',
        },
      },
      validEnvironment,
    );

    expect(response.status).toBe(204);
    expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(
      validEnvironment.FRONTEND_ORIGIN,
    );
  });
});
