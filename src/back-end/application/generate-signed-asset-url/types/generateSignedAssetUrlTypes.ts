export type GenerateSignedAssetUrlEnvironment = Readonly<{
  CLOUDFLARE_ACCOUNT_ID: string;
  R2_ACCESS_KEY_ID: string;
  R2_SECRET_ACCESS_KEY: string;
  WEATHER_DATA_BUCKET_NAME: string;
}>;

export type GenerateSignedAssetUrlResult = Readonly<{
  url: string;
  expiresAt: string;
}>;

export type FormatToAwsDateArgs = Readonly<{
  issuedAt: Date;
}>;

export type GetExpiryDateArgs = Readonly<{
  issuedAt: Date;
  expiresInSeconds: number;
}>;
