import type { GeoLocationWeatherData } from '../../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';

/**
The dependencies and data required to store the weather cache as JSON in R2.

The adapter serializes objectData as JSON and stores it in R2 with JSON content-type metadata.
*/
export type PutJsonToR2Args = Readonly<{
  bucket: R2Bucket;
  key: string;
  objectData: R2ObjectData;
}>;

/**
The application-owned weather cache payload stored by the R2 adapter as its main responsibility.

The payload is expected to have been validated by the application before it
reaches this boundary. The adapter is responsible for JSON serialization and
storage.
*/
export type R2ObjectData = GeoLocationWeatherData;
