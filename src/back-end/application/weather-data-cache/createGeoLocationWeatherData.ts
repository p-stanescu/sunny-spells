import type {
  GeoLocationData,
  GeoLocationPoint,
  NationalPark,
} from '../geo-location-data/types/geoLocationDataTypes.ts';

import { extractGeoLocationPointsFromGeoLocationData } from './extractGeoLocationPointsFromGeoLocationData.ts';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';

type GeoLocationDataWithNationalParks = {
  readonly nationalParks: Readonly<Record<string, NationalPark>>;
};

type WeatherDataNationalParksFromGeoLocationData<
  TGeoLocationData extends GeoLocationDataWithNationalParks,
> = {
  readonly [TNationalParkKey in keyof TGeoLocationData['nationalParks']]: WeatherDataNationalPark;
};

function createWeatherDataPoint({
  geoLocationPoint,
  temperature,
}: {
  readonly geoLocationPoint: GeoLocationPoint;
  readonly temperature: number;
}): WeatherDataPoint {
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

  return weatherDataPoint;
}

function createWeatherDataPointsFromGeoLocationPoints({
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

    const weatherDataPoint = createWeatherDataPoint({
      geoLocationPoint,
      temperature,
    });

    weatherDataPoints.push(weatherDataPoint);
  }

  return weatherDataPoints;
}

function createWeatherDataNationalPark({
  nationalPark,
  points,
}: {
  readonly nationalPark: NationalPark;
  readonly points: readonly WeatherDataPoint[];
}): WeatherDataNationalPark {
  const weatherDataNationalPark = {
    id: nationalPark.id,
    name: nationalPark.name,
    designation: nationalPark.designation,
    points,
  };

  return weatherDataNationalPark;
}

function createWeatherDataNationalParks<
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

    const weatherDataNationalPark = createWeatherDataNationalPark({
      nationalPark,
      points,
    });

    nationalParks[nationalParkKey] = weatherDataNationalPark;
  }

  return nationalParks as WeatherDataNationalParksFromGeoLocationData<TGeoLocationData>;
}

export function createGeoLocationWeatherData({
  geoLocationData,
  currentTemperatures,
  generatedAt,
}: {
  readonly geoLocationData: GeoLocationData;
  readonly currentTemperatures: readonly number[];
  readonly generatedAt: string;
}): GeoLocationWeatherData {
  const geoLocationPoints =
    extractGeoLocationPointsFromGeoLocationData(geoLocationData);

  const weatherDataPoints = createWeatherDataPointsFromGeoLocationPoints({
    geoLocationPoints,
    currentTemperatures,
  });

  const nationalParks = createWeatherDataNationalParks({
    geoLocationData,
    weatherDataPoints,
  });

  const geoLocationWeatherData = {
    generatedAt,
    nationalParks,
  };

  return geoLocationWeatherData;
}
