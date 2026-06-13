import type { GeoLocationData } from './types/geoLocationDataTypes.ts';

export const geoLocationData = {
  nationalParks: {
    northYorkMoors: {
      id: 'north-york-moors',
      name: 'North York Moors',
      designation: 'national-park',
      points: [
        {
          id: 'fylingdales',
          name: 'Fylingdales',
          coordinate: {
            lat: 54.35857,
            lon: -0.66999,
          },
          type: 'metoffice-auto-weather-station',
          zone: 'north-east',
        },
        {
          id: 'whitby',
          name: 'Whitby',
          coordinate: {
            lat: 54.4877,
            lon: -0.6149,
          },
          type: 'settlement',
          zone: 'north-east',
          populationRank: 1,
        },
        {
          id: 'thornton-le-dale',
          name: 'Thornton-le-Dale',
          coordinate: {
            lat: 54.236,
            lon: -0.72,
          },
          type: 'settlement',
          zone: 'south',
          populationRank: 2,
        },
        {
          id: 'danby',
          name: 'Danby',
          coordinate: {
            lat: 54.466,
            lon: -0.91,
          },
          type: 'settlement',
          zone: 'north',
          populationRank: 3,
        },
        {
          id: 'glaisdale',
          name: 'Glaisdale',
          coordinate: {
            lat: 54.439,
            lon: -0.793,
          },
          type: 'settlement',
          zone: 'north',
          populationRank: 4,
        },
        {
          id: 'osmotherley',
          name: 'Osmotherley',
          coordinate: {
            lat: 54.368,
            lon: -1.299,
          },
          type: 'settlement',
          zone: 'west',
          populationRank: 5,
        },
        {
          id: 'goathland',
          name: 'Goathland',
          coordinate: {
            lat: 54.4003,
            lon: -0.7136,
          },
          type: 'settlement',
          zone: 'central',
          populationRank: 6,
        },
        {
          id: 'helmsley',
          name: 'Helmsley',
          coordinate: {
            lat: 54.2469,
            lon: -1.0569,
          },
          type: 'settlement',
          zone: 'south-west',
          populationRank: 7,
        },
      ],
    },

    bannauBrycheiniog: {
      id: 'bannau-brycheiniog',
      name: 'Bannau Brycheiniog',
      designation: 'national-park',
      points: [],
    },

    broads: {
      id: 'broads',
      name: 'The Broads',
      designation: 'national-park',
      points: [],
    },

    cairngorms: {
      id: 'cairngorms',
      name: 'Cairngorms',
      designation: 'national-park',
      points: [],
    },

    dartmoor: {
      id: 'dartmoor',
      name: 'Dartmoor',
      designation: 'national-park',
      points: [],
    },

    eryri: {
      id: 'eryri',
      name: 'Eryri',
      designation: 'national-park',
      points: [],
    },

    exmoor: {
      id: 'exmoor',
      name: 'Exmoor',
      designation: 'national-park',
      points: [],
    },

    lakeDistrict: {
      id: 'lake-district',
      name: 'Lake District',
      designation: 'national-park',
      points: [],
    },

    lochLomondAndTheTrossachs: {
      id: 'loch-lomond-and-the-trossachs',
      name: 'Loch Lomond & The Trossachs',
      designation: 'national-park',
      points: [],
    },

    newForest: {
      id: 'new-forest',
      name: 'New Forest',
      designation: 'national-park',
      points: [],
    },

    northumberland: {
      id: 'northumberland',
      name: 'Northumberland',
      designation: 'national-park',
      points: [],
    },

    peakDistrict: {
      id: 'peak-district',
      name: 'Peak District',
      designation: 'national-park',
      points: [],
    },

    pembrokeshireCoast: {
      id: 'pembrokeshire-coast',
      name: 'Pembrokeshire Coast',
      designation: 'national-park',
      points: [],
    },

    southDowns: {
      id: 'south-downs',
      name: 'South Downs',
      designation: 'national-park',
      points: [],
    },

    yorkshireDales: {
      id: 'yorkshire-dales',
      name: 'Yorkshire Dales',
      designation: 'national-park',
      points: [],
    },
  },
  // Safer than annotating the variable directly: validates the shape without widening literal IDs/types.
} as const satisfies GeoLocationData;
