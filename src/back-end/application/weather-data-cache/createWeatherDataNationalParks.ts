import type {
  GeoLocationData,
  NationalParkKey,
} from '../geo-location-data/types/geoLocationDataTypes.ts';
import type {
  WeatherDataNationalPark,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

export function createWeatherDataNationalParks({
  geoLocationData,
  weatherDataPoints,
}: {
  readonly geoLocationData: GeoLocationData;
  readonly weatherDataPoints: readonly WeatherDataPoint[];
}): Readonly<Record<string, WeatherDataNationalPark>> {
  const nationalParks: Record<string, WeatherDataNationalPark> = {};

  const { nationalParks: geoLocationNationalParks } = geoLocationData;

  let pointStartIndex = 0;

  for (const nationalParkKey in geoLocationNationalParks) {
    const nationalPark =
      geoLocationNationalParks[nationalParkKey as NationalParkKey];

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

  return nationalParks;
}
