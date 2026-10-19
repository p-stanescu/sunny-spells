import { calculateNextZoom } from './calculateNextZoom.ts';
import {
  NavigationControl,
  type Map,
  type IControl,
  type NavigationControlOptions,
} from 'maplibre-gl';

import type { AnimatedNavigationControlState } from './types/animatedNavigationControlTypes.ts';

function animateZoom(
  state: AnimatedNavigationControlState,
  event: MouseEvent,
): void {
  const target = event.target;

  const map = state.controlledMap;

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

function onAdd(
  state: AnimatedNavigationControlState,
  zoomClickHandler: (event: MouseEvent) => void,
  map: Map,
): HTMLElement {
  state.controlledMap = map;

  const controlContainer = state.navigationControl.onAdd(map);

  state.controlContainer = controlContainer;
  controlContainer.addEventListener('click', zoomClickHandler, true);

  return controlContainer;
}

function onRemove(
  state: AnimatedNavigationControlState,
  zoomClickHandler: (event: MouseEvent) => void,
): void {
  state.controlContainer?.removeEventListener('click', zoomClickHandler, true);
  state.controlContainer = undefined;
  state.controlledMap = undefined;
  state.navigationControl.onRemove();
}

/** Keeps the built-in buttons and accessibility while animating zoom changes. */
export function createAnimatedNavigationControl(
  options: NavigationControlOptions,
): IControl {
  const navigationControl = new NavigationControl(options);

  const state: AnimatedNavigationControlState = {
    navigationControl,
    controlContainer: undefined,
    controlledMap: undefined,
  };

  const zoomClickHandler = animateZoom.bind(null, state);

  const animatedNavigationControl = {
    onAdd: onAdd.bind(null, state, zoomClickHandler),
    onRemove: onRemove.bind(null, state, zoomClickHandler),
  };

  return animatedNavigationControl;
}
