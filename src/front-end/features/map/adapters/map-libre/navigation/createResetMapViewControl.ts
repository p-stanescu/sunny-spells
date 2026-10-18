import { resetMapView } from '../../../navigate-map/resetMapView.ts';
import { tryCatchThunk } from '../../../../../../result-utils/result.ts';
import type {
  MapView,
  ResetMapViewControl,
  ResettableMap,
} from './types/resetMapViewControlTypes.ts';
export type {
  MapView,
  ResetMapViewControl,
} from './types/resetMapViewControlTypes.ts';
/**
 * Creates a MapLibre-compatible control that restores a supplied map view.
 *
 * The control owns a button with an outward-arrow icon. Pressing the button asks the
 * map port to animate back to the injected bounds and padding, keeping the
 * control independent from a concrete MapLibre constructor.
 *
 * @param defaultMapView - The bounds and padding restored by the control.
 * @param animationSpeed - The fly-to speed measured in screenfuls per second.
 * @returns A control that MapLibre can mount and remove.
 */
export function createResetMapViewControl(
  defaultMapView: MapView,
  animationSpeed: number,
): ResetMapViewControl {
  let map: ResettableMap | undefined;

  let container: HTMLDivElement | undefined;

  let resetButton: HTMLButtonElement | undefined;

  const resetMapToDefaultView = (): void => {
    if (map === undefined) {
      return;
    }

    const animatedDefaultMapView = {
      padding: defaultMapView.padding,
      speed: animationSpeed,
    };

    const initializedMap = map;

    const result = resetMapView({
      restoreOverview: () =>
        tryCatchThunk(() => {
          initializedMap.fitBounds(
            defaultMapView.bounds,
            animatedDefaultMapView,
          );
          return null;
        }),
    });
    if (result.ok === false) throw result.error;
  };

  const onAdd = (initializedMap: ResettableMap): HTMLElement => {
    map = initializedMap;

    container = document.createElement('div');
    container.className = 'maplibregl-ctrl maplibregl-ctrl-group';

    resetButton = document.createElement('button');
    resetButton.type = 'button';
    resetButton.className = 'maplibregl-ctrl-reset-view';
    resetButton.title = 'Reset map to default view';
    resetButton.setAttribute('aria-label', 'Reset map to default view');
    resetButton.addEventListener('click', resetMapToDefaultView);

    const resetIcon = document.createElement('span');
    resetIcon.className = 'maplibregl-ctrl-reset-view-icon';
    resetIcon.setAttribute('aria-hidden', 'true');

    resetButton.append(resetIcon);
    container.append(resetButton);

    return container;
  };

  const onRemove = (): void => {
    if (resetButton !== undefined) {
      resetButton.removeEventListener('click', resetMapToDefaultView);
    }

    if (container !== undefined) {
      container.remove();
    }

    resetButton = undefined;
    container = undefined;
    map = undefined;
  };

  const resetMapViewControl = {
    onAdd,
    onRemove,
  };

  return resetMapViewControl;
}
