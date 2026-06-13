import type { CachedDataLocations } from './types/cachedDataTypes.ts';

export const cachedDataLocations = {
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      locationType: 'national-park',
      locations: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          lat: 54.35857,
          lon: -0.66999,
          type: 'metoffice-auto-weather-station',
          area: 'north-east',
        },
        {
          id: 'whitby',
          name: 'Whitby',
          lat: 54.4877,
          lon: -0.6149,
          type: 'gateway-settlement',
          area: 'north-east',
          populationRank: 1,
        },
        {
          id: 'thornton-le-dale',
          name: 'Thornton-le-Dale',
          lat: 54.236,
          lon: -0.72,
          type: 'settlement',
          area: 'south',
          populationRank: 2,
        },
        {
          id: 'danby',
          name: 'Danby',
          lat: 54.466,
          lon: -0.91,
          type: 'settlement',
          area: 'north',
          populationRank: 3,
        },
        {
          id: 'glaisdale',
          name: 'Glaisdale',
          lat: 54.439,
          lon: -0.793,
          type: 'settlement',
          area: 'north',

          populationRank: 4,
        },
        {
          id: 'osmotherley',
          name: 'Osmotherley',
          lat: 54.368,
          lon: -1.299,
          type: 'settlement',
          area: 'west',
          populationRank: 5,
        },
        {
          id: 'goathland',
          name: 'Goathland',
          lat: 54.4003,
          lon: -0.7136,
          type: 'settlement',
          area: 'central',
          populationRank: 6,
        },
        {
          id: 'helmsley',
          name: 'Helmsley',
          lat: 54.2469,
          lon: -1.0569,
          type: 'gateway-settlement',
          area: 'south-west',
          populationRank: 7,
        },
      ],
    },

    bannauBrycheiniog: {
      id: 'bannau-brycheiniog',
      name: 'Bannau Brycheiniog',
      locationType: 'national-park',
      locations: [],
    },

    broads: {
      id: 'broads',
      name: 'The Broads',
      locationType: 'national-park',
      locations: [],
    },

    cairngorms: {
      id: 'cairngorms',
      name: 'Cairngorms',
      locationType: 'national-park',
      locations: [],
    },

    dartmoor: {
      id: 'dartmoor',
      name: 'Dartmoor',
      locationType: 'national-park',
      locations: [],
    },

    eryri: {
      id: 'eryri',
      name: 'Eryri',
      locationType: 'national-park',
      locations: [],
    },

    exmoor: {
      id: 'exmoor',
      name: 'Exmoor',
      locationType: 'national-park',
      locations: [],
    },

    lakeDistrict: {
      id: 'lake-district',
      name: 'Lake District',
      locationType: 'national-park',
      locations: [],
    },

    lochLomondAndTheTrossachs: {
      id: 'loch-lomond-and-the-trossachs',
      name: 'Loch Lomond & The Trossachs',
      locationType: 'national-park',
      locations: [],
    },

    newForest: {
      id: 'new-forest',
      name: 'New Forest',
      locationType: 'national-park',
      locations: [],
    },

    northumberland: {
      id: 'northumberland',
      name: 'Northumberland',
      locationType: 'national-park',
      locations: [],
    },

    peakDistrict: {
      id: 'peak-district',
      name: 'Peak District',
      locationType: 'national-park',
      locations: [],
    },

    pembrokeshireCoast: {
      id: 'pembrokeshire-coast',
      name: 'Pembrokeshire Coast',
      locationType: 'national-park',
      locations: [],
    },

    southDowns: {
      id: 'south-downs',
      name: 'South Downs',
      locationType: 'national-park',
      locations: [],
    },

    yorkshireDales: {
      id: 'yorkshire-dales',
      name: 'Yorkshire Dales',
      locationType: 'national-park',
      locations: [],
    },
  },
  // Safer than annotating the variable directly: validates the shape without widening literal IDs/types.
} as const satisfies CachedDataLocations;
