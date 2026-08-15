import type { z } from 'zod';

import type {
  GeoLocationWeatherDataSchema,
  TemperatureSchema,
  WeatherConditionsSchema,
  WeatherDataNationalParksSchema,
  WeatherDataNationalParkSchema,
  WeatherDataPointSchema,
} from '../validation-schemas/weatherDataCacheValidationSchemas.ts';

/**
 * Temperature in degrees Celsius.
 *
 * This represents the measured or forecast air temperature for a
 * geographic point at 2 metres above ground.
 */
export type Temperature = z.infer<typeof TemperatureSchema>;

/**
 * The weather conditions associated with a geographic point.
 *
 * WeatherConditions describes atmospheric conditions for the real-world
 * feature represented by a WeatherDataPoint. At present this is limited
 * to air temperature, but it may contain other measurements in the future.
 */
export type WeatherConditions = z.infer<typeof WeatherConditionsSchema>;

/**
 * A named geographic point with associated weather data.
 *
 * A WeatherDataPoint is derived from a GeoLocationPoint. It keeps
 * the point’s real-world identity, coordinate, feature type and
 * directional zone, then adds the weather conditions for that point.
 */
export type WeatherDataPoint = z.infer<typeof WeatherDataPointSchema>;

/**
 * A National Park with weather data for its representative points.
 *
 * A WeatherDataNationalPark is derived from a National Park in
 * the authored geographic data. It represents the same real-world
 * designated area, but also includes weather conditions.
 */
export type WeatherDataNationalPark = z.infer<
  typeof WeatherDataNationalParkSchema
>;

/**
 * A collection of National Park weather data.
 *
 * WeatherDataNationalParks groups weather data by the same named
 * National Park references used by the authored geographic data.
 */
export type WeatherDataNationalParks = z.infer<
  typeof WeatherDataNationalParksSchema
>;
/**
 * TODO: tighten this to Record<NationalParkKey, WeatherDataNationalPark>
 * once the weather-data transformation preserves the authored park keys, if possible
 */

/**
 * Root collection of weather data for geographic locations.
 *
 * GeoLocationWeatherData is derived from the authored geographic
 * location data. It preserves the real-world geographic structure of
 * National Parks and their representative points, then associates each
 * point with weather conditions.
 */
export type GeoLocationWeatherData = z.infer<
  typeof GeoLocationWeatherDataSchema
>;
