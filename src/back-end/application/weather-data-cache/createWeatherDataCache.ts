import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, type Result } from '../../../result-utils/result.ts';
import { geoLocationData } from '../geo-location-data/geoLocationData.ts';

import type {
  CreateWeatherDataCacheArgs,
  CreateWeatherDataCacheResult,
} from './types/createWeatherDataCacheTypes.ts';

export async function createWeatherDataCache({
  bucket,
}: CreateWeatherDataCacheArgs): Promise<
  Result<CreateWeatherDataCacheResult, unknown>
> {
  try {
    const authoredGeoLocationData = geoLocationData;

    // TODO:
    // 1. Read authoredGeoLocationData
    // 2. Get coordinates from all geographic points
    // 3. Fetch current temperatures for those coordinates
    // 4. Build GeoLocationWeatherData
    // 5. Store GeoLocationWeatherData in R2 using bucket

    throw new Error('createWeatherDataCache is not implemented yet');
  } catch (error: unknown) {
    logger.error('Unexpected error in createWeatherDataCache', { error });

    return failure(error);
  }
}
