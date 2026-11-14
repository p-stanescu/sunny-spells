import type {
  MapView,
  ResetMapViewControl,
} from './types/resetMapViewControlTypes.ts';
export type {
  MapView,
  ResetMapViewControl,
} from './types/resetMapViewControlTypes.ts';

/** Owns its DOM through MapLibre's onAdd/onRemove control lifecycle. */
export function createResetMapViewControl(
  defaultMapView: MapView,
  animationSpeed: number,
): ResetMapViewControl {
  const container = document.createElement('div');
  container.className = 'maplibregl-ctrl maplibregl-ctrl-group';

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.className = 'maplibregl-ctrl-reset-view';
  resetButton.title = 'Reset map to default view';
  resetButton.setAttribute('aria-label', 'Reset map to default view');

  const resetIcon = document.createElement('span');
  resetIcon.className = 'maplibregl-ctrl-reset-view-icon';
  resetIcon.setAttribute('aria-hidden', 'true');

  resetButton.append(resetIcon);
  container.append(resetButton);

  return {
    onAdd(map): HTMLElement {
      resetButton.onclick = (): void => {
        map.fitBounds(defaultMapView.bounds, {
          padding: defaultMapView.padding,
          speed: animationSpeed,
        });
      };

      return container;
    },
    onRemove(): void {
      resetButton.onclick = null;
      container.remove();
    },
  };
}
