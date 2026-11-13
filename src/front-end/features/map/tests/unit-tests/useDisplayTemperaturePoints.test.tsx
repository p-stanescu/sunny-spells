import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { TemperatureDisplay } from '../../temperature-points/types/temperatureDisplayTypes.ts';
import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { GeoLocationWeatherDataSchema } from '../../../../../back-end/application/weather-data-cache/validation-schemas/weatherDataCacheValidationSchemas.ts';
import { nationalParks } from '../../../../../back-end/application/geo-location-data/national-parks/nationalParks.ts';
import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';

const { useWeatherDataCache } = vi.hoisted(() => ({
  useWeatherDataCache:
    vi.fn<() => { data: GeoLocationWeatherData | undefined }>(),
}));

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({ useWeatherDataCache }),
);

function createWeatherData(temperature: number): GeoLocationWeatherData {
  const parksWithoutPoints = Object.fromEntries(
    Object.entries(nationalParks).map(([key, park]) => [
      key,
      { ...park, points: [] },
    ]),
  );

  return GeoLocationWeatherDataSchema.parse({
    generatedAt: '2026-11-10T12:00:00.000Z',
    nationalParks: {
      ...parksWithoutPoints,
      northYorkMoors: {
        ...nationalParks.northYorkMoors,
        points: [
          {
            id: 'fylingdales',
            name: 'Fylingdales',
            populationRank: 0,
            type: 'metoffice-auto-weather-station',
            zone: 'north-east',
            coordinate: { lat: 54.36, lon: -0.67 },
            weather: { temperature: { value: temperature, unit: 'celsius' } },
          },
        ],
      },
    },
  });
}

function createTemperatureDisplay() {
  const displayTemperaturePoints = vi
    .fn<TemperatureDisplay['displayTemperaturePoints']>()
    .mockResolvedValue({ ok: true, value: null });

  return { displayTemperaturePoints };
}

describe('useDisplayTemperaturePoints', () => {
  beforeEach(() => {
    useWeatherDataCache.mockReset();
    useWeatherDataCache.mockReturnValue({ data: createWeatherData(15) });
  });
  afterEach(() => vi.restoreAllMocks());

  describe('success test cases', () => {
    it('observes weather before the map is ready, then displays it when the map initializes', async () => {
      const map = createTemperatureDisplay();

      const initialProps: { initializedMap: TemperatureDisplay | null } = {
        initializedMap: null,
      };

      const { rerender } = renderHook(
        ({ initializedMap }) => useDisplayTemperaturePoints(initializedMap),
        { initialProps },
      );

      expect(useWeatherDataCache).toHaveBeenCalledOnce();
      expect(map.displayTemperaturePoints).not.toHaveBeenCalled();

      await act(async () => rerender({ initializedMap: map }));

      expect(map.displayTemperaturePoints).toHaveBeenCalledOnce();
    });

    it('waits for weather data before displaying temperatures', async () => {
      const map = createTemperatureDisplay();
      useWeatherDataCache.mockReturnValue({ data: undefined });
      const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

      expect(map.displayTemperaturePoints).not.toHaveBeenCalled();

      useWeatherDataCache.mockReturnValue({ data: createWeatherData(15) });
      await act(async () => rerender());

      expect(map.displayTemperaturePoints).toHaveBeenCalledOnce();
    });

    it('leaves the displayed source alone when weather and map are unchanged', async () => {
      const map = createTemperatureDisplay();

      const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

      await act(async () => rerender());

      expect(map.displayTemperaturePoints).toHaveBeenCalledOnce();
    });

    it('converts refreshed weather into readings for the existing source', async () => {
      const map = createTemperatureDisplay();

      const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

      useWeatherDataCache.mockReturnValue({ data: createWeatherData(20) });
      await act(async () => rerender());

      expect(map.displayTemperaturePoints).toHaveBeenCalledTimes(2);
      expect(map.displayTemperaturePoints).toHaveBeenLastCalledWith({
        type: 'FeatureCollection',
        features: [
          expect.objectContaining({
            properties: expect.objectContaining({
              temperatureLabel: '20°C',
            }),
          }),
        ],
      });
    });

    it('uses the latest weather received while the map is still loading', async () => {
      const map = createTemperatureDisplay();

      const initialProps: { initializedMap: TemperatureDisplay | null } = {
        initializedMap: null,
      };

      const { rerender } = renderHook(
        ({ initializedMap }) => useDisplayTemperaturePoints(initializedMap),
        { initialProps },
      );

      useWeatherDataCache.mockReturnValue({ data: createWeatherData(20) });
      await act(async () => rerender({ initializedMap: map }));

      expect(map.displayTemperaturePoints).toHaveBeenCalledExactlyOnceWith(
        expect.objectContaining({
          features: [
            expect.objectContaining({
              properties: expect.objectContaining({ temperatureLabel: '20°C' }),
            }),
          ],
        }),
      );
    });
  });

  describe('failure test cases', () => {
    it('reports a failed display result without leaving an unhandled rejection', async () => {
      const map = createTemperatureDisplay();

      const error = new Error('Source update failed');

      const logError = vi.spyOn(console, 'error').mockImplementation(() => {});
      map.displayTemperaturePoints.mockResolvedValue({ ok: false, error });

      renderHook(() => useDisplayTemperaturePoints(map));
      await act(async () => {});

      expect(logError).toHaveBeenCalledWith(expect.objectContaining({ error }));
    });
  });
});
