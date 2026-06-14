import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';

import {
  PutJsonToR2ArgsSchema,
  type PutJsonToR2Args,
  type PutJsonToR2Result,
} from './validation-schemas/r2StorageValidationSchemas.ts';

export async function putJsonToR2(
  args: PutJsonToR2Args,
): Promise<Result<PutJsonToR2Result, unknown>> {
  try {
    const putJsonToR2ValidationResult = validate(PutJsonToR2ArgsSchema, args);

    if (putJsonToR2ValidationResult.ok === false) {
      logger.error('Input failed validation against PutJsonToR2ArgsSchema', {
        error: putJsonToR2ValidationResult.error.message,
      });

      return failure(putJsonToR2ValidationResult.error);
    }

    const { bucket, key, value } = putJsonToR2ValidationResult.value;

    await bucket.put(key, JSON.stringify(value), {
      httpMetadata: {
        contentType: 'application/json',
      },
    });

    logger.info('Successfully put JSON object to R2', {
      key,
    });

    return success({ key });
  } catch (error: unknown) {
    logger.error('Unexpected error in putJsonToR2', {
      error,
      key: args.key,
    });

    return failure(error);
  }
}
