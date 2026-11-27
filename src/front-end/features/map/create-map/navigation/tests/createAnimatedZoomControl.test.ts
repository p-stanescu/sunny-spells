import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Map } from 'maplibre-gl';
import { createAnimatedZoomControl } from '../createAnimatedZoomControl.ts';

describe('createAnimatedZoomControl', () => {
  const map = vi.mockObject(Map.prototype);

  beforeEach(() => {
    vi.clearAllMocks();
    map.getZoom.mockReturnValue(8);
    map.getMinZoom.mockReturnValue(0);
    map.getMaxZoom.mockReturnValue(24);
  });

  it.each([
    ['in', 8, 9],
    ['out', 8, 7],
    ['in', 8.5, 9.5],
  ])(
    'animates zoom %s from %s to %s without also invoking the built-in handler',
    (direction, currentZoom, zoom) => {
      map.getZoom.mockReturnValue(currentZoom);

      const control = createAnimatedZoomControl({ showCompass: false });

      const container = control.onAdd(map);

      const icon = container.querySelector(
        `.maplibregl-ctrl-zoom-${direction} span`,
      );

      expect(icon).not.toBeNull();
      icon?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(map.flyTo).toHaveBeenCalledExactlyOnceWith({
        zoom,
        duration: 900,
      });
      expect(map.zoomIn).not.toHaveBeenCalled();
      expect(map.zoomOut).not.toHaveBeenCalled();
    },
  );

  it('removes the built-in control from the map container', () => {
    const control = createAnimatedZoomControl({ showCompass: false });

    const container = control.onAdd(map);
    document.body.append(container);

    control.onRemove(map);
    expect(container.isConnected).toBe(false);
  });
});
