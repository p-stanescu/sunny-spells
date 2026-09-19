import { AwsClient } from 'aws4fetch';

import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { WEATHER_DATA_CACHE_OBJECT_KEY } from '../../adapters/object-storage/r2/weatherDataCacheObjectKey.ts';
import { createExpiryDate } from './createExpiryDate.ts';
import { formatToAwsDate } from './formatToAwsDate.ts';
import {
  type GenerateSignedAssetUrlEnvironment,
  type GenerateSignedAssetUrlResult,
} from './types/generateSignedAssetUrlTypes.ts';

/**
 * Generates a temporary GET URL for one object through Cloudflare R2's
 * S3-compatible API.
 *
 * Signing is performed locally with the supplied read-only R2 credentials. It
 * does not fetch the object or make a network request to R2.
 *
 * @param args - The R2 object location, signing credentials and URL lifetime.
 * @returns A result containing the signed URL and its absolute expiry time.
 */
export async function generateSignedAssetUrl({
  CLOUDFLARE_ACCOUNT_ID: accountId,
  R2_ACCESS_KEY_ID: accessKeyId,
  R2_SECRET_ACCESS_KEY: secretAccessKey,
  WEATHER_DATA_BUCKET_NAME: bucketName,
}: GenerateSignedAssetUrlEnvironment): Promise<
  Result<GenerateSignedAssetUrlResult, unknown>
> {
  try {
    const SIGNED_URL_EXPIRY_IN_SECONDS = 6 * 60 * 60;

    const issuedAt = new Date();

    const objectUrl = new URL(
      `https://${accountId}.r2.cloudflarestorage.com/${bucketName}/${WEATHER_DATA_CACHE_OBJECT_KEY}`,
    );

    objectUrl.searchParams.set(
      'X-Amz-Expires',
      SIGNED_URL_EXPIRY_IN_SECONDS.toString(),
    );

    const expiresAt = createExpiryDate({
      issuedAt,
      expiresInSeconds: SIGNED_URL_EXPIRY_IN_SECONDS,
    });

    const r2Client = new AwsClient({
      accessKeyId,
      secretAccessKey,
      service: 's3',
      region: 'auto',
    });

    const signedRequest = await r2Client.sign(objectUrl, {
      method: 'GET',
      aws: {
        datetime: formatToAwsDate({ issuedAt }),
        signQuery: true,
      },
    });

    logger.info('Successfully generated signed R2 asset URL', {
      bucketName,
      objectKey: WEATHER_DATA_CACHE_OBJECT_KEY,
      expiresAt,
    });

    return success({
      url: signedRequest.url,
      expiresAt,
    });
  } catch (error: unknown) {
    logger.error('Unexpected error in generateSignedAssetUrl', { error });

    return failure(error);
  }
}
