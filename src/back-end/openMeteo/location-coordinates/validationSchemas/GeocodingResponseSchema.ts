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
  .transform(({ results }) => {
    const firstResult = results[0];

    return {
      lat: firstResult.latitude,
      lon: firstResult.longitude,
    };
  });

export type GetCoordinatesResult = z.infer<typeof GeocodingResponseSchema>;
