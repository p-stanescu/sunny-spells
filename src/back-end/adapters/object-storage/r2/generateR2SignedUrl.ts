import { AwsClient } from 'aws4fetch';

import { logger } from '../../../../shared-utils/logger/createLogger.ts';
import { failure, success } from '../../../../shared-utils/result/result.ts';
import type { Result } from '../../../../shared-utils/result/types/resultTypes.ts';
import { createExpiryDate } from './createExpiryDate.ts';
import { formatToAwsDate } from './formatToAwsDate.ts';
import type { GenerateR2SignedUrlResult } from './types/GenerateR2SignedUrlResult.ts';
import type { GenerateR2SignedUrlEnvironment } from './types/r2StorageTypes.ts';

/**
 Generates a temporary GET URL for one object through Cloudflare R2's
 S3-compatible API.

 Signing is performed locally with the supplied read-only R2 credentials.
 @param args - The R2 object location, signing credentials and URL lifetime.
 @returns A result containing the R2 signed URL and the expiry time.
 */
export async function generateR2SignedUrl({
  CLOUDFLARE_ACCOUNT_ID: accountId,
  R2_ACCESS_KEY_ID: accessKeyId,
  R2_SECRET_ACCESS_KEY: secretAccessKey,
  WEATHER_DATA_BUCKET_NAME: bucketName,
  WEATHER_DATA_CACHE_OBJECT_KEY: objectKey,
}: GenerateR2SignedUrlEnvironment): Promise<
  Result<GenerateR2SignedUrlResult, unknown>
> {
  try {
    const SIGNED_URL_EXPIRY_IN_SECONDS = 6 * 60 * 60;

    const issuedAt = new Date();

    const objectUrl = new URL(
      `https://${accountId}.r2.cloudflarestorage.com/${bucketName}/${objectKey}`,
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

    logger.info('Successfully generated R2 signed URL', {
      bucketName,
      objectKey,
      expiresAt,
    });

    return success({
      url: signedRequest.url,
      expiresAt,
    });
  } catch (error: unknown) {
    logger.error('Unexpected error in generateR2SignedUrl', { error });

    return failure(error);
  }
}
