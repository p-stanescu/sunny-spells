import type { GeoLocationWeatherData } from '../../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type R2ObjectData = GeoLocationWeatherData;

export type PutJsonToR2Args = Readonly<{
  bucket: R2Bucket;
  key: string;
  objectData: R2ObjectData;
}>;
