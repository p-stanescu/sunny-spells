/**
 * Cloudflare Worker variables and secrets used by the API server.
 */
export type ApiServerEnvironment = {
  readonly CLOUDFLARE_ACCOUNT_ID: string;
  readonly R2_ACCESS_KEY_ID: string;
  readonly R2_SECRET_ACCESS_KEY: string;
  readonly WEATHER_DATA_BUCKET_NAME: string;
};
