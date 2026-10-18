import { changeMapZoom } from '../../../navigate-map/changeMapZoom.ts';
import { tryCatchThunk } from '../../../../../../result-utils/result.ts';
import { NavigationControl, type Map } from 'maplibre-gl';

/** Keeps the built-in buttons and accessibility while animating zoom changes. */
export class AnimatedNavigationControl extends NavigationControl {
  private controlContainer: HTMLElement | undefined;
  private controlledMap: Map | undefined;

  private animateZoom = (event: MouseEvent): void => {
    const target = event.target;

    const map = this.controlledMap;

    if (!(target instanceof Element) || !map) return;

    const button = target.closest('button');
    if (!button || button.disabled) return;

    const zoomIn = button.classList.contains('maplibregl-ctrl-zoom-in');

    const zoomOut = button.classList.contains('maplibregl-ctrl-zoom-out');
    if (!zoomIn && !zoomOut) return;

    event.stopImmediatePropagation();
    const result = changeMapZoom({
      direction: zoomIn ? 'in' : 'out',
      currentZoom: map.getZoom(),
      minimumZoom: map.getMinZoom(),
      maximumZoom: map.getMaxZoom(),
      changeZoom: (zoom) =>
        tryCatchThunk(() => {
          map.flyTo({ zoom, duration: 900 });
          return null;
        }),
    });
    if (result.ok === false) throw result.error;
  };

  override onAdd(map: Map): HTMLElement {
    this.controlledMap = map;
    this.controlContainer = super.onAdd(map);
    this.controlContainer.addEventListener('click', this.animateZoom, true);
    return this.controlContainer;
  }

  override onRemove(): void {
    this.controlContainer?.removeEventListener('click', this.animateZoom, true);
    this.controlContainer = undefined;
    this.controlledMap = undefined;
    super.onRemove();
  }
}
