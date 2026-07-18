import type { GeoLocationData } from '../geo-location-data/types/geoLocationDataTypes.ts';
import { extractGeoLocationPoints } from './extractGeoLocationPoints.ts';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalParks,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

export function createGeoLocationWeatherData({
  geoLocationData,
  currentTemperatures,
  generatedAt,
}: {
  geoLocationData: GeoLocationData;
  currentTemperatures: number[];
  generatedAt: string;
}): GeoLocationWeatherData {
  const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

  const weatherDataPoints: WeatherDataPoint[] = [];

  for (let index = 0; index < geoLocationPoints.length; index++) {
    const geoLocationPoint = geoLocationPoints[index];

    const temperature = currentTemperatures[index];

    const weatherDataPoint: WeatherDataPoint = {
      ...geoLocationPoint,
      weather: {
        temperature: {
          value: temperature,
          unit: 'celsius',
        },
      },
    };

    weatherDataPoints.push(weatherDataPoint);
  }

  const nationalParks: WeatherDataNationalParks = {};

  const { nationalParks: geoLocationNationalParks } = geoLocationData;

  const geoLocationNationalParksByKey: Record<
    string,
    GeoLocationData['nationalParks'][keyof GeoLocationData['nationalParks']]
  > = geoLocationNationalParks;

  for (const nationalParkKey in geoLocationNationalParksByKey) {
    const nationalPark = geoLocationNationalParksByKey[nationalParkKey];

    const points = weatherDataPoints.splice(0, nationalPark.points.length);

    nationalParks[nationalParkKey] = {
      id: nationalPark.id,
      name: nationalPark.name,
      designation: nationalPark.designation,
      ...(nationalPark.boundary ? { boundary: nationalPark.boundary } : {}),
      points,
    };
  }

  const geoLocationWeatherData = {
    generatedAt,
    nationalParks,
  };

  return geoLocationWeatherData;
}
