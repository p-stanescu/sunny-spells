import ky from 'ky';

import { failure, success, type Result } from '../../../resultUtils/result.ts';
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
    const geocodingData = await ky
      .get('https://geocoding-api.open-meteo.com/v1/search', {
        searchParams: {
          name: location,
          countryCode,
          count: '1',
        },
      })
      .json(GeocodingResponseSchema);

    const [{ latitude, longitude }] = geocodingData.results;

    return success({ latitude, longitude });
  } catch (error: unknown) {
    return failure(error);
  }
}
