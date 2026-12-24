import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getR2SignedUrl } from '../getR2SignedUrl.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

const futureExpiry = new Date(Date.now() + 60_000).toISOString();

describe('getR2SignedUrl unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('success test case', () => {
    it('should return a relative signed URL unchanged', async () => {
      const signedPath =
        '/cdn-cgi/local/r2/s3/demo/weather.json?X-Amz-Signature=abc123';

      vi.mocked(axios.get).mockResolvedValue({
        data: {
          url: signedPath,
          expiresAt: futureExpiry,
        },
      });

      const result = await getR2SignedUrl();

      expect(result).toBe(signedPath);
      expect(axios.get).toHaveBeenCalledTimes(1);
      expect(axios.get).toHaveBeenCalledWith('/sunny-spells/r2-signed-url', {
        params: { asset: 'weather-data-cache' },
      });
    });

    it('should return an absolute signed URL unchanged', async () => {
      vi.stubEnv(
        'VITE_API_BASE_URL',
        'https://api.sunny-spells.example.com/sunny-spells',
      );

      const signedUrl =
        'https://r2.example.test/bucket/weather.json?X-Amz-Signature=abc123';

      vi.mocked(axios.get).mockResolvedValue({
        data: {
          url: signedUrl,
          expiresAt: futureExpiry,
        },
      });

      const result = await getR2SignedUrl();

      expect(result).toBe(signedUrl);
      expect(axios.get).toHaveBeenCalledWith(
        'https://api.sunny-spells.example.com/sunny-spells/r2-signed-url',
        { params: { asset: 'weather-data-cache' } },
      );
    });
  });

  describe('failure test cases', () => {
    it('should fail without making a request when the API base URL is unset', async () => {
      vi.stubEnv('VITE_API_BASE_URL', undefined);

      await expect(getR2SignedUrl()).rejects.toThrow(
        'VITE_API_BASE_URL must be configured',
      );
      expect(axios.get).not.toHaveBeenCalled();
    });

    it('should reject an invalid response', async () => {
      vi.mocked(axios.get).mockResolvedValue({
        data: { url: 123, expiresAt: futureExpiry },
      });

      await expect(getR2SignedUrl()).rejects.toThrow('url');
    });

    it('should reject a response without an expiresAt field', async () => {
      vi.mocked(axios.get).mockResolvedValue({
        data: { url: '/sunny-spells/weather-cache' },
      });

      await expect(getR2SignedUrl()).rejects.toThrow('expiresAt');
    });

    it.each(['2099-01-01', '2000-01-01T00:00:00.000Z'])(
      'should reject an invalid or expired timestamp (%s)',
      async (expiresAt) => {
        vi.mocked(axios.get).mockResolvedValue({
          data: { url: '/sunny-spells/weather-cache', expiresAt },
        });

        await expect(getR2SignedUrl()).rejects.toThrow('expiresAt');
      },
    );

    it('should reject when the backend request fails', async () => {
      const requestError = new Error('Request failed with status code 503');

      vi.mocked(axios.get).mockRejectedValue(requestError);

      await expect(getR2SignedUrl()).rejects.toBe(requestError);
    });
  });
});
