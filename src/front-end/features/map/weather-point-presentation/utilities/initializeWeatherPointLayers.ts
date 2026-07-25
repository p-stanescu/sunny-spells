import {
  WEATHER_POINT_LAYER_TIERS,
  WEATHER_POINTS_SOURCE_ID,
} from '../configuration/weatherPointLayerConfiguration.ts';
import type { WeatherPointGeoJsonSourceSpecification } from '../types/weatherPointGeoJsonTypes.ts';
import type {
  WeatherPointLayerMap,
  WeatherPointLayerTier,
} from '../types/weatherPointPresentationTypes.ts';
import { createEmptyWeatherPointFeatureCollection } from './createEmptyWeatherPointFeatureCollection.ts';
import { createWeatherPointCircleLayer } from './createWeatherPointCircleLayer.ts';
import { createWeatherPointLabelLayer } from './createWeatherPointLabelLayer.ts';

export function initializeWeatherPointLayers(map: WeatherPointLayerMap): void {
  const existingWeatherPointSource = map.getSource(WEATHER_POINTS_SOURCE_ID);

  const weatherPointSourceExists = Boolean(existingWeatherPointSource);

  if (weatherPointSourceExists) {
    return;
  }

  const emptyWeatherPointFeatureCollection =
    createEmptyWeatherPointFeatureCollection();

  const weatherPointSourceSpecification: WeatherPointGeoJsonSourceSpecification =
    {
      type: 'geojson',
      data: emptyWeatherPointFeatureCollection,
    };

  map.addSource(WEATHER_POINTS_SOURCE_ID, weatherPointSourceSpecification);

  const addWeatherPointLayerTier = (layerTier: WeatherPointLayerTier): void => {
    const circleLayer = createWeatherPointCircleLayer(layerTier);

    const labelLayer = createWeatherPointLabelLayer(layerTier);

    map.addLayer(circleLayer);
    map.addLayer(labelLayer);
  };

  WEATHER_POINT_LAYER_TIERS.forEach(addWeatherPointLayerTier);
}
