import type { GeoLocationPoint } from '../geo-location-data/types/geoLocationDataTypes.ts';
import type { WeatherDataPoint } from './types/weatherDataCacheTypes.ts';

export function createWeatherDataPointsFromGeoLocationPoints({
  geoLocationPoints,
  currentTemperatures,
}: {
  readonly geoLocationPoints: readonly GeoLocationPoint[];
  readonly currentTemperatures: readonly number[];
}): WeatherDataPoint[] {
  const weatherDataPoints: WeatherDataPoint[] = [];

  for (let index = 0; index < geoLocationPoints.length; index += 1) {
    const geoLocationPoint = geoLocationPoints[index];

    const temperature = currentTemperatures[index];

    const weatherDataPoint = {
      id: geoLocationPoint.id,
      name: geoLocationPoint.name,
      coordinate: geoLocationPoint.coordinate,
      type: geoLocationPoint.type,
      zone: geoLocationPoint.zone,
      populationRank: geoLocationPoint.populationRank,
      weather: {
        temperature: {
          value: temperature,
          unit: 'celsius' as const,
        },
      },
    };

    weatherDataPoints.push(weatherDataPoint);
  }

  return weatherDataPoints;
}
