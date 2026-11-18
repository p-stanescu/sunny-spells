import { act, renderHook } from '@testing-library/react';
import type { GeoJSONSource } from 'maplibre-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';
import { createWeatherData } from './fixtures/weatherData.ts';
import { temperatures } from './fixtures/temperaturePoints.ts';

const { useWeatherDataCache } = vi.hoisted(() => ({
  useWeatherDataCache:
    vi.fn<() => { data: GeoLocationWeatherData | undefined }>(),
}));

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({ useWeatherDataCache }),
);

describe('useDisplayTemperaturePoints', () => {
  beforeEach(() => {
    useWeatherDataCache.mockReset();
    useWeatherDataCache.mockReturnValue({ data: createWeatherData(15) });
  });

  it('waits for weather data before displaying temperatures', async () => {
    const { map } = createTemperatureMap();
    useWeatherDataCache.mockReturnValue({ data: undefined });
    const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

    expect(map.addSource).not.toHaveBeenCalled();

    useWeatherDataCache.mockReturnValue({ data: createWeatherData(15) });
    await act(async () => rerender());

    expect(map.addSource).toHaveBeenCalledExactlyOnceWith('weather-points', {
      type: 'geojson',
      data: temperatures,
    });
  });

  it('leaves the displayed source alone when weather and map are unchanged', async () => {
    const { map } = createTemperatureMap();

    const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

    const setData = vi
      .fn<GeoJSONSource['setData']>()
      .mockResolvedValue(undefined);
    vi.mocked(map.getSource<GeoJSONSource>, { partial: true }).mockReturnValue({
      setData,
    });

    await act(async () => rerender());

    expect(map.addSource).toHaveBeenCalledOnce();
    expect(setData).not.toHaveBeenCalled();
  });

  it('converts refreshed weather into readings for the existing source', async () => {
    const { map } = createTemperatureMap();

    const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

    const setData = vi
      .fn<GeoJSONSource['setData']>()
      .mockResolvedValue(undefined);
    vi.mocked(map.getSource<GeoJSONSource>, { partial: true }).mockReturnValue({
      setData,
    });

    useWeatherDataCache.mockReturnValue({ data: createWeatherData(20) });
    await act(async () => rerender());

    expect(map.addSource).toHaveBeenCalledOnce();
    expect(setData).toHaveBeenCalledExactlyOnceWith({
      type: 'FeatureCollection',
      features: [
        expect.objectContaining({
          properties: { populationRank: 0, temperatureLabel: '20°C' },
        }),
      ],
    });
  });

  it('uses the latest weather received while the map is still loading', async () => {
    const { map } = createTemperatureMap();

    const initialProps: { initializedMap: typeof map | null } = {
      initializedMap: null,
    };

    const { rerender } = renderHook(
      ({ initializedMap }) => useDisplayTemperaturePoints(initializedMap),
      { initialProps },
    );

    expect(useWeatherDataCache).toHaveBeenCalledOnce();
    expect(map.addSource).not.toHaveBeenCalled();

    useWeatherDataCache.mockReturnValue({ data: createWeatherData(20) });
    await act(async () => rerender({ initializedMap: null }));
    expect(map.addSource).not.toHaveBeenCalled();

    await act(async () => rerender({ initializedMap: map }));
    expect(map.addSource).toHaveBeenCalledExactlyOnceWith('weather-points', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [
          expect.objectContaining({
            properties: { populationRank: 0, temperatureLabel: '20°C' },
          }),
        ],
      },
    });
  });

  it('applies cached weather to a replacement map', async () => {
    const { map } = createTemperatureMap();

    const replacement = createTemperatureMap().map;

    const { rerender } = renderHook(
      ({ initializedMap }) => useDisplayTemperaturePoints(initializedMap),
      { initialProps: { initializedMap: map } },
    );

    await act(async () => rerender({ initializedMap: replacement }));

    expect(map.addSource).toHaveBeenCalledOnce();
    expect(replacement.addSource).toHaveBeenCalledExactlyOnceWith(
      'weather-points',
      {
        type: 'geojson',
        data: temperatures,
      },
    );
  });
});
