import type {
  GeoLocationDataWithNationalParks,
  WeatherDataNationalParksFromGeoLocationData,
} from './types/createWeatherDataCacheTypes.ts';
import type {
  WeatherDataNationalPark,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

export function createWeatherDataNationalParks<
  TGeoLocationData extends GeoLocationDataWithNationalParks,
>({
  geoLocationData,
  weatherDataPoints,
}: {
  readonly geoLocationData: TGeoLocationData;
  readonly weatherDataPoints: readonly WeatherDataPoint[];
}): WeatherDataNationalParksFromGeoLocationData<TGeoLocationData> {
  const nationalParks: Record<string, WeatherDataNationalPark> = {};

  const { nationalParks: geoLocationNationalParks } = geoLocationData;

  let pointStartIndex = 0;

  for (const nationalParkKey in geoLocationNationalParks) {
    const nationalPark = geoLocationNationalParks[nationalParkKey];

    const pointEndIndex = pointStartIndex + nationalPark.points.length;

    const points = weatherDataPoints.slice(pointStartIndex, pointEndIndex);

    pointStartIndex = pointEndIndex;

    const weatherDataNationalPark = {
      id: nationalPark.id,
      name: nationalPark.name,
      designation: nationalPark.designation,
      points,
    };

    nationalParks[nationalParkKey] = weatherDataNationalPark;
  }

  return nationalParks as WeatherDataNationalParksFromGeoLocationData<TGeoLocationData>;
}
