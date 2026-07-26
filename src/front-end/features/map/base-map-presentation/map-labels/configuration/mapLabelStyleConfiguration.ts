import type { MapLabelStyle } from '../types/mapLabelTypes.ts';

/**
 * Defines the visibility and readable sizing rules for labels in the base map.
 * Each interpolation expression contains zoom-level and pixel-size pairs.
 * MapLibre changes the label size linearly between each pair, retains the first
 * size below the first stop, and retains the final size above the last stop.
 * The separate `minZoom` value prevents the layer from displaying below its
 * intended minimum zoom level.
 */
export const MAP_LABEL_STYLES: Readonly<Record<string, MapLabelStyle>> = {
  label_other: {
    minZoom: 14,
    textSize: ['interpolate', ['linear'], ['zoom'], 14, 24, 17, 34],
  },

  label_village: {
    minZoom: 11,
    textSize: ['interpolate', ['linear'], ['zoom'], 11, 24, 14, 29, 17, 34],
  },

  label_town: {
    minZoom: 8,
    textSize: ['interpolate', ['linear'], ['zoom'], 8, 26, 12, 31, 16, 36],
  },

  label_city: {
    minZoom: 5,
    textSize: ['interpolate', ['linear'], ['zoom'], 5, 29, 9, 34, 14, 41],
  },

  label_city_capital: {
    minZoom: 5,
    textSize: ['interpolate', ['linear'], ['zoom'], 5, 31, 9, 36, 14, 43],
  },

  'highway-name-path': {
    minZoom: 15,
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 20, 17, 28, 19, 34],
  },

  'highway-name-minor': {
    minZoom: 13,
    textSize: ['interpolate', ['linear'], ['zoom'], 13, 20, 16, 29, 19, 34],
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
    textSize: ['interpolate', ['linear'], ['zoom'], 15, 18, 18, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 15, 1.4, 18, 1.8],
  },

  poi_r1: {
    minZoom: 16,
    textSize: ['interpolate', ['linear'], ['zoom'], 16, 18, 19, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 16, 1.4, 19, 1.8],
  },

  poi_r7: {
    minZoom: 17,
    textSize: ['interpolate', ['linear'], ['zoom'], 17, 18, 20, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 17, 1.4, 20, 1.8],
  },

  poi_r20: {
    minZoom: 18,
    textSize: ['interpolate', ['linear'], ['zoom'], 18, 18, 21, 24],
    iconSize: ['interpolate', ['linear'], ['zoom'], 18, 1.4, 21, 1.8],
  },
};
