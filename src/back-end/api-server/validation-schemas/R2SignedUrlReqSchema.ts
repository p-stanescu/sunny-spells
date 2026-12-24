import { z } from 'zod';

export const R2SignedUrlReqSchema = z.strictObject({
  asset: z
    .tuple([z.literal('weather-data-cache')])
    .transform(([asset]) => asset),
});
