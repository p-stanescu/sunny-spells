import type { NationalPark } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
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

export const mapWeatherData = GeoLocationWeatherDataSchema.parse({
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: weatherNationalParks,
});

/**
 * Adds deterministic weather readings to every authored point in one park.
 *
 * @param park - The authored national park and its geographic points.
 * @param parkIndex - The park position used to create distinct readings.
 * @returns The supplied park with deterministic temperature data.
 */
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
