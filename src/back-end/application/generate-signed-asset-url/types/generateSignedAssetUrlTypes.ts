export type GenerateSignedAssetUrlArgs = Readonly<{
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucketName: string;
  objectKey: string;
  expiresInSeconds: number;
}>;

export type GenerateSignedAssetUrlResult = Readonly<{
  url: string;
  expiresAt: string;
}>;

export type GetExpiryDateArgs = Readonly<{
  issuedAt: Date;
  expiresInSeconds: number;
}>;
