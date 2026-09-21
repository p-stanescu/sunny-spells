import axios from 'axios';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { failure, success } from '../../../../result-utils/result.ts';
import { getR2SignedUrl } from '../getR2SignedUrl.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

describe('getR2SignedUrl', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('requests against the configured relative API base path', async () => {
    vi.stubEnv('VITE_API_BASE_URL', '/sunny-spells');

    vi.mocked(axios.get).mockResolvedValue({
      data: { url: '/dev/weather-cache' },
    });

    const result = await getR2SignedUrl();

    expect(result).toStrictEqual(success('/dev/weather-cache'));
    expect(axios.get).toHaveBeenCalledOnce();
    expect(axios.get).toHaveBeenCalledWith('/sunny-spells/r2-signed-url', {
      params: { asset: 'weather-data-cache' },
    });
  });

  it('requests against a configured absolute API base URL', async () => {
    vi.stubEnv(
      'VITE_API_BASE_URL',
      'https://api.sunny-spells.example.com/sunny-spells',
    );

    vi.mocked(axios.get).mockResolvedValue({
      data: {
        url: 'https://account-id.r2.cloudflarestorage.com/bucket/geo-location-weather-data.json',
        expiresAt: '2026-08-17T18:00:00.000Z',
      },
    });

    const result = await getR2SignedUrl();

    expect(result).toStrictEqual(
      success(
        'https://account-id.r2.cloudflarestorage.com/bucket/geo-location-weather-data.json',
      ),
    );
    expect(axios.get).toHaveBeenCalledWith(
      'https://api.sunny-spells.example.com/sunny-spells/r2-signed-url',
      { params: { asset: 'weather-data-cache' } },
    );
  });

  it('fails without making a request when the API base URL is unset', async () => {
    vi.stubEnv('VITE_API_BASE_URL', undefined);

    expect(await getR2SignedUrl()).toStrictEqual(
      failure(new Error('VITE_API_BASE_URL must be configured')),
    );
    expect(axios.get).not.toHaveBeenCalled();
  });

  it('accepts a response without an expiresAt field', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: { url: '/dev/weather-cache' },
    });

    const result = await getR2SignedUrl();

    expect(result).toStrictEqual(success('/dev/weather-cache'));
  });

  it('rejects an invalid response', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      data: { url: 123 },
    });

    const result = await getR2SignedUrl();

    expect(result).toStrictEqual(
      failure(new Error('R2 signed URL response was invalid')),
    );
  });

  it('returns a failure when the backend request rejects', async () => {
    const requestError = new Error('Request failed with status code 503');

    vi.mocked(axios.get).mockRejectedValue(requestError);

    const result = await getR2SignedUrl();

    expect(result).toStrictEqual(failure(requestError));
  });
});
