import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Map } from 'maplibre-gl';
import { createAnimatedZoomControl } from '../../adapters/navigation/createAnimatedZoomControl.ts';

const controlMocks = vi.hoisted(() => ({
  defaultZoom: vi.fn(),
  onRemove: vi.fn(),
}));

vi.mock('maplibre-gl', () => ({
  NavigationControl: vi.fn(function () {
    return {
      onAdd: (): HTMLElement => {
        const container = document.createElement('div');
        for (const direction of ['in', 'out']) {
          const button = document.createElement('button');
          button.className = `maplibregl-ctrl-zoom-${direction}`;
          button.append(document.createElement('span'));
          button.addEventListener('click', controlMocks.defaultZoom);
          container.append(button);
        }
        return container;
      },
      onRemove: controlMocks.onRemove,
    };
  }),
}));

describe('createAnimatedZoomControl', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each([
    ['in', 8, 9],
    ['out', 8, 7],
    ['in', 8.5, 9.5],
  ])(
    'animates zoom %s from %s to %s without also invoking the built-in handler',
    (direction, currentZoom, zoom) => {
      const map = {
        getZoom: (): number => currentZoom,
        getMinZoom: (): number => 0,
        getMaxZoom: (): number => 20,
        flyTo: vi.fn(),
      };

      const control = createAnimatedZoomControl({ showCompass: false });

      const container = control.onAdd(map as unknown as Map);

      const icon = container.querySelector(
        `.maplibregl-ctrl-zoom-${direction} span`,
      );

      icon?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

      expect(map.flyTo).toHaveBeenCalledExactlyOnceWith({
        zoom,
        duration: 900,
      });
      expect(controlMocks.defaultZoom).not.toHaveBeenCalled();
    },
  );

  it('removes its zoom listener and delegates cleanup to the built-in control', () => {
    const map = {
      getZoom: (): number => 8,
      getMinZoom: (): number => 0,
      getMaxZoom: (): number => 20,
      flyTo: vi.fn(),
    };

    const control = createAnimatedZoomControl({ showCompass: false });

    const container = control.onAdd(map as unknown as Map);

    control.onRemove(map as unknown as Map);
    container.querySelector('button')?.click();

    expect(map.flyTo).not.toHaveBeenCalled();
    expect(controlMocks.onRemove).toHaveBeenCalledOnce();
    expect(controlMocks.defaultZoom).toHaveBeenCalledOnce();
  });
});
