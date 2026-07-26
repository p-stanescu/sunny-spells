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

export type MapLabelStyler = {
  getLayer(layerId: string): unknown;
  setLayoutProperty(
    layerId: string,
    propertyName: string,
    value: unknown,
  ): unknown;
  setLayerZoomRange(layerId: string, minZoom: number, maxZoom: number): unknown;
};
