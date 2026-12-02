import { getNationalParkIdentity } from '../../../../utilities/getNationalParkIdentity.ts';
import boundaries from './nationalParkBoundaries.json' with { type: 'json' };

import type { NationalParkKey } from '../../../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';
import type {
  NationalParkBoundaryGeometry,
  NationalParkBoundaryProperties,
} from './types/nationalParkTypes.ts';

// Official source: ONS National Parks (December 2022) Boundaries GB BGC (V3).
// Generalised to 20 metres and clipped to the Mean High Water coastline.
// Coordinates are rounded to six decimal places to reduce the download size.
// https://www.data.gov.uk/dataset/6c0403ff-83ff-4f45-90c6-fa166a4c8f0f
export const nationalParkBoundaryPropertiesConfiguration: Readonly<
  Record<NationalParkKey, Readonly<NationalParkBoundaryProperties>>
> = {
  bannauBrycheiniog: getNationalParkIdentity('bannauBrycheiniog'),
  broads: getNationalParkIdentity('broads'),
  cairngorms: getNationalParkIdentity('cairngorms'),
  dartmoor: getNationalParkIdentity('dartmoor'),
  eryri: getNationalParkIdentity('eryri'),
  exmoor: getNationalParkIdentity('exmoor'),
  lakeDistrict: getNationalParkIdentity('lakeDistrict'),
  lochLomondAndTheTrossachs: getNationalParkIdentity(
    'lochLomondAndTheTrossachs',
  ),
  newForest: getNationalParkIdentity('newForest'),
  northYorkMoors: getNationalParkIdentity('northYorkMoors'),
  northumberland: getNationalParkIdentity('northumberland'),
  peakDistrict: getNationalParkIdentity('peakDistrict'),
  pembrokeshireCoast: getNationalParkIdentity('pembrokeshireCoast'),
  southDowns: getNationalParkIdentity('southDowns'),
  yorkshireDales: getNationalParkIdentity('yorkshireDales'),
};

// JSON imports widen geometry names and coordinate tuples; the data is validated in tests.
export const nationalParkBoundariesConfiguration =
  boundaries as unknown as Readonly<
    Record<NationalParkKey, NationalParkBoundaryGeometry>
  >;
