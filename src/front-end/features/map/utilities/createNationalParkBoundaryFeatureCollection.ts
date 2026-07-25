import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type {
  NationalParkBoundaryFeature,
  NationalParkBoundaryFeatureCollection,
  NationalParkWithBoundary,
} from '../types/mapGeoJsonTypes.ts';
import { hasBoundary } from './hasBoundary.ts';

export function createNationalParkBoundaryFeatureCollection(
  weatherData: GeoLocationWeatherData,
): NationalParkBoundaryFeatureCollection {
  const { nationalParks } = weatherData;

  const nationalParkList = Object.values(nationalParks);

  const isNorthYorkMoors = (
    park: GeoLocationWeatherData['nationalParks'][string],
  ): boolean => {
    const isExpectedNationalPark = park.id === 'north-york-moors';

    return isExpectedNationalPark;
  };

  const northYorkMoorsParks = nationalParkList.filter(isNorthYorkMoors);

  const parksWithBoundaries = northYorkMoorsParks.filter(hasBoundary);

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
