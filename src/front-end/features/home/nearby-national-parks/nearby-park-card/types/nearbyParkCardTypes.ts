import type {
  WeatherDataNationalPark,
  WeatherDataPoint,
} from '../../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type NearbyParkCardProps = {
  park: Pick<WeatherDataNationalPark, 'id' | 'name'>;
  point: Pick<WeatherDataPoint, 'name' | 'weather'>;
  distanceMiles: number;
  slideLabel: string;
};
