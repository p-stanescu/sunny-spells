import type { NationalPark } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';

const STARTING_TEMPERATURE = 10;

const nationalParkEntries = Object.entries(nationalParks);

const weatherNationalParkEntries = nationalParkEntries.map(
  ([parkKey, park], parkIndex): [string, WeatherDataNationalPark] => {
    const weatherNationalPark = addWeatherToNationalPark(park, parkIndex);

    const weatherNationalParkEntry: [string, WeatherDataNationalPark] = [
      parkKey,
      weatherNationalPark,
    ];

    return weatherNationalParkEntry;
  },
);

const weatherNationalParks = Object.fromEntries(weatherNationalParkEntries);

export const mapWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: weatherNationalParks,
} satisfies GeoLocationWeatherData;

export const mapWeatherCacheResponse = {
  cacheHit: true,
  data: mapWeatherData,
};

function addWeatherToNationalPark(
  park: NationalPark,
  parkIndex: number,
): WeatherDataNationalPark {
  const weatherPoints = park.points.map(
    (point, pointIndex): WeatherDataPoint => {
      const temperatureValue =
        STARTING_TEMPERATURE + parkIndex + pointIndex / 10;

      const weatherPoint: WeatherDataPoint = {
        ...point,
        weather: {
          temperature: {
            value: temperatureValue,
            unit: 'celsius',
          },
        },
      };

      return weatherPoint;
    },
  );

  const weatherNationalPark: WeatherDataNationalPark = {
    ...park,
    points: weatherPoints,
  };

  return weatherNationalPark;
}
