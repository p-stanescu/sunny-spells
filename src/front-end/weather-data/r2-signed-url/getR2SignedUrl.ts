import axios from 'axios';

import { R2SignedUrlResponseSchema } from '../../../back-end/adapters/object-storage/r2/validation-schemas/R2SignedUrlResponseSchema.ts';
import { validate } from '../../../shared-utils/validation/validate.ts';

/**
 * Retrieves the URL to fetch the weather-data cache from.
 *
 * Locally, the API returns the weather-cache route, which Vite proxies to
 * the local server without changing its path. In production, the API
 * returns a temporary R2 signed URL.
 *
 * @returns The URL to fetch the weather-data cache from.
 */
export async function getR2SignedUrl(): Promise<string> {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error('VITE_API_BASE_URL must be configured');
  }

  const response = await axios.get<unknown>(`${apiBaseUrl}/r2-signed-url`, {
    params: { asset: 'weather-data-cache' },
  });

  const validationResult = validate(R2SignedUrlResponseSchema, response.data);

  if (validationResult.ok === false) {
    throw validationResult.error;
  }

  return validationResult.value.url;
}
