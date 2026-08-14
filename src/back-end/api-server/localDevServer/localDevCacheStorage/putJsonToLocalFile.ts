// src/back-end/object-storage/local/putJsonToLocalFile.ts

import { mkdir, writeFile } from 'node:fs/promises';

import { logger } from '../../../../logger-utils/createLogger.ts';
import {
  failure,
  success,
  type Result,
} from '../../../../result-utils/result.ts';
import { validate } from '../../../../validation-utils/validate.ts';

import {
  PutJsonToLocalFileArgsSchema,
  type PutJsonToLocalFileArgs,
  type PutJsonToLocalFileResult,
} from './validation-schemas/LocalFileStorageValidationSchema.ts';

const LOCAL_WEATHER_DATA_CACHE_DIRECTORY =
  'src/back-end/api-server/localDevServer/localWeatherDataCache';

const LOCAL_WEATHER_DATA_CACHE_FILE_PATH = `${LOCAL_WEATHER_DATA_CACHE_DIRECTORY}/weatherDataCache.json`;

type LocalFileStorageDependencies = {
  cacheDirectory: string;
  cacheFilePath: string;
};

const localFileStorageDependencies: LocalFileStorageDependencies = {
  cacheDirectory: LOCAL_WEATHER_DATA_CACHE_DIRECTORY,
  cacheFilePath: LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
};

/**
 * Writes the generated weather data cache to a local JSON file.
 *
 * This storage adapter is intended for local development only. It mimics the
 * R2 storage flow so the local API server can read and serve cached weather
 * data without writing to, fetching from, or otherwise using the real R2 bucket.
 *
 * This is useful for debugging, testing and avoiding unnecessary Cloudflare R2
 * usage or costs during development.
 *
 * Do not import or include this adapter in the Cloudflare API Worker. Production
 * Worker code should use the R2 storage adapter instead.
 */

export async function putJsonToLocalFile(
  args: PutJsonToLocalFileArgs,
  dependencies: LocalFileStorageDependencies = localFileStorageDependencies,
): Promise<Result<PutJsonToLocalFileResult, unknown>> {
  try {
    const validationResult = validate(PutJsonToLocalFileArgsSchema, args);

    if (validationResult.ok === false) {
      logger.error(
        'Input failed validation against PutJsonToLocalFileArgsSchema',
        {
          error: validationResult.error.message,
        },
      );

      return failure(validationResult.error);
    }

    const { cacheDirectory, cacheFilePath } = dependencies;

    await mkdir(cacheDirectory, { recursive: true });

    await writeFile(
      cacheFilePath,
      JSON.stringify(validationResult.value.value),
      'utf-8',
    );

    logger.info('Successfully put JSON object to local file storage', {
      filePath: cacheFilePath,
    });

    return success({
      key: 'weatherDataCache.json',
      filePath: cacheFilePath,
    });
  } catch (error: unknown) {
    logger.error('Unexpected error in putJsonToLocalFile', {
      error,
    });

    return failure(error);
  }
}
