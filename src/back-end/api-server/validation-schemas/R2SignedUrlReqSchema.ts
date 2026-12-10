import { z } from 'zod';

export const R2SignedUrlReqSchema = z
  .object({
    asset: z.literal('weather-data-cache'),
  })
  .strict();
