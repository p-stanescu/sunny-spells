import type { CachedDataLocations } from './types/cachedDataTypes.ts';

export const cachedDataLocations = {
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      locations: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          lat: 54.35857,
          lon: -0.66999,
          type: 'metoffice-auto-weather-station',
          area: 'north-east',
          insidePark: true,
        },
        {
          id: 'goathland',
          name: 'Goathland',
          lat: 54.4003,
          lon: -0.7136,
          type: 'settlement',
          area: 'central',
          insidePark: true,
        },
        {
          id: 'whitby',
          name: 'Whitby',
          lat: 54.4877,
          lon: -0.6149,
          type: 'gateway-settlement',
          area: 'north-east',
          insidePark: false,
        },
      ],
    },
  },
  // As satisfies is safer than annotating the variable directly; it validates the shape without widening literal IDs/types.
} as const satisfies CachedDataLocations;
