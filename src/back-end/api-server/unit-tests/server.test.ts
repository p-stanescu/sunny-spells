// @vitest-environment node

import { fc, it } from '@fast-check/vitest';
import { beforeEach, describe, expect, vi } from 'vitest';

import { failure, success } from '../../../shared-utils/result/result.ts';
import { generateR2SignedUrl } from '../../adapters/object-storage/r2/generateR2SignedUrl.ts';
import { server } from '../server.ts';

vi.mock('../../../shared-utils/logger/createLogger.ts');
vi.mock('../../adapters/object-storage/r2/generateR2SignedUrl.ts', () => ({
  generateR2SignedUrl: vi.fn(),
}));

describe('API server', () => {
  const env = { FRONTEND_ORIGIN: 'https://example.test' };

  const basePath = process.env.API_BASE_PATH;

  const endpoint = `${basePath}/r2-signed-url`;

  const validRequest = `${endpoint}?asset=weather-data-cache`;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test cases', () => {
    it('calls generateR2SignedUrl once for a valid request', async () => {
      vi.mocked(generateR2SignedUrl).mockResolvedValueOnce(
        success({
          url: 'https://example.test/weather.json',
          expiresAt: '2099-01-01T00:00:00Z',
        }),
      );

      await server.request(validRequest, {}, env);

      expect(generateR2SignedUrl).toHaveBeenCalledExactlyOnceWith(env);
    });
  });

  describe('failure test cases', () => {
    it.each([
      { status: 400, method: 'GET', path: endpoint },
      { status: 404, method: 'GET', path: `${basePath}/unknown` },
      { status: 405, method: 'POST', path: validRequest },
    ])(
      'returns $status for $method $path',
      async ({ status, method, path }) => {
        const response = await server.request(path, { method }, env);

        expect(response.status).toBe(status);
        expect(generateR2SignedUrl).not.toHaveBeenCalled();
      },
    );

    it('returns 500 when the signed URL cannot be generated', async () => {
      vi.mocked(generateR2SignedUrl).mockResolvedValueOnce(
        failure(new Error('Signing failed')),
      );

      const response = await server.request(validRequest, {}, env);

      expect(response.status).toBe(500);
      expect(await response.json()).toStrictEqual({
        ok: false,
        error: 'An R2 signed URL could not be generated',
      });
    });

    it('returns a generic 500 when an unexpected error occurs', async () => {
      vi.mocked(generateR2SignedUrl).mockRejectedValueOnce(
        new Error('Unexpected failure'),
      );

      const response = await server.request(validRequest, {}, env);

      expect(response.status).toBe(500);
      expect(await response.json()).toStrictEqual({
        ok: false,
        error: 'Internal server error',
      });
    });
  });

  describe('signed URL query fuzz tests', () => {
    const invalidAsset = fc
      .string()
      .filter((asset) => asset !== 'weather-data-cache');

    it.prop([invalidAsset])(
      'returns 400 for an unsupported asset',
      async (asset) => {
        const query = new URLSearchParams({ asset });

        const response = await server.request(`${endpoint}?${query}`, {}, env);

        expect(response.status).toBe(400);
        expect(generateR2SignedUrl).not.toHaveBeenCalled();
      },
    );

    const extraKey = fc.oneof(
      fc.constant('asset'),
      fc.string({ minLength: 1 }),
    );

    it.prop([extraKey, fc.string()])(
      'returns 400 for extra or repeated parameters',
      async (key, value) => {
        const extra = new URLSearchParams({ [key]: value });

        const response = await server.request(
          `${validRequest}&${extra}`,
          {},
          env,
        );

        expect(response.status).toBe(400);
        expect(generateR2SignedUrl).not.toHaveBeenCalled();
      },
    );
  });
});
