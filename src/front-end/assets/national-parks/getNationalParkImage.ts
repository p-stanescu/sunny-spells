import type { NationalParkId } from '../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import bannauBrycheiniogImage from './bannau-brycheiniog.webp';
import broadsImage from './broads.webp';
import cairngormsImage from './cairngorms.webp';
import dartmoorImage from './dartmoor.webp';
import eryriImage from './eryri.webp';
import exmoorImage from './exmoor.webp';
import lakeDistrictImage from './lake-district.webp';
import lochLomondAndTheTrossachsImage from './loch-lomond-and-the-trossachs.webp';
import newForestImage from './new-forest.webp';
import northYorkMoorsImage from './north-york-moors.webp';
import northumberlandImage from './northumberland.webp';
import peakDistrictImage from './peak-district.webp';
import pembrokeshireCoastImage from './pembrokeshire-coast.webp';
import southDownsImage from './south-downs.webp';
import yorkshireDalesImage from './yorkshire-dales.webp';

const nationalParkImages: Readonly<Record<NationalParkId, string>> = {
  'bannau-brycheiniog': bannauBrycheiniogImage,
  broads: broadsImage,
  cairngorms: cairngormsImage,
  dartmoor: dartmoorImage,
  eryri: eryriImage,
  exmoor: exmoorImage,
  'lake-district': lakeDistrictImage,
  'loch-lomond-and-the-trossachs': lochLomondAndTheTrossachsImage,
  'new-forest': newForestImage,
  'north-york-moors': northYorkMoorsImage,
  northumberland: northumberlandImage,
  'peak-district': peakDistrictImage,
  'pembrokeshire-coast': pembrokeshireCoastImage,
  'south-downs': southDownsImage,
  'yorkshire-dales': yorkshireDalesImage,
};

/** Returns the bundled image belonging to a stable national park ID. */
export function getNationalParkImage(nationalParkId: NationalParkId): string {
  return nationalParkImages[nationalParkId];
}
