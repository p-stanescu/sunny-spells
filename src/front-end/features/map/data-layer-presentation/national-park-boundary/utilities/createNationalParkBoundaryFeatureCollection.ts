import type { GeoLocationWeatherData } from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type {
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
  NationalParkWithBoundary,
} from '../types/nationalParkBoundaryGeoJsonTypes.ts';
import { hasBoundary } from './hasBoundary.ts';

/**
 * Converts the North York Moors entry in weather data into the boundary
 * GeoJSON consumed by the map.
 *
 * @param weatherData - The cached national-park weather and geographic data.
 * @returns A `NationalParkBoundaryFeatureCollection` containing the North York
 * Moors boundary when it is available.
 */
export function createNationalParkBoundaryFeatureCollection(
  weatherData: GeoLocationWeatherData,
): NationalParkBoundaryFeatureCollection {
  const { nationalParks } = weatherData;

  const nationalParkList = Object.values(nationalParks);

  /**
   * Identifies the only national park whose boundary is currently displayed.
   *
   * @param park - A national park from `GeoLocationWeatherData`.
   * @returns A `boolean` indicating whether the park is the North York Moors.
   */
  const isNorthYorkMoors = (
    park: GeoLocationWeatherData['nationalParks'][string],
  ): boolean => {
    const isExpectedNationalPark = park.id === 'north-york-moors';

    return isExpectedNationalPark;
  };

  const northYorkMoorsParks = nationalParkList.filter(isNorthYorkMoors);

  const parksWithBoundaries = northYorkMoorsParks.filter(hasBoundary);

  /**
   * Projects one park with a boundary into a GeoJSON polygon feature.
   *
   * @param park - A `NationalParkWithBoundary` selected for display.
   * @returns A `NationalParkBoundaryFeature` containing identity and geometry.
   */
  const createBoundaryFeature = (
    park: NationalParkWithBoundary,
  ): NationalParkBoundaryFeature => {
    const { boundary, id, name } = park;

    const properties = {
      id,
      name,
    };

    const boundaryFeature: NationalParkBoundaryFeature = {
      type: 'Feature',
      properties,
      geometry: boundary,
    };

    return boundaryFeature;
  };

  const boundaryFeatures = parksWithBoundaries.map(createBoundaryFeature);

  const boundaryFeatureCollection: NationalParkBoundaryFeatureCollection = {
    type: 'FeatureCollection',
    features: boundaryFeatures,
  };

  return boundaryFeatureCollection;
}
