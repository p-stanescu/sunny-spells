import {
  AttributionControl,
  GeolocateControl,
  type IControl,
  type Map,
} from 'maplibre-gl';
import { createAnimatedZoomControl } from './createAnimatedZoomControl.ts';
import { createResetMapViewControl } from './createResetMapViewControl.ts';
import {
  DEFAULT_MAP_VIEW,
  MAP_CONTROL_ANIMATION_SPEED,
} from './mapControlConfiguration.ts';

/** Bottom controls are inserted in reverse order: reset, location, then zoom. */
export function addMapControls(map: Map): void {
  map.addControl(new AttributionControl(), 'top-right');

  const geolocateControl = new GeolocateControl({
    positionOptions: {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 10_000,
    },
    fitBoundsOptions: { maxZoom: 15, speed: MAP_CONTROL_ANIMATION_SPEED },
    trackUserLocation: false,
    showAccuracyCircle: true,
    showUserLocation: true,
  });

  const controls: ReadonlyArray<IControl> = [
    createAnimatedZoomControl({ showCompass: false }),
    geolocateControl,
    createResetMapViewControl(DEFAULT_MAP_VIEW, MAP_CONTROL_ANIMATION_SPEED),
  ];

  for (const control of controls) {
    map.addControl(control, 'bottom-right');
  }
}
