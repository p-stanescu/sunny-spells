/** Optional visibility limits for one map-label layer. */
export type MapLabelZoomConfiguration = {
  minZoom?: number;
  maxZoom?: number;
};

export interface MapLabelStyle extends MapLabelZoomConfiguration {
  textSize: unknown;
  iconSize?: unknown;
}

export type MapLabelZoomRange = {
  minimumZoom: number;
  maximumZoom: number;
};

/**
 * The map instance used by label styling.
 *
 * This structural type lists only the map methods this concern calls. It does
 * not create, copy, or wrap the runtime map instance.
 */
export type MapInstance = {
  getLayer(layerId: string): unknown;
  setLayoutProperty(
    layerId: string,
    propertyName: string,
    value: unknown,
  ): unknown;
  setLayerZoomRange(layerId: string, minZoom: number, maxZoom: number): unknown;
};
