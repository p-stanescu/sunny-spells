import { TEMPERATURE_POINTS_SOURCE_ID } from './temperaturePointLayerConfiguration.ts';
import type {
  TemperaturePointCircleLayer,
  TemperaturePointLabelLayer,
  TemperaturePointLayerTier,
} from './temperaturePointTypes.ts';
import { createPopulationRankFilter } from './utilities/createPopulationRankFilter.ts';

/**
 * Creates the blue, white-stroked point layer for one map zoom tier.
 *
 * @param layerTier - The IDs, rank threshold, and zoom range for the tier.
 * @returns A circle-layer specification ready to add to the map.
 */
export function createTemperaturePointCircleLayer(
  layerTier: TemperaturePointLayerTier,
): TemperaturePointCircleLayer {
  const { circleLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const populationRankFilter = createPopulationRankFilter(maxPopulationRank);

  const circleLayer: TemperaturePointCircleLayer = {
    id: circleLayerId,
    type: 'circle',
    source: TEMPERATURE_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: populationRankFilter,
    paint: {
      'circle-color': '#35A6C8',
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 7, 10, 11],
      'circle-stroke-color': '#FFFFFF',
      'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 4],
    },
  };

  return circleLayer;
}

/**
 * Creates the readable, collision-aware temperature label for one zoom tier.
 *
 * @param layerTier - The IDs, rank threshold, and zoom range for the tier.
 * @returns A symbol-layer specification ready to add to the map.
 */
export function createTemperaturePointLabelLayer(
  layerTier: TemperaturePointLayerTier,
): TemperaturePointLabelLayer {
  const { labelLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const populationRankFilter = createPopulationRankFilter(maxPopulationRank);

  const labelLayer: TemperaturePointLabelLayer = {
    id: labelLayerId,
    type: 'symbol',
    source: TEMPERATURE_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: populationRankFilter,
    layout: {
      'symbol-sort-key': ['get', 'populationRank'],
      'text-allow-overlap': false,
      'text-field': ['get', 'temperatureLabel'],
      'text-ignore-placement': false,
      'text-offset': [0.9, 0],
      'text-size': ['interpolate', ['linear'], ['zoom'], 5, 24, 10, 30],
    },
    paint: {
      'text-color': '#1F352D',
      'text-halo-blur': 2,
      'text-halo-color': '#FFFFFF',
      'text-halo-width': 8,
    },
  };

  return labelLayer;
}
