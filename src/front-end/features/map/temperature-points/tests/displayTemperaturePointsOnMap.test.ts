import type { GeoJSONSource } from 'maplibre-gl';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createWeatherDataTestData } from '../../../../../back-end/application/weather-data-cache/tests/createWeatherDataTestData.ts';
import { displayTemperaturePointsOnMap } from '../displayTemperaturePointsOnMap.ts';
import { createTemperatureMap } from './fixtures/createTemperatureMap.ts';
import { temperatures } from './fixtures/temperaturePoints.ts';
import { createWeatherData } from './fixtures/weatherData.ts';

const weather = createWeatherData(15).nationalParks;

const parkLabelLayer = { id: 'national-park-boundaries-label' };

describe('displayTemperaturePointsOnMap', () => {
  afterEach(() => vi.restoreAllMocks());

  describe('success test cases', () => {
    it.each([undefined, parkLabelLayer])(
      'adds temperature layers in order when the park label layer is %j',
      async (layer) => {
        const { map } = createTemperatureMap();
        vi.mocked(map.getLayer, { partial: true }).mockReturnValue(layer);

        await displayTemperaturePointsOnMap(map, weather);

        // The weather source must exist before any layer can use it.
        expect(map.getSource).toHaveBeenCalledWith('weather-points');
        expect(map.addSource).toHaveBeenCalledWith('weather-points', {
          type: 'geojson',
          data: temperatures,
        });
        expect(map.addSource).toHaveBeenCalledBefore(map.addLayer);

        // Add layers from broad to local, below park names when present.
        expect(map.getLayer).toHaveBeenCalledWith(parkLabelLayer.id);
        expect(map.addLayer.mock.calls).toMatchObject([
          [{ id: 'weather-points-broad-label' }, layer?.id],
          [{ id: 'weather-points-regional-label' }, layer?.id],
          [{ id: 'weather-points-park-label' }, layer?.id],
          [{ id: 'weather-points-local-label' }, layer?.id],
        ]);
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

      const expectedTemperatures: typeof temperatures = {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [-0.66999, 54.35857] },
            properties: { populationRank: 0, temperatureLabel: '15°C' },
          },
          {
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [-0.6149, 54.4877] },
            properties: { populationRank: 1, temperatureLabel: '11°C' },
          },
          {
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [-3.60963, 57.33041] },
            properties: { populationRank: 2, temperatureLabel: '-3°C' },
          },
        ],
      };

      expect(map.addSource).toHaveBeenCalledWith('weather-points', {
        type: 'geojson',
        data: expectedTemperatures,
      });
    });

    it('updates and clears readings without recreating the source or layers', async () => {
      const setData = vi
        .fn<GeoJSONSource['setData']>()
        .mockResolvedValue(undefined);

      const { map } = createTemperatureMap({ setData });

      await displayTemperaturePointsOnMap(map, weather);
      expect(setData).toHaveBeenCalledExactlyOnceWith(temperatures);

      await displayTemperaturePointsOnMap(map, {});
      expect(setData).toHaveBeenCalledTimes(2);
      expect(setData).toHaveBeenLastCalledWith({
        type: 'FeatureCollection',
        features: [],
      });
      expect(map.addSource).not.toHaveBeenCalled();
      expect(map.addLayer).not.toHaveBeenCalled();
    });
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
