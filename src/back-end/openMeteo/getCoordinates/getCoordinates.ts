import { buildUrl } from '../../../urlBuilderUtils/urlBuilder.ts';
import { validate } from '../../../validationUtils/validate.ts';
import type { GetCoordinatesArgs } from './types/getCoordinatesTypes.ts';
import { GeocodingResponseSchema } from './validationSchemas/validateGeocodingResponse.ts';

export async function getCoordinates({
  location,
  countryCode,
}: GetCoordinatesArgs) {
  const geocodingUrl = buildUrl(
    'https://geocoding-api.open-meteo.com/v1/search',
    {
      name: location,
      countryCode,
      count: '1',
    },
  );

  const json = await fetch(geocodingUrl).then((res) => res.json());

  const result = validate(GeocodingResponseSchema, json);

  if (!result.ok) {
    throw result.error;
  }

  const [{ latitude, longitude }] = result.value.results;

  return { latitude, longitude };
}
