import type { GeoLocationWeatherData } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import type { NationalParkBoundaryFeatureCollection } from '../types/mapGeoJsonTypes.ts';
import { hasBoundary } from './hasBoundary.ts';

export function createNationalParkBoundaryFeatureCollection(
  weatherData: GeoLocationWeatherData,
): NationalParkBoundaryFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: Object.values(weatherData.nationalParks)
      .filter((park) => park.id === 'north-york-moors')
      .filter(hasBoundary)
      .map((park) => ({
        type: 'Feature',
        properties: {
          id: park.id,
          name: park.name,
        },
        geometry: park.boundary,
      })),
  };
}
