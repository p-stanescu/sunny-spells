// @vitest-environment node

import { loadEnv } from 'vite';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createTestHarness } from 'wrangler';
import { z } from 'zod';

import { logger } from '../../../shared-utils/logger/createLogger.ts';
import { R2SignedUrlResponseSchema } from '../../adapters/object-storage/r2/validation-schemas/R2SignedUrlResponseSchema.ts';
import { createWeatherDataTestData } from '../../application/weather-data-cache/tests/createWeatherDataTestData.ts';
import type { WeatherDataCacheJobEnvironment } from '../../workers/types/weatherDataCacheJobTypes.ts';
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

  describe('success test cases', () => {
    it('downloads the weather cache from local R2', async ({
      onTestFinished,
    }) => {
      const { API_BASE_PATH, FRONTEND_PORT, WEATHER_DATA_CACHE_OBJECT_KEY } =
        loadEnv('development', process.cwd(), '');

      const configPath = 'wrangler.local.jsonc';

      const vars = {
        API_BASE_PATH,
        FRONTEND_ORIGIN: `http://localhost:${FRONTEND_PORT}`,
        WEATHER_DATA_CACHE_OBJECT_KEY,
      };

      const testServer = createTestHarness({ workers: [{ configPath, vars }] });
      onTestFinished(() => testServer.close());

      const { url: workerUrl } = await testServer.listen();

      const R2_ENDPOINT = `${workerUrl.origin}/cdn-cgi/local/r2/s3`;
      await testServer.update({
        workers: [{ configPath, vars: { ...vars, R2_ENDPOINT } }],
      });

      const {
        WEATHER_DATA_BUCKET: bucket,
        WEATHER_DATA_BUCKET_NAME: bucketName,
      } = await testServer
        .getWorker<WeatherDataCacheJobEnvironment & ApiServerEnvironment>()
        .getEnv();

      const weatherData = createWeatherDataTestData();
      await bucket.put(
        WEATHER_DATA_CACHE_OBJECT_KEY,
        JSON.stringify(weatherData),
      );

      const response = await testServer.fetch(
        `${API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
      );

      expect(response.status).toBe(200);
      expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');
      expect(response.headers.get('Cache-Control')).toBe('no-store');

      const responseBody = R2SignedUrlResponseSchema.parse(
        await response.json(),
      );

      const signedUrl = new URL(responseBody.url);

      expect(signedUrl.origin).toBe(workerUrl.origin);
      expect(signedUrl.pathname).toBe(
        `/cdn-cgi/local/r2/s3/${bucketName}/${WEATHER_DATA_CACHE_OBJECT_KEY}`,
      );
      expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');

      const download = await fetch(signedUrl);
      expect(download.status).toBe(200);
      expect(await download.json()).toStrictEqual(weatherData);
    });

    it('logs the requested asset after signing', async () => {
      await server.request(
        `${process.env.API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
        undefined,
        validEnvironment,
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully handled R2 signed URL request',
        { asset: 'weather-data-cache' },
      );
    });
  });

  describe('failure test cases', () => {
    it.each([
      '',
      '?asset=other',
      '?asset=weather-data-cache&extra=value',
      '?asset=weather-data-cache&asset=other',
      '?asset=weather-data-cache&asset=weather-data-cache',
    ])('rejects an invalid query "%s"', async (query) => {
      const response = await server.request(
        `${process.env.API_BASE_PATH}/r2-signed-url${query}`,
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

describe('API responses', () => {
  it('returns a JSON 404 for an unknown route', async () => {
    const response = await server.request(
      `${validEnvironment.API_BASE_PATH}/unknown`,
      undefined,
      validEnvironment,
    );

    expect(response.status).toBe(404);
    expect(await response.json()).toStrictEqual({
      ok: false,
      error: 'Route not found',
    });
  });

  it.each(['POST', 'PUT', 'PATCH', 'DELETE'])(
    'returns 405 for %s on the signed URL endpoint',
    async (method) => {
      const response = await server.request(
        `${validEnvironment.API_BASE_PATH}/r2-signed-url?asset=weather-data-cache`,
        { method },
        validEnvironment,
      );

      expect(response.status).toBe(405);
      expect(response.headers.get('Allow')).toBe('GET, HEAD, OPTIONS');
      expect(await response.json()).toStrictEqual({
        ok: false,
        error: 'Method not allowed',
      });
    },
  );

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
