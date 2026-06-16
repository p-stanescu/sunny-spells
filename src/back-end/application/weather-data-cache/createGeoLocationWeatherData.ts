import type { GeoLocationData } from '../geo-location-data/types/geoLocationDataTypes.ts';
import { extractGeoLocationPoints } from './extractGeoLocationPoints.ts';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

export function createGeoLocationWeatherData({
  geoLocationData,
  currentTemperatures,
  generatedAt,
}: {
  readonly geoLocationData: GeoLocationData;
  readonly currentTemperatures: readonly number[];
  readonly generatedAt: string;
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

  const nationalParks: Record<string, WeatherDataNationalPark> = {};

  const { nationalParks: geoLocationNationalParks } = geoLocationData;

  const geoLocationNationalParksByKey: Readonly<
    Record<
      string,
      GeoLocationData['nationalParks'][keyof GeoLocationData['nationalParks']]
    >
  > = geoLocationNationalParks;

  let pointStartIndex = 0;

  for (const nationalParkKey in geoLocationNationalParksByKey) {
    const nationalPark = geoLocationNationalParksByKey[nationalParkKey];

    const pointEndIndex = pointStartIndex + nationalPark.points.length;

    const points = weatherDataPoints.slice(pointStartIndex, pointEndIndex);

    pointStartIndex = pointEndIndex;

    const weatherDataNationalPark: WeatherDataNationalPark = {
      id: nationalPark.id,
      name: nationalPark.name,
      designation: nationalPark.designation,
      points,
    };

    nationalParks[nationalParkKey] = weatherDataNationalPark;
  }

  const geoLocationWeatherData = {
    generatedAt,
    nationalParks,
  };

  return geoLocationWeatherData;
}
