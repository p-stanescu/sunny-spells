import type { GeoJSONSource, GeoJSONSourceSpecification } from 'maplibre-gl';
import type { TemperaturePointMap } from './types/temperatureRenderingTypes.ts';
import temperatureMarkerUrl from '../../../../../assets/icons/temperature-location.webp';
import type { TemperaturePointFeatureCollection } from '../../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { createTemperaturePointLabelLayer } from './createTemperaturePointLayers.ts';
import {
  TEMPERATURE_MARKER_IMAGE_ID,
  TEMPERATURE_POINT_LAYER_TIERS,
  TEMPERATURE_POINTS_SOURCE_ID,
} from './temperaturePointLayerConfiguration.ts';

/** Adds temperature markers and labels, or updates their existing readings. */
export async function displayTemperaturePointsOnMap(
  map: TemperaturePointMap,
  temperaturePoints: TemperaturePointFeatureCollection,
  signal?: AbortSignal,
): Promise<void> {
  const temperatureSource = map.getSource<GeoJSONSource>(
    TEMPERATURE_POINTS_SOURCE_ID,
  );

  let markerImage: HTMLImageElement | ImageBitmap | undefined;

  if (temperatureSource === undefined) {
    const loadedImage = await map.loadImage(temperatureMarkerUrl);
    markerImage = loadedImage.data;
  }

  const isDisplayActive = signal?.aborted !== true;

  if (isDisplayActive === true && temperatureSource !== undefined) {
    temperatureSource.setData(temperaturePoints);
  } else if (isDisplayActive === true && markerImage !== undefined) {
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
