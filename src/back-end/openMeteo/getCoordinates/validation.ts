import { z } from 'zod';

import { type Result, failure, success } from '../../../resultUtils/result.ts';

const GeocodingResponseSchema = z.object({
  results: z
    .array(
      z
        .object({
          latitude: z.number(),
          longitude: z.number(),
        })
        .passthrough(),
    )
    .min(1),
});

type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>;

export const validateGeocodingResponse = (
  data: unknown,
): Result<GeocodingResponse, Error> => {
  const parsed = GeocodingResponseSchema.safeParse(data);

  if (parsed.success === false) {
    const validationError = new Error(parsed.error.message);
    return failure(validationError);
  }

  return success(parsed.data);
};
