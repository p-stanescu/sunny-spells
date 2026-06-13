import type { GeoLocationData } from './types/geoLocationDataTypes.ts';

import { nationalParks } from './national-parks/nationalParks.ts';

export const geoLocationData = {
  nationalParks,
  // Using satisfies is safer than annotating the variable directly: validates the shape without widening literal IDs/types.
} as const satisfies GeoLocationData;
