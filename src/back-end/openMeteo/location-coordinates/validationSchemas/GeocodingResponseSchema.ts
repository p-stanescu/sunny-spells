import { z } from 'zod';

export const GeocodingResponseSchema = z
  .object({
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
  })
  .transform(({ results }) => results[0]);

// TODO remove this as its probably not used
export type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>;
