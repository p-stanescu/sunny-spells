import type { GeoLocationData } from '../geo-location-data/types/geoLocationDataTypes.ts';

import type { GeoLocationWeatherData } from './types/weatherDataCacheTypes.ts';

export function createGeoLocationWeatherData({
  geoLocationData,
  currentTemperatures,
  generatedAt,
}: {
  readonly geoLocationData: GeoLocationData;
  readonly currentTemperatures: readonly number[];
  readonly generatedAt: string;
}): GeoLocationWeatherData {
  const nationalParkEntries = Object.entries(geoLocationData.nationalParks);

  const geoLocationPoints = nationalParkEntries.flatMap((nationalParkEntry) => {
    const nationalPark = nationalParkEntry[1];

    const points = nationalPark.points;

    return points;
  });

  const weatherDataPoints = geoLocationPoints.map((point, index) => {
    const temperature = currentTemperatures[index];

    const weatherDataPoint = {
      id: point.id,
      name: point.name,
      coordinate: point.coordinate,
      type: point.type,
      zone: point.zone,
      populationRank: point.populationRank,
      weather: {
        temperature: {
          value: temperature,
          unit: 'celsius' as const,
        },
      },
    };

    return weatherDataPoint;
  });

  let pointStartIndex = 0;

  const weatherDataNationalParkEntries = nationalParkEntries.map(
    ([nationalParkKey, nationalPark]) => {
      const pointEndIndex = pointStartIndex + nationalPark.points.length;

      const points = weatherDataPoints.slice(pointStartIndex, pointEndIndex);

      pointStartIndex = pointEndIndex;

      const weatherDataNationalPark = {
        id: nationalPark.id,
        name: nationalPark.name,
        designation: nationalPark.designation,
        points,
      };

      const weatherDataNationalParkEntry = [
        nationalParkKey,
        weatherDataNationalPark,
      ];

      return weatherDataNationalParkEntry;
    },
  );

  const nationalParks = Object.fromEntries(weatherDataNationalParkEntries);

  return {
    generatedAt,
    nationalParks,
  };
}
