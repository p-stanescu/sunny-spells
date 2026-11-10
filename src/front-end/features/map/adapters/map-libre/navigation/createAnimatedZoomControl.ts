import { calculateNextZoom } from './calculateNextZoom.ts';
import type { ZoomDirection } from './types/navigationTypes.ts';
import {
  NavigationControl,
  type Map,
  type IControl,
  type NavigationControlOptions,
} from 'maplibre-gl';

function animateZoom(map: Map, direction: ZoomDirection): void {
  const zoom = calculateNextZoom({
    direction,
    currentZoom: map.getZoom(),
    minimumZoom: map.getMinZoom(),
    maximumZoom: map.getMaxZoom(),
  });

  const zoomAnimationOptions = { zoom, duration: 900 };

  map.flyTo(zoomAnimationOptions);
}

/** Keeps the built-in buttons and accessibility while animating zoom changes. */
export function createAnimatedZoomControl(
  options: NavigationControlOptions,
): IControl {
  const navigationControl = new NavigationControl(options);

  let removeZoomListeners: (() => void) | undefined;

  const onAdd = (map: Map): HTMLElement => {
    const controlContainer = navigationControl.onAdd(map);

    const zoomInButton = controlContainer.querySelector<HTMLButtonElement>(
      '.maplibregl-ctrl-zoom-in',
    );

    const zoomOutButton = controlContainer.querySelector<HTMLButtonElement>(
      '.maplibregl-ctrl-zoom-out',
    );

    const handleZoomIn = (event: MouseEvent): void => {
      if (zoomInButton?.disabled === false) {
        event.stopImmediatePropagation();
        animateZoom(map, 'in');
      }
    };

    const handleZoomOut = (event: MouseEvent): void => {
      if (zoomOutButton?.disabled === false) {
        event.stopImmediatePropagation();
        animateZoom(map, 'out');
      }
    };

    zoomInButton?.addEventListener('click', handleZoomIn, true);
    zoomOutButton?.addEventListener('click', handleZoomOut, true);

    removeZoomListeners = (): void => {
      zoomInButton?.removeEventListener('click', handleZoomIn, true);
      zoomOutButton?.removeEventListener('click', handleZoomOut, true);
    };

    return controlContainer;
  };

  const onRemove = (): void => {
    removeZoomListeners?.();
    removeZoomListeners = undefined;
    navigationControl.onRemove();
  };

  const animatedZoomControl = { onAdd, onRemove };

  return animatedZoomControl;
}
