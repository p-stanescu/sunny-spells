import { z } from 'zod';

export const R2SignedUrlReqSchema = z
  .object({
    asset: z.literal('weather-data-cache'),
  })
  .strict();

export type R2SignedUrlReq = z.infer<typeof R2SignedUrlReqSchema>;
