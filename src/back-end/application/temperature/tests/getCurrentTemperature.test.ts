import axios from 'axios';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { getCurrentTemperature } from '../getCurrentTemperature.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

vi.mock('../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

const openMeteoGeocodingResponse = {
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

const openMeteoCurrentTemperatureResponse = {
  current: {
    time: '2026-06-07T14:00',
    interval: 900,
    temperature_2m: 19.9,
  },
};

describe('getCurrentTemperature unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should return the current temperature when both adapter calls succeed', async () => {
      vi.mocked(axios.get)
        .mockResolvedValueOnce({ data: openMeteoGeocodingResponse })
        .mockResolvedValueOnce({ data: openMeteoCurrentTemperatureResponse });

      const result = await getCurrentTemperature({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === true);

      expect(result.value).toBe(19.9);

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully retrieved current temperature',
        {
          location: 'Leeds',
          countryCode: 'GB',
          currentTemperature: 19.9,
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should propagate an adapter failure without logging it again', async () => {
      const openMeteoGeocodingResponseWithNoResults = {
        results: [],
      };

      vi.mocked(axios.get).mockResolvedValueOnce({
        data: openMeteoGeocodingResponseWithNoResults,
      });

      const result = await getCurrentTemperature({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(logger.error).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Response failed validation against GeocodingResponseSchema',
        {
          error: result.error.message,
        },
      );
    });
  });
});
