import { z } from 'zod';

export const SignedAssetUrlSchema = z
  .object({
    asset: z.literal('weather-data-cache'),
  })
  .strict();

export type SignedAssetUrl = z.infer<typeof SignedAssetUrlSchema>;
