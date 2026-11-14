import type { SymbolLayerSpecification } from 'maplibre-gl';

type SymbolLayout = NonNullable<SymbolLayerSpecification['layout']>;

type LabelStyle = {
  minZoom: number;
  textSize: NonNullable<SymbolLayout['text-size']>;
  iconSize?: SymbolLayout['icon-size'];
};

export const TOWN_LABEL_MIN_ZOOM = 8;

/**
 * Defines the visibility and readable sizing rules for labels in the base map.
 * Each interpolation expression contains zoom-level and pixel-size pairs.
 * MapLibre changes the label size linearly between each pair, retains the first
 * size below the first stop, and retains the final size above the last stop.
 * The separate `minZoom` value prevents the layer from displaying below its
 * intended minimum zoom level.
 */
export const MAP_LABEL_STYLES: Readonly<Record<string, LabelStyle>> = {
  label_other: {
    minZoom: 14,
    textSize: ['interpolate', ['linear'], ['zoom'], 14, 13, 17, 19],
  },

  label_village: {
    minZoom: 11,
    textSize: ['interpolate', ['linear'], ['zoom'], 11, 13, 14, 16, 17, 19],
  },

  label_town: {
    minZoom: TOWN_LABEL_MIN_ZOOM,
    textSize: ['interpolate', ['linear'], ['zoom'], 8, 14, 12, 17, 16, 20],
  },

  label_city: {
    minZoom: 5,
    textSize: ['interpolate', ['linear'], ['zoom'], 5, 16, 9, 19, 14, 23],
  },

  label_city_capital: {
    minZoom: 5,
    textSize: ['interpolate', ['linear'], ['zoom'], 5, 17, 9, 20, 14, 24],
  },

  'highway-name-path': {
    minZoom: 15,
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 11, 17, 15, 19, 19],
  },

  'highway-name-minor': {
    minZoom: 13,
    textSize: ['interpolate', ['linear'], ['zoom'], 13, 11, 16, 16, 19, 19],
  },

  'highway-name-major': {
    minZoom: 9,
    textSize: [
      'interpolate',
      ['linear'],
      ['zoom'],
      9,
      20,
      13,
      24,
      16,
      29,
      19,
      34,
    ],
  },

  poi_transit: {
    minZoom: 15,
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 11, 18, 13],
    iconSize: ['interpolate', ['linear'], ['zoom'], 15, 1.4, 18, 1.8],
  },

  poi_r1: {
    minZoom: 16,
    textSize: ['interpolate', ['linear'], ['zoom'], 16, 11, 19, 13],
    iconSize: ['interpolate', ['linear'], ['zoom'], 16, 1.4, 19, 1.8],
  },

  poi_r7: {
    minZoom: 17,
    textSize: ['interpolate', ['linear'], ['zoom'], 17, 11, 20, 13],
    iconSize: ['interpolate', ['linear'], ['zoom'], 17, 1.4, 20, 1.8],
  },

  poi_r20: {
    minZoom: 18,
    textSize: ['interpolate', ['linear'], ['zoom'], 18, 11, 21, 13],
    iconSize: ['interpolate', ['linear'], ['zoom'], 18, 1.4, 21, 1.8],
  },
};
