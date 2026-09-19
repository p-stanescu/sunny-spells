import axios from 'axios';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../../logger-utils/createLogger.ts';
import { getCurrentTemperatureByCoordinates } from '../getCurrentTemperatureByCoordinates.ts';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
  },
}));

vi.mock('../../../../../logger-utils/createLogger.ts', () => ({
  logger: {
    info: vi.fn(),
    error: vi.fn(),
  },
}));

describe('getCurrentTemperatureByCoordinates unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should return the current temperature when the response is valid', async () => {
      const openMeteoApiResponse = {
        latitude: 53.75,
        longitude: -1.5,
        generationtime_ms: 163.27834129333496,
        utc_offset_seconds: 0,
        timezone: 'GMT',
        timezone_abbreviation: 'GMT',
        elevation: 49.0,
        current_units: {
          time: 'iso8601',
          interval: 'seconds',
          temperature_2m: '°C',
        },
        current: {
          time: '2026-06-07T14:00',
          interval: 900,
          temperature_2m: 19.9,
        },
      };

      vi.mocked(axios.get).mockResolvedValue({
        data: openMeteoApiResponse,
      });

      const result = await getCurrentTemperatureByCoordinates({
        coordinates: {
          lat: 53.75,
          lon: -1.5,
        },
      });

      assert(result.ok === true);

      expect(result.value).toBe(19.9);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(axios.get).toHaveBeenCalledWith(
        'https://api.open-meteo.com/v1/forecast',
        {
          params: {
            latitude: 53.75,
            longitude: -1.5,
            current: 'temperature_2m',
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully retrieved current temperature from Open Meteo API',
        {
          currentTemperature: 19.9,
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when axios throws', async () => {
      const error = new Error('Open Meteo network error');

      vi.mocked(axios.get).mockRejectedValue(error);

      const result = await getCurrentTemperatureByCoordinates({
        coordinates: {
          lat: 53.75,
          lon: -1.5,
        },
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in getCurrentTemperatureByCoordinates',
        { error },
      );
    });

    it('should return a failure result when validation fails', async () => {
      const openMeteoApiResponse = {
        current: {
          time: '2026-06-07T14:00',
          interval: 900,
          temperature_2m: 'not a number',
        },
      };

      vi.mocked(axios.get).mockResolvedValue({
        data: openMeteoApiResponse,
      });

      const result = await getCurrentTemperatureByCoordinates({
        coordinates: {
          lat: 53.75,
          lon: -1.5,
        },
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Response failed validation against CurrentTemperatureResponseSchema',
        {
          error: result.error.message,
        },
      );
    });
  });
});
