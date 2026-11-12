import { logger } from '../../../../../logger-utils/createLogger.ts';
import temperatureMarkerUrl from '../../../../assets/icons/temperature-location.webp';
import { TEMPERATURE_MARKER_IMAGE_ID } from './temperaturePointLayerConfiguration.ts';
import type { TemperatureMarkerMap } from './types/temperatureRenderingTypes.ts';

async function registerTemperatureMarkerImage(
  map: TemperatureMarkerMap,
  signal: AbortSignal,
): Promise<void> {
  const { data: markerImage } = await map.loadImage(temperatureMarkerUrl);

  if (signal.aborted === false) {
    const markerOptions = { pixelRatio: markerImage.width / 64 };
    map.addImage(TEMPERATURE_MARKER_IMAGE_ID, markerImage, markerOptions);
  }
}

/** Lets MapLibre request the pin independently of weather updates. */
export function applyMapTemperatureMarkers(
  map: TemperatureMarkerMap,
  signal: AbortSignal,
): void {
  // Share one registration so simultaneous requests add the image only once.
  let markerRegistration: Promise<void> | undefined;

  map.setMissingStyleImageResolver(async (imageId): Promise<void> => {
    const isTemperatureMarker = imageId === TEMPERATURE_MARKER_IMAGE_ID;

    const shouldRegisterMarker =
      isTemperatureMarker === true &&
      markerRegistration === undefined &&
      signal.aborted === false;

    try {
      if (shouldRegisterMarker === true) {
        markerRegistration = registerTemperatureMarkerImage(map, signal);
      }

      if (isTemperatureMarker === true) {
        await markerRegistration;
      }
    } catch (error: unknown) {
      markerRegistration = undefined;
      logger.error('Unable to load the map temperature marker', { error });
    }
  });
}
