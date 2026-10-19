import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Map } from 'maplibre-gl';
import { createAnimatedNavigationControl } from '../../adapters/map-libre/navigation/createAnimatedNavigationControl.ts';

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

describe('createAnimatedNavigationControl', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each([
    ['in', 9],
    ['out', 7],
  ])(
    'animates zoom %s without also invoking the built-in handler',
    (direction, zoom) => {
      const map = {
        getZoom: (): number => 8,
        getMinZoom: (): number => 0,
        getMaxZoom: (): number => 20,
        flyTo: vi.fn(),
      };

      const control = createAnimatedNavigationControl({ showCompass: false });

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

    const control = createAnimatedNavigationControl({ showCompass: false });

    const container = control.onAdd(map as unknown as Map);

    control.onRemove(map as unknown as Map);
    container.querySelector('button')?.click();

    expect(map.flyTo).not.toHaveBeenCalled();
    expect(controlMocks.onRemove).toHaveBeenCalledOnce();
    expect(controlMocks.defaultZoom).toHaveBeenCalledOnce();
  });
});
