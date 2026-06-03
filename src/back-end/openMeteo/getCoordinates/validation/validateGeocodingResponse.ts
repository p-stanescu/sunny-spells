import { z } from 'zod';

import { formatZodError } from '../../../../formattingUtils/formatZodError.ts';
import {
  type Result,
  failure,
  success,
} from '../../../../resultUtils/result.ts';

const GeocodingResponseSchema = z.object({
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

type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>;

export const validateGeocodingResponse = (
  data: unknown,
): Result<GeocodingResponse, Error> => {
  const parsed = GeocodingResponseSchema.safeParse(data);

  if (parsed.success === false) {
    const zodErrorMessage = formatZodError(parsed.error);

    const validationError = new Error(zodErrorMessage);

    return failure(validationError);
  }

  return success(parsed.data);
};
