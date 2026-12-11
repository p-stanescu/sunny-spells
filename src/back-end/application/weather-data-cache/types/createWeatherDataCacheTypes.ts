import type { Result } from '../../../../shared-utils/result/types/resultTypes.ts';
import type { GeographicCoordinate } from '../../geo-location-data/types/geoLocationDataTypes.ts';
import type { GeoLocationWeatherData } from './weatherDataCacheTypes.ts';

/**
 * Retrieves one temperature for each coordinate, preserving coordinate order.
 */
export type GetTemperaturesForCoordinatesArgs = Readonly<{
  coordinates: GeographicCoordinate[];
}>;

export type GetTemperaturesForCoordinates = (
  args: GetTemperaturesForCoordinatesArgs,
) => Promise<Result<number[], unknown>>;

export type PutJsonToStorage = (
  objectData: GeoLocationWeatherData,
) => Promise<Result<null, unknown>>;

export type CreateWeatherDataCacheArgs = Readonly<{
  getTemperaturesForCoordinates: GetTemperaturesForCoordinates;
  putToStorage: PutJsonToStorage;
}>;
