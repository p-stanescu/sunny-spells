import type { GeoLocationWeatherData } from './weatherDataCacheTypes.ts';

/**
 * Input required to create and store weather data for geographic locations.
 *
 * CreateWeatherDataCacheArgs provides the R2 bucket binding used to
 * store the generated weather data object.
 */
export type CreateWeatherDataCacheArgs = {
  readonly bucket: R2Bucket;
};

/**
 * Result of creating weather data for geographic locations.
 *
 * CreateWeatherDataCacheResult represents the authored geographic
 * structure with weather conditions associated with each representative
 * point.
 */
export type CreateWeatherDataCacheResult = GeoLocationWeatherData;
