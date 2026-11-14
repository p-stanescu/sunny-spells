import type { GeoJSONSource } from 'maplibre-gl';
import type { FeatureCollection, Point } from 'geojson';
import type { WeatherDataNationalParks } from '../../../../back-end/application/weather-data-cache/types/weatherDataCacheTypes.ts';
import { logger } from '../../../../logger-utils/createLogger.ts';
import { formatTemperatureCelsius } from '../../../utilities/formatTemperatureCelsius.ts';
import type { TemperaturePointMap } from './types/temperatureRenderingTypes.ts';
import { NATIONAL_PARK_BOUNDARY_LABEL_LAYER } from '../adapters/national-parks/nationalParkBoundaryLayerConfiguration.ts';
import { createTemperaturePointLayer } from './createTemperaturePointLayer.ts';
import {
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';

/**
 * Converts weather into GeoJSON, creates layers once, and updates the source.
 * Invocation failures are logged here; rendering errors reach the map's error listener.
 */
export async function displayTemperaturePointsOnMap(
  map: TemperaturePointMap,
  nationalParks: Readonly<Partial<WeatherDataNationalParks>>,
): Promise<void> {
  try {
    const weatherDataPoints = Object.values(nationalParks).flatMap(
      ({ points }) => points,
    );

    const temperaturePoints: FeatureCollection<
      Point,
      {
        populationRank: number;
        temperatureLabel: string;
      }
    > = {
      type: 'FeatureCollection',
      features: weatherDataPoints.map(
        ({ coordinate, populationRank, weather }) => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [coordinate.lon, coordinate.lat],
          },
          properties: {
            populationRank,
            temperatureLabel: formatTemperatureCelsius(
              weather.temperature.value,
            ),
          },
        }),
      ),
    };

    const temperatureSource = map.getSource<GeoJSONSource>(
      TEMPERATURE_POINTS_SOURCE_ID,
    );

    if (temperatureSource !== undefined) {
      return await temperatureSource.setData(temperaturePoints);
    }

    map.addSource(TEMPERATURE_POINTS_SOURCE_ID, {
      type: 'geojson',
      data: temperaturePoints,
    });

    // Keep park names above temperature markers in the label placement priority.
    const parkLabelLayerId = map.getLayer(
      NATIONAL_PARK_BOUNDARY_LABEL_LAYER.id,
    )?.id;

    for (const layerTier of TEMPERATURE_POINT_LAYER_TIERS) {
      const temperatureLayer = createTemperaturePointLayer(layerTier);
      map.addLayer(temperatureLayer, parkLabelLayerId);
    }
  } catch (error: unknown) {
    logger.error('Unable to display map temperatures', { error });
  }
}
