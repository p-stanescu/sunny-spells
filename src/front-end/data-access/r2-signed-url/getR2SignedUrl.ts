import axios from 'axios';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import { r2SignedUrlResponseSchema } from './validation-schemas/r2SignedUrlValidationSchemas.ts';

/**
 * Retrieves the URL to fetch the weather-data cache from.
 *
 * Locally, the Vite dev server proxy rewrites this request to the local dev
 * server's own weather-cache route. In production it resolves to a
 * temporary R2 signed URL.
 *
 * @returns A result containing the URL to fetch the weather-data cache from.
 */
export async function getR2SignedUrl(): Promise<Result<string, unknown>> {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!apiBaseUrl?.trim()) {
    return failure(new Error('VITE_API_BASE_URL must be configured'));
  }

  try {
    const response = await axios.get<unknown>(`${apiBaseUrl}/r2-signed-url`, {
      params: { asset: 'weather-data-cache' },
    });

    const validationResult = validate(r2SignedUrlResponseSchema, response.data);

    if (validationResult.ok === false) {
      return failure(new Error('R2 signed URL response was invalid'));
    }

    return success(validationResult.value.url);
  } catch (error: unknown) {
    return failure(error);
  }
}
