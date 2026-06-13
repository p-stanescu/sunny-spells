import axios from 'axios';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { getCoordinates } from '../getCoordinates.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

vi.mock('../../../../loggerUtils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

describe('getCoordinates unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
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

      vi.mocked(axios.get).mockResolvedValue({
        data: openMeteoApiResponse,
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

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(axios.get).toHaveBeenCalledWith(
        'https://geocoding-api.open-meteo.com/v1/search',
        {
          params: {
            name: 'Leeds',
            countryCode: 'GB',
            count: 1,
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully retrieved location coordinates from Open Meteo API',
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
    it('should return a failure result when axios throws', async () => {
      const error = new Error('Open Meteo network error');

      vi.mocked(axios.get).mockRejectedValue(error);

      const result = await getCoordinates({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in getCoordinates',
        { error },
      );
    });

    it('should return a failure result when validation fails', async () => {
      const openMeteoApiResponse = {
        results: [],
      };

      vi.mocked(axios.get).mockResolvedValue({
        data: openMeteoApiResponse,
      });

      const result = await getCoordinates({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Response failed validation against GeocodingResponseSchema',
        {
          error: result.error.message,
        },
      );
    });
  });
});
