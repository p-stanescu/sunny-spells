import { type GetCoordinatesArgs } from './types/getCoordinatesTypes.ts';

/**
 * OpenWeather class for interacting with the OpenWeather API.
 */

export async function getCoordinates({
  location,
  countryCode,
}: GetCoordinatesArgs) {
  try {
    const geocodingUrl = new URL(
      'https://geocoding-api.open-meteo.com/v1/search',
    );

    geocodingUrl.searchParams.set('name', location);
    geocodingUrl.searchParams.set('countryCode', countryCode);
    geocodingUrl.searchParams.set('count', '1');

    /*
    Look at using Zod for validation
    */

    const geocodingResponse = await fetch(geocodingUrl);

    const {
      results: [{ latitude, longitude }],
    } = await geocodingResponse.json();

    return {
      latitude,
      longitude,
    };
  } catch (error) {
    console.error(error);
    throw error;
  }
}
