import type { GeoJsonFeature } from './types/geoJsonTypes.ts';

/**
 * Combines feature-specific geometry and properties into a GeoJSON feature.
 *
 * @param geometry - The geometry already prepared by the calling feature.
 * @param properties - The metadata already prepared by the calling feature.
 * @returns A GeoJSON feature containing the supplied geometry and properties.
 */
export function createGeoJsonFeature<Geometry, Properties>(
  geometry: Geometry,
  properties: Properties,
): GeoJsonFeature<Geometry, Properties> {
  const feature: GeoJsonFeature<Geometry, Properties> = {
    type: 'Feature',
    geometry,
    properties,
  };

  return feature;
}
