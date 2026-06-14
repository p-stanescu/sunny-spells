import type {
  AreaDesignation,
  GeographicCoordinate,
  GeoLocationPointType,
  GeoLocationZone,
  NationalParkId,
  NationalParkKey,
} from '../../geo-location-data/types/geoLocationDataTypes.ts';

/**
 * Temperature in degrees Celsius.
 *
 * This represents the measured or forecast air temperature for a
 * geographic point at 2 metres above ground.
 */
type Temperature = {
  readonly value: number;
  readonly unit: 'celsius';
};

/**
 * The weather conditions associated with a geographic point.
 *
 * WeatherData describes atmospheric conditions for the real-world
 * feature represented by a WeatherDataCachePoint. (At present this is
 * limited to air temperature, but will contain other measurements in the future)
 */
export type WeatherConditions = {
  readonly temperature: Temperature;
};

/**
 * A named geographic point with associated weather data.
 *
 * A WeatherDataCachePoint is derived from a GeoLocationPoint. It keeps
 * the point’s real-world identity, coordinate, feature type and
 * directional zone, then adds the weather conditions for that point.
 */
export type WeatherDataPoint = {
  readonly id: string;
  readonly name: string;
  readonly coordinate: GeographicCoordinate;
  readonly type: GeoLocationPointType;
  readonly zone: GeoLocationZone;
  readonly populationRank?: number;
  readonly weather: WeatherConditions;
};

/**
 * A National Park with weather data for its representative points.
 *
 * A WeatherDataCacheNationalPark is derived from a National Park in
 * the authored geographic data. It represents the same real-world
 * designated area, but its points include generated weather data.
 */
export type WeatherDataNationalPark = {
  readonly id: NationalParkId;
  readonly name: string;
  readonly designation: AreaDesignation;
  readonly points: readonly WeatherDataPoint[];
};

/**
 * A collection of National Park weather data.
 *
 * WeatherDataCacheNationalParks groups generated weather data by the
 * same named National Park references used by the authored geographic
 * data.
 */
export type WeatherDataNationalParks = Readonly<
  Record<NationalParkKey, WeatherDataNationalPark>
>;

/**
 * Root collection of weather data for geographic locations.
 *
 * GeoLocationWeatherData is derived from the authored geographic
 * location data. It preserves the real-world geographic structure of
 * National Parks and their representative points, then associates each
 * point with weather conditions.
 */
export type GeoLocationWeatherData = {
  readonly generatedAt: string;
  readonly nationalParks: WeatherDataNationalParks;
};
