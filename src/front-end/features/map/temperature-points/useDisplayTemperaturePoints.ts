import { useEffect } from 'react';
import { useWeatherDataCache } from '../../../weather-data/weather-data-cache/useWeatherDataCache.ts';
import {
  displayTemperaturePointsOnMap,
  loadTemperatureMarkerImage,
} from '../adapters/map-libre/temperatures/displayTemperaturePointsOnMap.ts';
import type { TemperaturePointMap } from '../adapters/map-libre/temperatures/types/temperatureRenderingTypes.ts';
import { createTemperaturePointFeatureCollection } from './display-temperatures/createTemperaturePointFeatureCollection.ts';
import type { TemperaturePointFeatureCollection } from './display-temperatures/types/temperatureTypes.ts';

export function useDisplayTemperaturePoints(
  initializedMap: TemperaturePointMap | null,
): void {
  const { data: weatherData } = useWeatherDataCache();

  useEffect((): (() => void) => {
    const shouldDisplayTemperatures =
      initializedMap !== null && weatherData !== undefined;

    let isDisplayActive = true;

    const displayTemperatures = async (
      map: TemperaturePointMap,
      temperaturePoints: TemperaturePointFeatureCollection,
    ): Promise<void> => {
      const markerImage = await loadTemperatureMarkerImage(map);

      if (isDisplayActive === true) {
        displayTemperaturePointsOnMap(map, temperaturePoints, markerImage);
      }
    };

    if (shouldDisplayTemperatures === true) {
      const temperaturePoints =
        createTemperaturePointFeatureCollection(weatherData);

      void displayTemperatures(initializedMap, temperaturePoints);
    }

    return (): void => {
      // Ignore pending image results when the weather or map changes, or the page unmounts.
      isDisplayActive = false;
    };
  }, [initializedMap, weatherData]);
}
