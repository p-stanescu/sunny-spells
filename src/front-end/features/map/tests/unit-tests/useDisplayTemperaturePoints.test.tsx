import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { TemperatureData } from '../../temperature-points/temperaturePointTypes.ts';
import { useDisplayTemperaturePoints } from '../../temperature-points/useDisplayTemperaturePoints.ts';

const temperatureData: TemperatureData = {
  generatedAt: '2026-08-01T12:00:00.000Z',
  nationalParks: {},
};

describe('useDisplayTemperaturePoints', () => {
  it('does not display temperatures without a loaded map', () => {
    const displayTemperaturePoints = vi.fn();

    renderHook(() =>
      useDisplayTemperaturePoints(
        null,
        temperatureData,
        displayTemperaturePoints,
      ),
    );

    expect(displayTemperaturePoints).not.toHaveBeenCalled();
  });

  it('does not display temperatures while their data is unavailable', () => {
    const displayTemperaturePoints = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayTemperaturePoints(
        loadedMap,
        undefined,
        displayTemperaturePoints,
      ),
    );

    expect(displayTemperaturePoints).not.toHaveBeenCalled();
  });

  it('displays temperatures after the map and data are ready', () => {
    const displayTemperaturePoints = vi.fn();

    const loadedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayTemperaturePoints(
        loadedMap,
        temperatureData,
        displayTemperaturePoints,
      ),
    );

    expect(displayTemperaturePoints).toHaveBeenCalledOnce();
    expect(displayTemperaturePoints).toHaveBeenCalledWith(
      loadedMap,
      temperatureData,
    );
  });
});
