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

export type GenerateR2SignedUrlEnvironment = Readonly<{
  CLOUDFLARE_ACCOUNT_ID: string;
  /**
   * R2 S3 Access Key ID identifying the read-only credential used by the API
   * Worker to sign temporary GET URLs for geo-location-weather-data.json.
   * Scope the credential to Object Read for WEATHER_DATA_BUCKET_NAME. Supply
   * this as a Worker secret with the matching R2_SECRET_ACCESS_KEY.
   * If R2 rejects a signed URL, check that the pair is active and belongs to
   * the configured account and bucket. This is not CLOUDFLARE_API_TOKEN.
   */
  R2_ACCESS_KEY_ID: string;
  /**
   * R2 S3 Secret Access Key paired with R2_ACCESS_KEY_ID. Used locally by the
   * API Worker for AWS Signature V4 signing; R2 verifies it when the browser
   * downloads the object. Successful URL generation does not verify the key.
   * For signature errors or access-denied downloads, check the matching key
   * pair, revocation, bucket permissions, URL expiry, and account/bucket values.
   * Supply as a Worker secret. Never log it or expose it in VITE_* settings.
   * The scheduled cache Worker writes through its R2 binding and needs neither
   * of these S3 credentials.
   */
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
