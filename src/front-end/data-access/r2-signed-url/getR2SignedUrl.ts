import axios from 'axios';

import { r2SignedUrlResponseSchema } from './validation-schemas/r2SignedUrlValidationSchemas.ts';

/**
 * Retrieves the URL to fetch the weather-data cache from.
 *
 * Locally, the Vite dev server proxy rewrites this request to the local dev
 * server's own weather-cache route. In production it resolves to a
 * temporary R2 signed URL.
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

  const { url } = r2SignedUrlResponseSchema.parse(response.data);

  return url;
}
