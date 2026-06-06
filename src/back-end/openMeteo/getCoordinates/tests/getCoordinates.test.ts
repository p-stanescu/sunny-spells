import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../loggerUtils/createLogger.ts';
import { validate } from '../../../../validationUtils/validate.ts';
import { getCoordinates } from '../getCoordinates.ts';
import { GeocodingResponseSchema } from '../validationSchemas/validateGeocodingResponse.ts';

vi.mock('../../../../loggerUtils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

vi.mock('../../../../validationUtils/validate.ts', () => ({
  validate: vi.fn(),
}));

describe('getCoordinates', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it('should return coordinates when the geocoding response is valid', async () => {
    const apiResponse = {
      results: [
        {
          name: 'Leeds',
          latitude: 53.79648,
          longitude: -1.54785,
          country: 'United Kingdom',
          country_code: 'GB',
        },
      ],
    };

    const response = new Response(JSON.stringify(apiResponse));

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

    vi.mocked(validate).mockReturnValue({
      ok: true,
      value: {
        name: 'Leeds',
        latitude: 53.79648,
        longitude: -1.54785,
        country: 'United Kingdom',
        country_code: 'GB',
      },
    });

    const result = await getCoordinates({
      location: 'Leeds',
      countryCode: 'GB',
    });

    assert(result.ok === true);

    expect(result.value).toEqual({
      latitude: 53.79648,
      longitude: -1.54785,
    });

    expect(fetch).toHaveBeenCalledWith(
      new URL(
        'https://geocoding-api.open-meteo.com/v1/search?name=Leeds&countryCode=GB&count=1',
      ),
    );

    expect(validate).toHaveBeenCalledWith(GeocodingResponseSchema, apiResponse);

    expect(logger.info).toHaveBeenCalledWith(
      'Successfully retrieved coordinates',
      {
        location: 'Leeds',
        countryCode: 'GB',
        latitude: 53.79648,
        longitude: -1.54785,
      },
    );
  });
});
