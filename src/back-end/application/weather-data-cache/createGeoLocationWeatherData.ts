import type {
  GeoLocationData,
  GeoLocationPoint,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalParks,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

export function createGeoLocationWeatherData({
  geoLocationData,
  geoLocationPoints,
  currentTemperatures,
  generatedAt,
}: {
  geoLocationData: GeoLocationData;
  geoLocationPoints: GeoLocationPoint[];
  currentTemperatures: number[];
  generatedAt: string;
}): GeoLocationWeatherData {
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

    const numberOfPointsInNationalPark = nationalPark.points.length;

    const points = weatherDataPoints.splice(0, numberOfPointsInNationalPark);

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
