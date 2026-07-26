import type {
  GeoJsonSourceSpecification,
  NationalParkBoundaryFeatureCollection,
} from '../types/mapGeoJsonTypes.ts';
import type {
  NationalParkBoundaryFillLayerSpecification,
  NationalParkBoundaryLayerMap,
  NationalParkBoundaryOutlineLayerSpecification,
} from '../types/mapLayerTypes.ts';
import { createEmptyNationalParkBoundaryFeatureCollection } from './createEmptyNationalParkBoundaryFeatureCollection.ts';

const NATIONAL_PARK_BOUNDARIES_SOURCE_ID = 'national-park-boundaries';

/**
 * Registers the empty national-park boundary source and its fill and outline
 * layers when they have not already been added to the map.
 *
 * @param map - The `NationalParkBoundaryLayerMap` port used for registration.
 * @returns `void`; the supplied map is mutated only when the source is absent.
 */
export function initializeNationalParkBoundaryLayers(
  map: NationalParkBoundaryLayerMap,
): void {
  const existingBoundarySource = map.getSource(
    NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
  );

  const boundarySourceExists = Boolean(existingBoundarySource);

  if (boundarySourceExists) {
    return;
  }

  const emptyBoundaryFeatureCollection =
    createEmptyNationalParkBoundaryFeatureCollection();

  const boundarySourceSpecification: GeoJsonSourceSpecification<NationalParkBoundaryFeatureCollection> =
    {
      type: 'geojson',
      data: emptyBoundaryFeatureCollection,
    };

  const boundaryFillLayer: NationalParkBoundaryFillLayerSpecification = {
    id: 'national-park-boundaries-fill',
    type: 'fill',
    source: NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    paint: {
      'fill-color': '#6f8f63',
      'fill-opacity': 0.18,
    },
  };

  const boundaryOutlineLayer: NationalParkBoundaryOutlineLayerSpecification = {
    id: 'national-park-boundaries-outline',
    type: 'line',
    source: NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    paint: {
      'line-color': '#1f5f2a',
      'line-opacity': 1,
      'line-width': ['interpolate', ['linear'], ['zoom'], 5, 3, 10, 5],
    },
    layout: {
      'line-cap': 'round',
      'line-join': 'round',
    },
  };

  map.addSource(
    NATIONAL_PARK_BOUNDARIES_SOURCE_ID,
    boundarySourceSpecification,
  );
  map.addLayer(boundaryFillLayer);
  map.addLayer(boundaryOutlineLayer);
}
