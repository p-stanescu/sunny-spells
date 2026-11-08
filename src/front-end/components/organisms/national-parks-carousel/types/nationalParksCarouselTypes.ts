import type { GeographicCoordinate } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type NationalParksCarouselProps = {
  className: string;
  userCoordinate: GeographicCoordinate;
  weatherData: GeoLocationWeatherData;
};
