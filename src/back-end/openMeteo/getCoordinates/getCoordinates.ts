import ky from 'ky';
import { validate } from '../../../validationUtils/validate.ts';
import type {
  GetCoordinatesArgs,
  GetCoordinatesResult,
} from './types/getCoordinatesTypes.ts';
import { GeocodingResponseSchema } from './validationSchemas/validateGeocodingResponse.ts';

export async function getCoordinates({
  location,
  countryCode,
}: GetCoordinatesArgs): Promise<GetCoordinatesResult> {
  try {
    const geocodingData = await ky
      .get('https://geocoding-api.open-meteo.com/v1/search', {
        searchParams: {
          name: location,
          countryCode,
          count: '1',
        },
      })
      .json();

    const result = validate(GeocodingResponseSchema, geocodingData);

    if (result.ok === false) {
      throw result.error;
    }

    const [{ latitude, longitude }] = result.value.results;

    return { latitude, longitude };
  } catch (error) {
    throw error;
  }
}
