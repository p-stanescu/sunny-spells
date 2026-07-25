import type {
  WeatherPointFeatureCollection,
  GeoJsonSourceSpecification,
} from '../types/mapGeoJsonTypes.ts';
import type {
  PopulationRankFilter,
  WeatherPointCircleLayerSpecification,
  WeatherPointLabelLayerSpecification,
  WeatherPointLayerMap,
  WeatherPointLayerTier,
} from '../types/mapLayerTypes.ts';
import { createEmptyWeatherPointFeatureCollection } from './createEmptyWeatherPointFeatureCollection.ts';

const WEATHER_POINTS_SOURCE_ID = 'weather-points';

const WEATHER_POINT_LAYER_TIERS: ReadonlyArray<WeatherPointLayerTier> = [
  {
    circleLayerId: 'weather-points-broad-circle',
    labelLayerId: 'weather-points-broad-label',
    maxPopulationRank: 0,
    minZoom: 0,
    maxZoom: 6,
  },
  {
    circleLayerId: 'weather-points-regional-circle',
    labelLayerId: 'weather-points-regional-label',
    maxPopulationRank: 1,
    minZoom: 6,
    maxZoom: 7,
  },
  {
    circleLayerId: 'weather-points-park-circle',
    labelLayerId: 'weather-points-park-label',
    maxPopulationRank: 3,
    minZoom: 7,
    maxZoom: 8.5,
  },
  {
    circleLayerId: 'weather-points-local-circle',
    labelLayerId: 'weather-points-local-label',
    maxPopulationRank: 99,
    minZoom: 8.5,
    maxZoom: 24,
  },
];

export function initializeWeatherPointLayers(map: WeatherPointLayerMap): void {
  const existingWeatherPointSource = map.getSource(WEATHER_POINTS_SOURCE_ID);

  const weatherPointSourceExists = Boolean(existingWeatherPointSource);

  if (weatherPointSourceExists) {
    return;
  }

  const emptyWeatherPointFeatureCollection =
    createEmptyWeatherPointFeatureCollection();

  const weatherPointSourceSpecification: GeoJsonSourceSpecification<WeatherPointFeatureCollection> =
    {
      type: 'geojson',
      data: emptyWeatherPointFeatureCollection,
    };

  map.addSource(WEATHER_POINTS_SOURCE_ID, weatherPointSourceSpecification);

  const addWeatherPointLayerTier = (layerTier: WeatherPointLayerTier): void => {
    const { circleLayerId, labelLayerId, maxPopulationRank, maxZoom, minZoom } =
      layerTier;

    const populationRankFilter: PopulationRankFilter = [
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
        'circle-stroke-width': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          3,
          10,
          4,
        ],
      },
    };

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

    map.addLayer(circleLayer);
    map.addLayer(labelLayer);
  };

  WEATHER_POINT_LAYER_TIERS.forEach(addWeatherPointLayerTier);
}
