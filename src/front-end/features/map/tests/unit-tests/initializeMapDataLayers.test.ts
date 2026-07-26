import { describe, expect, it, vi } from 'vitest';

import { initializeMapDataLayers } from '../../map-runtime/data-layer-lifecycle/utilities/initializeMapDataLayers.ts';

describe('initializeMapDataLayers', () => {
  it('initializes the boundary and temperature data layers on the same map', () => {
    const map = { id: 'map' };

    const initializeNationalParkBoundaryLayers = vi.fn();

    const initializeWeatherPointLayers = vi.fn();

    initializeMapDataLayers(map, {
      initializeNationalParkBoundaryLayers,
      initializeWeatherPointLayers,
    });

    expect(initializeNationalParkBoundaryLayers).toHaveBeenCalledOnce();
    expect(initializeNationalParkBoundaryLayers).toHaveBeenCalledWith(map);
    expect(initializeWeatherPointLayers).toHaveBeenCalledOnce();
    expect(initializeWeatherPointLayers).toHaveBeenCalledWith(map);
    expect(
      initializeNationalParkBoundaryLayers.mock.invocationCallOrder[0],
    ).toBeLessThan(initializeWeatherPointLayers.mock.invocationCallOrder[0]);
  });
});
