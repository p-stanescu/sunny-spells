import { createNationalParkBoundaryFeatureCollection } from './createNationalParkBoundaryFeatureCollection.ts';
import { nationalParkBoundariesConfiguration } from './nationalParkBoundariesConfiguration.ts';

/**
 * Display-ready boundary GeoJSON created once from build-time configuration.
 */
export const nationalParkBoundaryFeatureCollection =
  createNationalParkBoundaryFeatureCollection(
    nationalParkBoundariesConfiguration,
  );
