import { logger } from '../../../loggerUtils/createLogger.ts';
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
  try {
    const url = buildUrl('https://geocoding-api.open-meteo.com/v1/search', {
      name: location,
      countryCode,
      count: '1',
    });

    const response = await fetch(url);

    const data = await response.json();

    const geoCodingResult = validate(GeocodingResponseSchema, data);

    if (geoCodingResult.ok === false) {
      logger.error(
        'Response failed validation against GeocodingResponseSchema',
        {
          error: geoCodingResult.error.message,
        },
      );

      return failure(geoCodingResult.error);
    }

    const { latitude, longitude } = geoCodingResult.value;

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

const result = await getCoordinates({ location: 'London', countryCode: 'GB' });

if (result.ok) {
  console.log(result.value);
} else {
  console.error(result.error);
}
