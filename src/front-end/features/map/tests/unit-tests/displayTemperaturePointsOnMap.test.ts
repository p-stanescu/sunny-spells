import type { GeoJSONSource, SymbolLayerSpecification } from 'maplibre-gl';
import type { WeatherDataNationalParks } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { displayTemperaturePointsOnMap } from '../../temperature-points/displayTemperaturePointsOnMap.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';

import { temperatures } from './fixtures/temperaturePoints.ts';
import { createWeatherData } from './fixtures/weatherData.ts';

const weather = createWeatherData(15).nationalParks;

const parkLabelLayer = {
  id: 'national-park-boundaries-label',
  type: 'symbol',
  source: 'national-park-labels',
} satisfies SymbolLayerSpecification;

describe('displayTemperaturePointsOnMap', () => {
  afterEach(() => vi.restoreAllMocks());
  describe('success test cases', () => {
    it.each([undefined, parkLabelLayer])(
      'adds the source and layers, preserving park label priority when the layer is %j',
      async (parkLabelLayer) => {
        const { map } = createTemperatureMap();
        vi.mocked(map.getLayer, { partial: true }).mockReturnValue(
          parkLabelLayer,
        );

        await displayTemperaturePointsOnMap(map, weather);
        expect(map.getSource).toHaveBeenCalledWith('weather-points');
        expect(map.addSource).toHaveBeenCalledWith('weather-points', {
          type: 'geojson',
          data: temperatures,
        });
        expect(map.addLayer.mock.calls.map(([layer]) => layer.id)).toEqual([
          'weather-points-broad-label',
          'weather-points-regional-label',
          'weather-points-park-label',
          'weather-points-local-label',
        ]);
        for (const [, beforeLayerId] of map.addLayer.mock.calls) {
          expect(beforeLayerId).toBe(parkLabelLayer?.id);
        }
        expect(map.addSource.mock.invocationCallOrder[0]).toBeLessThan(
          map.addLayer.mock.invocationCallOrder[0],
        );
      },
    );

    it('preserves every park point in order, with longitude-first coordinates and rounded labels', async () => {
      const nationalParks = createWeatherData(14.6).nationalParks;

      const { map } = createTemperatureMap();

      await displayTemperaturePointsOnMap(map, {
        northYorkMoors: {
          ...nationalParks.northYorkMoors,
          points: [
            ...nationalParks.northYorkMoors.points,
            {
              ...createWeatherData(11.2).nationalParks.northYorkMoors.points[0],
              id: 'danby',
              coordinate: { lat: 54.47, lon: -0.91 },
              populationRank: 1,
            },
          ],
        },
        cairngorms: {
          ...nationalParks.cairngorms,
          points: [
            {
              ...createWeatherData(-2.6).nationalParks.northYorkMoors.points[0],
              id: 'cairngorm-summit',
              coordinate: { lat: 57.12, lon: -3.67 },
              populationRank: 2,
            },
          ],
        },
      });

      expect(map.addSource).toHaveBeenCalledWith('weather-points', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [-0.67, 54.36] },
              properties: { populationRank: 0, temperatureLabel: '15°C' },
            },
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [-0.91, 54.47] },
              properties: { populationRank: 1, temperatureLabel: '11°C' },
            },
            {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [-3.67, 57.12] },
              properties: { populationRank: 2, temperatureLabel: '-3°C' },
            },
          ],
        },
      });
    });

    it('initialises an empty source when parks have no readings', async () => {
      const { map } = createTemperatureMap();

      await displayTemperaturePointsOnMap(map, {
        northYorkMoors: { ...weather.northYorkMoors, points: [] },
      });

      expect(map.addSource).toHaveBeenCalledWith('weather-points', {
        type: 'geojson',
        data: { type: 'FeatureCollection', features: [] },
      });
    });

    const sourceUpdateCases: {
      description: string;
      nationalParks: Readonly<Partial<WeatherDataNationalParks>>;
      collection: typeof temperatures;
    }[] = [
      {
        description: 'updates readings',
        nationalParks: weather,
        collection: temperatures,
      },
      {
        description: 'clears readings when no points remain',
        nationalParks: {},
        collection: {
          type: 'FeatureCollection',
          features: [],
        },
      },
    ];

    it.each(sourceUpdateCases)(
      '$description without recreating the marker, source or layers',
      async ({ nationalParks, collection }) => {
        const { map } = createTemperatureMap();

        const setData = vi
          .fn<GeoJSONSource['setData']>()
          .mockResolvedValue(undefined);
        vi.mocked(map.getSource<GeoJSONSource>, {
          partial: true,
        }).mockReturnValue({ setData });

        await displayTemperaturePointsOnMap(map, nationalParks);

        expect(setData).toHaveBeenCalledExactlyOnceWith(collection);
        expect(map.addSource).not.toHaveBeenCalled();
        expect(map.addLayer).not.toHaveBeenCalled();
      },
    );
  });

  describe('failure test cases', () => {
    it('logs a source update exception without adding replacement layers', async () => {
      const { map } = createTemperatureMap();

      const logError = vi.spyOn(console, 'error').mockImplementation(() => {});

      const error = new Error('Source update failed');
      vi.mocked(map.getSource<GeoJSONSource>, {
        partial: true,
      }).mockReturnValue({
        setData: (): never => {
          throw error;
        },
      });

      await displayTemperaturePointsOnMap(map, weather);

      expect(logError).toHaveBeenCalledWith(expect.objectContaining({ error }));

      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
    it('waits for the source update and logs its asynchronous failure', async () => {
      const { map } = createTemperatureMap();

      const logError = vi.spyOn(console, 'error').mockImplementation(() => {});

      const error = new Error('Worker rejected source update');
      vi.mocked(map.getSource<GeoJSONSource>, {
        partial: true,
      }).mockReturnValue({
        setData: vi.fn<GeoJSONSource['setData']>().mockRejectedValue(error),
      });

      await displayTemperaturePointsOnMap(map, weather);

      expect(logError).toHaveBeenCalledWith(expect.objectContaining({ error }));
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
  });
});
