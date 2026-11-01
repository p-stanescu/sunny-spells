import type { NationalParkId } from '../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import bannauBrycheiniogImage from './nationa-park-images/bannau-brycheiniog.webp';
import broadsImage from './nationa-park-images/broads.webp';
import cairngormsImage from './nationa-park-images/cairngorms.webp';
import dartmoorImage from './nationa-park-images/dartmoor.webp';
import eryriImage from './nationa-park-images/eryri.webp';
import exmoorImage from './nationa-park-images/exmoor.webp';
import lakeDistrictImage from './nationa-park-images/lake-district.webp';
import lochLomondAndTheTrossachsImage from './nationa-park-images/loch-lomond-and-the-trossachs.webp';
import newForestImage from './nationa-park-images/new-forest.webp';
import northYorkMoorsImage from './nationa-park-images/north-york-moors.webp';
import northumberlandImage from './nationa-park-images/northumberland.webp';
import peakDistrictImage from './nationa-park-images/peak-district.webp';
import pembrokeshireCoastImage from './nationa-park-images/pembrokeshire-coast.webp';
import southDownsImage from './nationa-park-images/south-downs.webp';
import yorkshireDalesImage from './nationa-park-images/yorkshire-dales.webp';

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
