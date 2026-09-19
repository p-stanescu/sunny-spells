import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { generateSignedAssetUrl } from '../generateSignedAssetUrl.ts';

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
  },
}));

describe('generateSignedAssetUrl', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should generate a temporary signed GET URL for an R2 object', async () => {
    const result = await generateSignedAssetUrl({
      CLOUDFLARE_ACCOUNT_ID: 'test-account-id',
      R2_ACCESS_KEY_ID: 'test-access-key-id',
      R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
      WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
    });

    expect(result.ok).toBe(true);

    if (result.ok === false) {
      return;
    }

    const signedUrl = new URL(result.value.url);

    expect(signedUrl.origin).toBe(
      'https://test-account-id.r2.cloudflarestorage.com',
    );
    expect(signedUrl.pathname).toBe(
      '/test-weather-data/geo-location-weather-data.json',
    );
    expect(signedUrl.searchParams.get('X-Amz-Algorithm')).toBe(
      'AWS4-HMAC-SHA256',
    );
    expect(signedUrl.searchParams.get('X-Amz-Expires')).toBe('21600');
    expect(signedUrl.searchParams.get('X-Amz-Signature')).toMatch(
      /^[a-f\d]{64}$/,
    );
    expect(Date.parse(result.value.expiresAt)).not.toBeNaN();
  });

  it('should log and return a failure when URL construction throws', async () => {
    const result = await generateSignedAssetUrl({
      CLOUDFLARE_ACCOUNT_ID: '%',
      R2_ACCESS_KEY_ID: 'test-access-key-id',
      R2_SECRET_ACCESS_KEY: 'test-secret-access-key',
      WEATHER_DATA_BUCKET_NAME: 'test-weather-data',
    });

    assert(result.ok === false);

    expect(logger.error).toHaveBeenCalledWith(
      'Unexpected error in generateSignedAssetUrl',
      { error: result.error },
    );
  });
});
