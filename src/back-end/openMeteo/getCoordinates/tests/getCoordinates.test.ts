import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../loggerUtils/createLogger.ts';
import { getCoordinates } from '../getCoordinates.ts';

vi.mock('../../../../loggerUtils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

describe('getCoordinates unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  describe('success test case', () => {
    it('should return coordinates when the geocoding response is valid', async () => {
      const openMeteoApiResponse = {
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

      const response = new Response(JSON.stringify(openMeteoApiResponse));

      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

      const result = await getCoordinates({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === true);

      expect(result.value).toEqual({
        latitude: 53.79648,
        longitude: -1.54785,
      });

      expect(fetch).toHaveBeenCalledTimes(1);

      expect(fetch).toHaveBeenCalledWith(
        new URL(
          'https://geocoding-api.open-meteo.com/v1/search?name=Leeds&countryCode=GB&count=1',
        ),
      );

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

  describe('failure test cases', () => {
    it('should return a failure result when fetch throws', async () => {
      const error = new Error('Open Meteo network error');

      vi.stubGlobal('fetch', vi.fn().mockRejectedValue(error));

      const result = await getCoordinates({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(fetch).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in getCoordinates',
        { error },
      );
    });

    it('should return a failure result when json parsing fails', async () => {
      const error = new Error('Invalid JSON');

      const response = new Response();

      vi.spyOn(response, 'json').mockRejectedValue(error);

      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

      const result = await getCoordinates({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(fetch).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in getCoordinates',
        { error },
      );
    });

    it('should return a failure result when validation fails', async () => {
      const openMeteoApiResponse = {
        results: [],
      };

      const response = new Response(JSON.stringify(openMeteoApiResponse));

      vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

      const result = await getCoordinates({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(fetch).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Response failed validation against GeocodingResponseSchema',
        {
          error: result.error.message,
        },
      );
    });
  });
});
