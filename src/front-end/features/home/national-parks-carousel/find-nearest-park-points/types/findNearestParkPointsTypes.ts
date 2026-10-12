import type { GeographicCoordinate } from '../../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  GeoLocationWeatherData,
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type NearestParkPoint = {
  park: WeatherDataNationalPark;
  point: WeatherDataPoint;
  distanceMiles: number;
};

export type FindNearestParkPointsOptions = {
  userCoordinate: GeographicCoordinate;
  weatherData: GeoLocationWeatherData;
  limit: number;
};
