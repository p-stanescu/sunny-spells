import { describe, expect, it, vi } from 'vitest';

import { initializeMapOverlays } from '../../map-runtime/overlay-lifecycle/utilities/initializeMapOverlays.ts';

describe('initializeMapOverlays', () => {
  it('initializes the boundary and temperature overlay layers on the same map', () => {
    const map = { id: 'map' };

    const initializeNationalParkBoundaryLayers = vi.fn();

    const initializeWeatherPointLayers = vi.fn();

    initializeMapOverlays(map, {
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
