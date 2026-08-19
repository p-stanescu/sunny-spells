import type {
  GeoJsonFeature,
  GeoJsonFeatureCollection,
} from './types/geoJsonTypes.ts';

/**
 * Wraps a list of independently prepared features in a GeoJSON collection.
 *
 * @param features - The feature-specific GeoJSON features to collect.
 * @returns A GeoJSON feature collection containing the supplied features.
 */
export function createGeoJsonFeatureCollection<
  Feature extends GeoJsonFeature<unknown, unknown>,
>(features: Feature[]): GeoJsonFeatureCollection<Feature> {
  const featureCollection: GeoJsonFeatureCollection<Feature> = {
    type: 'FeatureCollection',
    features,
  };

  return featureCollection;
}
