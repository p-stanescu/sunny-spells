import { Map, type IControl } from 'maplibre-gl';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createResetMapViewControl } from '../createResetMapViewControl.ts';
import type { MapView } from '../types/resetMapViewControlTypes.ts';

describe('createResetMapViewControl', () => {
  const defaultMapView: MapView = {
    bounds: [
      [-11, 49.8],
      [2, 61],
    ],
    padding: 32,
  };

  const animationSpeed = 1.2;
  let map: Map;

  let control: IControl;

  beforeEach(() => {
    map = vi.mockObject(Map.prototype);
    control = createResetMapViewControl(defaultMapView, animationSpeed);
  });

  it('renders an accessible outward-arrow button that restores the default view', () => {
    const container = control.onAdd(map);

    const resetButton = container.querySelector('button');

    expect(container.className).toBe('maplibregl-ctrl maplibregl-ctrl-group');
    expect(resetButton).not.toBeNull();
    expect(
      resetButton?.querySelector('span')?.getAttribute('aria-hidden'),
    ).toBe('true');
    expect(resetButton?.getAttribute('aria-label')).toBe(
      'Reset map to default view',
    );

    resetButton?.click();

    expect(map.fitBounds).toHaveBeenCalledExactlyOnceWith(
      defaultMapView.bounds,
      {
        padding: defaultMapView.padding,
        speed: animationSpeed,
      },
    );
  });

  it('removes its DOM when MapLibre removes the control', () => {
    const container = control.onAdd(map);
    document.body.append(container);

    control.onRemove(map);

    expect(container.isConnected).toBe(false);
  });

  it('can be removed safely before MapLibre adds it', () => {
    expect(() => control.onRemove(map)).not.toThrow();
  });
});
