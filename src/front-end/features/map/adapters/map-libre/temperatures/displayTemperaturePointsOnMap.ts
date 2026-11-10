import {
  failure,
  success,
  type Result,
} from '../../../../../../result-utils/result.ts';
import type { TemperaturePointFeatureCollection } from '../../../temperature-points/display-temperatures/types/temperatureTypes.ts';
import { applyTemperaturePoints } from './applyTemperaturePoints.ts';
import type { TemperaturePointDisplayMap } from './types/temperatureRenderingTypes.ts';
import temperatureMarkerUrl from '../../../../../assets/icons/temperature-location.webp';
import { TEMPERATURE_MARKER_IMAGE_ID } from './temperaturePointLayerConfiguration.ts';

async function loadTemperatureMarker(
  map: TemperaturePointDisplayMap,
  signal: AbortSignal | undefined,
): Promise<void> {
  const markerImage = await map.loadImage(temperatureMarkerUrl);

  // Another display may register the image while this request is loading.
  const markerNeedsAdding =
    signal?.aborted !== true &&
    map.hasImage(TEMPERATURE_MARKER_IMAGE_ID) === false;

  if (markerNeedsAdding === true) {
    const markerOptions = { pixelRatio: markerImage.data.width / 24 };

    map.addImage(TEMPERATURE_MARKER_IMAGE_ID, markerImage.data, markerOptions);
  }
}

/** Adds or updates temperature points, including clearing existing readings. */
export async function displayTemperaturePointsOnMap(
  map: TemperaturePointDisplayMap,
  temperaturePointFeatureCollection: TemperaturePointFeatureCollection,
  signal?: AbortSignal,
): Promise<Result<null, unknown>> {
  try {
    const hasTemperatures =
      temperaturePointFeatureCollection.features.length > 0;

    if (
      hasTemperatures === true &&
      map.hasImage(TEMPERATURE_MARKER_IMAGE_ID) === false
    ) {
      await loadTemperatureMarker(map, signal);
    }

    if (signal?.aborted !== true) {
      applyTemperaturePoints(map, temperaturePointFeatureCollection);
    }

    return success(null);
  } catch (error: unknown) {
    return failure(error);
  }
}
