import axios from 'axios';
import { assert, beforeEach, describe, expect, it, vi } from 'vitest';
import { logger } from '../../../../../logger-utils/createLogger.ts';
import { getCurrentTemperatureForLocation } from '../getCurrentTemperatureForLocation.ts';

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

describe('getCurrentTemperatureForLocation unit test cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('success test case', () => {
    it('should return the current temperature for a location when both responses are valid', async () => {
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

      vi.mocked(axios.get)
        .mockResolvedValueOnce({ data: openMeteoGeocodingResponse })
        .mockResolvedValueOnce({ data: openMeteoCurrentTemperatureResponse });

      const result = await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === true);

      expect(result.value).toBe(19.9);

      expect(axios.get).toHaveBeenCalledTimes(2);
    });

    it('should log a success message with the location and temperature', async () => {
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

      vi.mocked(axios.get)
        .mockResolvedValueOnce({ data: openMeteoGeocodingResponse })
        .mockResolvedValueOnce({ data: openMeteoCurrentTemperatureResponse });

      await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      expect(logger.info).toHaveBeenCalledWith(
        'Successfully retrieved current temperature for location',
        {
          location: 'Leeds',
          countryCode: 'GB',
          currentTemperature: 19.9,
        },
      );
    });
  });

  describe('failure test cases', () => {
    it('should return a failure result when the geocoding call throws', async () => {
      const error = new Error('Open Meteo network error');

      vi.mocked(axios.get).mockRejectedValueOnce(error);

      const result = await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(axios.get).toHaveBeenCalledTimes(1);
    });

    it('should return a failure result when the current temperature call throws', async () => {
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

      const error = new Error('Open Meteo network error');

      vi.mocked(axios.get)
        .mockResolvedValueOnce({ data: openMeteoGeocodingResponse })
        .mockRejectedValueOnce(error);

      const result = await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false);

      expect(result.error).toBe(error);

      expect(axios.get).toHaveBeenCalledTimes(2);
    });

    it('should return a failure result when the geocoding response is invalid', async () => {
      const openMeteoGeocodingResponse = {
        results: [],
      };

      vi.mocked(axios.get).mockResolvedValueOnce({
        data: openMeteoGeocodingResponse,
      });

      const result = await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(axios.get).toHaveBeenCalledTimes(1);
    });

    it('should return a failure result when the current temperature response is invalid', async () => {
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
          temperature_2m: 'not a number',
        },
      };

      vi.mocked(axios.get)
        .mockResolvedValueOnce({ data: openMeteoGeocodingResponse })
        .mockResolvedValueOnce({ data: openMeteoCurrentTemperatureResponse });

      const result = await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false && result.error instanceof Error);

      expect(axios.get).toHaveBeenCalledTimes(2);
    });

    it('should log an error and return a failure when an unexpected error is thrown', async () => {
      const error = new Error('Unexpected error');

      vi.mocked(axios.get).mockRejectedValueOnce(error);

      const result = await getCurrentTemperatureForLocation({
        location: 'Leeds',
        countryCode: 'GB',
      });

      assert(result.ok === false);

      expect(logger.error).toHaveBeenCalledWith(
        'Unexpected error in getCoordinates',
        { error },
      );
    });
  });
});
