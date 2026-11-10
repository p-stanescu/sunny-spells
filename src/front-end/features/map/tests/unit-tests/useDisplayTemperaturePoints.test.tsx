import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { TemperaturePointMap } from '../../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';
import type { TemperatureData } from '../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';

const { useWeatherDataCache } = vi.hoisted(() => ({
  useWeatherDataCache: vi.fn<() => { data: TemperatureData | undefined }>(),
}));

vi.mock(
  '../../../../weather-data/weather-data-cache/useWeatherDataCache.ts',
  () => ({
    useWeatherDataCache,
  }),
);

function createWeatherData(temperature: number): TemperatureData {
  return {
    generatedAt: '2026-11-10T12:00:00.000Z',
    nationalParks: {
      northYorkMoors: {
        name: 'North York Moors',
        points: [
          {
            id: 'fylingdales',
            name: 'Fylingdales',
            populationRank: 0,
            coordinate: { lat: 54.36, lon: -0.67 },
            weather: { temperature: { value: temperature, unit: 'celsius' } },
          },
        ],
      },
    },
  };
}

function createPendingImage(): {
  promise: ReturnType<TemperaturePointMap['loadImage']>;
  finishLoading: () => void;
} {
  let finishLoading!: () => void;
  const promise: ReturnType<TemperaturePointMap['loadImage']> = new Promise(
    (resolve) => {
      finishLoading = (): void => {
        resolve({ data: new Image(192, 240) });
      };
    },
  );

  return { promise, finishLoading };
}

describe('useDisplayTemperaturePoints', () => {
  beforeEach(() => {
    useWeatherDataCache.mockReset();
    useWeatherDataCache.mockReturnValue({ data: createWeatherData(15) });
  });

  describe('success test cases', () => {
    it('observes weather before the map is ready, then displays it when the map initializes', async () => {
      const { map } = createTemperatureMap();

      const initialProps: { initializedMap: TemperaturePointMap | null } = {
        initializedMap: null,
      };

      const { rerender } = renderHook(
        ({ initializedMap }) => useDisplayTemperaturePoints(initializedMap),
        { initialProps },
      );

      expect(useWeatherDataCache).toHaveBeenCalledOnce();
      expect(map.loadImage).not.toHaveBeenCalled();

      await act(async () => rerender({ initializedMap: map }));

      expect(map.addSource).toHaveBeenCalledOnce();
    });

    it('waits for weather data before displaying temperatures', async () => {
      const { map } = createTemperatureMap();
      useWeatherDataCache.mockReturnValue({ data: undefined });
      const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

      expect(map.loadImage).not.toHaveBeenCalled();
      expect(map.addSource).not.toHaveBeenCalled();

      useWeatherDataCache.mockReturnValue({ data: createWeatherData(15) });
      await act(async () => rerender());

      expect(map.addSource).toHaveBeenCalledOnce();
    });

    it('leaves the displayed source alone when weather and map are unchanged', async () => {
      const { map } = createTemperatureMap();

      const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));
      await act(async () => {});

      const setData = vi.fn();
      map.getSource.mockReturnValue({ setData });
      rerender();

      expect(map.loadImage).toHaveBeenCalledOnce();
      expect(map.addSource).toHaveBeenCalledOnce();
      expect(setData).not.toHaveBeenCalled();
    });

    it('converts refreshed weather into readings for the existing source', async () => {
      const { map } = createTemperatureMap();

      const setData = vi.fn();
      map.getSource.mockReturnValue({ setData });
      const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

      useWeatherDataCache.mockReturnValue({ data: createWeatherData(20) });
      await act(async () => rerender());

      expect(setData).toHaveBeenCalledTimes(2);
      expect(setData).toHaveBeenLastCalledWith({
        type: 'FeatureCollection',
        features: [
          expect.objectContaining({
            properties: expect.objectContaining({
              temperature: 20,
              temperatureLabel: '20°C',
            }),
          }),
        ],
      });
    });

    it('ignores an image that finishes loading after unmount', async () => {
      const { map } = createTemperatureMap();

      const image = createPendingImage();
      map.loadImage.mockReturnValue(image.promise);
      const { unmount } = renderHook(() => useDisplayTemperaturePoints(map));

      expect(map.loadImage).toHaveBeenCalledOnce();
      unmount();
      await act(async () => image.finishLoading());

      expect(map.addImage).not.toHaveBeenCalled();
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });

    it.each(['older', 'newer'] as const)(
      'displays only the latest weather when the %s image request finishes first',
      async (firstImage) => {
        const { map } = createTemperatureMap();

        const olderImage = createPendingImage();

        const newerImage = createPendingImage();
        map.loadImage
          .mockReturnValueOnce(olderImage.promise)
          .mockReturnValueOnce(newerImage.promise);
        const { rerender } = renderHook(() => useDisplayTemperaturePoints(map));

        useWeatherDataCache.mockReturnValue({ data: createWeatherData(20) });
        rerender();

        if (firstImage === 'older') {
          await act(async () => olderImage.finishLoading());
          expect(map.addSource).not.toHaveBeenCalled();
          await act(async () => newerImage.finishLoading());
        } else {
          await act(async () => newerImage.finishLoading());
          await act(async () => olderImage.finishLoading());
        }

        expect(map.addImage).toHaveBeenCalledOnce();
        expect(map.addLayer).toHaveBeenCalledTimes(4);
        expect(map.addSource).toHaveBeenCalledExactlyOnceWith(
          'weather-points',
          {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: [
                expect.objectContaining({
                  properties: expect.objectContaining({ temperature: 20 }),
                }),
              ],
            },
          },
        );
      },
    );

    it('displays temperatures only on the replacement map while the previous image is pending', async () => {
      const { map: previousMap } = createTemperatureMap();

      const { map: currentMap } = createTemperatureMap();

      const previousImage = createPendingImage();

      const currentImage = createPendingImage();
      previousMap.loadImage.mockReturnValue(previousImage.promise);
      currentMap.loadImage.mockReturnValue(currentImage.promise);
      const { rerender } = renderHook(
        ({ map }) => useDisplayTemperaturePoints(map),
        { initialProps: { map: previousMap } },
      );

      rerender({ map: currentMap });
      await act(async () => previousImage.finishLoading());
      await act(async () => currentImage.finishLoading());

      expect(previousMap.addImage).not.toHaveBeenCalled();
      expect(previousMap.addSource).not.toHaveBeenCalled();
      expect(previousMap.addLayer).not.toHaveBeenCalled();
      expect(currentMap.addSource).toHaveBeenCalledOnce();
      expect(currentMap.addLayer).toHaveBeenCalledTimes(4);
    });
  });
});
