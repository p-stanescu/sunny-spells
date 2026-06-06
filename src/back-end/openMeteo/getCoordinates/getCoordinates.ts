import { createAppContainer } from '../../../appContainer/createAppContainer.ts';
import { failure, success, type Result } from '../../../resultUtils/result.ts';
import { buildUrl } from '../../../urlBuilderUtils/urlBuilder.ts';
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
    const getCoordinatesUrl = buildUrl(
      'https://geocoding-api.open-meteo.com/v1/search',
      {
        name: location,
        countryCode,
        count: '1',
      },
    );

    const response = await fetch(getCoordinatesUrl);

    const data = await response.json();

    const result = GeocodingResponseSchema.safeParse(data);

    if (!result.success) {
      return failure(result.error);
    }

    const [firstResult] = result.data.results;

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
