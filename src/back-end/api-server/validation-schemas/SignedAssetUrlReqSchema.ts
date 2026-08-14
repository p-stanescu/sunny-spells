import { z } from 'zod';

export const SignedAssetUrlReqSchema = z
  .object({
    asset: z.literal('weather-data-cache'),
  })
  .strict();

export type SignedAssetUrlReq = z.infer<typeof SignedAssetUrlReqSchema>;
