import type { GeoLocationWeatherData } from '../../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type R2ObjectLocation = Readonly<{
  bucket: R2Bucket;
  key: string;
}>;

export type R2ObjectData = GeoLocationWeatherData;

export type GenerateR2SignedUrlEnvironment = Readonly<{
  CLOUDFLARE_ACCOUNT_ID: string;
  R2_ACCESS_KEY_ID: string;
  R2_SECRET_ACCESS_KEY: string;
  WEATHER_DATA_BUCKET_NAME: string;
  WEATHER_DATA_CACHE_OBJECT_KEY: string;
}>;

export type FormatToAwsDateArgs = Readonly<{
  issuedAt: Date;
}>;

export type CreateExpiryDateArgs = Readonly<{
  issuedAt: Date;
  expiresInSeconds: number;
}>;
