import boundaries from './nationalParkBoundaries.json' with { type: 'json' };

import type {
  NationalParkId,
  NationalParkKey,
} from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type { NationalParkBoundaryGeometry } from './types/nationalParkTypes.ts';

// Official source: ONS National Parks (December 2022) Boundaries GB BGC (V3).
// Generalised to 20 metres and clipped to the Mean High Water coastline.
// https://www.data.gov.uk/dataset/6c0403ff-83ff-4f45-90c6-fa166a4c8f0f
export const nationalParkBoundaryPropertiesConfiguration: Readonly<
  Record<
    NationalParkKey,
    { readonly id: NationalParkId; readonly name: string }
  >
> = {
  bannauBrycheiniog: {
    id: 'bannau-brycheiniog',
    name: 'Bannau Brycheiniog',
  },
  broads: { id: 'broads', name: 'The Broads' },
  cairngorms: { id: 'cairngorms', name: 'Cairngorms' },
  dartmoor: { id: 'dartmoor', name: 'Dartmoor' },
  eryri: { id: 'eryri', name: 'Eryri' },
  exmoor: { id: 'exmoor', name: 'Exmoor' },
  lakeDistrict: { id: 'lake-district', name: 'Lake District' },
  lochLomondAndTheTrossachs: {
    id: 'loch-lomond-and-the-trossachs',
    name: 'Loch Lomond & The Trossachs',
  },
  newForest: { id: 'new-forest', name: 'New Forest' },
  northYorkMoors: {
    id: 'north-york-moors',
    name: 'North York Moors',
  },
  northumberland: { id: 'northumberland', name: 'Northumberland' },
  peakDistrict: { id: 'peak-district', name: 'Peak District' },
  pembrokeshireCoast: {
    id: 'pembrokeshire-coast',
    name: 'Pembrokeshire Coast',
  },
  southDowns: { id: 'south-downs', name: 'South Downs' },
  yorkshireDales: { id: 'yorkshire-dales', name: 'Yorkshire Dales' },
};

// JSON imports widen geometry names and coordinate tuples; the data is validated in tests.
export const nationalParkBoundariesConfiguration =
  boundaries as unknown as Readonly<
    Record<NationalParkKey, NationalParkBoundaryGeometry>
  >;
