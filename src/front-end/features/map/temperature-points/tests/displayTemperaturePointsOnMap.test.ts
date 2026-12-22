import type { Feature, Point } from 'geojson';
import type { GeoJSONSource, SymbolLayerSpecification } from 'maplibre-gl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createWeatherDataTestData } from '../../../../../back-end/application/weather-data-cache/tests/createWeatherDataTestData.ts';
import type {
  WeatherDataNationalParks,
  WeatherDataPoint,
} from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { displayTemperaturePointsOnMap } from '../displayTemperaturePointsOnMap.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';

import { temperatures } from './fixtures/temperaturePoints.ts';
import { createWeatherData } from './fixtures/weatherData.ts';

const weather = createWeatherData(15).nationalParks;

const parkLabelLayer = {
  id: 'national-park-boundaries-label',
  type: 'symbol',
  source: 'national-park-labels',
} satisfies SymbolLayerSpecification;

function expectedMarker(
  { coordinate, populationRank }: WeatherDataPoint,
  temperatureLabel: string,
): Feature<Point> {
  return {
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [coordinate.lon, coordinate.lat] },
    properties: { populationRank, temperatureLabel },
  };
}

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

        // The weather source must exist before any layer can use it.
        expect(map.getSource).toHaveBeenCalledWith('weather-points');
        expect(map.addSource).toHaveBeenCalledWith('weather-points', {
          type: 'geojson',
          data: temperatures,
        });
        expect(map.addSource).toHaveBeenCalledBefore(map.addLayer);

        // Temperature layers are added from the broadest view to the most local.
        expect(map.addLayer.mock.calls.map(([layer]) => layer.id)).toEqual([
          'weather-points-broad-label',
          'weather-points-regional-label',
          'weather-points-park-label',
          'weather-points-local-label',
        ]);

        // Each temperature layer goes below the park labels when they exist.
        for (const [, beforeLayerId] of map.addLayer.mock.calls) {
          expect(beforeLayerId).toBe(parkLabelLayer?.id);
        }
      },
    );

    it('places each rounded temperature at the correct map location', async () => {
      const { map } = createTemperatureMap();
      const { northYorkMoors, cairngorms } =
        createWeatherDataTestData().nationalParks;
      const [fylingdales, whitby] = northYorkMoors.points;
      const grantown = cairngorms.points[2];

      fylingdales.weather.temperature.value = 14.6;
      whitby.weather.temperature.value = 11.2;
      grantown.weather.temperature.value = -2.6;

      await displayTemperaturePointsOnMap(map, {
        northYorkMoors: { ...northYorkMoors, points: [fylingdales, whitby] },
        cairngorms: { ...cairngorms, points: [grantown] },
      });

      expect(map.addSource).toHaveBeenCalledWith('weather-points', {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            expectedMarker(fylingdales, '15°C'),
            expectedMarker(whitby, '11°C'),
            expectedMarker(grantown, '-3°C'),
          ],
        },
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
        const setData = vi
          .fn<GeoJSONSource['setData']>()
          .mockResolvedValue(undefined);
        const { map } = createTemperatureMap({ setData });

        await displayTemperaturePointsOnMap(map, nationalParks);

        expect(setData).toHaveBeenCalledExactlyOnceWith(collection);
        expect(map.addSource).not.toHaveBeenCalled();
        expect(map.addLayer).not.toHaveBeenCalled();
      },
    );
  });

  describe('failure test cases', () => {
    it('logs the error without recreating the source or layers when setData throws', async () => {
      const error = new Error('Source update failed');
      const logError = vi.spyOn(console, 'error').mockImplementation(() => {});
      const { map } = createTemperatureMap({
        setData: (): never => {
          throw error;
        },
      });

      await displayTemperaturePointsOnMap(map, weather);

      expect(logError).toHaveBeenCalledWith(expect.objectContaining({ error }));
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
  });
});
