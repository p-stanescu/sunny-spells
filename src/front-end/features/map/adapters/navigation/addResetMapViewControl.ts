import type * as maplibregl from 'maplibre-gl';

import { createResetMapViewControl } from './createResetMapViewControl.ts';
import {
  DEFAULT_MAP_VIEW,
  MAP_CONTROL_ANIMATION_SPEED,
} from './mapControlConfiguration.ts';

/**
 * Creates a square-icon control that restores the initial UK map view.
 *
 * This control is attached last because MapLibre inserts bottom-positioned
 * controls in reverse order, placing it above geolocation and zoom.
 *
 * @param map - The actual MapLibre map instance that receives the control.
 * @returns `void`; MapLibre attaches the control to its container.
 */
export function addResetMapViewControl(map: maplibregl.Map): void {
  const resetMapViewControl = createResetMapViewControl(
    DEFAULT_MAP_VIEW,
    MAP_CONTROL_ANIMATION_SPEED,
  );

  const resetMapViewControlPosition = 'bottom-right';

  map.addControl(resetMapViewControl, resetMapViewControlPosition);
}
