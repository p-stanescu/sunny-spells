import { logger } from '../../../logger-utils/createLogger.ts';
import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';

import { extractGeoLocationPoints } from '../geo-location-data/extractGeoLocationPoints.ts';
import type { NationalPark } from '../geo-location-data/types/geoLocationDataTypes.ts';

import type {
  GeoLocationWeatherData,
  WeatherDataNationalParks,
  WeatherDataPoint,
} from './types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from './validation-schemas/weatherDataCacheValidationSchemas.ts';

export function createWeatherData({
  geoLocationData,
  temperatures,
  generatedAt,
}: {
  geoLocationData: Readonly<{
    nationalParks: Record<string, NationalPark>;
  }>;
  temperatures: number[];
  generatedAt: string;
}): Result<GeoLocationWeatherData, unknown> {
  try {
    const { nationalParks: geoLocationNationalParks } = geoLocationData;

    const geoLocationNationalParkEntries = Object.entries(
      geoLocationNationalParks,
    );

    const geoLocationPoints = extractGeoLocationPoints(geoLocationData);

    const geoLocationPointCount = geoLocationPoints.length;

    const temperatureCount = temperatures.length;

    if (temperatureCount !== geoLocationPointCount) {
      const error = new Error(
        'The number of temperatures does not match the number of geographic points',
      );

      logger.error(error.message, {
        error: error.message,
        geoLocationPointCount,
        temperatureCount,
      });

      return failure(error);
    }

    const weatherDataPoints: WeatherDataPoint[] = geoLocationPoints.map(
      (geoLocationPoint, temperatureIndex) => ({
        ...geoLocationPoint,
        weather: {
          temperature: {
            value: temperatures[temperatureIndex],
            unit: 'celsius',
          },
        },
      }),
    );

    const nationalParks: WeatherDataNationalParks = {};
    let weatherDataPointStartIndex = 0;

    for (const [
      nationalParkKey,
      nationalPark,
    ] of geoLocationNationalParkEntries) {
      const weatherDataPointEndIndex =
        weatherDataPointStartIndex + nationalPark.points.length;

      const nationalParkWeatherDataPoints = weatherDataPoints.slice(
        weatherDataPointStartIndex,
        weatherDataPointEndIndex,
      );

      nationalParks[nationalParkKey] = {
        ...nationalPark,
        points: nationalParkWeatherDataPoints,
      };

      weatherDataPointStartIndex = weatherDataPointEndIndex;
    }

    const geoLocationWeatherData = {
      generatedAt,
      nationalParks,
    };

    const validationResult = validate(
      GeoLocationWeatherDataSchema,
      geoLocationWeatherData,
    );

    if (validationResult.ok === false) {
      logger.error('Weather data creation failed validation', {
        error: validationResult.error.message,
      });

      return failure(validationResult.error);
    }

    return success(validationResult.value);
  } catch (error: unknown) {
    logger.error('Unexpected error while creating weather data', { error });

    return failure(error);
  }
}
