import type { GeoJSONSource, GeoJSONSourceSpecification } from 'maplibre-gl';
import type {
  TemperatureMarkerImage,
  TemperaturePointMap,
} from './types/temperatureRenderingTypes.ts';
import temperatureMarkerUrl from '../../../../../assets/icons/temperature-location.webp';
import type { TemperaturePointFeatureCollection } from '../../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { createTemperaturePointLabelLayer } from './createTemperaturePointLayers.ts';
import {
  TEMPERATURE_MARKER_IMAGE_ID,
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';

export async function loadTemperatureMarkerImage(
  map: TemperaturePointMap,
): Promise<TemperatureMarkerImage | undefined> {
  const temperatureSource = map.getSource<GeoJSONSource>(
    TEMPERATURE_POINTS_SOURCE_ID,
  );

  let markerImage: TemperatureMarkerImage | undefined;

  if (temperatureSource === undefined) {
    const loadedImage = await map.loadImage(temperatureMarkerUrl);
    markerImage = loadedImage.data;
  }

  return markerImage;
}

/** Adds temperature markers and labels, or updates their existing readings. */
export function displayTemperaturePointsOnMap(
  map: TemperaturePointMap,
  temperaturePoints: TemperaturePointFeatureCollection,
  markerImage?: TemperatureMarkerImage,
): void {
  const temperatureSource = map.getSource<GeoJSONSource>(
    TEMPERATURE_POINTS_SOURCE_ID,
  );

  if (temperatureSource !== undefined) {
    temperatureSource.setData(temperaturePoints);
  } else if (markerImage !== undefined) {
    const markerOptions = { pixelRatio: markerImage.width / 64 };

    map.addImage(TEMPERATURE_MARKER_IMAGE_ID, markerImage, markerOptions);

    const temperatureSourceSpecification: GeoJSONSourceSpecification = {
      type: 'geojson',
      data: temperaturePoints,
    };

    map.addSource(TEMPERATURE_POINTS_SOURCE_ID, temperatureSourceSpecification);

    // Keep park names above temperature markers in the label placement priority.
    const parkLabelLayer = map.getLayer('national-park-boundaries-label');

    const beforeLayerId =
      parkLabelLayer !== undefined
        ? 'national-park-boundaries-label'
        : undefined;

    for (const layerTier of TEMPERATURE_POINT_LAYER_TIERS) {
      const temperatureLayer = createTemperaturePointLabelLayer(layerTier);

      map.addLayer(temperatureLayer, beforeLayerId);
    }
  }
}
