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
    const applyTemperaturePoints = vi.fn();

    renderHook(() =>
      useDisplayTemperaturePoints(
        null,
        temperatureData,
        applyTemperaturePoints,
      ),
    );

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('does not display temperatures while their data is unavailable', () => {
    const applyTemperaturePoints = vi.fn();

    const initializedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayTemperaturePoints(
        initializedMap,
        undefined,
        applyTemperaturePoints,
      ),
    );

    expect(applyTemperaturePoints).not.toHaveBeenCalled();
  });

  it('displays temperatures after the map and data are ready', () => {
    const applyTemperaturePoints = vi.fn();

    const initializedMap = {
      id: 'map',
    };

    renderHook(() =>
      useDisplayTemperaturePoints(
        initializedMap,
        temperatureData,
        applyTemperaturePoints,
      ),
    );

    expect(applyTemperaturePoints).toHaveBeenCalledOnce();
    expect(applyTemperaturePoints).toHaveBeenCalledWith(
      initializedMap,
      temperatureData,
    );
  });
});
