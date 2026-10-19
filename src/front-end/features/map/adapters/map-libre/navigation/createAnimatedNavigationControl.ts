import { calculateNextZoom } from './calculateNextZoom.ts';
import {
  NavigationControl,
  type Map,
  type IControl,
  type NavigationControlOptions,
} from 'maplibre-gl';

function animateZoom(map: Map | undefined, event: MouseEvent): void {
  const target = event.target;

  if (!(target instanceof Element) || !map) return;

  const button = target.closest('button');
  if (!button || button.disabled) return;

  const zoomIn = button.classList.contains('maplibregl-ctrl-zoom-in');

  const zoomOut = button.classList.contains('maplibregl-ctrl-zoom-out');
  if (!zoomIn && !zoomOut) return;

  event.stopImmediatePropagation();
  const zoom = calculateNextZoom({
    direction: zoomIn ? 'in' : 'out',
    currentZoom: map.getZoom(),
    minimumZoom: map.getMinZoom(),
    maximumZoom: map.getMaxZoom(),
  });

  const zoomAnimationOptions = { zoom, duration: 900 };

  map.flyTo(zoomAnimationOptions);
}

/** Keeps the built-in buttons and accessibility while animating zoom changes. */
export function createAnimatedNavigationControl(
  options: NavigationControlOptions,
): IControl {
  const navigationControl = new NavigationControl(options);

  let controlContainer: HTMLElement | undefined;

  let controlledMap: Map | undefined;

  const zoomClickHandler = (event: MouseEvent): void => {
    animateZoom(controlledMap, event);
  };

  const onAdd = (map: Map): HTMLElement => {
    controlledMap = map;
    controlContainer = navigationControl.onAdd(map);
    controlContainer.addEventListener('click', zoomClickHandler, true);

    return controlContainer;
  };

  const onRemove = (): void => {
    controlContainer?.removeEventListener('click', zoomClickHandler, true);
    controlContainer = undefined;
    controlledMap = undefined;
    navigationControl.onRemove();
  };

  const animatedNavigationControl = { onAdd, onRemove };

  return animatedNavigationControl;
}
