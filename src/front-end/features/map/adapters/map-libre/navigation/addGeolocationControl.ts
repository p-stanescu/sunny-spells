import * as maplibregl from 'maplibre-gl';

import { MAP_CONTROL_ANIMATION_SPEED } from './mapControlConfiguration.ts';

/**
 * Creates a target-shaped control that asks the browser for the user's current
 * position and moves the map camera to that location when pressed.
 *
 * The control is added after the navigation control because MapLibre inserts
 * bottom-positioned controls in reverse order. This places geolocation above
 * the zoom buttons in the bottom-right control stack.
 *
 * @param map - The actual MapLibre map instance that receives the control.
 * @returns `void`; MapLibre attaches the control to its container.
 */
export function addGeolocationControl(map: maplibregl.Map): void {
  const geolocationControlOptions = {
    positionOptions: {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10_000,
    },
    fitBoundsOptions: {
      maxZoom: 15,
      speed: MAP_CONTROL_ANIMATION_SPEED,
    },
    trackUserLocation: false,
    showAccuracyCircle: true,
    showUserLocation: true,
  };

  const geolocationControl = new maplibregl.GeolocateControl(
    geolocationControlOptions,
  );

  const geolocationControlPosition = 'bottom-right';

  map.addControl(geolocationControl, geolocationControlPosition);
}
