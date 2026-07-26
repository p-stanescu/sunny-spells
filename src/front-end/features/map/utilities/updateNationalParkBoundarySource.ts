import type {
  NationalParkBoundaryFeatureCollection,
  UpdateMapSourceParameters,
} from '../types/mapGeoJsonTypes.ts';
import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';

/**
 * Transforms current weather data into boundary GeoJSON and writes it to the
 * available national-park boundary source.
 *
 * @param parameters - The optional source and current weather data.
 * @returns `void`; the source is updated when it exists.
 */
export function updateNationalParkBoundarySource({
  source,
  weatherData,
}: UpdateMapSourceParameters<NationalParkBoundaryFeatureCollection>): void {
  const boundaryFeatureCollection =
    createNationalParkBoundaryFeatureCollection(weatherData);

  const boundarySourceIsUnavailable = source === undefined;

  if (boundarySourceIsUnavailable) {
    return;
  }

  source.setData(boundaryFeatureCollection);
}
