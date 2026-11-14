import type { SymbolLayerSpecification } from 'maplibre-gl';
import type { WeatherDataPoint } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';

/**
 * Stable identifier for the temperature GeoJSON source used by every zoom tier.
 */
export const TEMPERATURE_POINTS_SOURCE_ID = 'weather-points';

export const TEMPERATURE_MARKER_IMAGE_ID = 'temperatures:pin';

/**
 * Population-rank and zoom ranges progressively reveal more temperature
 * points as a user moves from a UK overview to local map detail.
 */
const temperatureZoomRanges = [
  {
    id: 'weather-points-broad-label',
    maxPopulationRank: 0,
    minzoom: 0,
    maxzoom: 6,
  },
  {
    id: 'weather-points-regional-label',
    maxPopulationRank: 1,
    minzoom: 6,
    maxzoom: 7,
  },
  {
    id: 'weather-points-park-label',
    maxPopulationRank: 3,
    minzoom: 7,
    maxzoom: 8.5,
  },
  {
    id: 'weather-points-local-label',
    maxPopulationRank: 99,
    minzoom: 8.5,
    maxzoom: 24,
  },
] satisfies Array<
  Pick<SymbolLayerSpecification, 'id' | 'minzoom' | 'maxzoom'> & {
    maxPopulationRank: WeatherDataPoint['populationRank'];
  }
>;

export const TEMPERATURE_LAYERS: SymbolLayerSpecification[] =
  temperatureZoomRanges.map(
    ({ maxPopulationRank, ...zoomRange }): SymbolLayerSpecification => ({
      ...zoomRange,
      type: 'symbol',
      source: TEMPERATURE_POINTS_SOURCE_ID,
      filter: ['<=', ['get', 'populationRank'], maxPopulationRank],
      layout: {
        'icon-image': TEMPERATURE_MARKER_IMAGE_ID,
        'icon-anchor': 'bottom',
        'icon-padding': 4,
        'text-padding': 4,
        'symbol-sort-key': ['get', 'populationRank'],
        'text-field': ['get', 'temperatureLabel'],
        'text-anchor': 'center',
        'text-font': ['Noto Sans Bold'],
        // The white circle sits 48 pixels above the pin tip at a 16-pixel text size.
        'text-offset': [0, -3],
        'icon-size': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          0.5292,
          10,
          0.7056,
        ],
        'text-size': [
          'interpolate',
          ['linear'],
          ['zoom'],
          5,
          8.4672,
          10,
          11.2896,
        ],
      },
      paint: { 'text-color': '#000000' },
    }),
  );
