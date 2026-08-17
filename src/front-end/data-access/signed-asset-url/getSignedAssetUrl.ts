import axios from 'axios';

import { validate } from '../../../validation-utils/validate.ts';
import { signedAssetUrlResponseSchema } from './validation-schemas/signedAssetUrlValidationSchemas.ts';

/**
 * Retrieves the URL to fetch the weather-data cache from.
 *
 * Locally, the Vite dev server proxy rewrites this request to the local dev
 * server's own weather-cache route. In production it resolves to a
 * temporary signed R2 URL.
 *
 * @returns The URL to fetch the weather-data cache from.
 * @throws An `Error` when the request fails or the response is invalid.
 */
export async function getSignedAssetUrl(): Promise<string> {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  const response = await axios.get<unknown>(
    `${apiBaseUrl}/signed-asset-url`,
    { params: { asset: 'weather-data-cache' } },
  );

  const validationResult = validate(
    signedAssetUrlResponseSchema,
    response.data,
  );

  if (validationResult.ok === false) {
    throw new Error('Signed asset URL response was invalid');
  }

  return validationResult.value.url;
}
