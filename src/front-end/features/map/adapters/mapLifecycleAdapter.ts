import { logger } from '../../../../logger-utils/createLogger.ts';
import type { MapLifecycle } from '../presentation/types/mapLifecycleTypes.ts';
import { createMap } from './createMap.ts';
import { applyMapLabelStyles } from './labels/applyMapLabelStyles.ts';
import { displayNationalParksOnMap } from './national-parks/displayNationalParksOnMap.ts';
import { addMapControls } from './navigation/addMapControls.ts';
import { applyMapTemperatureMarkers } from './temperatures/applyMapTemperatureMarkers.ts';
import { displayTemperaturePointsOnMap } from './temperatures/displayTemperaturePointsOnMap.ts';

/** Creates one map and exposes the operations used by the feature hooks. */
export function mountMap(mapContainer: HTMLDivElement): MapLifecycle {
  const map = createMap(mapContainer);

  map.on('error', ({ error }): void => {
    logger.error('Unable to render the map', { error });
  });

  addMapControls(map);

  const mapLifecycle: MapLifecycle = {
    subscribeToReady(onReady) {
      return map.on('load', (): void => {
        applyMapLabelStyles(map);
        applyMapTemperatureMarkers(map);
        onReady();
      });
    },
    displayNationalParks(boundaries) {
      return displayNationalParksOnMap(map, boundaries);
    },
    displayTemperaturePoints(temperaturePoints) {
      return displayTemperaturePointsOnMap(map, temperaturePoints);
    },
    remove(): void {
      map.remove();
    },
  };

  return mapLifecycle;
}
