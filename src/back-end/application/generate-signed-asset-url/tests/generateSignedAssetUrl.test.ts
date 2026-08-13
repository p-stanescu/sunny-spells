import { describe, expect, it } from 'vitest';

import { generateSignedAssetUrl } from '../generateSignedAssetUrl.ts';

describe('generateSignedAssetUrl', () => {
  it('should generate a temporary signed GET URL for an R2 object', async () => {
    const result = await generateSignedAssetUrl({
      accountId: 'test-account-id',
      accessKeyId: 'test-access-key-id',
      secretAccessKey: 'test-secret-access-key',
      bucketName: 'test-weather-data',
      objectKey: 'geo-location-weather-data.json',
      expiresInSeconds: 21_600,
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
});
