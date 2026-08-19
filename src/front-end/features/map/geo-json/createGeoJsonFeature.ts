import type { GeoJsonFeature } from './types/geoJsonTypes.ts';

/**
 * A GeoJSON feature is one shape on the map (geometry, e.g. a point or
 * polygon) paired with data about it (properties, e.g. a temperature or a
 * park name). This combines the two into that single feature.
 *
 * @param geometry - The shape and location on the map, e.g. a point or a
 * polygon, already prepared by the calling feature.
 * @param properties - The data to attach to that shape, e.g. a temperature
 * or a park name, already prepared by the calling feature.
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
