import { describe, expect, it } from 'vitest';

import { getFrontendOrigin } from '../getFrontendOrigin.ts';
import { server } from '../server.ts';
import type { ApiServerEnvironment } from '../types/apiServerEnvironmentTypes.ts';

const frontendOrigin = 'https://sunny-spells.pages.dev';

const env: ApiServerEnvironment = {
  FRONTEND_ORIGIN: frontendOrigin,
  CLOUDFLARE_ACCOUNT_ID: 'test-account',
  WEATHER_DATA_BUCKET_NAME: 'test-bucket',
  R2_ACCESS_KEY_ID: 'test-key',
  R2_SECRET_ACCESS_KEY: 'test-secret',
};

const path = '/sunny-spells/signed-asset-url';

describe('API CORS', () => {
  it('allows the configured frontend to read a signed URL', async () => {
    const response = await server.request(
      `${path}?asset=weather-data-cache`,
      {
        headers: { Origin: frontendOrigin },
      },
      env,
    );

    expect(response.status).toBe(200);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(
      frontendOrigin,
    );
    expect(response.headers.get('Vary')).toContain('Origin');
    expect(response.headers.has('Access-Control-Allow-Credentials')).toBe(
      false,
    );
  });

  it.each([
    'https://other.pages.dev',
    'https://sunny-spells.pages.dev.evil.example',
    'null',
  ])('does not grant browser access to %s', async (origin) => {
    const response = await server.request(
      path,
      { headers: { Origin: origin } },
      env,
    );

    expect(response.headers.has('Access-Control-Allow-Origin')).toBe(false);
    expect(response.headers.get('Vary')).toContain('Origin');
  });

  it('answers preflight requests for GET without running the API handler', async () => {
    const response = await server.request(
      path,
      {
        method: 'OPTIONS',
        headers: {
          Origin: frontendOrigin,
          'Access-Control-Request-Method': 'GET',
        },
      },
      env,
    );

    expect(response.status).toBe(204);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(
      frontendOrigin,
    );
    expect(response.headers.get('Access-Control-Allow-Methods')).toBe('GET');
  });

  it('keeps validation errors readable by the frontend', async () => {
    const response = await server.request(
      path,
      { headers: { Origin: frontendOrigin } },
      env,
    );

    expect(response.status).toBe(400);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(
      frontendOrigin,
    );
  });

  it('keeps signed URL failures readable without exposing configuration', async () => {
    const response = await server.request(
      `${path}?asset=weather-data-cache`,
      {
        headers: { Origin: frontendOrigin },
      },
      {
        FRONTEND_ORIGIN: frontendOrigin,
        CLOUDFLARE_ACCOUNT_ID: '[',
      } as ApiServerEnvironment,
    );

    expect(response.status).toBe(500);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe(
      frontendOrigin,
    );
    expect(await response.json()).toEqual({
      ok: false,
      error: 'A signed URL could not be generated',
    });
  });

  it('fails closed when the origin binding is missing', async () => {
    const response = await server.request(path, {
      headers: { Origin: frontendOrigin },
    });

    expect(response.status).toBe(500);
    expect(response.headers.has('Access-Control-Allow-Origin')).toBe(false);
  });
});

describe('frontend origin configuration', () => {
  it.each([frontendOrigin, 'http://localhost:5173'])('accepts %s', (origin) => {
    expect(getFrontendOrigin(origin)).toBe(origin);
  });

  it.each([
    undefined,
    '',
    '*',
    'null',
    'http://example.com',
    'https://example.com/path',
    'https://example.com/',
    'https://user:pass@example.com',
    'https://example.com?q=1',
  ])('rejects an invalid origin %s', (origin) => {
    expect(() => getFrontendOrigin(origin)).toThrow('FRONTEND_ORIGIN must be');
  });
});
