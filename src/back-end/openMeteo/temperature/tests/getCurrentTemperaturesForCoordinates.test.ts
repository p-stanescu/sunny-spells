import axios from 'axios';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';

import { logger } from '../../../../logger-utils/createLogger.ts';
import { getCurrentTemperaturesForCoordinates } from '../getCurrentTemperaturesForCoordinates.ts';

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

describe('getCurrentTemperaturesForCoordinates unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should return current temperatures when the response is valid', async () => {
      const openMeteoApiResponse = [
        {
          latitude: 54.25,
          longitude: -0.75,
          generationtime_ms: 0.03349781036376953,
          utc_offset_seconds: 3600,
          timezone: 'Europe/London',
          timezone_abbreviation: 'GMT+1',
          elevation: 259.0,
          current_units: {
            time: 'iso8601',
            interval: 'seconds',
            temperature_2m: '°C',
          },
          current: {
            time: '2026-06-14T11:30',
            interval: 900,
            temperature_2m: 14.5,
          },
        },
        {
          latitude: 54.5,
          longitude: -0.75,
          generationtime_ms: 0.018715858459472656,
          utc_offset_seconds: 3600,
          timezone: 'Europe/London',
          timezone_abbreviation: 'GMT+1',
          elevation: 9.0,
          location_id: 1,
          current_units: {
            time: 'iso8601',
            interval: 'seconds',
            temperature_2m: '°C',
          },
          current: {
            time: '2026-06-14T11:30',
            interval: 900,
            temperature_2m: 15.4,
          },
        },
      ];

      vi.mocked(axios.get).mockResolvedValue({
        data: openMeteoApiResponse,
      });

      const result = await getCurrentTemperaturesForCoordinates({
        coordinates: [
          { lat: 54.35857, lon: -0.66999 },
          { lat: 54.4877, lon: -0.6149 },
        ],
      });

      assert(result.ok === true);

      expect(result.value).toEqual([14.5, 15.4]);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(axios.get).toHaveBeenCalledWith(
        'https://api.open-meteo.com/v1/forecast',
        {
          params: {
            latitude: '54.35857,54.4877',
            longitude: '-0.66999,-0.6149',
            current: 'temperature_2m',
          },
        },
      );

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully retrieved current temperatures from Open Meteo API',
        {
          coordinateCount: 2,
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when no coordinates are provided', async () => {
      const result = await getCurrentTemperaturesForCoordinates({
        coordinates: [],
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(result.error.message).toBe(
        'At least one coordinate is required to get current temperatures',
      );

      expect(axios.get).not.toHaveBeenCalled();

      expect(logger.error).toHaveBeenCalledWith(
        'At least one coordinate is required to get current temperatures',
        {
          error: result.error,
        },
      );
    });

    it('should return a failure result when axios throws', async () => {
      const error = new Error('Open Meteo network error');

      vi.mocked(axios.get).mockRejectedValue(error);

      const result = await getCurrentTemperaturesForCoordinates({
        coordinates: [
          { lat: 54.35857, lon: -0.66999 },
          { lat: 54.4877, lon: -0.6149 },
        ],
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in getCurrentTemperaturesForCoordinates',
        { error },
      );
    });

    it('should return a failure result when validation fails', async () => {
      const openMeteoApiResponse = [
        {
          current: {
            time: '2026-06-14T11:30',
            interval: 900,
            temperature_2m: 14.5,
          },
        },
        {
          current: {
            time: '2026-06-14T11:30',
            interval: 900,
            temperature_2m: 'not a number',
          },
        },
      ];

      vi.mocked(axios.get).mockResolvedValue({
        data: openMeteoApiResponse,
      });

      const result = await getCurrentTemperaturesForCoordinates({
        coordinates: [
          { lat: 54.35857, lon: -0.66999 },
          { lat: 54.4877, lon: -0.6149 },
        ],
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(axios.get).toHaveBeenCalledTimes(1);

      expect(logger.error).toHaveBeenCalledWith(
        'Response failed validation against CurrentTemperaturesResponseSchema',
        {
          error: result.error.message,
        },
      );
    });
  });
});
