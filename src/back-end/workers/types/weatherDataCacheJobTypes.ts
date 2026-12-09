/**
 * Cloudflare Worker environment bindings for the weather data cache job.
 *
 * The properties on this type must match the binding names configured
 * in Terraform.
 *
 * `WEATHER_DATA_BUCKET` is injected by Cloudflare at runtime from the
 * matching R2 bucket binding, so the Worker can access it through `env`.
 */
export type WeatherDataCacheJobEnvironment = {
  readonly WEATHER_DATA_BUCKET: R2Bucket;
  readonly WEATHER_DATA_CACHE_OBJECT_KEY: string;
};
