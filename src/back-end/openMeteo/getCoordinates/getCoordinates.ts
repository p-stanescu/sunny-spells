import { createAppContainer } from '../../../appContainer/createAppContainer.ts';
import { failure, success, type Result } from '../../../resultUtils/result.ts';
import { buildUrl } from '../../../urlBuilderUtils/urlBuilder.ts';
import { validate } from '../../../validationUtils/validate.ts';
import type {
  GetCoordinatesArgs,
  GetCoordinatesResult,
} from './types/getCoordinatesTypes.ts';
import { GeocodingResponseSchema } from './validationSchemas/validateGeocodingResponse.ts';

export async function getCoordinates({
  location,
  countryCode,
}: GetCoordinatesArgs): Promise<Result<GetCoordinatesResult, unknown>> {
  const { logger } = createAppContainer();

  try {
    const url = buildUrl('https://geocoding-api.open-meteo.com/v1/search', {
      name: location,
      countryCode,
      count: '1',
    });

    const response = await fetch(url);

    const data = await response.json();

    const result = validate(GeocodingResponseSchema, data);

    if (result.ok === false) {
      logger.error(
        'Response failed validation against GeocodingResponseSchema',
        {
          error: result.error.message,
        },
      );

      return failure(result.error);
    }

    const [firstResult] = result.value.results;

    const { latitude, longitude } = firstResult;

    logger.info('Successfully retrieved coordinates', {
      location,
      countryCode,
      latitude,
      longitude,
    });

    return success({ latitude, longitude });
  } catch (error: unknown) {
    logger.error('Unexpected error in getCoordinates', { error });
    return failure(error);
  }
}
