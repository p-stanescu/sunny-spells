import type { MapLabelStyle, MapLabelStyler } from '../types/mapLabelTypes.ts';
import { MAP_LABEL_STYLES } from '../configuration/mapLabelStyleConfiguration.ts';
import { resolveMapLabelZoomRange } from './resolveMapLabelZoomRange.ts';

/**
 * Applies the configured text, icon, placement, and zoom rules to every
 * matching label layer in the current map style.
 *
 * @param map - The `MapLabelStyler` port used to inspect and update map layers.
 * @returns `void`; existing map layers are updated through the supplied port.
 */
export function applyMapLabelStyles(map: MapLabelStyler): void {
  const configuredLayerStyles = Object.entries(MAP_LABEL_STYLES);

  /**
   * Applies one configured label style when its target layer exists.
   *
   * @param configuredLayerStyle - A layer ID paired with its `MapLabelStyle`.
   * @returns `void`; the matching layer is updated or left unchanged.
   */
  const applyLabelStyle = ([layerId, labelStyle]: [
    string,
    MapLabelStyle,
  ]): void => {
    const mapLayer = map.getLayer(layerId);

    const layerExists = Boolean(mapLayer);

    if (!layerExists) {
      return;
    }

    const { iconSize, textSize } = labelStyle;

    const hasIconSize = iconSize !== undefined;

    const mapLabelZoomRange = resolveMapLabelZoomRange(labelStyle);

    const { maximumZoom, minimumZoom } = mapLabelZoomRange;

    map.setLayoutProperty(layerId, 'text-size', textSize);
    map.setLayoutProperty(layerId, 'text-allow-overlap', false);
    map.setLayoutProperty(layerId, 'text-ignore-placement', false);

    if (hasIconSize) {
      map.setLayoutProperty(layerId, 'icon-size', iconSize);
      map.setLayoutProperty(layerId, 'icon-allow-overlap', false);
      map.setLayoutProperty(layerId, 'icon-ignore-placement', false);
    }

    map.setLayerZoomRange(layerId, minimumZoom, maximumZoom);
  };

  configuredLayerStyles.forEach(applyLabelStyle);
}
