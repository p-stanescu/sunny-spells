import type { Map, SymbolLayerSpecification } from 'maplibre-gl';

type SymbolLayout = NonNullable<SymbolLayerSpecification['layout']>;

export type LabelStyle = {
  minZoom: number;
  textSize: NonNullable<SymbolLayout['text-size']>;
  iconSize?: SymbolLayout['icon-size'];
};

export type MapLabelStyle = {
  minZoom?: number;
  maxZoom?: number;
  textSize: unknown;
  iconSize?: unknown;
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
    propertyName: Parameters<Map['setLayoutProperty']>[1],
    value: unknown,
  ): unknown;
  setLayerZoomRange(...args: Parameters<Map['setLayerZoomRange']>): unknown;
};
