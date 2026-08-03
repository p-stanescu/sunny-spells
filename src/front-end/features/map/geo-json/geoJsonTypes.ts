export type GeoJsonFeature<Geometry, Properties> = {
  type: 'Feature';
  geometry: Geometry;
  properties: Properties;
};

export type GeoJsonFeatureCollection<
  Feature extends GeoJsonFeature<unknown, unknown>,
> = {
  type: 'FeatureCollection';
  features: Feature[];
};
