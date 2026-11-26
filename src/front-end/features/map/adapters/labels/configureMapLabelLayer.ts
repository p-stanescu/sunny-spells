import type { MapInstance, MapLabelStyle } from './types/mapLabelTypes.ts';

/**
 * Configures one existing map-label layer with its text, icon, placement, and
 * zoom rules.
 *
 * @param map - The same map instance constructed by the lifecycle adapter.
 * @param layerId - The identifier of the existing map layer to configure.
 * @param labelStyle - The label presentation rules to apply to the layer.
 * @returns `void`; the matching layer is updated or left unchanged.
 */
export function configureMapLabelLayer(
  map: MapInstance,
  layerId: string,
  labelStyle: MapLabelStyle,
): void {
  const mapLabelLayerExists = map.getLayer(layerId) !== undefined;

  const { iconSize, textSize, minZoom = 0, maxZoom = 24 } = labelStyle;

  if (mapLabelLayerExists === true) {
    map.setLayoutProperty(layerId, 'text-size', textSize);
    map.setLayoutProperty(layerId, 'text-allow-overlap', false);
    map.setLayoutProperty(layerId, 'text-ignore-placement', false);

    map.setLayerZoomRange(layerId, minZoom, maxZoom);
  }

  if (mapLabelLayerExists === true && iconSize !== undefined) {
    map.setLayoutProperty(layerId, 'icon-size', iconSize);
    map.setLayoutProperty(layerId, 'icon-allow-overlap', false);
    map.setLayoutProperty(layerId, 'icon-ignore-placement', false);
  }
}
