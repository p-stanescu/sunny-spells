import type { NationalParkId } from '../../../back-end/application/geo-location-data/types/geoLocationDataTypes.ts';

import bannauBrycheiniogImage from './national-park-images/bannau-brycheiniog.webp';
import broadsImage from './national-park-images/broads.webp';
import cairngormsImage from './national-park-images/cairngorms.webp';
import dartmoorImage from './national-park-images/dartmoor.webp';
import eryriImage from './national-park-images/eryri.webp';
import exmoorImage from './national-park-images/exmoor.webp';
import lakeDistrictImage from './national-park-images/lake-district.webp';
import lochLomondAndTheTrossachsImage from './national-park-images/loch-lomond-and-the-trossachs.webp';
import newForestImage from './national-park-images/new-forest.webp';
import northYorkMoorsImage from './national-park-images/north-york-moors.webp';
import northumberlandImage from './national-park-images/northumberland.webp';
import peakDistrictImage from './national-park-images/peak-district.webp';
import pembrokeshireCoastImage from './national-park-images/pembrokeshire-coast.webp';
import southDownsImage from './national-park-images/south-downs.webp';
import yorkshireDalesImage from './national-park-images/yorkshire-dales.webp';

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
