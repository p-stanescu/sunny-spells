import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { NationalParkWithBoundary } from '../types/nationalParkBoundaryGeoJsonTypes.ts';

/**
 * Determines whether a national park contains boundary geometry and narrows
 * its TypeScript type when the geometry is present.
 *
 * @param park - A national park that may or may not contain a boundary.
 * @returns A type-predicate `boolean` for `NationalParkWithBoundary`.
 */
export function hasBoundary(
  park: GeoLocationWeatherData['nationalParks'][string],
): park is NationalParkWithBoundary {
  const { boundary } = park;

  const boundaryIsDefined = boundary !== undefined;

  return boundaryIsDefined;
}
