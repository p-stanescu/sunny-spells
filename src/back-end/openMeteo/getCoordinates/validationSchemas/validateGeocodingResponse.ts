import { z } from 'zod';

export const GeocodingResponseSchema = z.object({
  results: z
    .array(
      z.object({
        name: z.string(),
        latitude: z.number(),
        longitude: z.number(),
        country: z.string(),
        country_code: z.string(),
      }),
    )
    .min(1),
});

export type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>;
