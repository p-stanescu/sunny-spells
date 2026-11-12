import { logger } from '../../../../logger-utils/createLogger.ts';
import type {
  MapLifecycle,
  MapLoadSubscription,
} from '../presentation/types/mapLifecycleTypes.ts';
import { createMap } from './createMap.ts';
import { applyMapLabelStyles } from './labels/applyMapLabelStyles.ts';
import { displayNationalParksOnMap } from './national-parks/displayNationalParksOnMap.ts';
import { addNavigationControl } from './navigation/addNavigationControl.ts';
import { addGeolocationControl } from './navigation/addGeolocationControl.ts';
import { addResetMapViewControl } from './navigation/addResetMapViewControl.ts';
import { applyMapTemperatureMarkers } from './temperatures/applyMapTemperatureMarkers.ts';
import { displayTemperaturePointsOnMap } from './temperatures/displayTemperaturePointsOnMap.ts';

/** Creates one map and exposes the operations used by the feature hooks. */
export function mountMap(mapContainer: HTMLDivElement): MapLifecycle {
  const map = createMap(mapContainer);

  const mapLifetime = new AbortController();

  map.on('error', ({ error }): void => {
    logger.error('Unable to render the map', { error });
  });

  applyMapTemperatureMarkers(map, mapLifetime.signal);
  addNavigationControl(map);
  addGeolocationControl(map);
  addResetMapViewControl(map);

  const mapLifecycle: MapLifecycle = {
    subscribeToReady(onReady): MapLoadSubscription {
      const mapLoadSubscription = map.on('load', (): void => {
        applyMapLabelStyles(map);
        onReady();
      });

      return mapLoadSubscription;
    },
    displayNationalParks(boundaries) {
      const displayResult = displayNationalParksOnMap(map, boundaries);

      return displayResult;
    },
    displayTemperaturePoints(temperaturePoints) {
      const displayResult = displayTemperaturePointsOnMap(
        map,
        temperaturePoints,
      );

      return displayResult;
    },
    remove(): void {
      // Pending image requests may finish, but must not register images on a removed map.
      mapLifetime.abort();
      map.setMissingStyleImageResolver(null);
      map.remove();
    },
  };

  return mapLifecycle;
}
