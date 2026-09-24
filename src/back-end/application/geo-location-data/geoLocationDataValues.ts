import type { GeoLocationPoint } from './types/geoLocationDataTypes.ts';

import { nationalParks } from './national-parks/nationalParks.ts';

export const nationalParkKeys = Object.keys(nationalParks) as Array<
  keyof typeof nationalParks
>;

const nationalParkValues = Object.values(nationalParks);

export const nationalParkIds = nationalParkValues.map(({ id }) => id);

export const areaDesignations = nationalParkValues.map(
  ({ designation }) => designation,
);

const geoLocationPoints = nationalParkValues.flatMap<GeoLocationPoint>(
  ({ points }) => points,
);

export const geoLocationPointTypes = geoLocationPoints.map(({ type }) => type);

export const geoLocationZones = geoLocationPoints.map(({ zone }) => zone);
