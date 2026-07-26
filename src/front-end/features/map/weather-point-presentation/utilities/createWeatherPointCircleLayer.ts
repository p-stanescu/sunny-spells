import { WEATHER_POINTS_SOURCE_ID } from '../configuration/weatherPointLayerConfiguration.ts';
import type {
  WeatherPointCircleLayerSpecification,
  WeatherPointLayerTier,
} from '../types/weatherPointPresentationTypes.ts';

/**
 * Builds the immutable circle-layer specification for one weather zoom tier.
 *
 * @param layerTier - The IDs, population threshold, and zoom range for the tier.
 * @returns A `WeatherPointCircleLayerSpecification` ready for map registration.
 */
export function createWeatherPointCircleLayer(
  layerTier: WeatherPointLayerTier,
): WeatherPointCircleLayerSpecification {
  const { circleLayerId, maxPopulationRank, maxZoom, minZoom } = layerTier;

  const populationRankFilter: WeatherPointCircleLayerSpecification['filter'] = [
    '<=',
    ['get', 'populationRank'],
    maxPopulationRank,
  ];

  const circleLayer: WeatherPointCircleLayerSpecification = {
    id: circleLayerId,
    type: 'circle',
    source: WEATHER_POINTS_SOURCE_ID,
    minzoom: minZoom,
    maxzoom: maxZoom,
    filter: populationRankFilter,
    paint: {
      'circle-color': '#35a6c8',
      'circle-radius': ['interpolate', ['linear'], ['zoom'], 5, 7, 10, 11],
      'circle-stroke-color': '#ffffff',
      'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 4],
    },
  };

  return circleLayer;
}
