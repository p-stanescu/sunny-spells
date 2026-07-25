import type {
  NationalParkBoundaryFeatureCollection,
  UpdateMapSourceParameters,
} from '../types/mapGeoJsonTypes.ts';
import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';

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
