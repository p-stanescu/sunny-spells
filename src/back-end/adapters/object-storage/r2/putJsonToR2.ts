import { logger } from '../../../../shared-utils/logger/createLogger.ts';
import { failure, success } from '../../../../shared-utils/result/result.ts';
import type { Result } from '../../../../shared-utils/result/types/resultTypes.ts';

import type { R2ObjectData, R2ObjectLocation } from './types/r2StorageTypes.ts';

export async function putJsonToR2(
  { bucket, key }: R2ObjectLocation,
  objectData: R2ObjectData,
): Promise<Result<null, unknown>> {
  try {
    const jsonData = JSON.stringify(objectData);

    await bucket.put(key, jsonData, {
      httpMetadata: {
        contentType: 'application/json',
      },
    });

    logger.info('Successfully put JSON object to R2', {
      key,
    });

    return success(null);
  } catch (error: unknown) {
    logger.error('Unexpected error in putJsonToR2', {
      error,
      key,
    });

    return failure(error);
  }
}
