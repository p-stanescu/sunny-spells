import type { GeoLocationWeatherData } from '../../../../application/weather-data-cache/types/weatherDataCacheTypes.ts';

export type R2ObjectLocation = Readonly<{
  bucket: R2Bucket;
  key: string;
}>;

export type R2ObjectData = GeoLocationWeatherData;

export type GenerateR2SignedUrlEnvironment = Readonly<{
  CLOUDFLARE_ACCOUNT_ID: string;
  /** Read-only R2 S3 credential; store as a Worker secret. */
  R2_ACCESS_KEY_ID: string;
  /** Paired R2 S3 secret; never expose to the frontend. */
  R2_SECRET_ACCESS_KEY: string;
  WEATHER_DATA_BUCKET_NAME: string;
}>;

export type GenerateR2SignedUrlResult = Readonly<{
  url: string;
  expiresAt: string;
}>;

export type FormatToAwsDateArgs = Readonly<{
  issuedAt: Date;
}>;

export type CreateExpiryDateArgs = Readonly<{
  issuedAt: Date;
  expiresInSeconds: number;
}>;
