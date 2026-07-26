import { describe, expect, it, vi } from 'vitest';

import type { GeoLocationWeatherData } from '../../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { synchronizeMapDataLayers } from '../../map-runtime/data-layer-lifecycle/utilities/synchronizeMapDataLayers.ts';

const weatherData: GeoLocationWeatherData = {
  generatedAt: '2026-07-25T12:00:00.000Z',
  nationalParks: {},
};

describe('synchronizeMapDataLayers', () => {
  it('initializes and updates the boundary and temperature data layers together', () => {
    const map = { id: 'map' };

    const initializeNationalParkBoundaryLayers = vi.fn();

    const initializeWeatherPointLayers = vi.fn();

    const updateNationalParkBoundarySource = vi.fn();

    const updateWeatherPointSource = vi.fn();

    synchronizeMapDataLayers(map, weatherData, {
      initializeNationalParkBoundaryLayers,
      initializeWeatherPointLayers,
      updateNationalParkBoundarySource,
      updateWeatherPointSource,
    });

    expect(initializeNationalParkBoundaryLayers).toHaveBeenCalledWith(map);
    expect(updateNationalParkBoundarySource).toHaveBeenCalledWith(
      map,
      weatherData,
    );
    expect(initializeWeatherPointLayers).toHaveBeenCalledWith(map);
    expect(updateWeatherPointSource).toHaveBeenCalledWith(map, weatherData);

    const boundaryInitializationOrder =
      initializeNationalParkBoundaryLayers.mock.invocationCallOrder[0];

    const boundaryUpdateOrder =
      updateNationalParkBoundarySource.mock.invocationCallOrder[0];

    const temperatureInitializationOrder =
      initializeWeatherPointLayers.mock.invocationCallOrder[0];

    const temperatureUpdateOrder =
      updateWeatherPointSource.mock.invocationCallOrder[0];

    expect(boundaryInitializationOrder).toBeLessThan(boundaryUpdateOrder);
    expect(boundaryUpdateOrder).toBeLessThan(temperatureInitializationOrder);
    expect(temperatureInitializationOrder).toBeLessThan(temperatureUpdateOrder);
  });
});
