import type { GeoLocationData } from './types/geoLocationDataTypes.ts';

import { nationalParks } from './national-parks/nationalParks.ts';

export const geoLocationData = {
  nationalParks,
  // Safer than annotating the variable directly: validates the shape without widening literal IDs/types.
} as const satisfies GeoLocationData;
