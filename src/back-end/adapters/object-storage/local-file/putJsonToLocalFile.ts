import { mkdir, writeFile } from 'node:fs/promises';

import { logger } from '../../../../shared-utils/logger/createLogger.ts';
import { failure, success } from '../../../../shared-utils/result/result.ts';
import type { Result } from '../../../../shared-utils/result/types/resultTypes.ts';

import type { LocalCachePaths } from './types/localFileStorageTypes.ts';
import type { GeoLocationWeatherData } from '../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';

const LOCAL_WEATHER_DATA_CACHE_DIRECTORY =
  'src/back-end/api-server/localDevServer/localWeatherDataCache';

const LOCAL_WEATHER_DATA_CACHE_FILE_PATH = `${LOCAL_WEATHER_DATA_CACHE_DIRECTORY}/weatherDataCache.json`;

const localFileStoragePath: LocalCachePaths = {
  cacheDirectory: LOCAL_WEATHER_DATA_CACHE_DIRECTORY,
  cacheFilePath: LOCAL_WEATHER_DATA_CACHE_FILE_PATH,
};

export async function putJsonToLocalFile(
  objectData: GeoLocationWeatherData,
  localCachePaths: LocalCachePaths = localFileStoragePath,
): Promise<Result<null, unknown>> {
  try {
    const { cacheDirectory, cacheFilePath } = localCachePaths;

    await mkdir(cacheDirectory, { recursive: true });

    await writeFile(cacheFilePath, JSON.stringify(objectData), 'utf-8');

    logger.info('Successfully put JSON object to local file storage', {
      filePath: cacheFilePath,
    });

    return success(null);
  } catch (error: unknown) {
    logger.error('Unexpected error in putJsonToLocalFile', {
      error,
    });

    return failure(error);
  }
}
