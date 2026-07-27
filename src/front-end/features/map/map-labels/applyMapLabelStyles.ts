import { configureMapLabelLayer } from './configureMapLabelLayer.ts';
import { MAP_LABEL_STYLES } from './mapLabelStyleConfiguration.ts';
import type { MapLabelStyler } from './mapLabelTypes.ts';

/**
 * Applies the configured text, icon, placement, and zoom rules to every
 * matching label layer in the current map style.
 *
 * A map layer is a named set of rendering rules that selects geographic
 * features from a data source and determines how they appear on the map.
 * Label layers render text or icons for features such as towns, roads, and
 * points of interest. This function only configures layers that already exist;
 * it does not create map layers or provide their source data.
 *
 * @param map - The `MapLabelStyler` port used to inspect and update map layers.
 * @returns `void`; existing map layers are updated through the supplied port.
 */
export function applyMapLabelStyles(map: MapLabelStyler): void {
  const configuredLayerStyles = Object.entries(MAP_LABEL_STYLES);

  for (const [layerId, labelStyle] of configuredLayerStyles) {
    configureMapLabelLayer(map, layerId, labelStyle);
  }
}
