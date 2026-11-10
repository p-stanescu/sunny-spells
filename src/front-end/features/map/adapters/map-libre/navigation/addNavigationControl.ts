import type * as maplibregl from 'maplibre-gl';

import { createAnimatedZoomControl } from './createAnimatedZoomControl.ts';

/**
 * Creates a navigation control with zoom buttons but no compass and asks the
 * supplied map instance to attach that control at the bottom-right.
 *
 * @param map - The actual MapLibre map instance that receives the control.
 * @returns `void`; MapLibre attaches the control to its container.
 */
export function addNavigationControl(map: maplibregl.Map): void {
  const navigationControlOptions = {
    showCompass: false,
  };

  const animatedZoomControl = createAnimatedZoomControl(
    navigationControlOptions,
  );

  const navigationControlPosition = 'bottom-right';

  map.addControl(animatedZoomControl, navigationControlPosition);
}
