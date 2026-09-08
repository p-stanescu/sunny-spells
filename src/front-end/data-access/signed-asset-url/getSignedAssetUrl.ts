import axios from 'axios';

import { failure, success, type Result } from '../../../result-utils/result.ts';
import { validate } from '../../../validation-utils/validate.ts';
import { signedAssetUrlResponseSchema } from './validation-schemas/signedAssetUrlValidationSchemas.ts';

/**
 * Retrieves the URL to fetch the weather-data cache from.
 *
 * Locally, the Vite dev server proxy rewrites this request to the local dev
 * server's own weather-cache route. In production it resolves to a
 * temporary signed R2 URL.
 *
 * @returns A result containing the URL to fetch the weather-data cache from.
 */
export async function getSignedAssetUrl(): Promise<Result<string, unknown>> {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!apiBaseUrl?.trim()) {
    return failure(new Error('VITE_API_BASE_URL must be configured'));
  }

  try {
    const response = await axios.get<unknown>(
      `${apiBaseUrl}/signed-asset-url`,
      { params: { asset: 'weather-data-cache' } },
    );

    const validationResult = validate(
      signedAssetUrlResponseSchema,
      response.data,
    );

    if (validationResult.ok === false) {
      return failure(new Error('Signed asset URL response was invalid'));
    }

    return success(validationResult.value.url);
  } catch (error: unknown) {
    return failure(error);
  }
}
