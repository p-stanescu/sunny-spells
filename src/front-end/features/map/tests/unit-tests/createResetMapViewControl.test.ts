import { describe, expect, it, vi } from 'vitest';

import {
  createResetMapViewControl,
  type MapView,
} from '../../map-lifecycle/adapters/map-libre/createResetMapViewControl.ts';

describe('createResetMapViewControl', () => {
  it('renders an accessible square-icon button that restores the default view', () => {
    const defaultMapView: MapView = {
      bounds: [
        [-11, 49.8],
        [2, 61],
      ],
      padding: 32,
    };

    const map = {
      fitBounds: vi.fn(),
    };

    const animationSpeed = 1.2;

    const control = createResetMapViewControl(defaultMapView, animationSpeed);

    const container = control.onAdd(map);

    const resetButton = container.querySelector('button');

    const squareIcon = container.querySelector(
      '.maplibregl-ctrl-reset-view-icon',
    );

    expect(container.className).toBe('maplibregl-ctrl maplibregl-ctrl-group');
    expect(resetButton).not.toBeNull();
    expect(squareIcon).not.toBeNull();
    expect(resetButton?.getAttribute('aria-label')).toBe(
      'Reset map to default view',
    );

    resetButton?.click();

    expect(map.fitBounds).toHaveBeenCalledOnce();
    expect(map.fitBounds).toHaveBeenCalledWith(defaultMapView.bounds, {
      padding: defaultMapView.padding,
      speed: animationSpeed,
    });
  });

  it('removes its DOM and click listener when MapLibre removes the control', () => {
    const defaultMapView: MapView = {
      bounds: [
        [-11, 49.8],
        [2, 61],
      ],
      padding: 32,
    };

    const map = {
      fitBounds: vi.fn(),
    };

    const control = createResetMapViewControl(defaultMapView, 1.2);

    const container = control.onAdd(map);

    const resetButton = container.querySelector('button');

    document.body.append(container);

    control.onRemove();

    resetButton?.click();

    expect(container.isConnected).toBe(false);
    expect(map.fitBounds).not.toHaveBeenCalled();
  });

  it('can be removed safely before MapLibre adds it', () => {
    const control = createResetMapViewControl(
      {
        bounds: [
          [-11, 49.8],
          [2, 61],
        ],
        padding: 32,
      },
      1.2,
    );

    expect(() => {
      control.onRemove();
    }).not.toThrow();
  });
});
