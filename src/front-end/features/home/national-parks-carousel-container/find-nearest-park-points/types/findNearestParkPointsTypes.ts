import type { GeographicCoordinate } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type ExtractedParkPoint = {
  park: WeatherDataNationalPark;
  point: WeatherDataPoint;
};

export type NearestParkPoint = ExtractedParkPoint & {
  distanceMiles: number;
};

export type FindNearestParkPointsArgs = {
  userCoordinate: GeographicCoordinate;
  weatherData: GeoLocationWeatherData;
};
