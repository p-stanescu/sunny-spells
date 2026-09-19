import type {
  GeoLocationData,
  GeoLocationPoint,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalParks,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

export function createWeatherData({
  geoLocationData,
  temperatures,
  generatedAt,
}: {
  geoLocationData: GeoLocationData;
  temperatures: number[];
  generatedAt: string;
}): GeoLocationWeatherData {
  const { nationalParks: geoLocationNationalParks } = geoLocationData;

  const geoLocationNationalParksByKey: Record<
    string,
    GeoLocationData['nationalParks'][keyof GeoLocationData['nationalParks']]
  > = geoLocationNationalParks;

  const geoLocationPoints: GeoLocationPoint[] = [];

  for (const nationalParkKey in geoLocationNationalParksByKey) {
    const nationalPark = geoLocationNationalParksByKey[nationalParkKey];

    geoLocationPoints.push(...nationalPark.points);
  }

  const weatherDataPoints: WeatherDataPoint[] = [];

  for (let index = 0; index < geoLocationPoints.length; index++) {
    const geoLocationPoint = geoLocationPoints[index];

    const temperature = temperatures[index];

    weatherDataPoints.push({
      ...geoLocationPoint,
      weather: {
        temperature: {
          value: temperature,
          unit: 'celsius',
        },
      },
    });
  }

  const nationalParks: WeatherDataNationalParks = {};

  for (const nationalParkKey in geoLocationNationalParksByKey) {
    const nationalPark = geoLocationNationalParksByKey[nationalParkKey];

    const points = weatherDataPoints.splice(0, nationalPark.points.length);

    nationalParks[nationalParkKey] = {
      id: nationalPark.id,
      name: nationalPark.name,
      designation: nationalPark.designation,
      points,
    };
  }

  const geoLocationWeatherData = {
    generatedAt,
    nationalParks,
  };

  return geoLocationWeatherData;
}
