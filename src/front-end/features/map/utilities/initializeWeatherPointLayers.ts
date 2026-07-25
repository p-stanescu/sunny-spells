import { createEmptyWeatherPointFeatureCollection } from './createEmptyWeatherPointFeatureCollection.ts';

const WEATHER_POINTS_SOURCE_ID = 'weather-points';

type WeatherPointSourceSpecification = {
  type: 'geojson';
  data: ReturnType<typeof createEmptyWeatherPointFeatureCollection>;
};

type PopulationRankFilter = ['<=', ['get', 'populationRank'], number];

type ZoomValueExpression = [
  'interpolate',
  ['linear'],
  ['zoom'],
  number,
  number,
  number,
  number,
];

type WeatherPointCircleLayerSpecification = {
  id: string;
  type: 'circle';
  source: string;
  minzoom: number;
  maxzoom: number;
  filter: PopulationRankFilter;
  paint: {
    'circle-color': string;
    'circle-radius': ZoomValueExpression;
    'circle-stroke-color': string;
    'circle-stroke-width': ZoomValueExpression;
  };
};

type WeatherPointLabelLayerSpecification = {
  id: string;
  type: 'symbol';
  source: string;
  minzoom: number;
  maxzoom: number;
  filter: PopulationRankFilter;
  layout: {
    'symbol-sort-key': ['get', 'populationRank'];
    'text-allow-overlap': boolean;
    'text-field': ['get', 'temperatureLabel'];
    'text-ignore-placement': boolean;
    'text-offset': [number, number];
    'text-size': ZoomValueExpression;
  };
  paint: {
    'text-color': string;
    'text-halo-blur': number;
    'text-halo-color': string;
    'text-halo-width': number;
  };
};

type WeatherPointLayerMap = {
  getSource(sourceId: string): unknown;
  addSource(sourceId: string, source: WeatherPointSourceSpecification): unknown;
  addLayer(
    layer:
      | WeatherPointCircleLayerSpecification
      | WeatherPointLabelLayerSpecification,
  ): unknown;
};

type WeatherPointLayerTier = Readonly<{
  circleLayerId: string;
  labelLayerId: string;
  maxPopulationRank: number;
  minZoom: number;
  maxZoom: number;
}>;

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
  if (map.getSource(WEATHER_POINTS_SOURCE_ID)) {
    return;
  }

  map.addSource(WEATHER_POINTS_SOURCE_ID, {
    type: 'geojson',
    data: createEmptyWeatherPointFeatureCollection(),
  });

  WEATHER_POINT_LAYER_TIERS.forEach((layerTier) => {
    const populationRankFilter: PopulationRankFilter = [
      '<=',
      ['get', 'populationRank'],
      layerTier.maxPopulationRank,
    ];

    map.addLayer({
      id: layerTier.circleLayerId,
      type: 'circle',
      source: WEATHER_POINTS_SOURCE_ID,
      minzoom: layerTier.minZoom,
      maxzoom: layerTier.maxZoom,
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
    });

    map.addLayer({
      id: layerTier.labelLayerId,
      type: 'symbol',
      source: WEATHER_POINTS_SOURCE_ID,
      minzoom: layerTier.minZoom,
      maxzoom: layerTier.maxZoom,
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
    });
  });
}
