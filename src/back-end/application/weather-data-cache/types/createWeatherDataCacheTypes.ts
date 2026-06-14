import type { GetCurrentTemperaturesForCoordinatesResult } from '../../../openMeteo/temperature/validation-schemas/CurrentTemperatureResponseSchema.ts';
import type { GeoLocationData } from '../../geo-location-data/types/geoLocationDataTypes.ts';
import type { GeoLocationWeatherData } from './weatherDataCacheTypes.ts';

/**
 * Current temperature values for geographic points.
 *
 * Each temperature value corresponds by position to a geographic point
 * in the ordered list of coordinates used to request weather data.
 */
export type CurrentTemperatures = GetCurrentTemperaturesForCoordinatesResult;

/**
 * Input required to create weather data for geographic locations.
 *
 * CreateWeatherDataCacheArgs combines authored geographic location data
 * with current temperature values. The temperatures must be in the same
 * order as the geographic points derived from the location data.
 */
export type CreateWeatherDataCacheArgs = {
  readonly geoLocationData: GeoLocationData;
  readonly currentTemperatures: CurrentTemperatures;
  readonly generatedAt: string;
};

/**
 * Result of creating weather data for geographic locations.
 *
 * CreateWeatherDataCacheResult represents the authored geographic
 * structure with weather conditions associated with each representative
 * point.
 */
export type CreateWeatherDataCacheResult = GeoLocationWeatherData;
