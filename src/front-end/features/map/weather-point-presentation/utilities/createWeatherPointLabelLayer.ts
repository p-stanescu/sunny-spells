import { WEATHER_POINTS_SOURCE_ID } from '../configuration/weatherPointLayerConfiguration.ts';
import type {
  WeatherPointLabelLayerSpecification,
  WeatherPointLayerTier,
} from '../types/weatherPointPresentationTypes.ts';

/**
 * Builds the immutable temperature-label layer specification for one weather
 * zoom tier.
 *
 * @param layerTier - The IDs, population threshold, and zoom range for the tier.
 * @returns A `WeatherPointLabelLayerSpecification` ready for map registration.
 */
export function createWeatherPointLabelLayer(
  layerTier: WeatherPointLayerTier,
): WeatherPointLabelLayerSpecification {
  const { labelLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const populationRankFilter: WeatherPointLabelLayerSpecification['filter'] = [
    '<=',
    ['get', 'populationRank'],
    maxPopulationRank,
  ];

  const labelLayer: WeatherPointLabelLayerSpecification = {
    id: labelLayerId,
    type: 'symbol',
    source: WEATHER_POINTS_SOURCE_ID,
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
      'text-color': '#1f352d',
      'text-halo-blur': 2,
      'text-halo-color': '#ffffff',
      'text-halo-width': 8,
    },
  };

  return labelLayer;
}
